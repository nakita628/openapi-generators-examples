import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  AssociatedNormAttorneyResponseSchema,
  AssociatedNormJudgeResponseSchema,
  AssociatedNormPartyResponseSchema,
  CaseCountAnalyticsByNormLawFirmResponseSchema,
  ExceptionSchema,
  NormLawFirmSchema,
} from '../components'

export const normLawFirmHandler = new Hono()
  .get(
    '/normLawFirm/:normLawFirmId',
    describeRoute({
      description: 'The Law Firm API allows you to look up Law Firms by normLawFirmId.\n',
      operationId: 'getNormLawFirmById',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleAnalyticsQuery: {
                  value: {
                    caseAnalyticsAPI: {
                      caseCountAnalyticsByAreaOfLawAPI:
                        'https://enterpriseapi.unicourt.com/caseCountAnalyticsByAreaOfLaw?q=normLawFirmId:NORGrPmQyLdx9NGHcT&pageNumber=1',
                      caseCountAnalyticsByCaseClassAPI:
                        'https://enterpriseapi.unicourt.com/caseCountAnalyticsByCaseClass?q=normLawFirmId:NORGrPmQyLdx9NGHcT&pageNumber=1',
                      caseCountAnalyticsByCaseTypeAPI:
                        'https://enterpriseapi.unicourt.com/caseCountAnalyticsByCaseType?q=normLawFirmId:NORGrPmQyLdx9NGHcT&pageNumber=1',
                      caseCountAnalyticsByCaseTypeGroupAPI:
                        'https://enterpriseapi.unicourt.com/caseCountAnalyticsByCaseTypeGroup?q=normLawFirmId:NORGrPmQyLdx9NGHcT&pageNumber=1',
                      caseCountAnalyticsByCourtAPI:
                        'https://enterpriseapi.unicourt.com/caseCountAnalyticsByCourt?q=normLawFirmId:NORGrPmQyLdx9NGHcT&pageNumber=1',
                      caseCountAnalyticsByCourtLocationAPI:
                        'https://enterpriseapi.unicourt.com/caseCountAnalyticsByCourtLocation?q=normLawFirmId:NORGrPmQyLdx9NGHcT&pageNumber=1',
                      caseCountAnalyticsByCourtSystemAPI:
                        'https://enterpriseapi.unicourt.com/caseCountAnalyticsByCourtSystem?q=normLawFirmId:NORGrPmQyLdx9NGHcT&pageNumber=1',
                      caseCountAnalyticsByCourtTypeAPI:
                        'https://enterpriseapi.unicourt.com/caseCountAnalyticsByCourtType?q=normLawFirmId:NORGrPmQyLdx9NGHcT&pageNumber=1',
                      caseCountAnalyticsByJurisdictionGeoAPI:
                        'https://enterpriseapi.unicourt.com/caseCountAnalyticsByJurisdictionGeo?q=normLawFirmId:NORGrPmQyLdx9NGHcT&pageNumber=1',
                      caseCountAnalyticsByPartyRoleAPI: null,
                      caseCountAnalyticsByPartyRoleGroupAPI: null,
                      object: 'CaseAnalyticsAPI',
                      totalCases: 0,
                    },
                    caseSearchAPI:
                      'https://enterpriseapi.unicourt.com/caseSearch/CSRCBD7f7QH8L4BbsA',
                    lawFirmAnalyticsAPI: {
                      associatedNormAttorneyAPI:
                        'https://enterpriseapi.unicourt.com/normLawFirm/NORGrPmQyLdx9NGHcT/associatedNormAttorneys?pageNumber=1',
                      associatedNormJudgeAPI:
                        'https://enterpriseapi.unicourt.com/normLawFirm/NORGrPmQyLdx9NGHcT/associatedNormJudges?pageNumber=1',
                      associatedNormPartiesAPI:
                        'https://enterpriseapi.unicourt.com/normLawFirm/NORGrPmQyLdx9NGHcT/associatedNormParties?pageNumber=1',
                      caseCountAnalyticsByOpposingNormAttorneyAPI: null,
                      caseCountAnalyticsByOpposingNormLawFirmAPI:
                        'https://enterpriseapi.unicourt.com/normLawFirm/NORGrPmQyLdx9NGHcT/caseCountAnalyticsByOpposingNormLawFirm?pageNumber=1',
                      caseCountAnalyticsByOpposingNormPartyAPI: null,
                      normLawFirmAPI:
                        'https://enterpriseapi.unicourt.com/normLawFirm/NORGrPmQyLdx9NGHcT',
                      object: 'LawFirmAnalyticsAPI',
                    },
                    name: 'PORTFOLIO RECOVERY ASSOCIATES, L.L.C.',
                    normLawFirmId: 'NORGrPmQyLdx9NGHcT',
                    normOrganizationData: {
                      cik: null,
                      isInvolvedInLitigation: false,
                      lei: null,
                      naics: null,
                      naicsDescription: null,
                      name: 'PORTFOLIO RECOVERY ASSOCIATES, LLC',
                      normCorporateGroupArray: [],
                      normOrganizationId: 'NORGrPmQyLdx9NGHcT',
                      normPartyAPI:
                        'https://enterpriseapi.unicourt.com/normParty/NORGrPmQyLdx9NGHcT',
                      object: 'NormOrganization',
                      organizationType: 'Business',
                      sic: null,
                      sicDescription: null,
                      sosDataArray: [
                        {
                          associatedSoSPersonArray: [
                            {
                              contact: {
                                addressArray: [
                                  {
                                    city: 'NORFOLK',
                                    countryCode: 'USA',
                                    countryName: 'UNITED STATES OF AMERICA',
                                    firstFetchDate: '2019-09-27T13:13:35+00:00',
                                    isVisible: true,
                                    lastFetchDate: '2019-09-27T16:44:26+00:00',
                                    latitude: null,
                                    longitude: null,
                                    object: 'Address',
                                    stateCode: 'VA',
                                    stateName: 'VIRGINIA',
                                    streetAddress1: '120 CORPORATE BOULEVARD',
                                    streetAddress2: null,
                                    zip: '23502',
                                    zip4: null,
                                  },
                                ],
                                emailArray: [],
                                object: 'Contact',
                                phoneNumberArray: [],
                              },
                              entityName: 'PRA GROUP, INC.',
                              entityType: 'Partner',
                              object: 'AssociatedSoSPerson',
                            },
                            {
                              contact: {
                                addressArray: [
                                  {
                                    city: 'NORFOLK',
                                    countryCode: 'USA',
                                    countryName: 'UNITED STATES OF AMERICA',
                                    firstFetchDate: '2019-01-11T15:34:17+00:00',
                                    isVisible: false,
                                    lastFetchDate: '2019-01-11T15:34:17+00:00',
                                    latitude: null,
                                    longitude: null,
                                    object: 'Address',
                                    stateCode: 'VA',
                                    stateName: 'VIRGINIA',
                                    streetAddress1: '140 CORPORATE BLVD',
                                    streetAddress2: null,
                                    zip: '23502',
                                    zip4: null,
                                  },
                                ],
                                emailArray: [],
                                object: 'Contact',
                                phoneNumberArray: [],
                              },
                              entityName: 'JUDITH SCOTT',
                              entityType: 'Partner',
                              object: 'AssociatedSoSPerson',
                            },
                            {
                              contact: {
                                addressArray: [
                                  {
                                    city: null,
                                    countryCode: null,
                                    countryName: 'OUTSIDE US',
                                    firstFetchDate: '2019-01-11T15:34:17+00:00',
                                    isVisible: true,
                                    lastFetchDate: '2019-09-27T16:44:26+00:00',
                                    latitude: null,
                                    longitude: null,
                                    object: 'Address',
                                    stateCode: null,
                                    stateName: 'UNKNOWN',
                                    streetAddress1:
                                      'AS CSC - LAWYERS INCORPORATING SERVICE (C1592199)',
                                    streetAddress2: null,
                                    zip: null,
                                    zip4: null,
                                  },
                                ],
                                emailArray: [],
                                object: 'Contact',
                                phoneNumberArray: [],
                              },
                              entityName:
                                'CORPORATION SERVICE COMPANY WHICH WILL DO BUSINESS IN CALIFORNIA',
                              entityType: 'Agent',
                              object: 'AssociatedSoSPerson',
                            },
                          ],
                          contact: {
                            addressArray: [
                              {
                                city: 'NORFOLK',
                                countryCode: 'USA',
                                countryName: 'UNITED STATES OF AMERICA',
                                firstFetchDate: '2019-01-11T15:34:17+00:00',
                                isVisible: false,
                                lastFetchDate: '2019-01-11T15:34:17+00:00',
                                latitude: null,
                                longitude: null,
                                object: 'Address',
                                stateCode: 'VA',
                                stateName: 'VIRGINIA',
                                streetAddress1: '140 CORPORATE BLVD',
                                streetAddress2: null,
                                zip: '23502',
                                zip4: null,
                              },
                              {
                                city: 'NORFOLK',
                                countryCode: 'USA',
                                countryName: 'UNITED STATES OF AMERICA',
                                firstFetchDate: '2019-09-27T13:13:35+00:00',
                                isVisible: true,
                                lastFetchDate: '2019-09-27T16:44:26+00:00',
                                latitude: null,
                                longitude: null,
                                object: 'Address',
                                stateCode: 'VA',
                                stateName: 'VIRGINIA',
                                streetAddress1: '130 CORPORATE BLVD',
                                streetAddress2: null,
                                zip: '23502',
                                zip4: null,
                              },
                            ],
                            emailArray: [],
                            object: 'Contact',
                            phoneNumberArray: [],
                          },
                          domesticRegistration: true,
                          fein: null,
                          firstFetchDate: '2019-01-11T15:34:17+00:00',
                          inactivationDate: null,
                          isActive: true,
                          lastFetchDate: '2019-09-27T16:44:26+00:00',
                          lastFetchDateWithUpdates: '2019-09-27T16:44:26+00:00',
                          nameChangesArray: [],
                          object: 'SOSData',
                          registeredDate: '2004-03-17T00:00:00+00:00',
                          sosAssociatedNormOrganizationArray: [],
                          sosNumber: '200413310140',
                          stateCode: 'CA',
                          status: 'Active',
                        },
                      ],
                      tickerArray: [],
                    },
                    object: 'NormLawFirm',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(NormLawFirmSchema)),
            },
          },
          description: 'OK',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sample404AnalyticsQuery: {
                  value: {
                    code: 'UN404',
                    details: 'Normalised LawFirm Not Found',
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    code: 'UN500',
                    details: 'Has encountered a situation which needs to be handled.',
                    message: 'INTERNAL_SERVER_ERROR',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Norm LawFirm Details.',
      tags: ['Law Firm Analytics API'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          normLawFirmId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/normLawFirm/:normLawFirmId/associatedNormAttorneys',
    describeRoute({
      description:
        'Returns a list of Attorneys associated to a Law Firm.\n## Terms and Connectors\n| Connector | Schema   | Description  | Example |\n| ------| ------| ------|------|\n| **AND** ||Find analytics containing all connected terms. The word AND does not have to be capitalized.|**courtId:"CORTV4vCEaKrhystBz" AND courtLocationId:"COLO6b82CkRqS846hx"**|\n| **IN()** || Allows you to specify multiple values, for a limit of up to 10.| **courtId IN ("CORTKQiA4LJuv54tEj","CORTV4vCEaKrhystBz")**|\n| **courtId** | Multiple Ids Allowed  |Find Analytics for a particular Court Object. | **courtId:"CORTV4vCEaKrhystBz"** |\n| **courtSystemId** | Multiple Ids Allowed  |Find Analytics for a particular Court System Object. | **courtSystemId:"COSYACHBdMewtaG5DY"** |\n| **courtTypeId** | Multiple Ids Allowed  |Find Analytics for a particular Court Type Object. | **courtTypeId:"COTPm8jjc2PAydpFhq"** |\n| **courtLocationId** | Multiple Ids Allowed  |Find Analytics for a particular Court Location Object. | **courtLocationId:"COLO6b82CkRqS846hx"** |\n| **caseTypeId**  | Multiple Ids Allowed |Find Analytics for a particular Case Type Object. | **caseTypeId:"CTYPATMYyaJekdgj2c"** |\n| **caseTypeGroupId** | Multiple Ids Allowed  |Find Analytics for a particular Case Type Group Object. | **caseTypeGroupId:"CTYG8gZ6hPRKhhYi4Y"** |\n| **areaOfLawId** | Multiple Ids Allowed  |Find Analytics for a particular Area Of Law Object. | **areaOfLawId:"AOFL2UxEWfVmTPMyqf"** |\n| **caseClassId** | Multiple Ids Allowed  |Find Analytics for a particular Case Class Category Object. | **caseClassId:"CSCLNjbKTN7Yfo2wdb"** |\n| **partyRoleId** | Multiple Ids Allowed  |Find Analytics for a particular Party Type Object. | **partyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **partyRoleGroupId** | Multiple Ids Allowed  |Find Analytics for a particular Party Type Group Object. | **partyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **attorneyPartyRoleId** | Multiple Ids Allowed  |Find Analytics for a particular Attorney Party Type Object. | **attorneyPartyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **attorneyPartyRoleGroupId** | Multiple Ids Allowed  |Find Analytics for a particular Attorney Party Type Group Object. | **attorneyPartyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **caseFiledDate**  | Single Allowed |Find Analytics within a particular date range. | **caseFiledDate:[2018-05-08T00:00:00+00:00TO2019-05-08T00:00:00+00:00]** |\n| **JurisdictionGeo**  | Multiple Ids Allowed |Find Analytics within a particular Jurisdiction Geo. | **(JurisdictionGeo:(state:"California"))** |\n| **confidenceScore** | Single Allowed |Find Analytics for a given ConfidenceScore  | **confidenceScore>=0.5** |\n| **bestMatch** | Single Allowed |True if the normEntity has the highest Confidence Score of all possible normEntities | **bestMatch:true** |\n<br>        \n## Example Query\nQuery to get all attorneys associated with LawFirm with norm id NORGrPmQyLdx9NGHcT of all cases with case type id CTYPATMYyaJekdgj2c and  case filed date between Jan 1st, 2017 to Nov 30th,2021<br>\nq=caseTypeId:"CTYPATMYyaJekdgj2c" AND caseFiledDate:[2017-01-01T00:00:00+00:00TO2021-11-30T00:00:00+00:00]\n<br><br>\n',
      operationId: 'getNormAttorneysAssociatedWithNormLawFirm',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleAnalyticsQuery: {
                  value: {
                    associatedNormAttorneyArray: [
                      {
                        caseCount: 11235,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCNyrWeuJGxkgZck',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-04T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-29T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'JORDAN',
                        lastName: 'COOK',
                        middleName: 'DAVID',
                        name: 'JORDAN DAVID COOK',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYp7kmEQtt8jQ3eQ',
                        normAttorneyId: 'NATYp7kmEQtt8jQ3eQ',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '179720',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 7604,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRChqod8NZtKKfPYe',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-03T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-30T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'KRISTEN',
                        lastName: 'BRINKERHOFF',
                        middleName: 'LEIGH',
                        name: 'KRISTEN LEIGH BRINKERHOFF',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYtRqoeWfiMruLZ8',
                        normAttorneyId: 'NATYtRqoeWfiMruLZ8',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '263579',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 6258,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCCSzaGcduCWMVUc',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-04T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-30T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'EMILY',
                        lastName: 'PIERCE',
                        middleName: 'DEHAAS',
                        name: 'EMILY DEHAAS PIERCE',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYpP5gnspbT4gEsr',
                        normAttorneyId: 'NATYpP5gnspbT4gEsr',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '240084',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                          {
                            barNumber: '48624',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'WA',
                          },
                          {
                            barNumber: '51005',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CO',
                          },
                        ],
                      },
                      {
                        caseCount: 4605,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC7vCJuaCcz4KRK5',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-04T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-29T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'LORI',
                        lastName: 'WILLIAMS',
                        middleName: 'NICOLE',
                        name: 'LORI NICOLE WILLIAMS',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYqfApDiEZvDwsxa',
                        normAttorneyId: 'NATYqfApDiEZvDwsxa',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '242985',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 4274,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCd3HAjD7PErJRCa',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-04T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-22T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'JORDAN',
                        lastName: 'COOK',
                        middleName: 'DAVISSON',
                        name: 'JORDAN DAVISSON COOK',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYAiS8ujd78L2xyJ',
                        normAttorneyId: 'NATYAiS8ujd78L2xyJ',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '293394',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCGML2dU34zv5ii7',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-07-15T00:00:00+00:00',
                          lastCaseFiledDate: '2020-07-15T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'SAMANTHA',
                        lastName: 'LOPEZ',
                        middleName: 'MARCELA',
                        name: 'SAMANTHA MARCELA LOPEZ',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATY4ksEuzytnHon6u',
                        normAttorneyId: 'NATY4ksEuzytnHon6u',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '321284',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCDaBybHBoyKdrfy',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-12-21T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-21T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'SAMANTHA',
                        lastName: 'ECKELMAN',
                        middleName: 'BETH',
                        name: 'SAMANTHA BETH ECKELMAN',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYaW5X9uyfFE4LGp',
                        normAttorneyId: 'NATYaW5X9uyfFE4LGp',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '236934',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                          {
                            barNumber: '10393',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'NV',
                          },
                        ],
                      },
                    ],
                    nextPageAPI: null,
                    previousPageAPI: null,
                    totalCount: 7,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(AssociatedNormAttorneyResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sample400AnalyticsQuery: {
                  value: {
                    code: 'UN400',
                    details: 'caseFiledDate is not in a required format',
                    message: 'INVALID_INPUT',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sample404AnalyticsQuery: {
                  value: {
                    code: 'UN404',
                    details: 'caseTypeId not found',
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    code: 'UN500',
                    details: 'Has encountered a situation which needs to be handled.',
                    message: 'INTERNAL_SERVER_ERROR',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Attorneys working for the Law Firm.',
      tags: ['Law Firm Analytics API'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          normLawFirmId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/normLawFirm/:normLawFirmId/associatedNormJudges',
    describeRoute({
      description:
        'Returns list of Judges faced by the Law Firm.\n<br><br>\n## Terms and Connectors\n| Connector | Schema   | Description  | Example |\n| ------| ------| ------|------|\n| **AND** ||Find analytics containing all connected terms. The word AND does not have to be capitalized.|**courtId:"CORTV4vCEaKrhystBz" AND courtLocationId:"COLO6b82CkRqS846hx"**|\n| **IN()** || Allows you to specify multiple values, for a limit of up to 10.| **courtId IN ("CORTKQiA4LJuv54tEj","CORTV4vCEaKrhystBz")**|\n| **courtId** | Multiple Ids Allowed  |Find Analytics for a particular Court Object. | **courtId:"CORTV4vCEaKrhystBz"** |\n| **courtSystemId** | Multiple Ids Allowed  |Find Analytics for a particular Court System Object. | **courtSystemId:"COSYACHBdMewtaG5DY"** |\n| **courtTypeId** | Multiple Ids Allowed  |Find Analytics for a particular Court Type Object. | **courtTypeId:"COTPm8jjc2PAydpFhq"** |\n| **courtLocationId** | Multiple Ids Allowed  |Find Analytics for a particular Court Location Object. | **courtLocationId:"COLO6b82CkRqS846hx"** |\n| **caseTypeId** | Multiple Ids Allowed  |Find Analytics for a particular Case Type Object. | **caseTypeId:"CTYPATMYyaJekdgj2c"** |\n| **caseTypeGroupId** | Multiple Ids Allowed  |Find Analytics for a particular Case Type Group Object. | **caseTypeGroupId:"CTYG8gZ6hPRKhhYi4Y"** |\n| **areaOfLawId** | Multiple Ids Allowed  |Find Analytics for a particular Area Of Law Object. | **areaOfLawId:"AOFL2UxEWfVmTPMyqf"** |\n| **caseClassId** | Multiple Ids Allowed  |Find Analytics for a particular Case Class Category Object. | **caseClassId:"CSCLNjbKTN7Yfo2wdb"** |\n| **caseFiledDate** | Single Allowed   |Find Analytics within a particular date range. | **caseFiledDate:[2018-05-08T00:00:00+00:00TO2019-05-08T00:00:00+00:00]** |\n| **JurisdictionGeo** | Multiple Ids Allowed  |Find Analytics within a particular Jurisdiction Geo. | **(JurisdictionGeo:(state:"California"))** |\n| **confidenceScore** | Single Allowed |Find Analytics for a given ConfidenceScore  | **confidenceScore>=0.5** |\n| **bestMatch** | Single Allowed |True if the normEntity has the highest Confidence Score of all possible normEntities | **bestMatch:true** |\n<br>\n## Example Query\nQuery to get all judges associated with LawFirm with norm id NORGrPmQyLdx9NGHcT of all cases with case type id CTYPATMYyaJekdgj2c and  case filed date between Jan 1st, 2017 to Nov 30th,2021<br>\nq=caseTypeId:"CTYPATMYyaJekdgj2c" AND caseFiledDate:[2017-01-01T00:00:00+00:00TO2021-11-30T00:00:00+00:00]\n<br><br>\n',
      operationId: 'getNormJudgesAssociatedWithNormLawFirm',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleAnalyticsQuery: {
                  value: {
                    associatedNormJudgeArray: [
                      {
                        caseCount: 2983,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCfsmA8YpUtDpphZ',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-05T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'ANN',
                        lastName: 'PARK',
                        middleName: 'H.',
                        name: 'ANN H. PARK',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDT7jCZyFNeLGpRq',
                        normJudgeId: 'NJUDT7jCZyFNeLGpRq',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 1656,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCmQNZjDuJNGHiWR',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-12T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-21T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'GRACIELA',
                        lastName: 'FREIXES',
                        middleName: 'L.',
                        name: 'FREIXES GRACIELA L',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUD3SNsKALeLqwE2z',
                        normJudgeId: 'NJUD3SNsKALeLqwE2z',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 1656,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCi8myMsQNQEgemv',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-12T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-21T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'GRACIELA',
                        lastName: 'FREIXES',
                        middleName: null,
                        name: 'FREIXES GRACIELA F',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDsFYNsR9gVcHM2y',
                        normJudgeId: 'NJUDsFYNsR9gVcHM2y',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 1333,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC5k9PfvEbiQ6WoX',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-01-09T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-29T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'RANDY',
                        lastName: 'RHODES',
                        middleName: null,
                        name: 'RANDY RHODES',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDk7HwoQsnzsFM6b',
                        normJudgeId: 'NJUDk7HwoQsnzsFM6b',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 1155,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC6qeToJdBoonUCf',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-01-11T00:00:00+00:00',
                          lastCaseFiledDate: '2020-08-13T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'ROBERT',
                        lastName: 'SCHUIT',
                        middleName: 'J.',
                        name: 'ROBERT J. SCHUIT',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDEoqEtC3kQRbCGk',
                        normJudgeId: 'NJUDEoqEtC3kQRbCGk',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 1126,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCnovYWFcfKe26eY',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-06T00:00:00+00:00',
                          lastCaseFiledDate: '2018-02-05T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'THOMAS',
                        lastName: 'LONG',
                        middleName: null,
                        name: 'LONG THOMAS B',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDbhvsJtLXNLDKGm',
                        normJudgeId: 'NJUDbhvsJtLXNLDKGm',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 1126,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCPVCndgLhK7GrYJ',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-06T00:00:00+00:00',
                          lastCaseFiledDate: '2018-02-05T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'THOMAS',
                        lastName: 'LONG',
                        middleName: 'D.',
                        name: 'LONG THOMAS D',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDs6tspKwTsH4PEU',
                        normJudgeId: 'NJUDs6tspKwTsH4PEU',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 508,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCYshtbsMVZHiaic',
                        caseTimeline: {
                          firstCaseFiledDate: '2021-06-01T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-29T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'SCOTT',
                        lastName: 'HERIN',
                        middleName: null,
                        name: 'SCOTT HERIN',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDef6dFCuDCRAwWy',
                        normJudgeId: 'NJUDef6dFCuDCRAwWy',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 508,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCa9svyssuRJc657',
                        caseTimeline: {
                          firstCaseFiledDate: '2021-06-01T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-29T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'SCOTT',
                        lastName: 'HERIN',
                        middleName: 'R.',
                        name: 'HERIN SCOTT R',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDneq3sFudxKqPfv',
                        normJudgeId: 'NJUDneq3sFudxKqPfv',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 375,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCdZagQc3PbXktqK',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-10T00:00:00+00:00',
                          lastCaseFiledDate: '2017-05-24T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'VALERIE',
                        lastName: 'SALKIN',
                        middleName: null,
                        name: 'VALERIE SALKIN',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUD2cXnuFz3c7o4bi',
                        normJudgeId: 'NJUD2cXnuFz3c7o4bi',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 313,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCh6eZAfdHz3saKY',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-10T00:00:00+00:00',
                          lastCaseFiledDate: '2021-08-04T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'MARK',
                        lastName: 'CULLERS',
                        middleName: 'E.',
                        name: 'MARK E. CULLERS',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUD5GSHKxKfkoJqdg',
                        normJudgeId: 'NJUD5GSHKxKfkoJqdg',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 302,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCkw9yKYZPhzcc69',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-08-21T00:00:00+00:00',
                          lastCaseFiledDate: '2021-05-27T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'ANDREW',
                        lastName: 'KIM',
                        middleName: null,
                        name: 'KIM ANDREW K',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDKi8xxZGXJTUrCc',
                        normJudgeId: 'NJUDKi8xxZGXJTUrCc',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 302,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCDJG5E8AkZqZrL2',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-08-21T00:00:00+00:00',
                          lastCaseFiledDate: '2021-05-27T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'ANDREW',
                        lastName: 'KIM',
                        middleName: 'C.',
                        name: 'KIM ANDREW C',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDfqA3MfAhi4fpEN',
                        normJudgeId: 'NJUDfqA3MfAhi4fpEN',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 249,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCUmgFwuJaZsagdr',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-09T00:00:00+00:00',
                          lastCaseFiledDate: '2020-10-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'CHRISTOPHER',
                        lastName: 'HARMON',
                        middleName: 'B.',
                        name: 'HARMON CHRISTOPHER B',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUD3vEnjHy9BzCQXC',
                        normJudgeId: 'NJUD3vEnjHy9BzCQXC',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 249,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC6ECKXkkBcLckcD',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-09T00:00:00+00:00',
                          lastCaseFiledDate: '2020-10-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'CHRISTOPHER',
                        lastName: 'HARMON',
                        middleName: null,
                        name: 'CHRISTOPHER HARMON',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDkBFzr3y4N7wCjS',
                        normJudgeId: 'NJUDkBFzr3y4N7wCjS',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 232,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCKYwFKjTY2225Mi',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-09T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-29T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'STEPHEN',
                        lastName: 'BENSON',
                        middleName: 'E.',
                        name: 'STEPHEN E. BENSON',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDGBXamVbBSSgZNy',
                        normJudgeId: 'NJUDGBXamVbBSSgZNy',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 232,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCnNGbKbSCtPsTP6',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-09T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-29T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'STEPHEN',
                        lastName: 'BENSON',
                        middleName: 'E',
                        name: 'STEPHEN E BENSON',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDpNgoQk8LTBGMfd',
                        normJudgeId: 'NJUDpNgoQk8LTBGMfd',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 215,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCLSRP8ewniSDaik',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-31T00:00:00+00:00',
                          lastCaseFiledDate: '2020-02-11T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'SAMUEL',
                        lastName: 'DALESANDRO',
                        middleName: null,
                        name: 'SAMUEL DALESANDRO JR.',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDBoHbJUhHTKdWPR',
                        normJudgeId: 'NJUDBoHbJUhHTKdWPR',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 204,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCdfG283Ztgk63p9',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-05T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-03T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'BARBARA',
                        lastName: 'KRONLUND',
                        middleName: 'A.',
                        name: 'BARBARA A. KRONLUND',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDe6BuEBzbzjnZGi',
                        normJudgeId: 'NJUDe6BuEBzbzjnZGi',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 204,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCR7vEH2PQ4b2NMu',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-05T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-03T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'BARBARA',
                        lastName: 'KRONLUND',
                        middleName: null,
                        name: 'BARBARA KRONLUND',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDgiMCiiZupirf8c',
                        normJudgeId: 'NJUDgiMCiiZupirf8c',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 183,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCUPPC9EcD46dNg5',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-05T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-10T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'ROGER',
                        lastName: 'ROSS',
                        middleName: null,
                        name: 'ROGER ROSS',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDmhA6T7XZT5yaiW',
                        normJudgeId: 'NJUDmhA6T7XZT5yaiW',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 176,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCfFctXHvV9bhcsz',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-05-22T00:00:00+00:00',
                          lastCaseFiledDate: '2021-03-19T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'JAY',
                        lastName: 'ROBINSON',
                        middleName: null,
                        name: 'JAY ROBINSON',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUD2D4vroFzHnNjFA',
                        normJudgeId: 'NJUD2D4vroFzHnNjFA',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 174,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCbhBVkpDyVfQwRC',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-05T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-03T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'CARTER',
                        lastName: 'HOLLY',
                        middleName: 'P.',
                        name: 'CARTER P. HOLLY',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUD26fS5HHwwKk6ps',
                        normJudgeId: 'NJUD26fS5HHwwKk6ps',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 174,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCNGcSFFocZpunRe',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-01-03T00:00:00+00:00',
                          lastCaseFiledDate: '2019-09-23T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'SUSANNE',
                        lastName: 'FENSTERMACHER',
                        middleName: 'M.',
                        name: 'SUSANNE M. FENSTERMACHER',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUD5AYUFPBxrp5aFw',
                        normJudgeId: 'NJUD5AYUFPBxrp5aFw',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 174,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCkSsnpDoq8hqHih',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-01-03T00:00:00+00:00',
                          lastCaseFiledDate: '2019-09-23T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'SUSANNE',
                        lastName: 'FENSTERMACHER',
                        middleName: null,
                        name: 'SUSANNE FENSTERMACHER',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUD8Myw2uTUjRNjDT',
                        normJudgeId: 'NJUD8Myw2uTUjRNjDT',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 174,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCi82Rc8S42TQAYp',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-05T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-03T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'CARTER',
                        lastName: 'HOLLY',
                        middleName: null,
                        name: 'CARTER HOLLY',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDegBjHBEXzFXfjp',
                        normJudgeId: 'NJUDegBjHBEXzFXfjp',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 169,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCFU4dHLpJLdKDcY',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-23T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-15T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'DAVID',
                        lastName: 'WILLIAMS',
                        middleName: 'A.',
                        name: 'DAVID A. WILLIAMS',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDg3KR8ntrzVYrAx',
                        normJudgeId: 'NJUDg3KR8ntrzVYrAx',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 168,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCQGqzfE2QZrRDkv',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-27T00:00:00+00:00',
                          lastCaseFiledDate: '2021-04-20T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'TAMARA',
                        lastName: 'MOSBARGER',
                        middleName: 'L.',
                        name: 'MOSBARGER TAMARA L',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUD27h9eiQYLjrcR4',
                        normJudgeId: 'NJUD27h9eiQYLjrcR4',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 168,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCesB5XtiMLLpni6',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-27T00:00:00+00:00',
                          lastCaseFiledDate: '2021-04-20T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'TAMARA',
                        lastName: 'MOSBARGER',
                        middleName: 'L.',
                        name: 'TAMARA L. MOSBARGER',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDBCUNVtEFPfnVq6',
                        normJudgeId: 'NJUDBCUNVtEFPfnVq6',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 158,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC6VJ34zoZAew3MV',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-02-23T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-30T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'DAVID',
                        lastName: 'FOSTER',
                        middleName: null,
                        name: 'DAVID FOSTER',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDzh3mvYaBK7i3g4',
                        normJudgeId: 'NJUDzh3mvYaBK7i3g4',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 128,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCcxQFhSMpG84ymB',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-06T00:00:00+00:00',
                          lastCaseFiledDate: '2020-02-26T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'MICHAEL',
                        lastName: 'MULVIHILL',
                        middleName: 'J.',
                        name: 'MICHAEL J. MULVIHILL',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDiWeZ7SghbSofJs',
                        normJudgeId: 'NJUDiWeZ7SghbSofJs',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 124,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC4RwsuNJzDVrPG4',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-03T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-03T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'GEORGE',
                        lastName: 'ABDALLAH',
                        middleName: null,
                        name: 'GEORGE ABDALLAH',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDCJzSMxUzDVRKA4',
                        normJudgeId: 'NJUDCJzSMxUzDVRKA4',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 124,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCJ7fQiK4nqZa3YG',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-03T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-03T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'GEORGE',
                        lastName: 'ABDALLAH',
                        middleName: 'J.',
                        name: 'GEORGE J. ABDALLAH JR.',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDSg8koqSoH5qUZx',
                        normJudgeId: 'NJUDSg8koqSoH5qUZx',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 118,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCPuoSDLfWQewbM6',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-11-13T00:00:00+00:00',
                          lastCaseFiledDate: '2021-04-21T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'MARIE',
                        lastName: 'WOOD',
                        middleName: null,
                        name: 'MARIE WOOD',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDsnUHLUMQVJGotC',
                        normJudgeId: 'NJUDsnUHLUMQVJGotC',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 114,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCNpWaCTzYiA3kDh',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-09T00:00:00+00:00',
                          lastCaseFiledDate: '2019-01-24T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'JACQUELINE',
                        lastName: 'STERN',
                        middleName: 'M',
                        name: 'JACQUELINE M STERN',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUD6yvmpLjsHScehx',
                        normJudgeId: 'NJUD6yvmpLjsHScehx',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 114,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC3MgQtWrzBrbPjV',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-09T00:00:00+00:00',
                          lastCaseFiledDate: '2019-01-24T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'JACQUELINE',
                        lastName: 'STERN',
                        middleName: 'M.',
                        name: 'JACQUELINE M. STERN',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDFUyuvzm6f7pLq9',
                        normJudgeId: 'NJUDFUyuvzm6f7pLq9',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 104,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCeWq9rpDCrXTTKe',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-10T00:00:00+00:00',
                          lastCaseFiledDate: '2021-09-30T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'D.',
                        lastName: 'THARPE',
                        middleName: 'TYLER',
                        name: 'D. TYLER THARPE',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDWuBhrxHooGefKk',
                        normJudgeId: 'NJUDWuBhrxHooGefKk',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 97,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCVpATnSJWvzcRSC',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-02-10T00:00:00+00:00',
                          lastCaseFiledDate: '2019-01-24T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'EARL',
                        lastName: 'MAAS',
                        middleName: 'H.',
                        name: 'EARL H. MAAS III',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDDyZU3Fc8mGVGMc',
                        normJudgeId: 'NJUDDyZU3Fc8mGVGMc',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 97,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCip3foCqoeUcXWr',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-02-10T00:00:00+00:00',
                          lastCaseFiledDate: '2019-01-24T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'EARL',
                        lastName: 'MAAS',
                        middleName: 'H',
                        name: 'EARL H MAAS III',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDT7tQUsT6naf8qa',
                        normJudgeId: 'NJUDT7tQUsT6naf8qa',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 96,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCVdkVmS9VtyaDS4',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-02-03T00:00:00+00:00',
                          lastCaseFiledDate: '2019-01-24T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'TIMOTHY',
                        lastName: 'CASSERLY',
                        middleName: 'M',
                        name: 'TIMOTHY M CASSERLY',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDeJjkwHn3fAiwvt',
                        normJudgeId: 'NJUDeJjkwHn3fAiwvt',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 96,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCWQDHzJe25mZTsq',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-02-03T00:00:00+00:00',
                          lastCaseFiledDate: '2019-01-24T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'TIMOTHY',
                        lastName: 'CASSERLY',
                        middleName: 'M.',
                        name: 'CASSERLY TIMOTHY M',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDqz8C9zbzv8rUKy',
                        normJudgeId: 'NJUDqz8C9zbzv8rUKy',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 90,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC2kjJqbmBmaTTHN',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-05T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-28T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'ELIZABETH',
                        lastName: 'HUMPHREYS',
                        middleName: null,
                        name: 'ELIZABETH HUMPHREYS',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDCWgUocgWtXu3qE',
                        normJudgeId: 'NJUDCWgUocgWtXu3qE',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 87,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCJuU5bYfrGw3qWm',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-09T00:00:00+00:00',
                          lastCaseFiledDate: '2021-08-09T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'RONALD',
                        lastName: 'FRAZIER',
                        middleName: 'F',
                        name: 'RONALD F FRAZIER',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDCbN9wkmkj3SDbw',
                        normJudgeId: 'NJUDCbN9wkmkj3SDbw',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 87,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCYPV9dD5eMsAjMA',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-02-15T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-19T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'JOSE',
                        lastName: 'BENAVIDES',
                        middleName: 'R.',
                        name: 'JOSE R. BENAVIDES',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDWfLoQKqXdSuwaY',
                        normJudgeId: 'NJUDWfLoQKqXdSuwaY',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 87,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCPcoX6kvKUZceuv',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-02-15T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-19T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'JOSE',
                        lastName: 'BENAVIDES',
                        middleName: null,
                        name: 'JOSE BENAVIDES',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDYyEwxnMPxG8Ngy',
                        normJudgeId: 'NJUDYyEwxnMPxG8Ngy',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 87,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC5yBTiR8wFpXyzV',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-09T00:00:00+00:00',
                          lastCaseFiledDate: '2021-08-09T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'RONALD',
                        lastName: 'FRAZIER',
                        middleName: 'F.',
                        name: 'FRAZIER RONALD F',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDsbK9UrVyusMris',
                        normJudgeId: 'NJUDsbK9UrVyusMris',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 80,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCcJoCqyUXzzQfy8',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-05-23T00:00:00+00:00',
                          lastCaseFiledDate: '2019-01-29T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'W.',
                        lastName: 'SCOTT',
                        middleName: 'STEPHEN',
                        name: 'W. STEPHEN SCOTT',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDM97Nqa2UTRwp7c',
                        normJudgeId: 'NJUDM97Nqa2UTRwp7c',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 79,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCScoUHvCwFJUhw7',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-04T00:00:00+00:00',
                          lastCaseFiledDate: '2020-08-04T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'ROBERT',
                        lastName: 'TAFOYA',
                        middleName: null,
                        name: 'ROBERT TAFOYA',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDWBrSm96mNQiAdZ',
                        normJudgeId: 'NJUDWBrSm96mNQiAdZ',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 79,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCLfmhVSQJCwYpQz',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-04T00:00:00+00:00',
                          lastCaseFiledDate: '2020-08-04T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'ROBERT',
                        lastName: 'TAFOYA',
                        middleName: 'S.',
                        name: 'ROBERT S. TAFOYA',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDyP83vrUyriWBop',
                        normJudgeId: 'NJUDyP83vrUyriWBop',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 72,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCbzsWimLkLYmJ56',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-01-03T00:00:00+00:00',
                          lastCaseFiledDate: '2020-09-17T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'CHARLES',
                        lastName: 'BURCH',
                        middleName: 'BEN',
                        name: 'CHARLES BEN BURCH',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDU922xbm8QNNzxm',
                        normJudgeId: 'NJUDU922xbm8QNNzxm',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 68,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCWNPeizhMZUKroD',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-25T00:00:00+00:00',
                          lastCaseFiledDate: '2021-08-23T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'CRAIG',
                        lastName: 'PHILLIPS',
                        middleName: null,
                        name: 'CRAIG PHILLIPS',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDMEysEX7xndGboC',
                        normJudgeId: 'NJUDMEysEX7xndGboC',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 63,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCMyLuEqLzixpxcH',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-03-28T00:00:00+00:00',
                          lastCaseFiledDate: '2021-09-30T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'GABRIEL',
                        lastName: 'BRICKEY',
                        middleName: null,
                        name: 'GABRIEL BRICKEY',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDPhGt2mK8qFBuiT',
                        normJudgeId: 'NJUDPhGt2mK8qFBuiT',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 59,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCCkFUD8iikkNmD4',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-05T00:00:00+00:00',
                          lastCaseFiledDate: '2018-04-19T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'MONICA',
                        lastName: 'DIAZ',
                        middleName: null,
                        name: 'MONICA DIAZ',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDTbCtKctzrxxgai',
                        normJudgeId: 'NJUDTbCtKctzrxxgai',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 59,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCJTEjJ3zbd5gYLd',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-02-14T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-04T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'DAVID',
                        lastName: 'GREGORY',
                        middleName: null,
                        name: 'DAVID GREGORY',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDjwNYKPsxowM69B',
                        normJudgeId: 'NJUDjwNYKPsxowM69B',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 59,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCcGS3nsJMHHjmUE',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-12T00:00:00+00:00',
                          lastCaseFiledDate: '2021-02-18T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'KENNETH',
                        lastName: 'GREEN',
                        middleName: null,
                        name: 'KENNETH GREEN',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDsFh4qfoj4A5wpR',
                        normJudgeId: 'NJUDsFh4qfoj4A5wpR',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 58,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCeQuhvTYWDssvRx',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-09T00:00:00+00:00',
                          lastCaseFiledDate: '2019-01-24T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'ROBERT',
                        lastName: 'DAHLQUIST',
                        middleName: 'P.',
                        name: 'ROBERT P. DAHLQUIST',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDecRYCM9CrRmTCf',
                        normJudgeId: 'NJUDecRYCM9CrRmTCf',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 58,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC8bNUDHpbP2DxpG',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-09T00:00:00+00:00',
                          lastCaseFiledDate: '2019-01-24T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'ROBERT',
                        lastName: 'DAHLQUIST',
                        middleName: 'P',
                        name: 'DAHLQUIST ROBERT P',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDnwqjsXmYMgCXvp',
                        normJudgeId: 'NJUDnwqjsXmYMgCXvp',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 56,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCT8iutTzDoGUuhf',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-02-10T00:00:00+00:00',
                          lastCaseFiledDate: '2019-01-03T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'MARK',
                        lastName: 'BACCIARINI',
                        middleName: 'V.',
                        name: 'MARK V. BACCIARINI',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDTMB4FcEfX9GBQi',
                        normJudgeId: 'NJUDTMB4FcEfX9GBQi',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 53,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCPRfWFQaAstkfQi',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-30T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-14T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'JAYNE',
                        lastName: 'LEE',
                        middleName: null,
                        name: 'JAYNE LEE',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDbiZDMHjmc4AKro',
                        normJudgeId: 'NJUDbiZDMHjmc4AKro',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 46,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCEoBz96Jd7p2fha',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-09-23T00:00:00+00:00',
                          lastCaseFiledDate: '2020-07-29T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'KHYMBERLI',
                        lastName: 'APALOO',
                        middleName: 'S.Y.',
                        name: 'KHYMBERLI S.Y. APALOO',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDq2soNtT855keru',
                        normJudgeId: 'NJUDq2soNtT855keru',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 41,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCF82ybG4hUudbxC',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-03-06T00:00:00+00:00',
                          lastCaseFiledDate: '2020-01-03T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'JOSEPH',
                        lastName: 'SCOTT',
                        middleName: 'C.',
                        name: 'JOSEPH C. SCOTT',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDBggB9M2Le8Po69',
                        normJudgeId: 'NJUDBggB9M2Le8Po69',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 34,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCHi85TyCZLBAYrV',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-08-21T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-19T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'MARCOS',
                        lastName: 'CAMACHO',
                        middleName: 'R.',
                        name: 'MARCOS R. CAMACHO',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDEgqQ8XSQt2vF8F',
                        normJudgeId: 'NJUDEgqQ8XSQt2vF8F',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 34,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCXpXJdnQ8ZPADLn',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-08-21T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-19T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'MARCOS',
                        lastName: 'CAMACHO',
                        middleName: null,
                        name: 'MARCOS CAMACHO',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDc5E5Ds6ni3DNHT',
                        normJudgeId: 'NJUDc5E5Ds6ni3DNHT',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 30,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCKiGoHcYCzQKxFG',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-01-31T00:00:00+00:00',
                          lastCaseFiledDate: '2018-11-29T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'LOUIE',
                        lastName: 'VEGA',
                        middleName: 'L.',
                        name: 'LOUIE L. VEGA',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDDC25adnbYMG2Ja',
                        normJudgeId: 'NJUDDC25adnbYMG2Ja',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 30,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC8KvwB6kH7kAKij',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-01-31T00:00:00+00:00',
                          lastCaseFiledDate: '2018-11-29T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'LOUIE',
                        lastName: 'VEGA',
                        middleName: null,
                        name: 'LOUIE VEGA',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDj8o9hesQLUmztT',
                        normJudgeId: 'NJUDj8o9hesQLUmztT',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 29,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCaayyYyb9UzjCGD',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-02-14T00:00:00+00:00',
                          lastCaseFiledDate: '2021-10-29T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'V.',
                        lastName: 'SWOPE',
                        middleName: 'RAYMOND',
                        name: 'V. RAYMOND SWOPE',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDSssuBdPYz9yHor',
                        normJudgeId: 'NJUDSssuBdPYz9yHor',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 29,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC43QHGbSVRM8Dh5',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-03-19T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-10T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'ROBERT',
                        lastName: 'WATERS',
                        middleName: null,
                        name: 'ROBERT WATERS',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDqaEvtanGTtHGia',
                        normJudgeId: 'NJUDqaEvtanGTtHGia',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 27,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCaGHThTFygQFh6k',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-13T00:00:00+00:00',
                          lastCaseFiledDate: '2020-07-14T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'LYNN',
                        lastName: 'PONCIN',
                        middleName: null,
                        name: 'LYNN PONCIN',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDD7rxYsG4VxptC3',
                        normJudgeId: 'NJUDD7rxYsG4VxptC3',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 27,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCfGkdsNmFSwkErf',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-15T00:00:00+00:00',
                          lastCaseFiledDate: '2021-08-05T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'KENNETH',
                        lastName: 'PRITCHARD',
                        middleName: null,
                        name: 'KENNETH PRITCHARD',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDLDtWFwSScXQQsb',
                        normJudgeId: 'NJUDLDtWFwSScXQQsb',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 27,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC2Xdjkaf54e8m7d',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-15T00:00:00+00:00',
                          lastCaseFiledDate: '2021-08-05T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'KENNETH',
                        lastName: 'PRITCHARD',
                        middleName: 'G.',
                        name: 'KENNETH G. PRITCHARD',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDPR79zCQoimxvKe',
                        normJudgeId: 'NJUDPR79zCQoimxvKe',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 26,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC7jJqu4nKahewBC',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-04-25T00:00:00+00:00',
                          lastCaseFiledDate: '2019-10-10T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'MARY',
                        lastName: 'ARAND',
                        middleName: null,
                        name: 'MARY ARAND',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDF5WbqGSsBefww6',
                        normJudgeId: 'NJUDF5WbqGSsBefww6',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 26,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCQUrQKX5nk3PQpj',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-04-25T00:00:00+00:00',
                          lastCaseFiledDate: '2019-10-10T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'MARY',
                        lastName: 'ARAND',
                        middleName: 'E.',
                        name: 'MARY E. ARAND',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDNnHK5WTmvSSDJj',
                        normJudgeId: 'NJUDNnHK5WTmvSSDJj',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 25,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCASaiwfWko7zjyH',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-05T00:00:00+00:00',
                          lastCaseFiledDate: '2020-02-10T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'PETER',
                        lastName: 'KIRWAN',
                        middleName: 'H.',
                        name: 'PETER H. KIRWAN',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDNAKqd7VocnX7pT',
                        normJudgeId: 'NJUDNAKqd7VocnX7pT',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 24,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCW4aP3YD4VyvsYT',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-27T00:00:00+00:00',
                          lastCaseFiledDate: '2020-03-09T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'MICHAEL',
                        lastName: 'CANDELA',
                        middleName: null,
                        name: 'MICHAEL CANDELA',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUD7N2s85xQRHsdyu',
                        normJudgeId: 'NJUD7N2s85xQRHsdyu',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 24,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC6Wqu8TqBpBGmqF',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-27T00:00:00+00:00',
                          lastCaseFiledDate: '2020-03-09T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'MICHAEL',
                        lastName: 'CANDELA',
                        middleName: 'P.',
                        name: 'MICHAEL P. CANDELA',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDZFvumwWXzJVhQD',
                        normJudgeId: 'NJUDZFvumwWXzJVhQD',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 24,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCCTUohMWBHLUH5m',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-06T00:00:00+00:00',
                          lastCaseFiledDate: '2017-05-30T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'LINDA',
                        lastName: 'LOFTHUS',
                        middleName: null,
                        name: 'LINDA LOFTHUS',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDrNLU68YDrMCkST',
                        normJudgeId: 'NJUDrNLU68YDrMCkST',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 24,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCXpkZXm3YyTNNW7',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-06T00:00:00+00:00',
                          lastCaseFiledDate: '2017-05-30T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'LINDA',
                        lastName: 'LOFTHUS',
                        middleName: 'L.',
                        name: 'LINDA L. LOFTHUS',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDxDHYHfrExG8MVR',
                        normJudgeId: 'NJUDxDHYHfrExG8MVR',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 23,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCkbYYouiYAv2iYm',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-01-22T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-19T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'THERESE',
                        lastName: 'FOLEY',
                        middleName: null,
                        name: 'THERESE FOLEY',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDUfadViF49vsRfs',
                        normJudgeId: 'NJUDUfadViF49vsRfs',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 23,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCGspJxMpiLM2iDc',
                        caseTimeline: {
                          firstCaseFiledDate: '2021-04-21T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-22T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'DAVID',
                        lastName: 'MORANDA',
                        middleName: null,
                        name: 'DAVID MORANDA',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDkkk7AQn3r3aoXH',
                        normJudgeId: 'NJUDkkk7AQn3r3aoXH',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 22,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCC3wbmvf58W7Jvb',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-04-28T00:00:00+00:00',
                          lastCaseFiledDate: '2019-12-13T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'LISA',
                        lastName: 'NOVAK',
                        middleName: 'A.',
                        name: 'LISA A. NOVAK',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUD2qUQ3hWCweG4we',
                        normJudgeId: 'NJUD2qUQ3hWCweG4we',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 20,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCPh7P8QeUF8AzTP',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-02-14T00:00:00+00:00',
                          lastCaseFiledDate: '2018-12-31T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'CLIFFORD',
                        lastName: 'CRETAN',
                        middleName: 'V.',
                        name: 'CLIFFORD V. CRETAN',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDCMPbiktFEDwuba',
                        normJudgeId: 'NJUDCMPbiktFEDwuba',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 20,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCGcAwk8MqrP3Gkb',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-02-10T00:00:00+00:00',
                          lastCaseFiledDate: '2018-01-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'PAUL',
                        lastName: 'LO',
                        middleName: null,
                        name: 'PAUL LO',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDNbxxCgEYpuS5nG',
                        normJudgeId: 'NJUDNbxxCgEYpuS5nG',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 20,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRChdVqa2Cs4Xd9eg',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-02-10T00:00:00+00:00',
                          lastCaseFiledDate: '2018-01-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'PAUL',
                        lastName: 'LO',
                        middleName: 'C.',
                        name: 'PAUL C. LO',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDfyUePvWUKLPDd5',
                        normJudgeId: 'NJUDfyUePvWUKLPDd5',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 19,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC3LXKZfBRs8kS3d',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-02-07T00:00:00+00:00',
                          lastCaseFiledDate: '2020-10-19T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'MAUREEN',
                        lastName: 'FOLAN',
                        middleName: 'A.',
                        name: 'MAUREEN A. FOLAN',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUD5xqU89XGXHj78x',
                        normJudgeId: 'NJUD5xqU89XGXHj78x',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 19,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCTbdkLsjQwpoCdY',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-03-28T00:00:00+00:00',
                          lastCaseFiledDate: '2020-10-19T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'SUNIL',
                        lastName: 'KULKARNI',
                        middleName: 'R.',
                        name: 'SUNIL R. KULKARNI',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDLz5NXZPkrnwRDE',
                        normJudgeId: 'NJUDLz5NXZPkrnwRDE',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 19,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCYwXQVDWCoWwFLY',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-02-23T00:00:00+00:00',
                          lastCaseFiledDate: '2018-04-27T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'THEODORE',
                        lastName: 'ZAYNER',
                        middleName: 'C.',
                        name: 'THEODORE C. ZAYNER',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDbazfnqmvNsGZDC',
                        normJudgeId: 'NJUDbazfnqmvNsGZDC',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 19,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCgoLyYCTVxpj2YW',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-02-23T00:00:00+00:00',
                          lastCaseFiledDate: '2018-04-27T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'THEODORE',
                        lastName: 'ZAYNER',
                        middleName: null,
                        name: 'THEODORE ZAYNER',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDuZmzXVGUxXk9oT',
                        normJudgeId: 'NJUDuZmzXVGUxXk9oT',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 18,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC8EBT7JgCscQPuU',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-05T00:00:00+00:00',
                          lastCaseFiledDate: '2019-05-23T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'CARLOS',
                        lastName: 'CABRERA',
                        middleName: null,
                        name: 'CARLOS CABRERA',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDS9dmgf2Rz2fkVz',
                        normJudgeId: 'NJUDS9dmgf2Rz2fkVz',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 18,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCjrDokqzakE9TLm',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-05T00:00:00+00:00',
                          lastCaseFiledDate: '2019-05-23T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'CARLOS',
                        lastName: 'CABRERA',
                        middleName: 'A.',
                        name: 'CARLOS A. CABRERA',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDSc6qUp9WPJZZHG',
                        normJudgeId: 'NJUDSc6qUp9WPJZZHG',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 18,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCAUPgJJK2XFy9cu',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-04-19T00:00:00+00:00',
                          lastCaseFiledDate: '2018-11-30T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'BARBARA',
                        lastName: 'ROBERTS',
                        middleName: 'L.',
                        name: 'BARBARA L. ROBERTS',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDcjBZmXrmMaoTmj',
                        normJudgeId: 'NJUDcjBZmXrmMaoTmj',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 17,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCYBGcs4EkxknmiM',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-11-13T00:00:00+00:00',
                          lastCaseFiledDate: '2020-07-28T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'ALBERT',
                        lastName: 'WOJCIK',
                        middleName: 'J.',
                        name: 'ALBERT J. WOJCIK',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUD3EmfTou6mWUe4e',
                        normJudgeId: 'NJUD3EmfTou6mWUe4e',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 15,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCAHZo35RRK27Afb',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-10T00:00:00+00:00',
                          lastCaseFiledDate: '2019-01-16T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'RICHARD',
                        lastName: 'DUBOIS',
                        middleName: 'H.',
                        name: 'RICHARD H. DUBOIS',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUD9uiosuxdiSZKQx',
                        normJudgeId: 'NJUD9uiosuxdiSZKQx',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 15,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCYvz5C9tCidSz6J',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-01-03T00:00:00+00:00',
                          lastCaseFiledDate: '2020-02-20T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'GARY',
                        lastName: 'WITT',
                        middleName: 'R.',
                        name: 'GARY R. WITT',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDpitzwxpKiAAxrR',
                        normJudgeId: 'NJUDpitzwxpKiAAxrR',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 14,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCRhR96t2erSbPPw',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-07-11T00:00:00+00:00',
                          lastCaseFiledDate: '2021-07-30T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'ERNST',
                        lastName: 'HALPERIN',
                        middleName: 'A.',
                        name: 'ERNST A. HALPERIN',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDKvfpVgm3LoW8W2',
                        normJudgeId: 'NJUDKvfpVgm3LoW8W2',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 14,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCGQHYREL628k5pb',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-05-30T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-30T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'BRYAN',
                        lastName: 'STAINFIELD',
                        middleName: null,
                        name: 'BRYAN STAINFIELD',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDLekpVJnS8nW4oM',
                        normJudgeId: 'NJUDLekpVJnS8nW4oM',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 14,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCExcVFxv2iZEfbJ',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-05-30T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-30T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'BRYAN',
                        lastName: 'STAINFIELD',
                        middleName: 'K.',
                        name: 'BRYAN K. STAINFIELD',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDQHcXMERVRmGxFp',
                        normJudgeId: 'NJUDQHcXMERVRmGxFp',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 14,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCQ3V2HwYkoUfDmR',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-04-14T00:00:00+00:00',
                          lastCaseFiledDate: '2019-08-28T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'ROBERT',
                        lastName: 'GLUSMAN',
                        middleName: 'A.',
                        name: 'ROBERT A. GLUSMAN',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDaDK3FwMR9BaC7J',
                        normJudgeId: 'NJUDaDK3FwMR9BaC7J',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 14,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCmToKSyjafiNM7R',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-01-22T00:00:00+00:00',
                          lastCaseFiledDate: '2020-10-19T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'THANG',
                        lastName: 'BARRETT',
                        middleName: 'NGUYEN',
                        name: 'THANG NGUYEN BARRETT',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDaKrNkpQfRbBA8v',
                        normJudgeId: 'NJUDaKrNkpQfRbBA8v',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 14,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCUVQT3hvJaG9hA5',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-01-22T00:00:00+00:00',
                          lastCaseFiledDate: '2020-10-19T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'THANG',
                        lastName: 'BARRETT',
                        middleName: null,
                        name: 'THANG BARRETT',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDuuKvwCSsjuFLgP',
                        normJudgeId: 'NJUDuuKvwCSsjuFLgP',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 13,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCV7roZKWjq5AsEU',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-04-24T00:00:00+00:00',
                          lastCaseFiledDate: '2019-01-16T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'CHARLES',
                        lastName: 'TREAT',
                        middleName: 'STEVE',
                        name: 'CHARLES STEVE TREAT',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUD7M2rFQDcfoHQug',
                        normJudgeId: 'NJUD7M2rFQDcfoHQug',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                    ],
                    nextPageAPI:
                      'https://enterpriseapi.unicourt.com/normLawFirm/NORGrPmQyLdx9NGHcT/associatedNormJudges?pageNumber=2&q=caseTypeId%3A%22CTYPATMYyaJekdgj2c%22+AND+caseFiledDate%3A%5B2017-01-01T00%3A00%3A00%2B00%3A00TO2021-11-30T00%3A00%3A00%2B00%3A00%5D',
                    previousPageAPI: null,
                    totalCount: 213,
                    totalPages: 3,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(AssociatedNormJudgeResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sample400AnalyticsQuery: {
                  value: {
                    code: 'UN400',
                    details: 'caseFiledDate is not in a required format',
                    message: 'INVALID_INPUT',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sample404AnalyticsQuery: {
                  value: {
                    code: 'UN404',
                    details: 'caseTypeId not found',
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    code: 'UN500',
                    details: 'Has encountered a situation which needs to be handled.',
                    message: 'INTERNAL_SERVER_ERROR',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Judges Faced By the Law Firm.',
      tags: ['Law Firm Analytics API'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          normLawFirmId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/normLawFirm/:normLawFirmId/associatedNormParties',
    describeRoute({
      description:
        'Returns list of Parties represented by the Law Firm.\n## Terms and Connectors\n| Connector | Schema   | Description  | Example |\n| ------| ------| ------|------|\n| **AND** ||Find analytics containing all connected terms. The word AND does not have to be capitalized.|**courtId:"CORTV4vCEaKrhystBz" AND courtLocationId:"COLO6b82CkRqS846hx"**|\n| **IN()** || Allows you to specify multiple values, for a limit of up to 10.| **courtId IN ("CORTKQiA4LJuv54tEj","CORTV4vCEaKrhystBz")**|\n| **courtId** | Multiple Ids Allowed |Find Analytics for a particular Court Object. | **courtId:"CORTV4vCEaKrhystBz"** |\n| **courtSystemId** | Multiple Ids Allowed |Find Analytics for a particular Court System Object. | **courtSystemId:"COSYACHBdMewtaG5DY"** |\n| **courtTypeId** | Multiple Ids Allowed |Find Analytics for a particular Court Type Object. | **courtTypeId:"COTPm8jjc2PAydpFhq"** |\n| **courtLocationId** | Multiple Ids Allowed |Find Analytics for a particular Court Location Object. | **courtLocationId:"COLO6b82CkRqS846hx"** |\n| **caseTypeId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Object. | **caseTypeId:"CTYPATMYyaJekdgj2c"** |\n| **caseTypeGroupId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Group Object. | **caseTypeGroupId:"CTYG8gZ6hPRKhhYi4Y"** |\n| **areaOfLawId** | Multiple Ids Allowed |Find Analytics for a particular Area Of Law Object. | **areaOfLawId:"AOFL2UxEWfVmTPMyqf"** |\n| **caseClassId** | Multiple Ids Allowed |Find Analytics for a particular Case Class Category Object. | **caseClassId:"CSCLNjbKTN7Yfo2wdb"** |\n| **partyRoleId** | Multiple Ids Allowed |Find Analytics for a particular Party Type Object. | **partyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **partyRoleGroupId** | Multiple Ids Allowed |Find Analytics for a particular Party Type Group Object. | **partyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **attorneyPartyRoleId** | Multiple Ids Allowed |Find Analytics for a particular Attorney Party Type Object. | **attorneyPartyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **attorneyPartyRoleGroupId** | Multiple Ids Allowed |Find Analytics for a particular Attorney Party Type Group Object. | **attorneyPartyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **caseFiledDate** | Single Allowed  |Find Analytics within a particular date range. | **caseFiledDate:[2018-05-08T00:00:00+00:00TO2019-05-08T00:00:00+00:00]** |\n| **JurisdictionGeo** | Multiple filters Allowed |Find Analytics within a particular Jurisdiction Geo. | **(JurisdictionGeo:(state:"California"))** |\n| **confidenceScore** | Single Allowed |Find Analytics for a given ConfidenceScore  | **confidenceScore>=0.5** |\n| **bestMatch** | Single Allowed |True if the normEntity has the highest Confidence Score of all possible normEntities | **bestMatch:true** |\n<br>\n## Example Query\nQuery to get all parties associated with LawFirm with norm id NORGrPmQyLdx9NGHcT of all cases with case type id CTYPATMYyaJekdgj2c and  case filed date between Jan 1st, 2017 to Nov 30th,2021<br>\nq=caseTypeId:"CTYPATMYyaJekdgj2c" AND caseFiledDate:[2017-01-01T00:00:00+00:00TO2021-11-30T00:00:00+00:00]\n<br><br>\n',
      operationId: 'getNormPartiesAssociatedWithNormLawFirm',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleAnalyticsQuery: {
                  value: {
                    associatedNormPartyArray: [
                      {
                        caseCount: 26316,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCRWgqEx3oT94dga',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-03T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-30T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'PORTFOLIO RECOVERY ASSOCIATES, L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGrPmQyLdx9NGHcT',
                        normPartyId: 'NORGrPmQyLdx9NGHcT',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '200413310140', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 26135,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCmRonGTgP7UcDWp',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-03T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-30T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'PORTFOLIO RECOVERY SERVICES INC.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGXX6jhQwzhVEuuv',
                        normPartyId: 'NORGXX6jhQwzhVEuuv',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '03486146', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 26135,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCFUVrm5Ta54VuRi',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-03T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-30T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'PORTFOLIO RECOVERY MANAGEMENT GROUP INC.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGybh4QVJRZxa8f6',
                        normPartyId: 'NORGybh4QVJRZxa8f6',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '02924349', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 26134,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCa7N8H9TotXjzrp',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-03T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-30T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'PORTFOLIO ASSOCIATES, INC.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGCJ2HBiSjcTuW3V',
                        normPartyId: 'NORGCJ2HBiSjcTuW3V',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '01875567', stateCode: 'CA' },
                          { object: 'SOSDataPreview', sosNumber: 'F99000002780', stateCode: 'FL' },
                        ],
                      },
                      {
                        caseCount: 26134,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC3D56NKTyvmQTVf',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-03T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-30T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'PORTFOLIO REALTY ASSOCIATES, L.P.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGcBsSQNBiiLxqsV',
                        normPartyId: 'NORGcBsSQNBiiLxqsV',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: 'B99000000208', stateCode: 'FL' },
                          { object: 'SOSDataPreview', sosNumber: '199331400014', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCCYHNM3qQhU76VY',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-11-22T00:00:00+00:00',
                          lastCaseFiledDate: '2019-11-22T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'MIDLAND FUNDING L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGDiJQPjeed2mtvx',
                        normPartyId: 'NORGDiJQPjeed2mtvx',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '200801710065', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCLGvoc3ZtKQtpn8',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-09-05T00:00:00+00:00',
                          lastCaseFiledDate: '2019-09-05T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'JH PORTFOLIO DEBT EQUITIES 2, L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGKCRFPsa5kmE3Mt',
                        normPartyId: 'NORGKCRFPsa5kmE3Mt',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '201117310129', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCB8cdhVLteQHdh9',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-09-05T00:00:00+00:00',
                          lastCaseFiledDate: '2019-09-05T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'JH PORTFOLIO DEBT EQUITIES, L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGMywZww3ULAY3RY',
                        normPartyId: 'NORGMywZww3ULAY3RY',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '3814225', stateCode: 'NY' },
                          { object: 'SOSDataPreview', sosNumber: '200526510226', stateCode: 'CA' },
                          { object: 'SOSDataPreview', sosNumber: '802186304', stateCode: 'TX' },
                          { object: 'SOSDataPreview', sosNumber: 'M09000002564', stateCode: 'FL' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCfVAv9J2u8VVuXg',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-02-17T00:00:00+00:00',
                          lastCaseFiledDate: '2017-02-17T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'PORTFOLIO INSURANCE SERVICES, INC.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGVWEJiFrM3WsH5K',
                        normPartyId: 'NORGVWEJiFrM3WsH5K',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '00656042', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRChV3dZrNpXym2mu',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-02-17T00:00:00+00:00',
                          lastCaseFiledDate: '2017-02-17T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'PORTFOLIO FINANCIAL SERVICES, INC.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGYVvegrrfHi4TNA',
                        normPartyId: 'NORGYVvegrrfHi4TNA',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '01448635', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCFuBizPPCmTYk3R',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-08-14T00:00:00+00:00',
                          lastCaseFiledDate: '2017-08-14T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'AEA FEDERAL CREDIT UNION',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGhy69sDVxiae6um',
                        normPartyId: 'NORGhy69sDVxiae6um',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '04167330', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC6YLH8yopAkjVqH',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-01-04T00:00:00+00:00',
                          lastCaseFiledDate: '2019-01-04T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'UNIFUND CCR, L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGjMFWwq8nRtDeXx',
                        normPartyId: 'NORGjMFWwq8nRtDeXx',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '201129910225', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCghMgquPqhLsWdp',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-09-05T00:00:00+00:00',
                          lastCaseFiledDate: '2019-09-05T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'JH PORTFOLIO DEBT EQUITIES 4, L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGmixE68A35noT8M',
                        normPartyId: 'NORGmixE68A35noT8M',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '201331110049', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCQmqL7vEYXoWinT',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-02-17T00:00:00+00:00',
                          lastCaseFiledDate: '2017-02-17T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'PORTFOLIO SERVICES, INC.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGp9DhaXGCRKPSMm',
                        normPartyId: 'NORGp9DhaXGCRKPSMm',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '01356780', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCKfvuRcWqioPBuR',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-02-17T00:00:00+00:00',
                          lastCaseFiledDate: '2017-02-17T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'PORTFOLIO MANAGEMENT SERVICES, INC.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGrhxBDFJ54MofB6',
                        normPartyId: 'NORGrhxBDFJ54MofB6',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '01704735', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCbBoWGGQsyNjZ2p',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-02-17T00:00:00+00:00',
                          lastCaseFiledDate: '2017-02-17T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'PORTFOLIO MANAGEMENT SERVICES, L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGxUaWB8VAVegYo4',
                        normPartyId: 'NORGxUaWB8VAVegYo4',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '200801910013', stateCode: 'CA' },
                        ],
                      },
                    ],
                    nextPageAPI: null,
                    previousPageAPI: null,
                    totalCount: 16,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(AssociatedNormPartyResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sample400AnalyticsQuery: {
                  value: {
                    code: 'UN400',
                    details: 'caseFiledDate is not in a required format',
                    message: 'INVALID_INPUT',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sample404AnalyticsQuery: {
                  value: {
                    code: 'UN404',
                    details: 'caseTypeId not found',
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    code: 'UN500',
                    details: 'Has encountered a situation which needs to be handled.',
                    message: 'INTERNAL_SERVER_ERROR',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Parties Represented by the Law Firm.',
      tags: ['Law Firm Analytics API'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          normLawFirmId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/normLawFirm/:normLawFirmId/caseCountAnalyticsByOpposingNormLawFirm',
    describeRoute({
      description:
        'Returns Case Analytics by Norm Law Firm.\n## Terms and Connectors\n| Connector | Schema   | Description  | Example |\n| ------| ------| ------|------|\n| **AND** ||Find analytics containing all connected terms. The word AND does not have to be capitalized.|**courtId:"CORTV4vCEaKrhystBz" AND courtLocationId:"COLO6b82CkRqS846hx"**|\n| **IN()** || Allows you to specify multiple values, for a limit of up to 10.| **courtId IN ("CORTKQiA4LJuv54tEj","CORTV4vCEaKrhystBz")**|\n| **courtId** | Multiple Ids Allowed |Find Analytics for a particular Court Object. | **courtId:"CORTV4vCEaKrhystBz"** |\n| **courtSystemId** | Multiple Ids Allowed |Find Analytics for a particular Court System Object. | **courtSystemId:"COSYACHBdMewtaG5DY"** |\n| **courtTypeId** | Multiple Ids Allowed |Find Analytics for a particular Court Type Object. | **courtTypeId:"COTPm8jjc2PAydpFhq"** |\n| **courtLocationId** | Multiple Ids Allowed |Find Analytics for a particular Court Location Object. | **courtLocationId:"COLO6b82CkRqS846hx"** |\n| **caseTypeId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Object. | **caseTypeId:"CTYPATMYyaJekdgj2c"** |\n| **caseTypeGroupId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Group Object. | **caseTypeGroupId:"CTYG8gZ6hPRKhhYi4Y"** |\n| **areaOfLawId** | Multiple Ids Allowed |Find Analytics for a particular Area Of Law Object. | **areaOfLawId:"AOFL2UxEWfVmTPMyqf"** |\n| **caseClassId** | Multiple Ids Allowed |Find Analytics for a particular Case Class Category Object. | **caseClassId:"CSCLNjbKTN7Yfo2wdb"** |\n| **partyRoleId** | Multiple Ids Allowed |Find Analytics for a particular Party Type Object. | **partyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **partyRoleGroupId** | Multiple Ids Allowed |Find Analytics for a particular Party Type Group Object. | **partyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **attorneyPartyRoleId** | Multiple Ids Allowed |Find Analytics for a particular Attorney Party Type Object. | **attorneyPartyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **attorneyPartyRoleGroupId** | Multiple Ids Allowed |Find Analytics for a particular Attorney Party Type Group Object. | **attorneyPartyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **normAttorneyId** | Single Allowed  |Find Analytics for a particular norm Attorney Object. | **normAttorneyId:"NATYfwmXwRHS279WPY"** |\n| **normPartyId** | Single Allowed |Find Analytics for a particular Party Object. | **normPartyId:"NORGrPmQyLdx9NGHcT"** |\n| **normJudgeId** | Single Allowed  |Find Analytics for a particular Judge Object. | **normJudgeId:"NJUDT7jCZyFNeLGpRq"** |\n| **caseFiledDate** | Single Allowed  |Find Analytics within a particular date range. | **caseFiledDate:[2018-05-08T00:00:00+00:00TO2019-05-08T00:00:00+00:00]** |\n| **JurisdictionGeo** | Multiple filters Allowed |Find Analytics within a particular Jurisdiction Geo. | **(JurisdictionGeo:(state:"California"))** |\n| **confidenceScore** | Single Allowed |Find Analytics for a given ConfidenceScore  | **confidenceScore>=0.5** |\n| **bestMatch** | Single Allowed |True if the normEntity has the highest Confidence Score of all possible normEntities | **bestMatch:true** |\n<br>\n## Example Query\nQuery to get case count grouped by norm lawfirm with norm id NORGrPmQyLdx9NGHcT of all cases with case type id CTYPATMYyaJekdgj2c and filed between Jan 1st, 2017 to Nov 30th,2021<br>\nq=caseTypeId:"CTYPATMYyaJekdgj2c" AND caseFiledDate:[2017-01-01T00:00:00+00:00TO2021-11-30T00:00:00+00:00]\n',
      operationId: 'getCaseCountAnalyticsByOpposingNormLawFirmForANormLawFirm',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleAnalyticsQuery: {
                  value: {
                    nextPageAPI: null,
                    object: 'CaseCountAnalyticsByNormLawFirmResponse',
                    previousPageAPI: null,
                    results: [
                      {
                        caseCount: 20,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC5FRXx9EMuFm7RD',
                        normLawFirmId: 'NORGXRj94BuQRJ9FqP',
                        normLawFirmName: 'LAW OFFICES OF ROBERT S. GITMEID, P.C.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 11,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCc7FmgKuDVFq5FZ',
                        normLawFirmId: 'NORG6WwFhHwrNkZyS9',
                        normLawFirmName: 'LIBERTY CENTER, A CALIFORNIA LIMITED PARTNERSHIP',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 11,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCjBVvNE5kcBCTsX',
                        normLawFirmId: 'NORGWyugV8xM7FUYUz',
                        normLawFirmName: 'LIBERTY CENTER (OF SOUTHERN CALIFORNIA)',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 11,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC9WT4UfgSbLxA63',
                        normLawFirmId: 'NORGmsmu9oxx8i3Z92',
                        normLawFirmName: 'LIBERTY CENTER/AIRPORT PLAZA LIMITED PARTNERSHIP',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 11,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCio9A4TBjd2oQUv',
                        normLawFirmId: 'NORGrpvX9ayMVrKu4p',
                        normLawFirmName: 'BOOKS FOR THE THOUGHTFUL, INC.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 11,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC98Ux2Xgf525wn8',
                        normLawFirmId: 'NORGrtzrE74fb37JZu',
                        normLawFirmName: 'LIBERTY LAW CENTER, P.C.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 9,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC4cwuoviLUmTcgH',
                        normLawFirmId: 'NORG8L9gcTJCw4Ki6A',
                        normLawFirmName: 'ROBERT L. SHEPARD, PROFESSIONAL LAW CORPORATION',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 6,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCMa8y5meVmB7Xgb',
                        normLawFirmId: 'NORGgCnSx7vi4SVLE5',
                        normLawFirmName: 'GOLDEN & CARDONA-LOYA, L.L.P.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 6,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC4QUmrcXBLkQado',
                        normLawFirmId: 'NORGhGqrCZbNfBBMDo',
                        normLawFirmName: 'HEMMING & ASSOCIATES, INC.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 5,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCFUYMSWiPSXbYJY',
                        normLawFirmId: 'NORGY6Cn29msmo3aia',
                        normLawFirmName: 'THE SANDS LAW FIRM, A.P.C.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 4,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCC7WUVhPx4bKzKm',
                        normLawFirmId: 'NORG9MsQGcupPhMQdX',
                        normLawFirmName: 'NEIL E. CAMPBELL, JR., A PROFESSIONAL LAW CORPORATION',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 4,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCSiPMUrtqtdAXzy',
                        normLawFirmId: 'NORGKw62jnrsBCY3TG',
                        normLawFirmName: 'LC SMITH',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 4,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCSH7PaCwBiX3pha',
                        normLawFirmId: 'NORGQVWatxoJqi8z8c',
                        normLawFirmName: 'FITZGERALD & MALK, A PROFESSIONAL LAW CORPORATION',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 4,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCDHxXWMhT4y6Nh5',
                        normLawFirmId: 'NORGaYa2GR8DCbCyUn',
                        normLawFirmName: 'FITZGERALD & CAMPBELL, A PROFESSIONAL LAW CORPORATION',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 4,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCChHZWxMbMNSVCU',
                        normLawFirmId: 'NORGgLq7W3v8n9dcen',
                        normLawFirmName: 'RENEE L. CAMPBELL, A PROFESSIONAL LAW CORPORATION',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 4,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCWFmBouaBKYaZe2',
                        normLawFirmId: 'NORGmJycT7JtZ6m5XA',
                        normLawFirmName: 'GLENN J. CAMPBELL, A PROFESSIONAL LAW CORPORATION',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 4,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCh2trRxfH2x2RWz',
                        normLawFirmId: 'NORGnm3PM3Jq9UVzXS',
                        normLawFirmName: 'FITZGERALD CHIROPRACTIC, PROFESSIONAL CORPORATION',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCMC74RD9qtvDpmy',
                        normLawFirmId: 'NORG3ybEnC4X7LscDz',
                        normLawFirmName: 'CONSUMER AFFAIRS LAW CENTER, INC.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC7Ppvdqr4GihHrQ',
                        normLawFirmId: 'NORG6thJqmN4F97qSX',
                        normLawFirmName: 'CONSUMER LAW CENTER OF THE WEST, INC.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCo8ZGZKBU9ikvTc',
                        normLawFirmId: 'NORGTAF74u7uhij97W',
                        normLawFirmName: 'CONSUMER ADVISORY CENTER INC.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCTBnQ6kEKNyNmdS',
                        normLawFirmId: 'NORGY7uzGbjgdtEYwo',
                        normLawFirmName: 'CONSUMER SURVEY CENTER, INC.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCEpyRu7NFCZCr7P',
                        normLawFirmId: 'NORGYkAoiPSuxrtfWp',
                        normLawFirmName: 'CONSUMER ROOFING CENTER, INC.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCnftokAjGC8WCTm',
                        normLawFirmId: 'NORGbJ4mimSfQmpUDD',
                        normLawFirmName: 'LUFTMAN HECK & ASSOCIATES L.L.P.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC9TfnMvvgBeREma',
                        normLawFirmId: 'NORGdBLzuNCbWcRt6P',
                        normLawFirmName: 'CONSUMER PROTECTION LEGAL SERVICES,INC.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCc5zN8MptcN975D',
                        normLawFirmId: 'NORGdGP4CSrepkhdiu',
                        normLawFirmName: 'CONSUMER LAW CENTER, INC.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCEJDXpKc9goxfEb',
                        normLawFirmId: 'NORGfe43xpna7z6fn5',
                        normLawFirmName:
                          'CONSUMER RIGHTS LAW CENTER, INC., A CALIFORNIA CORPORATION',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCPDjPaaR2JZu9KA',
                        normLawFirmId: 'NORGgvaezZudpKwEcM',
                        normLawFirmName: 'THE SANDS GROUP',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCC6CWBM5kYERULY',
                        normLawFirmId: 'NORGhLaG4e9mVpLP6S',
                        normLawFirmName: 'CONSUMER BROKERAGE CENTER, INC.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCTYMJVA56XbYpix',
                        normLawFirmId: 'NORGjPABHU4CvGP8Ug',
                        normLawFirmName: 'INJURY & CONSUMER LAW CENTER, INC.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCWLyKM7yn8CGKN2',
                        normLawFirmId: 'NORGnxwJEMvDrAtoAQ',
                        normLawFirmName: 'CONSUMER ADVOCACY CENTER INC.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC699HUi2LNj5gaJ',
                        normLawFirmId: 'NORGr3CtQRApHFKd5T',
                        normLawFirmName: 'CONSUMER HOPE CENTER, INC.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCayex9waUbu7JoG',
                        normLawFirmId: 'NORGt9mRPQfzdCSNqf',
                        normLawFirmName: 'CONSUMER RIGHTS CENTER, INC.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCZvRonWMSaKPNBY',
                        normLawFirmId: 'NORGD3AvKCiNbfszR6',
                        normLawFirmName: 'INLAND COUNTIES DENTAL SERVICES, INC.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC3UFn2g7gFsEd74',
                        normLawFirmId: 'NORGKL2fAugkaXXPYS',
                        normLawFirmName: 'KAZEROUNI LAW GROUP, A.P.C.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCbuKD4nC5tjLqRP',
                        normLawFirmId: 'NORGP9UEQe2jWTDfTG',
                        normLawFirmName: 'INLAND COUNTIES LEGAL SERVICESINC',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC7NWVhhjKXfFB9q',
                        normLawFirmId: 'NORGQUQUNtEH8xHZvC',
                        normLawFirmName: 'LAW OFFICE OF DANIEL EVERETT, INC.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCHo5iGD6Foxe5as',
                        normLawFirmId: 'NORGfNoidEhiQykjgn',
                        normLawFirmName: 'MADAEN LAW, INC.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC2kv4YvqFFsYQSR',
                        normLawFirmId: 'NORGh6EdZYWk9wifW2',
                        normLawFirmName: 'INLAND COUNTIES PENSION SERVICES, INC.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCSBNbxWsfCGHNNf',
                        normLawFirmId: 'NORGjuVG9zUHqBC8se',
                        normLawFirmName: 'INLAND COUNTIES INSURANCE SERVICES, INC.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCd72y6tzs2TEB6N',
                        normLawFirmId: 'NORGqo4S4xzwtHXoym',
                        normLawFirmName: 'HYDE & SWIGART, A.P.C.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCQcYTwnW3XctLhC',
                        normLawFirmId: 'NORGsM8cMT9HnWMzCD',
                        normLawFirmName: 'LAW OFFICE OF DANIEL AZIZI, A.P.C.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC8MDD72Bcwb2dXW',
                        normLawFirmId: 'NORG2GYhJF7GmRProR',
                        normLawFirmName: 'ROBERT L. WEINER MASTER BROKER, INC.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCkYkFi9jJCXjSqp',
                        normLawFirmId: 'NORG37Zrcp4gDziCt7',
                        normLawFirmName: 'HERZOG & YOUNG L.L.P.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC23T3Cwt6wKcsDM',
                        normLawFirmId: 'NORG4NWgchqBXuwfZd',
                        normLawFirmName: 'MILLER LAW OFFICE, P.C.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCczChyJXpATWswr',
                        normLawFirmId: 'NORG5Ys38vunsjTPH4',
                        normLawFirmName: 'LAW OFFICES OF GREGORY S. SILVER',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCCSM2pEVborTkGr',
                        normLawFirmId: 'NORG5qnpeFiG9zKCYh',
                        normLawFirmName: 'LAW OFFICES OF DANIEL G. LEWIS',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCk3r5Cdv7truaUX',
                        normLawFirmId: 'NORG6KoNg5YXE5B85R',
                        normLawFirmName: 'THE LITIGATION PRACTICE GROUP P.C.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCQse8iabWrEaRsC',
                        normLawFirmId: 'NORG6nbjRVYGXtJZ9J',
                        normLawFirmName: 'LAW OFFICES OF JOSEPH KW CHOEN P.C.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCeEzZgk44LLZsPg',
                        normLawFirmId: 'NORGCqdGdouXhYDG8A',
                        normLawFirmName: 'SUPERIOR WASH LOS ANGELES',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCkSe5nFG2eVyadV',
                        normLawFirmId: 'NORGD3mpDJoNLBxKSB',
                        normLawFirmName: 'DELTA GROUP, A CALIFORNIA LIMITED PARTNERSHIP, THE',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCU7WLmCbQfGWaSz',
                        normLawFirmId: 'NORGDPDV479xPoYiob',
                        normLawFirmName:
                          'LAW OFFICE OF MATTHEW J. BUZZELL, III, A PROFESSIONAL LAW CORPORATION',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCCPtSywNMgCJ8Cx',
                        normLawFirmId: 'NORGJEHeGWAjnVMwT4',
                        normLawFirmName: 'LAW OFFICES OF DANIEL HORLICK, A.P.C.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCcVz4xRVGz2TVLp',
                        normLawFirmId: 'NORGJZWceBM2famVx9',
                        normLawFirmName: 'SHASTA PORTFOLIO ASSOCIATES L.L.C.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC3fbtfu3XmboYYK',
                        normLawFirmId: 'NORGKu9PCVPDXKdXbu',
                        normLawFirmName: 'ENERGY PORTFOLIO ASSOCIATES L.L.C.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCXsypoFTdBaxKWb',
                        normLawFirmId: 'NORGNpC84ESgVwdGFV',
                        normLawFirmName: 'LAW OFFICES OF DANIEL MCCAMMON, A.P.C.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC9TWsFV3Mv2r8SD',
                        normLawFirmId: 'NORGNuaSTyRinJw5ci',
                        normLawFirmName: 'MUSICK, PEELER & GARRETT L.L.P.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCQyhQvtW4Yk5TJ7',
                        normLawFirmId: 'NORGPCJE9pFywYeq57',
                        normLawFirmName: 'LAW OFFICES OF DANIEL HOFFMAN, A.P.C.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCYdw3jWmvbY7Mq4',
                        normLawFirmId: 'NORGQwXkrVHBSz5wSQ',
                        normLawFirmName: 'VANDER MOLEN & MALIN LAW OFFICES, L.L.P.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCC36RxoV57xd8oJ',
                        normLawFirmId: 'NORGT3Xpbm8JnKjksa',
                        normLawFirmName: 'LAW OFFICE OF MATTHEW CLENDENIN, A.P.C.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCWVinQrZgQhGJAb',
                        normLawFirmId: 'NORGVyrFk9Gsy69SNj',
                        normLawFirmName: 'LEVINE, SALBERG & JORGENSEN L.L.P.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCJsXcwNK2kJk2vJ',
                        normLawFirmId: 'NORGWnDVgZ53g2F4Wb',
                        normLawFirmName: 'JORGENSEN & SALBERG, L.L.P.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCKuHZe6SsnzBGNr',
                        normLawFirmId: 'NORGWtwZKxBkfmJ9u4',
                        normLawFirmName: 'PARAMETRIC PORTFOLIO ASSOCIATES L.L.C.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCJjUeQUVy8j7Tsz',
                        normLawFirmId: 'NORGYkoUAhcggAahK6',
                        normLawFirmName: 'LAW OFFICE OF MATTHEW SHAYEFAR, P.C.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCbV6ADc4kjjY5o4',
                        normLawFirmId: 'NORGaxUAMjWecURG2g',
                        normLawFirmName: 'DELTA LAW GROUP, A PROFESSIONAL LAW CORPORATION',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC4RERrzWDtvkhCt',
                        normLawFirmId: 'NORGb2Ep3f4zEfrmNa',
                        normLawFirmName: 'FOOS GAVIN LAW FIRM, P.C.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCYhjjYLYkbhoeLV',
                        normLawFirmId: 'NORGc52zufmbQuJMxy',
                        normLawFirmName: 'CHING & SETO A.P.C.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCFvGkQr9MEnpgAj',
                        normLawFirmId: 'NORGcBsSQNBiiLxqsV',
                        normLawFirmName: 'PORTFOLIO REALTY ASSOCIATES, L.P.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCKgEredi5oy2Avk',
                        normLawFirmId: 'NORGdPmSDKqVUpHUVi',
                        normLawFirmName: 'GUARDIAN LITIGATION GROUP, P.C.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC6uaP9hCoBKcqY5',
                        normLawFirmId: 'NORGeqPVaxzWHqVnxS',
                        normLawFirmName: 'THE LAW OFFICE OF DANIEL SCOTT BROWN, INC.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCmf9ny4twbyB9BV',
                        normLawFirmId: 'NORGf5ZwxP9Kn8o2PZ',
                        normLawFirmName: 'THE LAW OFFICES OF DANIEL KIM, CORPORATION',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCMW48NQYQSjwNeE',
                        normLawFirmId: 'NORGfQnQWYyYhjvmJE',
                        normLawFirmName: 'LAW OFFICES OF DANIEL AN, P.C.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCbfyExgNhYoesZ8',
                        normLawFirmId: 'NORGhQ2BZv6x2stVtt',
                        normLawFirmName: 'LAW OFFICE OF MATTHEW PARE, A.P.C.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCmZcaakMXiPTmSp',
                        normLawFirmId: 'NORGkMmH6supAgTaNB',
                        normLawFirmName: 'LAW OFFICES OF CHRISTOPHER MULDER',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCmzzabhbj6euFnk',
                        normLawFirmId: 'NORGm7haNjKBi9PVPH',
                        normLawFirmName: 'FORD, WALKER, HAGGERTY & BEHAR, L.L.P.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCPhmegTTQL2Czhz',
                        normLawFirmId: 'NORGnLQzupt5kocNMr',
                        normLawFirmName: 'THE LAW OFFICE OF MATTHEW WILHOIT LTD.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRChw53NKdhMj58mU',
                        normLawFirmId: 'NORGpN9dWyer4i2Hry',
                        normLawFirmName:
                          'LAW OFFICES OF DANIEL SHANFIELD - IMMIGRATION DEFENSE, P.C.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCbeLqKRMUf9efGR',
                        normLawFirmId: 'NORGpUnpSZ8AzStNXq',
                        normLawFirmName: 'CARIBFORNIA PORTFOLIO ASSOCIATES L.L.C.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCCzjzkj9xNZdJWL',
                        normLawFirmId: 'NORGpddqnf8e8eS4v3',
                        normLawFirmName: 'LAW OFFICES OF CHRISTOPHER MONGE, LP, THE',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCP7EHBFaPznat5b',
                        normLawFirmId: 'NORGppKxekmyuyEt5b',
                        normLawFirmName: 'ARMENTA LAW, INC.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCJnqiExtwycbYM9',
                        normLawFirmId: 'NORGqW7amgh9HZK3Aj',
                        normLawFirmName: 'LAW OFFICES OF DANIEL MOADDEL',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCkcswRSPG4TUekQ',
                        normLawFirmId: 'NORGqzcsq4b4B4qWEj',
                        normLawFirmName: 'COHEN LAW FIRM, A.P.C.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCoTPu6QCHn8ZHQE',
                        normLawFirmId: 'NORGrRJPiptLiYu2b9',
                        normLawFirmName: 'SCHLUETER LAW FIRM, P.C.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCaMPqmWVfog39Hh',
                        normLawFirmId: 'NORGtiBkKjEpiDLtBz',
                        normLawFirmName: 'LITIGATION SOLUTIONS LAW GROUP L.L.P.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCSpTmGXqPwviZvu',
                        normLawFirmId: 'NORGvqEg3wWMbvMnzg',
                        normLawFirmName: 'CONSERVATIVE PORTFOLIO ASSOCIATES',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCSiCBBniB7vsDhB',
                        normLawFirmId: 'NORGwJXq4yuDfoGFNw',
                        normLawFirmName: 'PARAMETRIC PORTFOLIO ASSOCIATES, INC.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCnGeDqii3eKomTg',
                        normLawFirmId: 'NORGyy97K3yeEqcfPd',
                        normLawFirmName: 'LAW OFFICES OF JORGENSEN & SALBERG, L.L.P.',
                        object: 'CaseCountAnalyticsByNormLawFirm',
                      },
                    ],
                    totalCaseCount: 97,
                    totalNormLawFirmCount: 86,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(CaseCountAnalyticsByNormLawFirmResponseSchema),
              ),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sample400AnalyticsQuery: {
                  value: {
                    code: 'UN400',
                    details: 'caseFiledDate is not in a required format',
                    message: 'INVALID_INPUT',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sample404AnalyticsQuery: {
                  value: {
                    code: 'UN404',
                    details: 'caseTypeId not found',
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    code: 'UN500',
                    details: 'Has encountered a situation which needs to be handled.',
                    message: 'INTERNAL_SERVER_ERROR',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Case Count Analytics by Opposing Norm Law Firm.',
      tags: ['Case Analytics API'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          normLawFirmId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
