import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CaseSearchResponseSchema, ExceptionSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const caseSearchHandler = new Hono()
  .get(
    '/caseSearch',
    describeRoute({
      description:
        'This endpoint retrieves cases according to keyword expressions you provide.\n<br>\nKeyword expressions are constructed according to the rules described below.\n<br><br>\nThis API supports multiple use cases:\n  - Search for multiple keywords  `Google OR Facebook`.\n  - Search within particular attributes.\n  - Relational search using terms and connectors.\n  - And much more.\n----\n\n## Allowed Connectors in Keyword Expressions\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find cases containing each of the terms joined by AND connectors.|**personal AND injury**|\n| **OR**  |Find cases containing any of the terms joined by OR connectors.|**order OR decision**|\n| **NOT** |Find cases that do not contain the specified term.|**personal AND NOT injury**.  Find cases with the word “personal” and not “injury”.|\n| **“[phrase]”** |Find the exact phrase placed between the quotation marks.|**"personal injury”**|\n| **~**  |Find cases in which the specified words appear near each other. For example, "personal injury" ~ 5 targets cases in which the word "personal" appears within 5 words of the word "injury".|**“personal injury” ~ 5** - Find cases with “personal” within five words of “injury”. |\n| **( … )** |Specifies the order in which connectors are to be appliied in a keyword expression.| **personal AND (injury OR fall)** - Find cases with the word personal injury or personal fall.|\n\n<br><br>\n## Fields and Connectors Searching\n| Filed | Description  | Example |\n| ------| ------|------|\n|**caseNumber** |Find cases with the specified case number (i.e., docket number).| **caseNumber:"2020-L-007212"** - Find cases whose case number matches given case number number.|\n|**caseName** |Find cases with the specified case title.| **caseName:"THOMAS P. CARNEY, INC. VS BEHLER JAMES Et Al"** - Find cases whose case name matches given terms.|\n|**Court**|Find cases in the specified court.|**(Court:(name:(New York)))** - Find cases in New York state.<br>|\n|**CaseStatus**|Find cases witih the specified case status.|**(CaseStatus:(name:Disposed))** - All disposed cases.<br>|\n|**CaseType**|Find cases of the specified case type. | **(CaseType:(name:Property))** - Cases with case type “property”.|\n|**Party** | Find cases involving the specified party.| **(Party:(name:Apple))** - Find cases involving Apple. |\n|**partyId**|Find cases involving a party with the specified partyId value.|**(Party:(partyId:"PRTYgu1ffe866484c2"))**|\n|**PartyRole** | Find cases in which at least one party has the specified party role. | **(Party:((PartyRole:(name:"plaintiff"))))** - Find cases with party role “plaintiff”.<br><br> **(Party:((PartyRole:(name:defendant)) AND (AttorneyRepresentationType:(name:(Attorney represented)))))** - Find cases where a party is acting as defendant and represented by an attorney.|\n|**AttorneyRepresentationType**| Find cases in which at least one party has the specified attorney representation type.|**(Party:(AttorneyRepresentationType:(name:"attorney represented")))** - Find cases where a party is represented by an attorney. |\n|**Attorney** | Find cases involving the specified attorney. | **(Attorney:(name:"David Boies"))** - Find cases involving the attorney David Boies. |\n|**AttorneyType**|Find cases involving at least one attorney of the specified attorney type.|**(Attorney:((AttorneyType:(name:"Lead Attorney"))))**|\n|**Judge** |Find cases involving the specified judge. | **(Judge:(name:"Posner"))** - Find cases involving Judge Posner.|\n|**JudgeType**|Find cases involving at least one judge of the specified judge type.|**(Judge:((JudgeType:(name:"Magistrate"))))**|\n|**CaseStats**|Find cases with the specified case statistics.|**(CaseStats:(partyCount:[10 TO 100]))** - Find cases involving 10 to 100 parties.<br>**(CaseStats:(attorneyCount:[2 TO 40]))** - Find cases involving 2 to 40 attorneys.<br>**(CaseStats:(judgeCount:[\\* TO 2]))** - Find cases involving up to 2 judges. <br>**(CaseStats:(docketEntryCount:[10 TO 100]))** - Find cases having 10 to 100 docket_entries. <br>**(CaseStats:(allCaseDocumentCount:[10 TO 100]))** - Find cases having 10 to 100 documents. |\n|**filedDate** | Find cases that were filed on the specified date or within the specified date range. | **filedDate:[2020-03-15 TO 2021-12-01]** - Find the most recently filed cases between March 15, 2020 and December 1, 2021 (inclusive). |\n|**lastFetchDate**| Find cases in which UniCourt last checked for updates on the specified date or within the specified date range. |**(lastFetchDate:[now-60d TO \\*\\])** - Find cases that were updated by UniCourt in the last 60 days. |\n|**lastFetchDateWithUpdates**|Find cases in which UniCourt last detected an update on the specified date or within the specified date range.|**(lastFetchDateWithUpdates:[now-6d TO \\*\\])** - Find cases for the changes found on court site in last 6 days.|\n|**participantsLastFetchDate**|Find cases in which information cocnerning participants was last updated on the specified date or within the specified date range.|**(participantsLastFetchDate:[now-6d TO \\*\\])** - Find cases where the participant\'s information was updated in last 6 days.|\n|**DocketEntry**|Find cases in which at least one docket entry contains the specified text.|**(DocketEntry:(text:(Motion to Compel Responses) AND docketEntryDate:[2020-01-01T00:00:00 TO 2020-05-01T00:00:00]))** - Find cases with docket text “Motion to Compel Responses” and action date between 2020-01-01 and 2020-05-01.|\n|**docketEntryDate**|Find cases in which at least one docket entry was made on the specified date or within the specified date range.|**(DocketEntry:(docketEntryDate:[2020-01-01T00:00:00 TO 2020-05-01T00:00:00])) AND (CaseStats:(allCaseDocumentCount:[0 TO 10]))** - Find cases with docket action date between 2020-01-01 and 2020-05-01 having up to 10 documents associated with it.|\n|**HearingDate**| Find cases with at least one hearing scheduled for the specified date or within the specified date range.|**(Hearing:(hearingDate:[now TO now+10d]))** - Find cases where hearing is scheduled in next 10 days.|\n|**HearingDate**| Search for cases where hearing is going to happen in 10 to 20days.|**(Hearing:(hearingDate:[now+10d TO now+20d]))** - Find cases where hearing is scheduled in next 10 to 20 days.|\n|**JurisdictionGeo**|Find cases in which the law of the specified state governs.|**(JurisdictionGeo:(state:"New York"))**- Find cases where Jurisdiction is New York state.|\n|**Party Address Exists**|Find cases with Party addresses.|**(Party:(Contact:(Address:(stateName:\\*))))**- Returns only those cases that have addresses for parties.|\n|**Document**|Find cases with specific document name and preview is available for the document.|**(CaseDocument:(name:"civil case cover sheet" AND isPreviewAvailable:true))**- Returns cases with document civil case cover sheet and preview is available.|\n\n<br><br>\n---\n## Party Sub Filter Examples\n|Example |Explanation |\n|---|---|\n|**(Party:(name:google AND (PartyRole:(name:"plaintiff"))))**|Find cases involving at least one plaintiff whose name contains the term "Google".|\n|**(Party:(name:"OTELIA PEREIDA" AND (AttorneyRepresentationType:(name:"Attorney represented")))) AND (Attorney:(name:"Law Offices of Todd M Friedman"))**|Find cases where the Party is *OTELIA PEREIDA* and is represented by the attorney *Law Offices of Todd M Friedman*.|\n\n---\n### All query parameters supported for this API can be found in below schema section. Schema -->  CaseSearchQueryObject\n',
      operationId: 'searchCases',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleSearchQuery: {
                  summary: 'sampleSearchQuery',
                  value: {
                    caseSearchId: 'CSRCU3qFUH8BjLnba5',
                    caseSearchResultArray: [
                      {
                        caseAPI: 'https://enterpriseapi.unicourt.com/case/CASEic46ed4faeb9b8',
                        caseId: 'CASEic46ed4faeb9b8',
                        caseName: 'MIDLAND CREDIT MANAGEMENT INC. vs. THOMAS HUYNH',
                        caseNumber: 'JP07-22-DC00026818',
                        caseStatus: {
                          caseClassArray: ['Civil', 'Criminal'],
                          caseStatusGroup: 'Open',
                          caseStatusGroupId: 'CSSGCYoBCJ3A8j4MX4',
                          caseStatusId: 'CSSTVnE3shD3CGtkcZ',
                          createdDate: '2022-03-28T04:58:47+00:00',
                          name: 'Open',
                          object: 'caseStatus',
                        },
                        caseType: {
                          areaOfLaw: 'Commercial and Trade',
                          areaOfLawId: 'AOFL2UxEWfVmTPMyqf',
                          caseClass: 'Civil',
                          caseClassId: 'CSCLNjbKTN7Yfo2wdb',
                          caseTypeGroup: 'Small Claims',
                          caseTypeGroupId: 'CTYG8gZ6hPRKhhYi4Y',
                          caseTypeId: 'CTYPATMYyaJekdgj2c',
                          caseTypeTag: null,
                          createdDate: '2022-03-28T04:58:28+00:00',
                          name: 'Debt Collection',
                          object: 'CaseType',
                          saliCode: 'COTL-TRNS',
                        },
                        court: {
                          additionalLevels: {
                            level1: 'Precinct 7',
                            level2: null,
                            level3: null,
                            level4: null,
                            object: 'AdditionalLevels',
                          },
                          appealCourtsForCourtAPI:
                            'https://enterpriseapi.unicourt.com/masterData/court/CORTSZU6FW3DDbikGj/appealCourts',
                          container: null,
                          containerType: null,
                          courtId: 'CORTSZU6FW3DDbikGj',
                          courtLocationsForCourtAPI:
                            'https://enterpriseapi.unicourt.com/masterData/court/CORTSZU6FW3DDbikGj/courtLocations',
                          courtServiceStatusAPI: null,
                          courtSystemId: 'COSY53DJ9jCL9U4iUt',
                          courtTypeId: 'COTPm8jjc2PAydpFhq',
                          createdDate: '2022-03-28T04:57:37+00:00',
                          jurisdictionGeoForCourtAPI:
                            'https://enterpriseapi.unicourt.com/masterData/court/CORTSZU6FW3DDbikGj/jurisdictionGeo',
                          name: 'Tarrant County Justice of the Peace Court',
                          nameAka: 'Tarrant County Justice of the Peace Court of Texas',
                          object: 'Court',
                          system: 'Texas Justice of the Peace Courts',
                          type: 'State',
                        },
                        courtLocation: {
                          city: 'Mansfield',
                          courtLocationId: 'COLOLxvkKLzMxkMHeM',
                          courtServiceStatusAPI: null,
                          courtsForCourtLocationAPI:
                            'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLOLxvkKLzMxkMHeM/courts',
                          createdDate: '2022-03-28T04:57:37+00:00',
                          name: 'Mansfield Subcourthouse',
                          object: 'CourtLocation',
                          stateName: 'Texas',
                          streetAddress1: '1100 E. Broad Street',
                          streetAddress2: null,
                        },
                        filedDate: '2022-05-10T00:00:00+00:00',
                        firstFetchDate: '2022-05-11T04:10:33+00:00',
                        lastFetchDate: '2022-05-11T04:10:33+00:00',
                        lastFetchDateWithUpdates: '2022-05-11T04:10:33+00:00',
                        matchedObjectArray: [
                          {
                            highlightSnippet: '<b>CASEic46ed4faeb9b8</b>',
                            matchedObjectAPI:
                              'https://enterpriseapi.unicourt.com/case/CASEic46ed4faeb9b8',
                            matchedObjectAttribute: 'caseId',
                            matchedObjectId: 'CASEic46ed4faeb9b8',
                            matchedObjectName: 'Case',
                            object: 'MatchedObject',
                          },
                        ],
                        object: 'CaseSearchResult',
                        participantsLastFetchDate: '2022-05-11T04:10:33+00:00',
                      },
                    ],
                    nextPageAPI: null,
                    object: 'CaseSearchResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    q: 'caseNumber%3A%22JP07-22-DC00026818%22',
                    totalCount: 1,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CaseSearchResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sampleSearchInvalidInputQuery: {
                  $ref: '#/components/examples/SAMPLE_SEARCH_INVALID_INPUT_QUERY',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Error',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Case search.',
      tags: ['Case Search API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.String({ minLength: 3, maxLength: 2000 }),
          sort: Type.Optional(
            Type.Union([Type.Literal('filedDate'), Type.Literal('relevancy')], {
              examples: ['filedDate'],
              default: 'filedDate',
            }),
          ),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['desc'],
              default: 'desc',
            }),
          ),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/caseSearch/:caseSearchId',
    describeRoute({
      description:
        'Retrieve the search results corresponding to the specified caseSearchId value.\n',
      operationId: 'searchCasesById',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleSearchQuery: {
                  summary: 'sampleSearchQuery',
                  value: {
                    caseSearchId: 'CSRCU3qFUH8BjLnba5',
                    caseSearchResultArray: [
                      {
                        caseAPI: 'https://enterpriseapi.unicourt.com/case/CASEic46ed4faeb9b8',
                        caseId: 'CASEic46ed4faeb9b8',
                        caseName: 'MIDLAND CREDIT MANAGEMENT INC. vs. THOMAS HUYNH',
                        caseNumber: 'JP07-22-DC00026818',
                        caseStatus: {
                          caseClassArray: ['Civil', 'Criminal'],
                          caseStatusGroup: 'Open',
                          caseStatusGroupId: 'CSSGCYoBCJ3A8j4MX4',
                          caseStatusId: 'CSSTVnE3shD3CGtkcZ',
                          createdDate: '2022-03-28T04:58:47+00:00',
                          name: 'Open',
                          object: 'caseStatus',
                        },
                        caseType: {
                          areaOfLaw: 'Commercial and Trade',
                          areaOfLawId: 'AOFL2UxEWfVmTPMyqf',
                          caseClass: 'Civil',
                          caseClassId: 'CSCLNjbKTN7Yfo2wdb',
                          caseTypeGroup: 'Small Claims',
                          caseTypeGroupId: 'CTYG8gZ6hPRKhhYi4Y',
                          caseTypeId: 'CTYPATMYyaJekdgj2c',
                          caseTypeTag: null,
                          createdDate: '2022-03-28T04:58:28+00:00',
                          name: 'Debt Collection',
                          object: 'CaseType',
                          saliCode: 'COTL-TRNS',
                        },
                        court: {
                          additionalLevels: {
                            level1: 'Precinct 7',
                            level2: null,
                            level3: null,
                            level4: null,
                            object: 'AdditionalLevels',
                          },
                          appealCourtsForCourtAPI:
                            'https://enterpriseapi.unicourt.com/masterData/court/CORTSZU6FW3DDbikGj/appealCourts',
                          container: null,
                          containerType: null,
                          courtId: 'CORTSZU6FW3DDbikGj',
                          courtLocationsForCourtAPI:
                            'https://enterpriseapi.unicourt.com/masterData/court/CORTSZU6FW3DDbikGj/courtLocations',
                          courtServiceStatusAPI: null,
                          courtSystemId: 'COSY53DJ9jCL9U4iUt',
                          courtTypeId: 'COTPm8jjc2PAydpFhq',
                          createdDate: '2022-03-28T04:57:37+00:00',
                          jurisdictionGeoForCourtAPI:
                            'https://enterpriseapi.unicourt.com/masterData/court/CORTSZU6FW3DDbikGj/jurisdictionGeo',
                          name: 'Tarrant County Justice of the Peace Court',
                          nameAka: 'Tarrant County Justice of the Peace Court of Texas',
                          object: 'Court',
                          system: 'Texas Justice of the Peace Courts',
                          type: 'State',
                        },
                        courtLocation: {
                          city: 'Mansfield',
                          courtLocationId: 'COLOLxvkKLzMxkMHeM',
                          courtServiceStatusAPI: null,
                          courtsForCourtLocationAPI:
                            'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLOLxvkKLzMxkMHeM/courts',
                          createdDate: '2022-03-28T04:57:37+00:00',
                          name: 'Mansfield Subcourthouse',
                          object: 'CourtLocation',
                          stateName: 'Texas',
                          streetAddress1: '1100 E. Broad Street',
                          streetAddress2: null,
                        },
                        filedDate: '2022-05-10T00:00:00+00:00',
                        firstFetchDate: '2022-05-11T04:10:33+00:00',
                        lastFetchDate: '2022-05-11T04:10:33+00:00',
                        lastFetchDateWithUpdates: '2022-05-11T04:10:33+00:00',
                        matchedObjectArray: [
                          {
                            highlightSnippet: '<b>CASEic46ed4faeb9b8</b>',
                            matchedObjectAPI:
                              'https://enterpriseapi.unicourt.com/case/CASEic46ed4faeb9b8',
                            matchedObjectAttribute: 'caseId',
                            matchedObjectId: 'CASEic46ed4faeb9b8',
                            matchedObjectName: 'Case',
                            object: 'MatchedObject',
                          },
                        ],
                        object: 'CaseSearchResult',
                        participantsLastFetchDate: '2022-05-11T04:10:33+00:00',
                      },
                    ],
                    nextPageAPI: null,
                    object: 'CaseSearchResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    q: 'caseNumber%3A%22JP07-22-DC00026818%22',
                    totalCount: 1,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CaseSearchResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sampleInvalidPageNumberParam: {
                  $ref: '#/components/examples/SAMPLE_SEARCH_INVALID_PAGE_NUMBER_PARAM',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Error',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sampleNotFoundResource: {
                  value: {
                    code: 'UN404',
                    details: "caseSearchId resource you were looking for doesn't exist.",
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the resource is not found.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Case search results for a given caseSearchId.',
      tags: ['Case Search API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ caseSearchId: Type.String({ minLength: 18, maxLength: 18 }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
