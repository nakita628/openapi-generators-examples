import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CaseTrackSchema,
  CaseTrackRequestSchema,
  ExceptionSchema,
  SuccessSchema,
} from '../components'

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

export const caseTrackHandler = new Hono()
  .put(
    '/caseTrack',
    describeRoute({
      description: 'Track the specified case.',
      operationId: 'trackCase',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                CaseTrackAdded: { value: { message: 'Added Successfully.', object: 'Success' } },
                CaseTrackUpdated: {
                  value: { message: 'Updated Successfully.', object: 'Success' },
                },
              },
              schema: resolver(toStandardSchemaV1(SuccessSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sample400Callbacks: {
                  value: {
                    code: 'UN400',
                    details: 'Invalid request. Please check the `caseId`.',
                    message: 'INVALID_INPUT',
                    object: 'Exception',
                  },
                },
                sample400Callbacks1: {
                  value: {
                    code: 'UN400',
                    details: 'Please set your pacerCredential.',
                    message: 'INVALID_INPUT',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                sample403Callbacks: {
                  value: {
                    code: 'UN203',
                    details:
                      'You already have 20 Cases for tracking. Please contact support to increase this limit.',
                    message: 'LIMIT_REACHED',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Forbidden',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                Internal_Server_Error: {
                  value: {
                    code: 'UN500',
                    details: 'Something went wrong. Please retry again later.',
                    message: 'INTERNAL_SERVER_ERROR',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Add Case Track for the requested Case Id.',
      tags: ['Case Tracking API'],
    }),
    validator('json', toStandardSchemaV1(CaseTrackRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/caseTrack/:caseId',
    describeRoute({
      description: 'Retrieve case tracking information for the specified caseId value.',
      operationId: 'getCaseTrackById',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleResponse1: {
                  value: {
                    case: {
                      attorneys: {
                        attorneyArray: [
                          {
                            attorneyId: 'ATTYak359025082a6a',
                            attorneyLawFirmArray: [],
                            attorneyType: {
                              attorneyTypeId: 'ATYPRPk3LNobYmtqwF',
                              createdDate: '2022-03-28T04:59:12+00:00',
                              name: 'Attorney',
                              object: 'AttorneyType',
                            },
                            barNumber: null,
                            contact: {
                              addressArray: [],
                              emailArray: [],
                              object: 'Contact',
                              phoneNumberArray: [],
                            },
                            firstFetchDate: '2013-07-21T09:48:26+00:00',
                            firstName: 'CITY OF LOS ANGELES',
                            isVisible: false,
                            lastFetchDate: '2016-06-06T09:03:47+00:00',
                            lastName: null,
                            middleName: null,
                            name: 'CITY OF LOS ANGELES',
                            namePrefix: null,
                            nameSuffix: null,
                            object: 'Attorney',
                            partyAttorneyAssociations: {
                              nextPageAPI: null,
                              object: 'PartyAttorneyAssociations',
                              pageNumber: 1,
                              partyAttorneyAssociationArray: [
                                {
                                  attorneyId: 'ATTYak359025082a6a',
                                  isVisible: false,
                                  object: 'PartyAttorneyAssociation',
                                  partyAttorneyAssociationId: 'PATMak9c6b602c3c0a',
                                  partyId: 'PRTYakb997f5e0e0d7',
                                },
                              ],
                              totalCount: 1,
                              totalPages: 1,
                            },
                            partyRoleGroupIdArray: [],
                            partyRoleIdArray: [],
                            possibleNormAttorneyArray: [],
                            possibleNormLawFirmArray: [],
                            sourceAttorneyType: 'ATTORNEY',
                          },
                          {
                            attorneyId: 'ATTYak779eef5398c8',
                            attorneyLawFirmArray: [],
                            attorneyType: {
                              attorneyTypeId: 'ATYPRPk3LNobYmtqwF',
                              createdDate: '2022-03-28T04:59:12+00:00',
                              name: 'Attorney',
                              object: 'AttorneyType',
                            },
                            barNumber: null,
                            contact: {
                              addressArray: [],
                              emailArray: [],
                              object: 'Contact',
                              phoneNumberArray: [],
                            },
                            firstFetchDate: '2013-07-21T09:48:26+00:00',
                            firstName: 'RUTH',
                            isVisible: false,
                            lastFetchDate: '2016-06-06T09:03:47+00:00',
                            lastName: 'BIRD',
                            middleName: null,
                            name: 'BIRD, RUTH',
                            namePrefix: null,
                            nameSuffix: null,
                            object: 'Attorney',
                            partyAttorneyAssociations: {
                              nextPageAPI: null,
                              object: 'PartyAttorneyAssociations',
                              pageNumber: 1,
                              partyAttorneyAssociationArray: [
                                {
                                  attorneyId: 'ATTYak779eef5398c8',
                                  isVisible: false,
                                  object: 'PartyAttorneyAssociation',
                                  partyAttorneyAssociationId: 'PATMakffc0128c19f4',
                                  partyId: 'PRTYak21a2d603404e',
                                },
                              ],
                              totalCount: 1,
                              totalPages: 1,
                            },
                            partyRoleGroupIdArray: [],
                            partyRoleIdArray: [],
                            possibleNormAttorneyArray: [],
                            possibleNormLawFirmArray: [],
                            sourceAttorneyType: 'ATTORNEY',
                          },
                        ],
                        nextPageAPI: null,
                        object: 'Attorneys',
                        pageNumber: 1,
                        totalCount: 2,
                        totalPages: 1,
                      },
                      caseDocuments: {
                        caseDocumentArray: [],
                        nextPageAPI: null,
                        object: 'CaseDocuments',
                        pageNumber: 0,
                        totalCount: 0,
                        totalPages: 0,
                      },
                      caseId: 'CASEak99a698ea5413',
                      caseName: 'CITY OF LOS ANGELES VS BIRD, RUTH',
                      caseNumber: '13K09504',
                      caseStats: {
                        allCaseDocumentCount: 0,
                        attorneyCount: 2,
                        caseDocumentInLibraryCount: 0,
                        docketEntryCount: 10,
                        freeCaseDocumentCount: 0,
                        hearingCount: 0,
                        judgeCount: 0,
                        object: 'CaseStats',
                        paidCaseDocumentCount: 0,
                        partyCount: 2,
                        relatedCaseCount: 0,
                      },
                      caseStatus: {
                        caseClassArray: ['Civil', 'Criminal'],
                        caseStatusGroup: 'Closed',
                        caseStatusGroupId: 'CSSG6ERqyFdydo52WK',
                        caseStatusId: 'CSSTbacAYUd7MM5xUM',
                        createdDate: '2022-03-28T04:58:47+00:00',
                        name: 'Closed',
                        object: 'CaseStatus',
                      },
                      caseType: {
                        areaOfLaw: null,
                        areaOfLawId: null,
                        caseClass: 'Civil',
                        caseClassId: 'CSCLNjbKTN7Yfo2wdb',
                        caseTypeGroup: null,
                        caseTypeGroupId: null,
                        caseTypeId: 'CTYPNjbKTN7Yfo2wdb',
                        caseTypeTag: null,
                        createdDate: '2022-03-28T04:58:35+00:00',
                        name: null,
                        object: 'CaseType',
                        saliCode: null,
                      },
                      causeOfActionArray: [],
                      chargeArray: [],
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTV4vCEaKrhystBz',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/courtLocations',
                        courtServiceStatusAPI: null,
                        courtSystemId: 'COSYACHBdMewtaG5DY',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:06+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/jurisdictionGeo',
                        name: 'Los Angeles County Superior Court',
                        nameAka: 'Los Angeles County Superior Court of California',
                        object: 'Court',
                        system: 'California Superior Courts',
                        type: 'State',
                      },
                      courtLocation: {
                        city: 'Los Angeles',
                        courtLocationId: 'COLO6b82CkRqS846hx',
                        courtServiceStatusAPI: null,
                        courtsForCourtLocationAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLO6b82CkRqS846hx/courts',
                        createdDate: '2022-07-08T05:50:08+00:00',
                        name: 'Stanley Mosk Courthouse',
                        object: 'CourtLocation',
                        stateName: 'California',
                        streetAddress1: '111 North Hill Street',
                        streetAddress2: null,
                      },
                      courtServiceStatusAPI:
                        'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus/CTSSb545c31e623bad',
                      courtServiceStatusId: 'CTSSb545c31e623bad',
                      docketEntries: {
                        docketEntryArray: [
                          {
                            boundary: 'first',
                            docketBadge: 'DOCKET',
                            docketEntryDate: '2031-07-02T00:00:00-07:00',
                            docketEntryPrimaryDocuments: {
                              caseDocumentArray: [],
                              nextPageAPI: null,
                              object: 'DocketEntryPrimaryDocuments',
                              pageNumber: 0,
                              totalCount: 0,
                              totalPages: 0,
                            },
                            docketEntrySecondaryDocuments: {
                              caseDocumentArray: [],
                              nextPageAPI: null,
                              object: 'DocketEntrySecondaryDocuments',
                              pageNumber: 0,
                              totalCount: 0,
                              totalPages: 0,
                            },
                            docketNumber: null,
                            lastFetchDate: '2023-02-21T14:51:16+00:00',
                            object: 'DocketEntry',
                            referencedDocketNumberArray: [],
                            sortOrder: 9,
                            text: 'PARKING APPEAL FILED',
                            textStructured: {
                              extractedFields: null,
                              rawOrderedDataArray: [
                                { childArray: [], lbl: null, ord: 0, val: 'PARKING APPEAL FILED' },
                              ],
                            },
                          },
                          {
                            boundary: null,
                            docketBadge: 'DOCKET',
                            docketEntryDate: '2031-07-02T00:00:00-07:00',
                            docketEntryPrimaryDocuments: {
                              caseDocumentArray: [],
                              nextPageAPI: null,
                              object: 'DocketEntryPrimaryDocuments',
                              pageNumber: 0,
                              totalCount: 0,
                              totalPages: 0,
                            },
                            docketEntrySecondaryDocuments: {
                              caseDocumentArray: [],
                              nextPageAPI: null,
                              object: 'DocketEntrySecondaryDocuments',
                              pageNumber: 0,
                              totalCount: 0,
                              totalPages: 0,
                            },
                            docketNumber: null,
                            lastFetchDate: '2023-02-21T14:51:16+00:00',
                            object: 'DocketEntry',
                            referencedDocketNumberArray: [],
                            sortOrder: 8,
                            text: 'APPEAL FROM ADMINISTRATIVE DECISION',
                            textStructured: {
                              extractedFields: null,
                              rawOrderedDataArray: [
                                {
                                  childArray: [],
                                  lbl: null,
                                  ord: 0,
                                  val: 'APPEAL FROM ADMINISTRATIVE DECISION',
                                },
                              ],
                            },
                          },
                          {
                            boundary: null,
                            docketBadge: 'DOCKET',
                            docketEntryDate: '2013-08-29T00:00:00-07:00',
                            docketEntryPrimaryDocuments: {
                              caseDocumentArray: [],
                              nextPageAPI: null,
                              object: 'DocketEntryPrimaryDocuments',
                              pageNumber: 0,
                              totalCount: 0,
                              totalPages: 0,
                            },
                            docketEntrySecondaryDocuments: {
                              caseDocumentArray: [],
                              nextPageAPI: null,
                              object: 'DocketEntrySecondaryDocuments',
                              pageNumber: 0,
                              totalCount: 0,
                              totalPages: 0,
                            },
                            docketNumber: null,
                            lastFetchDate: '2023-02-21T14:51:16+00:00',
                            object: 'DocketEntry',
                            referencedDocketNumberArray: [],
                            sortOrder: 7,
                            text: 'NOTICE OF DECISION-ADMINISTRATIVE APPEAL NOTICE OF DECISION-ADMINISTRATIVE APPEAL AFFIRMED.',
                            textStructured: {
                              extractedFields: null,
                              rawOrderedDataArray: [
                                {
                                  childArray: [],
                                  lbl: null,
                                  ord: 0,
                                  val: 'NOTICE OF DECISION-ADMINISTRATIVE APPEAL NOTICE OF DECISION-ADMINISTRATIVE APPEAL AFFIRMED.',
                                },
                              ],
                            },
                          },
                          {
                            boundary: null,
                            docketBadge: 'DOCKET',
                            docketEntryDate: '2013-08-12T00:00:00-07:00',
                            docketEntryPrimaryDocuments: {
                              caseDocumentArray: [],
                              nextPageAPI: null,
                              object: 'DocketEntryPrimaryDocuments',
                              pageNumber: 0,
                              totalCount: 0,
                              totalPages: 0,
                            },
                            docketEntrySecondaryDocuments: {
                              caseDocumentArray: [],
                              nextPageAPI: null,
                              object: 'DocketEntrySecondaryDocuments',
                              pageNumber: 0,
                              totalCount: 0,
                              totalPages: 0,
                            },
                            docketNumber: null,
                            lastFetchDate: '2023-02-21T14:51:16+00:00',
                            object: 'DocketEntry',
                            referencedDocketNumberArray: [],
                            sortOrder: 6,
                            text: 'NOTICE OF RESCHEDULED TRIAL TIME TO 8:30 A.M. FILED AND MAILED',
                            textStructured: {
                              extractedFields: null,
                              rawOrderedDataArray: [
                                {
                                  childArray: [],
                                  lbl: null,
                                  ord: 0,
                                  val: 'NOTICE OF RESCHEDULED TRIAL TIME TO 8:30 A.M. FILED AND MAILED',
                                },
                              ],
                            },
                          },
                          {
                            boundary: null,
                            docketBadge: 'DOCKET',
                            docketEntryDate: '2013-07-17T00:00:00-07:00',
                            docketEntryPrimaryDocuments: {
                              caseDocumentArray: [],
                              nextPageAPI: null,
                              object: 'DocketEntryPrimaryDocuments',
                              pageNumber: 0,
                              totalCount: 0,
                              totalPages: 0,
                            },
                            docketEntrySecondaryDocuments: {
                              caseDocumentArray: [],
                              nextPageAPI: null,
                              object: 'DocketEntrySecondaryDocuments',
                              pageNumber: 0,
                              totalCount: 0,
                              totalPages: 0,
                            },
                            docketNumber: null,
                            lastFetchDate: '2023-02-21T14:51:16+00:00',
                            object: 'DocketEntry',
                            referencedDocketNumberArray: [],
                            sortOrder: 5,
                            text: 'HEARING DATE SET FOR 08/29/13, 01:30 PM, DEPT 77',
                            textStructured: {
                              extractedFields: null,
                              rawOrderedDataArray: [
                                {
                                  childArray: [],
                                  lbl: null,
                                  ord: 0,
                                  val: 'HEARING DATE SET FOR 08/29/13, 01:30 PM, DEPT 77',
                                },
                              ],
                            },
                          },
                          {
                            boundary: null,
                            docketBadge: 'DOCKET',
                            docketEntryDate: '2013-07-17T00:00:00-07:00',
                            docketEntryPrimaryDocuments: {
                              caseDocumentArray: [],
                              nextPageAPI: null,
                              object: 'DocketEntryPrimaryDocuments',
                              pageNumber: 0,
                              totalCount: 0,
                              totalPages: 0,
                            },
                            docketEntrySecondaryDocuments: {
                              caseDocumentArray: [],
                              nextPageAPI: null,
                              object: 'DocketEntrySecondaryDocuments',
                              pageNumber: 0,
                              totalCount: 0,
                              totalPages: 0,
                            },
                            docketNumber: null,
                            lastFetchDate: '2023-02-21T14:51:16+00:00',
                            object: 'DocketEntry',
                            referencedDocketNumberArray: [],
                            sortOrder: 4,
                            text: "CLERK'S CERTIFICATE OF SERVICE MAILED-REQUEST FOR ADMINISTRATIVE FILE",
                            textStructured: {
                              extractedFields: null,
                              rawOrderedDataArray: [
                                {
                                  childArray: [],
                                  lbl: null,
                                  ord: 0,
                                  val: "CLERK'S CERTIFICATE OF SERVICE MAILED-REQUEST FOR ADMINISTRATIVE FILE",
                                },
                              ],
                            },
                          },
                          {
                            boundary: null,
                            docketBadge: 'DOCKET',
                            docketEntryDate: '2013-07-02T00:00:00-07:00',
                            docketEntryPrimaryDocuments: {
                              caseDocumentArray: [],
                              nextPageAPI: null,
                              object: 'DocketEntryPrimaryDocuments',
                              pageNumber: 0,
                              totalCount: 0,
                              totalPages: 0,
                            },
                            docketEntrySecondaryDocuments: {
                              caseDocumentArray: [],
                              nextPageAPI: null,
                              object: 'DocketEntrySecondaryDocuments',
                              pageNumber: 0,
                              totalCount: 0,
                              totalPages: 0,
                            },
                            docketNumber: null,
                            lastFetchDate: '2023-02-21T14:51:16+00:00',
                            object: 'DocketEntry',
                            referencedDocketNumberArray: [],
                            sortOrder: 3,
                            text: 'PROOF OF SERVICE /NOTICE OF APPEAL-PARKING FILED',
                            textStructured: {
                              extractedFields: null,
                              rawOrderedDataArray: [
                                {
                                  childArray: [],
                                  lbl: null,
                                  ord: 0,
                                  val: 'PROOF OF SERVICE /NOTICE OF APPEAL-PARKING FILED',
                                },
                              ],
                            },
                          },
                          {
                            boundary: null,
                            docketBadge: 'DOCKET',
                            docketEntryDate: '2013-07-02T00:00:00-07:00',
                            docketEntryPrimaryDocuments: {
                              caseDocumentArray: [],
                              nextPageAPI: null,
                              object: 'DocketEntryPrimaryDocuments',
                              pageNumber: 0,
                              totalCount: 0,
                              totalPages: 0,
                            },
                            docketEntrySecondaryDocuments: {
                              caseDocumentArray: [],
                              nextPageAPI: null,
                              object: 'DocketEntrySecondaryDocuments',
                              pageNumber: 0,
                              totalCount: 0,
                              totalPages: 0,
                            },
                            docketNumber: null,
                            lastFetchDate: '2023-02-21T14:51:16+00:00',
                            object: 'DocketEntry',
                            referencedDocketNumberArray: [],
                            sortOrder: 2,
                            text: 'FEE WAIVER FILED -CASE FILING FEE.',
                            textStructured: {
                              extractedFields: null,
                              rawOrderedDataArray: [
                                {
                                  childArray: [],
                                  lbl: null,
                                  ord: 0,
                                  val: 'FEE WAIVER FILED -CASE FILING FEE.',
                                },
                              ],
                            },
                          },
                          {
                            boundary: null,
                            docketBadge: 'DOCKET',
                            docketEntryDate: '2013-07-02T00:00:00-07:00',
                            docketEntryPrimaryDocuments: {
                              caseDocumentArray: [],
                              nextPageAPI: null,
                              object: 'DocketEntryPrimaryDocuments',
                              pageNumber: 0,
                              totalCount: 0,
                              totalPages: 0,
                            },
                            docketEntrySecondaryDocuments: {
                              caseDocumentArray: [],
                              nextPageAPI: null,
                              object: 'DocketEntrySecondaryDocuments',
                              pageNumber: 0,
                              totalCount: 0,
                              totalPages: 0,
                            },
                            docketNumber: null,
                            lastFetchDate: '2023-02-21T14:51:16+00:00',
                            object: 'DocketEntry',
                            referencedDocketNumberArray: [],
                            sortOrder: 1,
                            text: 'APPELLANT/RESPONDENT ADDRESS',
                            textStructured: {
                              extractedFields: null,
                              rawOrderedDataArray: [
                                {
                                  childArray: [],
                                  lbl: null,
                                  ord: 0,
                                  val: 'APPELLANT/RESPONDENT ADDRESS',
                                },
                              ],
                            },
                          },
                          {
                            boundary: 'last',
                            docketBadge: 'DOCKET',
                            docketEntryDate: '2013-07-02T00:00:00-07:00',
                            docketEntryPrimaryDocuments: {
                              caseDocumentArray: [],
                              nextPageAPI: null,
                              object: 'DocketEntryPrimaryDocuments',
                              pageNumber: 0,
                              totalCount: 0,
                              totalPages: 0,
                            },
                            docketEntrySecondaryDocuments: {
                              caseDocumentArray: [],
                              nextPageAPI: null,
                              object: 'DocketEntrySecondaryDocuments',
                              pageNumber: 0,
                              totalCount: 0,
                              totalPages: 0,
                            },
                            docketNumber: null,
                            lastFetchDate: '2023-02-21T14:51:16+00:00',
                            object: 'DocketEntry',
                            referencedDocketNumberArray: [],
                            sortOrder: 0,
                            text: 'PARKING CITATION NO 4206272685 PARKING CITATION NO 4206272685',
                            textStructured: {
                              extractedFields: null,
                              rawOrderedDataArray: [
                                {
                                  childArray: [],
                                  lbl: null,
                                  ord: 0,
                                  val: 'PARKING CITATION NO 4206272685 PARKING CITATION NO 4206272685',
                                },
                              ],
                            },
                          },
                        ],
                        nextPageAPI: null,
                        object: 'DocketEntries',
                        pageNumber: 1,
                        totalCount: 10,
                        totalPages: 1,
                      },
                      exportAPI: 'https://enterpriseapi.unicourt.com/caseExport/CASEak99a698ea5413',
                      filedDate: '2031-07-02T00:00:00+00:00',
                      firstFetchDate: '2013-07-21T09:48:26+00:00',
                      hasDocumentsWithPreview: false,
                      hasOnlyMetaInfo: false,
                      hearings: {
                        hearingArray: [],
                        nextPageAPI: null,
                        object: 'Hearings',
                        pageNumber: 0,
                        totalCount: 0,
                        totalPages: 0,
                      },
                      judges: {
                        judgeArray: [],
                        nextPageAPI: null,
                        object: 'Judges',
                        pageNumber: 0,
                        totalCount: 0,
                        totalPages: 0,
                      },
                      lastFetchDate: '2023-02-21T14:51:13+00:00',
                      lastFetchDateWithUpdates: '2020-01-13T17:56:37+00:00',
                      object: 'Case',
                      participantsLastFetchDate: '2023-02-21T14:51:13+00:00',
                      parties: {
                        nextPageAPI: null,
                        object: 'Parties',
                        pageNumber: 1,
                        partyArray: [
                          {
                            attorneyRepresentationType: {
                              attorneyRepresentationTypeId: 'ATRP2jCCwDRNaP97DX',
                              createdDate: '2022-03-28T04:59:20+00:00',
                              name: 'Unrepresented',
                              object: 'AttorneyRepresentationType',
                            },
                            contact: {
                              addressArray: [],
                              emailArray: [],
                              object: 'Contact',
                              phoneNumberArray: [],
                            },
                            firstFetchDate: '2013-07-21T09:48:26+00:00',
                            firstName: 'RUTH',
                            isVisible: true,
                            lastFetchDate: '2023-02-21T14:51:13+00:00',
                            lastName: 'BIRD',
                            middleName: null,
                            name: 'BIRD RUTH',
                            namePrefix: null,
                            nameSuffix: null,
                            object: 'Party',
                            partyAttorneyAssociations: {
                              nextPageAPI: null,
                              object: 'PartyAttorneyAssociations',
                              pageNumber: 1,
                              partyAttorneyAssociationArray: [
                                {
                                  attorneyId: 'ATTYak779eef5398c8',
                                  isVisible: false,
                                  object: 'PartyAttorneyAssociation',
                                  partyAttorneyAssociationId: 'PATMakffc0128c19f4',
                                  partyId: 'PRTYak21a2d603404e',
                                },
                              ],
                              totalCount: 1,
                              totalPages: 1,
                            },
                            partyClassificationType: 'INDIVIDUAL',
                            partyId: 'PRTYak21a2d603404e',
                            partyRole: {
                              createdDate: '2022-05-27T00:50:33+00:00',
                              description: null,
                              name: 'Defendant',
                              object: 'PartyRole',
                              partyRoleGroup: 'Party Defensive',
                              partyRoleGroupId: 'PTYG73uQdgJdpA3ebc',
                              partyRoleId: 'PTYRKo8tkTBFvJdCQp',
                            },
                            possibleNormPartyArray: [],
                            sourcePartyRole: 'DEFENDANT',
                          },
                          {
                            attorneyRepresentationType: {
                              attorneyRepresentationTypeId: 'ATRP2jCCwDRNaP97DX',
                              createdDate: '2022-03-28T04:59:20+00:00',
                              name: 'Unrepresented',
                              object: 'AttorneyRepresentationType',
                            },
                            contact: {
                              addressArray: [],
                              emailArray: [],
                              object: 'Contact',
                              phoneNumberArray: [],
                            },
                            firstFetchDate: '2013-07-21T09:48:26+00:00',
                            firstName: 'CITY OF LOS ANGELES',
                            isVisible: true,
                            lastFetchDate: '2023-02-21T14:51:13+00:00',
                            lastName: null,
                            middleName: null,
                            name: 'CITY OF LOS ANGELES',
                            namePrefix: null,
                            nameSuffix: null,
                            object: 'Party',
                            partyAttorneyAssociations: {
                              nextPageAPI: null,
                              object: 'PartyAttorneyAssociations',
                              pageNumber: 1,
                              partyAttorneyAssociationArray: [
                                {
                                  attorneyId: 'ATTYak359025082a6a',
                                  isVisible: false,
                                  object: 'PartyAttorneyAssociation',
                                  partyAttorneyAssociationId: 'PATMak9c6b602c3c0a',
                                  partyId: 'PRTYakb997f5e0e0d7',
                                },
                              ],
                              totalCount: 1,
                              totalPages: 1,
                            },
                            partyClassificationType: 'OTHER',
                            partyId: 'PRTYakb997f5e0e0d7',
                            partyRole: {
                              createdDate: '2022-05-27T00:50:33+00:00',
                              description: null,
                              name: 'Plaintiff',
                              object: 'PartyRole',
                              partyRoleGroup: 'Party Offensive',
                              partyRoleGroupId: 'PTYGBnjxbx6tKNfVEP',
                              partyRoleId: 'PTYRiP8nMgPxBsPc5i',
                            },
                            possibleNormPartyArray: [],
                            sourcePartyRole: 'PLAINTIFF',
                          },
                        ],
                        totalCount: 2,
                        totalPages: 1,
                      },
                      relatedCases: {
                        nextPageAPI: null,
                        object: 'RelatedCases',
                        pageNumber: 0,
                        relatedCaseArray: [],
                        totalCount: 0,
                        totalPages: 0,
                      },
                      sourceCaseData: {
                        natureOfSuitArray: [],
                        object: 'SourceCaseData',
                        sourceCaseStatus: 'DISPOSED',
                        sourceCaseType: 'CIVIL',
                        sourceCauseOfActionArray: [],
                        sourceChargeArray: [],
                        sourceCourt: 'STANLEY MOSK COURTHOUSE',
                        sourcePageData: [],
                      },
                      sourceDataStatus: null,
                      url: null,
                    },
                    caseAPI: 'https://enterpriseapi.unicourt.com/case/CASEak99a698ea5413',
                    caseId: 'CASEak99a698ea5413',
                    lastFetchDate: '2023-02-21T14:51:13+00:00',
                    lastFetchDateWithUpdates: '2020-01-13T17:56:37+00:00',
                    lastTrackedDetails: {
                      lastTrackDate: '2023-02-21T11:00:06+00:00',
                      lastTrackException: null,
                      object: 'LastTrackedDetails',
                      pacerOptions: null,
                    },
                    object: 'CaseTrack',
                    pacerOptions: null,
                    schedule: { days: [], object: 'Schedule', type: 'daily' },
                  },
                },
                sampleResponse2: {
                  value: {
                    case: null,
                    caseAPI: 'https://enterpriseapi.unicourt.com/case/CASEby1cc50c251820',
                    caseId: 'CASEby1cc50c251820',
                    lastFetchDate: null,
                    lastFetchDateWithUpdates: null,
                    lastTrackedDetails: {
                      lastTrackDate: '2023-01-23T11:07:16+00:00',
                      lastTrackException: {
                        code: 'UN101',
                        details: 'The Case is no longer available in the Court',
                        message: 'NO_LONGER_AVAILABLE_IN_COURT',
                        object: 'Exception',
                      },
                      object: 'LastTrackedDetails',
                      pacerOptions: null,
                    },
                    object: 'CaseTrack',
                    pacerOptions: null,
                    schedule: { days: [], object: 'Schedule', type: 'daily' },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CaseTrackSchema)),
            },
          },
          description: 'OK',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sample404Response: {
                  value: {
                    code: 'UN404',
                    details: 'Invalid request. Please check the `caseId`.',
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Not Found',
        },
        '451': {
          content: {
            'application/json': {
              examples: {
                sample451Response: {
                  value: {
                    case: null,
                    caseAPI: 'https://enterpriseapi.unicourt.com/case/CASEhq2c3224900a48',
                    caseId: 'CASEhzcde7525188dd',
                    lastFetchDate: null,
                    lastFetchDateWithUpdates: null,
                    lastTrackedDetails: {
                      lastTrackDate: '2022-07-05T11:04:18+00:00',
                      lastTrackException: {
                        code: 'UN100',
                        details: 'This Case is no longer available as it is Sealed from the Court.',
                        message: 'SEALED',
                        object: 'Exception',
                      },
                      object: 'LastTrackedDetails',
                      pacerOptions: null,
                    },
                    object: 'CaseTrack',
                    pacerOptions: null,
                    schedule: { days: [], object: 'Schedule', type: 'daily' },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CaseTrackSchema)),
            },
          },
          description: 'Sealed Case',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                Internal_Server_Error: {
                  value: {
                    code: 'UN500',
                    details: 'Something went wrong. Please retry again later.',
                    message: 'INTERNAL_SERVER_ERROR',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get Case Track for a requested Case Id.',
      tags: ['Case Tracking API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ caseId: Type.String({ minLength: 18, maxLength: 18 }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/caseTrack/:caseId',
    describeRoute({
      description: 'Remove Case Track for a specific Case Id.',
      operationId: 'removeCaseTrackById',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleCallbacks: {
                  value: {
                    message:
                      "The tracker for your case has been deactivated. You'll receive no more updates to this case from here onwards.",
                    object: 'Success',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(SuccessSchema)),
            },
          },
          description: 'OK',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sample404Callbacks: {
                  value: {
                    code: 'UN404',
                    details: 'Invalid request. Please check the `caseId`.',
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                Internal_Server_Error: {
                  value: {
                    code: 'UN500',
                    details: 'Something went wrong. Please retry again later.',
                    message: 'INTERNAL_SERVER_ERROR',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Remove Case Track for a specific Case Id.',
      tags: ['Case Tracking API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ caseId: Type.String({ minLength: 18, maxLength: 18 }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
