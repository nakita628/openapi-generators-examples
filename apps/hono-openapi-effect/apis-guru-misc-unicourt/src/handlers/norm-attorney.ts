import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  AssociatedNormJudgeResponseSchema,
  AssociatedNormLawFirmResponseSchema,
  AssociatedNormPartyResponseSchema,
  CaseCountAnalyticsByNormAttorneyResponseSchema,
  ExceptionSchema,
  NormAttorneySchema,
} from '../components'

export const normAttorneyHandler = new Hono()
  .get(
    '/normAttorney/:normAttorneyId',
    describeRoute({
      description:
        'The Norm Attorney API allows you to look up Attorney Details by normAttorneyId.',
      operationId: 'getNormAttorneyById',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleAnalyticsQuery: {
                  value: {
                    attorneyAnalyticsAPI: {
                      associatedNormJudgesAPI:
                        'https://enterpriseapi.unicourt.com/normAttorney/NATYs4P6kDBkhKL8CF/associatedNormJudges?pageNumber=1',
                      associatedNormLawFirmsAPI:
                        'https://enterpriseapi.unicourt.com/normAttorney/NATYs4P6kDBkhKL8CF/associatedNormLawFirms?pageNumber=1',
                      associatedNormPartiesAPI:
                        'https://enterpriseapi.unicourt.com/normAttorney/NATYs4P6kDBkhKL8CF/associatedNormParties?pageNumber=1',
                      caseCountAnalyticsByOpposingNormAttorneyAPI:
                        'https://enterpriseapi.unicourt.com/normAttorney/NATYs4P6kDBkhKL8CF/caseCountAnalyticsByOpposingNormAttorney?pageNumber=1',
                      caseCountAnalyticsByOpposingNormLawFirmAPI: null,
                      caseCountAnalyticsByOpposingNormPartyAPI: null,
                      normAttorneyAPI:
                        'https://enterpriseapi.unicourt.com/normAttorney/NATYs4P6kDBkhKL8CF',
                      object: 'AttorneyAnalyticsAPI',
                    },
                    barRecordArray: [
                      {
                        admittedDate: '1980-10-21T00:00:00+00:00',
                        barNumber: '101800',
                        barSourceData: {
                          administrativeActionsArray: [],
                          admissionType: null,
                          advancedDegreeArray: [],
                          appellateCourtDistrict: null,
                          appellateDivisionDepartment: null,
                          attorneyGroup: null,
                          authorized: null,
                          barLawFirm: 'MONTALBANO LAW LLC',
                          barServiceClass: null,
                          barStatusArray: [],
                          bio: null,
                          boardCertificationsArray: [],
                          boardDistrict: null,
                          circuit: null,
                          clientsRepresentedArray: [],
                          comments: null,
                          committeesArray: [],
                          courtHistoryArray: [],
                          courtOfAdmissions: null,
                          courtServiceEmail: null,
                          disciplinaryHistoryArray: [],
                          disciplineSummariesArray: [],
                          dismissalsArray: [],
                          district: null,
                          employmentHistoryArray: [],
                          expirationDate: null,
                          feesOptionsArray: [],
                          firmSize: null,
                          firmWebsite: null,
                          firstAdmittedDate: null,
                          firstAdmittedYear: null,
                          homeCounty: null,
                          inGoodStanding: null,
                          insurance: null,
                          involvementsArray: [],
                          judicialDistrict: null,
                          jurisType: 'A',
                          languagesArray: [],
                          lastRenewalDate: null,
                          lawSchoolArray: [],
                          legalSpecialityArray: [],
                          licenseType: null,
                          name: {
                            firstName: 'JOHN',
                            lastName: 'MONTALBANO',
                            middleName: 'N',
                            name: 'JOHN N MONTALBANO',
                            prefix: null,
                            suffix: null,
                          },
                          nextRegistration: null,
                          nextRenewalDate: null,
                          object: 'BarSourceData',
                          openActionStatusArray: [],
                          otherJurisdictionArray: [],
                          otherNameArray: [],
                          parish: null,
                          pendingProceedingArray: [],
                          position: null,
                          practiceAreaArray: [],
                          practiceLocationArray: [],
                          privateLawPractice: null,
                          profileLastCertified: null,
                          publicHearingArray: [],
                          reasonForInactivation: null,
                          relatedCasesArray: [],
                          sectionsArray: [],
                          servicesArray: [],
                          sourceInfo: null,
                          statewideGrievanceCommitteeHistoryArray: [],
                          status: 'ACTIVE',
                          statusDate: null,
                          statusHint: null,
                          statusHistoryArray: [],
                          tenYearDisciplineArray: [],
                          undergraduateSchool: null,
                          yearsOfPractice: null,
                        },
                        barSourceType: 'state_bar',
                        contact: {
                          addressArray: [
                            {
                              city: 'WEST HARTFORD',
                              countryCode: 'US',
                              countryName: 'UNITED STATES OF AMERICA',
                              firstFetchDate: '2019-10-14T00:00:00+00:00',
                              isVisible: false,
                              lastFetchDate: '2021-04-29T01:46:07+00:00',
                              latitude: null,
                              longitude: null,
                              object: 'Address',
                              stateCode: 'CT',
                              stateName: 'CONNECTICUT',
                              streetAddress1: '81 SOUTH MAIN STREET',
                              streetAddress2: 'SUITE 1-A',
                              zip: '06107',
                              zip4: null,
                            },
                            {
                              city: 'WEST HARTFORD',
                              countryCode: 'US',
                              countryName: 'UNITED STATES OF AMERICA',
                              firstFetchDate: '2023-02-08T07:24:53+00:00',
                              isVisible: true,
                              lastFetchDate: '2023-02-08T07:24:53+00:00',
                              latitude: null,
                              longitude: null,
                              object: 'Address',
                              stateCode: 'CT',
                              stateName: 'CONNECTICUT',
                              streetAddress1: '81 SOUTH MAIN STREET',
                              streetAddress2: 'SUITE 1',
                              zip: '06107',
                              zip4: null,
                            },
                          ],
                          emailArray: [],
                          object: 'Contact',
                          phoneNumberArray: [
                            {
                              firstFetchDate: '2019-10-14T00:00:00+00:00',
                              isVisible: true,
                              lastFetchDate: '2023-02-08T07:24:53+00:00',
                              object: 'Phone',
                              phoneNumber: '(860) 519-5400',
                              phoneType: 'PHONE',
                            },
                          ],
                        },
                        firstFetchDate: '2019-10-14T00:00:00+00:00',
                        inactivationDate: null,
                        lastFetchDate: '2023-02-08T07:24:53+00:00',
                        lastFetchDateWithUpdates: '2023-02-08T07:24:53+00:00',
                        object: 'BarRecord',
                        stateCode: 'CT',
                        status: 'Active',
                      },
                    ],
                    caseAnalyticsAPI: {
                      caseCountAnalyticsByAreaOfLawAPI:
                        'https://enterpriseapi.unicourt.com/caseCountAnalyticsByAreaOfLaw?q=normAttorneyId:NATYs4P6kDBkhKL8CF&pageNumber=1',
                      caseCountAnalyticsByCaseClassAPI:
                        'https://enterpriseapi.unicourt.com/caseCountAnalyticsByCaseClass?q=normAttorneyId:NATYs4P6kDBkhKL8CF&pageNumber=1',
                      caseCountAnalyticsByCaseTypeAPI:
                        'https://enterpriseapi.unicourt.com/caseCountAnalyticsByCaseType?q=normAttorneyId:NATYs4P6kDBkhKL8CF&pageNumber=1',
                      caseCountAnalyticsByCaseTypeGroupAPI:
                        'https://enterpriseapi.unicourt.com/caseCountAnalyticsByCaseTypeGroup?q=normAttorneyId:NATYs4P6kDBkhKL8CF&pageNumber=1',
                      caseCountAnalyticsByCourtAPI:
                        'https://enterpriseapi.unicourt.com/caseCountAnalyticsByCourt?q=normAttorneyId:NATYs4P6kDBkhKL8CF&pageNumber=1',
                      caseCountAnalyticsByCourtLocationAPI:
                        'https://enterpriseapi.unicourt.com/caseCountAnalyticsByCourtLocation?q=normAttorneyId:NATYs4P6kDBkhKL8CF&pageNumber=1',
                      caseCountAnalyticsByCourtSystemAPI:
                        'https://enterpriseapi.unicourt.com/caseCountAnalyticsByCourtSystem?q=normAttorneyId:NATYs4P6kDBkhKL8CF&pageNumber=1',
                      caseCountAnalyticsByCourtTypeAPI:
                        'https://enterpriseapi.unicourt.com/caseCountAnalyticsByCourtType?q=normAttorneyId:NATYs4P6kDBkhKL8CF&pageNumber=1',
                      caseCountAnalyticsByJurisdictionGeoAPI:
                        'https://enterpriseapi.unicourt.com/caseCountAnalyticsByJurisdictionGeo?q=normAttorneyId:NATYs4P6kDBkhKL8CF&pageNumber=1',
                      caseCountAnalyticsByPartyRoleAPI: null,
                      caseCountAnalyticsByPartyRoleGroupAPI: null,
                      object: 'CaseAnalyticsAPI',
                      totalCases: 1,
                    },
                    caseSearchAPI:
                      'https://enterpriseapi.unicourt.com/caseSearch/CSRCevLxhaevGgY3DR',
                    firstName: 'JOHN',
                    hasAssociatedPublicData: true,
                    lastName: 'MONTALBANO',
                    middleName: 'N',
                    name: 'JOHN N MONTALBANO',
                    normAttorneyId: 'NATYs4P6kDBkhKL8CF',
                    object: 'NormAttorney',
                    similarNormAttorneyArray: [
                      {
                        barRecordPreviewArray: [
                          {
                            barNumber: '352028',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'MA',
                          },
                        ],
                        name: 'JOHN N MONTALBANO',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYrdWgA75Z6TjzGb',
                        normAttorneyId: 'NATYrdWgA75Z6TjzGb',
                        normAttorneySimilarityScore: 0.16,
                        object: 'SimilarNormAttorney',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(NormAttorneySchema)),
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
                    details: 'Normalised Attorney Not Found',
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
      summary: 'Norm Attorney Details.',
      tags: ['Attorney Analytics API'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          normAttorneyId: Schema.String.check(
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
    '/normAttorney/:normAttorneyId/associatedNormJudges',
    describeRoute({
      description:
        'Returns a list of Judges faced by the Attorney.\n## Terms and Connectors\n| Connector | Schema   | Description  | Example |\n| ------| ------| ------|------|\n| **AND** ||Find analytics containing all connected terms. The word AND does not have to be capitalized.|**courtId:"CORTV4vCEaKrhystBz"  AND  courtLocationId:"COLO6b82CkRqS846hx"**|\n| **IN()** || Allows you to specify multiple values, for a limit of up to 10.| **courtId IN ("CORTV4vCEaKrhystBz", "CORTKQiA4LJuv54tEj")**|\n| **courtId** | Multiple Ids Allowed |Find Analytics for a particular Court Object. | **courtId:"CORTV4vCEaKrhystBz"** |\n| **courtSystemId** | Multiple Ids Allowed  |Find Analytics for a particular Court System Object. | **courtSystemId:"COSYACHBdMewtaG5DY"** |\n| **courtTypeId** | Multiple Ids Allowed |Find Analytics for a particular Court Type Object. | **courtTypeId:"COTPm8jjc2PAydpFhq"** |\n| **courtLocationId** | Multiple Ids Allowed  |Find Analytics for a particular Court Location Object. | **courtLocationId:"COLO6b82CkRqS846hx"** |\n| **caseTypeId** | Multiple Ids Allowed  |Find Analytics for a particular Case Type Object. | **caseTypeId:"CTYPATMYyaJekdgj2c"** |\n| **caseTypeGroupId** | Multiple Ids Allowed  |Find Analytics for a particular Case Type Group Object. | **caseTypeGroupId:"CTYG8gZ6hPRKhhYi4Y"** |\n| **areaOfLawId** | Multiple Ids Allowed  |Find Analytics for a particular Area Of Law Object. | **areaOfLawId:"AOFL2UxEWfVmTPMyqf"** |\n| **caseClassId** | Multiple Ids Allowed  |Find Analytics for a particular Case Class Category Object. | **caseClassId:"CSCLNjbKTN7Yfo2wdb"** |\n| **caseFiledDate** | Single Allowed |Find Analytics within a particular date range. | **caseFiledDate:[2018-05-08T00:00:00+00:00TO2019-05-08T00:00:00+00:00]** |\n| **JurisdictionGeo** | Multiple filters Allowed |Find Analytics within a particular Jurisdiction Geo. | **(JurisdictionGeo:(state:"California"))** |\n| **confidenceScore** | Single Allowed |Find Analytics for a given ConfidenceScore  | **confidenceScore>=0.5** |\n| **bestMatch** | Single Allowed |True if the normEntity has the highest Confidence Score of all possible normEntities | **bestMatch:true** |\n<br>\n## Example Query\nQuery to get all judges associated with attorney with norm id NATYfwmXwRHS279WPY of all cases with case type id CTYPATMYyaJekdgj2c and  case filed date between Jan 1st, 2017 to Nov 30th,2021<br>\nq=caseTypeId:"CTYPATMYyaJekdgj2c" AND caseFiledDate:[2017-01-01T00:00:00+00:00TO2021-11-30T00:00:00+00:00]\n<br><br>\n',
      operationId: 'getNormJudgesAssociatedWithNormAttorney',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleAnalyticsQuery: {
                  value: {
                    associatedNormJudgeArray: [
                      {
                        caseCount: 752,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCTPv9UcxV2CD7y7',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-12T00:00:00+00:00',
                          lastCaseFiledDate: '2020-10-02T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'GARRETT',
                        lastName: 'WONG',
                        middleName: 'L.',
                        name: 'GARRETT L. WONG',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDJc8CdRtk2Z9Urd',
                        normJudgeId: 'NJUDJc8CdRtk2Z9Urd',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 314,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC6Lzyxr2XKUh9ob',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-27T00:00:00+00:00',
                          lastCaseFiledDate: '2017-11-15T00:00:00+00:00',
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
                        caseCount: 314,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC4D2oWHPJe8WKeR',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-27T00:00:00+00:00',
                          lastCaseFiledDate: '2017-11-15T00:00:00+00:00',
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
                        caseCount: 249,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCcSrKirqZKq7izD',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-12T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-24T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'SAMUEL',
                        lastName: 'FENG',
                        middleName: 'K.',
                        name: 'SAMUEL K. FENG',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDoUAPpnJv6Y9Vrf',
                        normJudgeId: 'NJUDoUAPpnJv6Y9Vrf',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 227,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCRsAdJRjTK9EPwf',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-04T00:00:00+00:00',
                          lastCaseFiledDate: '2020-10-15T00:00:00+00:00',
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
                        caseCount: 227,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC6bsKpMcxgboKud',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-04T00:00:00+00:00',
                          lastCaseFiledDate: '2020-10-15T00:00:00+00:00',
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
                        caseCount: 217,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCFRonNj63rfNeCd',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-05-11T00:00:00+00:00',
                          lastCaseFiledDate: '2021-04-13T00:00:00+00:00',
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
                        caseCount: 217,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCJ2ahxZfnrbihZj',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-05-11T00:00:00+00:00',
                          lastCaseFiledDate: '2021-04-13T00:00:00+00:00',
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
                        caseCount: 208,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCKBLmp3mefAGtVt',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-05-11T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-09T00:00:00+00:00',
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
                        caseCount: 208,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC3H26NZA5mJTtBk',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-05-11T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-09T00:00:00+00:00',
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
                        caseCount: 108,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCZ8toafj5L7nmVC',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-12T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-25T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'TERI',
                        lastName: 'JACKSON',
                        middleName: 'L.',
                        name: 'TERI L. JACKSON',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDGo5JE68Bc9gRZH',
                        normJudgeId: 'NJUDGo5JE68Bc9gRZH',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 80,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCfdRCojvxhts4FH',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-12-06T00:00:00+00:00',
                          lastCaseFiledDate: '2019-06-27T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'JEFFREY',
                        lastName: 'BRAND',
                        middleName: null,
                        name: 'BRAND JEFFREY',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDPZFLHr6GF4v3Cs',
                        normJudgeId: 'NJUDPZFLHr6GF4v3Cs',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 80,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCajQvSZTt4b9hrC',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-12-06T00:00:00+00:00',
                          lastCaseFiledDate: '2019-06-27T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'JEFFREY',
                        lastName: 'BRAND',
                        middleName: null,
                        name: 'JEFFREY BRAND',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDovzyUjhvMQ6wB9',
                        normJudgeId: 'NJUDovzyUjhvMQ6wB9',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 58,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC7zTiL6wx6AutX3',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-12-06T00:00:00+00:00',
                          lastCaseFiledDate: '2020-10-02T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'VICTORIA',
                        lastName: 'KOLAKOWSKI',
                        middleName: null,
                        name: 'KOLAKOWSKI VICTORIA',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDMKqcDxNtxp82zb',
                        normJudgeId: 'NJUDMKqcDxNtxp82zb',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 58,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCkqHkyqcincw6Q3',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-12-06T00:00:00+00:00',
                          lastCaseFiledDate: '2020-10-02T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'VICTORIA',
                        lastName: 'KOLAKOWSKI',
                        middleName: null,
                        name: 'VICTORIA KOLAKOWSKI',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDUTxrfv5mtS8LDS',
                        normJudgeId: 'NJUDUTxrfv5mtS8LDS',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 42,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC5UYrFUg344P5oA',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-19T00:00:00+00:00',
                          lastCaseFiledDate: '2020-04-14T00:00:00+00:00',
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
                        caseCount: 42,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCioWbEqqu3VjdTP',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-19T00:00:00+00:00',
                          lastCaseFiledDate: '2020-04-14T00:00:00+00:00',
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
                        caseCount: 37,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCiGUP3YuabEjKCz',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-21T00:00:00+00:00',
                          lastCaseFiledDate: '2018-12-10T00:00:00+00:00',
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
                        caseCount: 37,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC56q6C32YVNQgMN',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-21T00:00:00+00:00',
                          lastCaseFiledDate: '2018-12-10T00:00:00+00:00',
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
                        caseCount: 34,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCekmAFbVhXKRmwL',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-02-16T00:00:00+00:00',
                          lastCaseFiledDate: '2018-12-07T00:00:00+00:00',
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
                        caseCount: 34,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC2EhpBQLDVBRi2N',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-02-16T00:00:00+00:00',
                          lastCaseFiledDate: '2018-12-07T00:00:00+00:00',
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
                        caseCount: 32,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCE8m4zgx7Pi3D57',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-07-19T00:00:00+00:00',
                          lastCaseFiledDate: '2020-04-20T00:00:00+00:00',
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
                        caseCount: 31,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCNiyXhjahhF2ZGT',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-07-03T00:00:00+00:00',
                          lastCaseFiledDate: '2020-10-06T00:00:00+00:00',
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
                        caseCount: 31,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC89MQAoVkbrbhUa',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-07-03T00:00:00+00:00',
                          lastCaseFiledDate: '2020-10-06T00:00:00+00:00',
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
                        caseCount: 30,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC2HnK7cXA6wPdcQ',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-09-22T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-19T00:00:00+00:00',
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
                        caseCount: 30,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCi5LTM9bZwkE7GE',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-09-22T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-19T00:00:00+00:00',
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
                        caseCount: 30,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCh9rdrX69UidzwQ',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-05-08T00:00:00+00:00',
                          lastCaseFiledDate: '2020-10-05T00:00:00+00:00',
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
                        caseCount: 29,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCfD347tEbjKGH5Q',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-21T00:00:00+00:00',
                          lastCaseFiledDate: '2019-01-15T00:00:00+00:00',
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
                        caseCount: 29,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC3UUBQCqrufPBq5',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-04-06T00:00:00+00:00',
                          lastCaseFiledDate: '2020-04-15T00:00:00+00:00',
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
                        caseCount: 29,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCVDqYgMhPbzF5Nb',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-21T00:00:00+00:00',
                          lastCaseFiledDate: '2019-01-15T00:00:00+00:00',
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
                        caseCount: 28,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCEqK657C6KLesbd',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-21T00:00:00+00:00',
                          lastCaseFiledDate: '2020-01-23T00:00:00+00:00',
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
                        caseCount: 28,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCNpsThdDz2ZFnQH',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-09-07T00:00:00+00:00',
                          lastCaseFiledDate: '2020-10-15T00:00:00+00:00',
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
                        caseCount: 28,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCVVRqeL4WYam82R',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-09-07T00:00:00+00:00',
                          lastCaseFiledDate: '2020-10-15T00:00:00+00:00',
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
                        caseCount: 28,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCEokYXEaRJtjgr2',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-21T00:00:00+00:00',
                          lastCaseFiledDate: '2020-01-23T00:00:00+00:00',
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
                        caseCount: 25,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC2kTPYH8rNR94T5',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-06-26T00:00:00+00:00',
                          lastCaseFiledDate: '2018-07-16T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'KIMBERLY',
                        lastName: 'COLWELL',
                        middleName: null,
                        name: 'KIMBERLY COLWELL',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDKadqfDmqZnXTLn',
                        normJudgeId: 'NJUDKadqfDmqZnXTLn',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 25,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCcoBYV5JvfXPoUn',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-06-26T00:00:00+00:00',
                          lastCaseFiledDate: '2018-07-16T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'KIMBERLY',
                        lastName: 'COLWELL',
                        middleName: 'E.',
                        name: 'KIMBERLY E. COLWELL',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDudzgSHdc5VYDB5',
                        normJudgeId: 'NJUDudzgSHdc5VYDB5',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 24,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCHMhJihF2N2Di4b',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-02-06T00:00:00+00:00',
                          lastCaseFiledDate: '2020-02-28T00:00:00+00:00',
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
                        caseCount: 23,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCKvX6SFsZ9syyPn',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-10T00:00:00+00:00',
                          lastCaseFiledDate: '2020-02-27T00:00:00+00:00',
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
                        caseCount: 23,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCYKp8c3Uv9D5LL7',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-10T00:00:00+00:00',
                          lastCaseFiledDate: '2020-02-27T00:00:00+00:00',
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
                        caseCount: 23,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCHqZgMCCPdCwNTd',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-20T00:00:00+00:00',
                          lastCaseFiledDate: '2020-09-28T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'WILLIAM',
                        lastName: 'STEWART',
                        middleName: 'D.',
                        name: 'WILLIAM D. STEWART',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDRWCXV6GkdFuoU9',
                        normJudgeId: 'NJUDRWCXV6GkdFuoU9',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 22,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCkemR2QtQLPYExd',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-08-07T00:00:00+00:00',
                          lastCaseFiledDate: '2020-10-01T00:00:00+00:00',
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
                        caseCount: 22,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCWGLh4zcp3wCRRf',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-08-07T00:00:00+00:00',
                          lastCaseFiledDate: '2020-10-01T00:00:00+00:00',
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
                        caseCount: 20,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCMmS3kQLjoNMavf',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-23T00:00:00+00:00',
                          lastCaseFiledDate: '2020-10-19T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'ETHAN',
                        lastName: 'SCHULMAN',
                        middleName: 'P.',
                        name: 'ETHAN P. SCHULMAN',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUD5EDLpBrMCDdPSV',
                        normJudgeId: 'NJUD5EDLpBrMCDdPSV',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 16,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCbCRdwWL3yDWp4Y',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-05-26T00:00:00+00:00',
                          lastCaseFiledDate: '2018-01-03T00:00:00+00:00',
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
                        caseCount: 16,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCDYU9Pg9T52FPYX',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-05-26T00:00:00+00:00',
                          lastCaseFiledDate: '2018-01-03T00:00:00+00:00',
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
                        caseCount: 16,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC2CLG5KTs9cbrT8',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-05-26T00:00:00+00:00',
                          lastCaseFiledDate: '2017-12-26T00:00:00+00:00',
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
                        caseCount: 16,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCYxuLDZvUr6Hqrn',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-05-26T00:00:00+00:00',
                          lastCaseFiledDate: '2017-12-26T00:00:00+00:00',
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
                        caseCount: 15,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC2d2fzzTghuNpyT',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-04T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-21T00:00:00+00:00',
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
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCifT9ECkPqeqRBf',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-08-28T00:00:00+00:00',
                          lastCaseFiledDate: '2020-10-02T00:00:00+00:00',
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
                        caseCount: 15,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCdMcssUf6cmCCqs',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-08-28T00:00:00+00:00',
                          lastCaseFiledDate: '2020-10-02T00:00:00+00:00',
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
                        caseCount: 14,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCidJHmT3ewhcCp6',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-05-08T00:00:00+00:00',
                          lastCaseFiledDate: '2018-08-24T00:00:00+00:00',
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
                        caseCount: 14,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCoVSHgFdKSDPGGK',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-05-26T00:00:00+00:00',
                          lastCaseFiledDate: '2020-09-21T00:00:00+00:00',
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
                        caseCount: 14,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCWU9v5wPzNN8pPx',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-04-15T00:00:00+00:00',
                          lastCaseFiledDate: '2020-08-25T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'JEROLD',
                        lastName: 'TURNER',
                        middleName: null,
                        name: 'JEROLD TURNER',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDgq3CspLNRsJ6eV',
                        normJudgeId: 'NJUDgq3CspLNRsJ6eV',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 12,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCBJfCdfsKRoRp5E',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-22T00:00:00+00:00',
                          lastCaseFiledDate: '2018-03-21T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'JAMES',
                        lastName: 'STOELKER',
                        middleName: 'L.',
                        name: 'JAMES L. STOELKER',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDHGhUKBoxtDapob',
                        normJudgeId: 'NJUDHGhUKBoxtDapob',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 12,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCR87THZKTRQFRhM',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-12-05T00:00:00+00:00',
                          lastCaseFiledDate: '2020-10-05T00:00:00+00:00',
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
                        caseCount: 12,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCa9ngPLmvDnNXkG',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-05-08T00:00:00+00:00',
                          lastCaseFiledDate: '2020-03-12T00:00:00+00:00',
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
                        caseCount: 11,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCWFiLu8Jphpboon',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-22T00:00:00+00:00',
                          lastCaseFiledDate: '2020-08-26T00:00:00+00:00',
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
                        caseCount: 11,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC7JHnPTqux3VoEk',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-02-01T00:00:00+00:00',
                          lastCaseFiledDate: '2019-05-13T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'HAROLD',
                        lastName: 'KAHN',
                        middleName: 'E.',
                        name: 'HAROLD E. KAHN',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDMcndwT4bRVpQ6u',
                        normJudgeId: 'NJUDMcndwT4bRVpQ6u',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 11,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCciavQC6VoqQSf6',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-07-24T00:00:00+00:00',
                          lastCaseFiledDate: '2017-10-16T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'AMY',
                        lastName: 'YERKEY',
                        middleName: null,
                        name: 'AMY YERKEY',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDrhNUmmp5zmMbVK',
                        normJudgeId: 'NJUDrhNUmmp5zmMbVK',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 10,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC6W2TyknKcCQb4g',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-08-28T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-18T00:00:00+00:00',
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
                        caseCount: 10,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCVFEYBiHAKiBbHM',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-04T00:00:00+00:00',
                          lastCaseFiledDate: '2017-06-21T00:00:00+00:00',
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
                        caseCount: 10,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCVWFw5MDyCY5meF',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-04-05T00:00:00+00:00',
                          lastCaseFiledDate: '2017-08-28T00:00:00+00:00',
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
                        caseCount: 10,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC2DLJmkGZv9U6Dc',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-04-05T00:00:00+00:00',
                          lastCaseFiledDate: '2017-08-28T00:00:00+00:00',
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
                        caseCount: 9,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCDYE3MMwKwJN3Qq',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-22T00:00:00+00:00',
                          lastCaseFiledDate: '2018-05-11T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'RALPH',
                        lastName: 'HOFER',
                        middleName: 'C.',
                        name: 'RALPH C. HOFER',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDBaNygrscKtdo4i',
                        normJudgeId: 'NJUDBaNygrscKtdo4i',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 9,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC7bMv7q7hF8DT4Z',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-22T00:00:00+00:00',
                          lastCaseFiledDate: '2018-05-10T00:00:00+00:00',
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
                        caseCount: 9,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCha66foCxGJ7EBk',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-06-26T00:00:00+00:00',
                          lastCaseFiledDate: '2018-12-12T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'DAVID',
                        lastName: 'WOLF',
                        middleName: null,
                        name: 'DAVID WOLF',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDV8DAKuveabwNGr',
                        normJudgeId: 'NJUDV8DAKuveabwNGr',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 8,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRChHiEGyEE9mdG2t',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-07-23T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-17T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'EUMI',
                        lastName: 'LEE',
                        middleName: null,
                        name: 'EUMI LEE',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDmgVbYWF6F8JWNZ',
                        normJudgeId: 'NJUDmgVbYWF6F8JWNZ',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 8,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCC96RizfHqmN3eS',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-07-23T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-17T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'EUMI',
                        lastName: 'LEE',
                        middleName: null,
                        name: 'LEE EUMI',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDqVAzWJSB5C88DR',
                        normJudgeId: 'NJUDqVAzWJSB5C88DR',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 7,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC6VJF5v2EqoXTwz',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-02-05T00:00:00+00:00',
                          lastCaseFiledDate: '2020-03-04T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'GERARDO',
                        lastName: 'SANDOVAL',
                        middleName: 'C.',
                        name: 'GERARDO C. SANDOVAL',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDCUAitzv7Tcwy53',
                        normJudgeId: 'NJUDCUAitzv7Tcwy53',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 7,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCWwNTAVBeMBC9o4',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-02-05T00:00:00+00:00',
                          lastCaseFiledDate: '2020-10-05T00:00:00+00:00',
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
                        caseCount: 6,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCJVoasQnuFtiy2W',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-09-16T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-17T00:00:00+00:00',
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
                        caseCount: 6,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCPjvbJMuS9ESJjo',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-04-17T00:00:00+00:00',
                          lastCaseFiledDate: '2020-02-21T00:00:00+00:00',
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
                        caseCount: 6,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCJ6y5Cqv8pZfmA2',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-17T00:00:00+00:00',
                          lastCaseFiledDate: '2018-08-08T00:00:00+00:00',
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
                        caseCount: 6,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCLQG3umn7smiRUf',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-08-01T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-17T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'HUEY',
                        lastName: 'COTTON',
                        middleName: 'P.',
                        name: 'COTTON HUEY P',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDDjiFBBA3bFw4pW',
                        normJudgeId: 'NJUDDjiFBBA3bFw4pW',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 6,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCHTLvQgSzuJBgL9',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-08-01T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-17T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'HUEY',
                        lastName: 'COTTON',
                        middleName: 'P.',
                        name: 'HUEY P. COTTON JR.',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDQCcHUeRdXvi7a6',
                        normJudgeId: 'NJUDQCcHUeRdXvi7a6',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 6,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC3ixvfLG6bV484v',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-12-06T00:00:00+00:00',
                          lastCaseFiledDate: '2019-12-11T00:00:00+00:00',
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
                        caseCount: 6,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCKCi3VX8SJgmGZq',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-07-11T00:00:00+00:00',
                          lastCaseFiledDate: '2020-09-21T00:00:00+00:00',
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
                        caseCount: 6,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCnBV5fWYjYASFuT',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-05-10T00:00:00+00:00',
                          lastCaseFiledDate: '2018-07-18T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'JOHN',
                        lastName: 'GRANDSAERT',
                        middleName: 'L.',
                        name: 'JOHN L. GRANDSAERT',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDbMMUSQMiCYjykZ',
                        normJudgeId: 'NJUDbMMUSQMiCYjykZ',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 6,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCJusSMtXTjYzLnH',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-09-15T00:00:00+00:00',
                          lastCaseFiledDate: '2020-07-21T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'TIMOTHY',
                        lastName: 'TAYLOR',
                        middleName: 'B',
                        name: 'TIMOTHY B TAYLOR',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDc2QwyqtkCJemVS',
                        normJudgeId: 'NJUDc2QwyqtkCJemVS',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 6,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCTbemdeMmquE5RL',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-06-10T00:00:00+00:00',
                          lastCaseFiledDate: '2020-10-29T00:00:00+00:00',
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
                        caseCount: 6,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCiGMb758fRcdRtE',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-07-11T00:00:00+00:00',
                          lastCaseFiledDate: '2020-09-21T00:00:00+00:00',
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
                        caseCount: 6,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCD3Ji2UHbaTcbSA',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-20T00:00:00+00:00',
                          lastCaseFiledDate: '2018-07-16T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'LAURA',
                        lastName: 'MATZ',
                        middleName: 'A.',
                        name: 'LAURA A. MATZ',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDvjCpGx63br4LNj',
                        normJudgeId: 'NJUDvjCpGx63br4LNj',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 6,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCNj9mvEkJn5uVQA',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-09-15T00:00:00+00:00',
                          lastCaseFiledDate: '2020-07-21T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'TIMOTHY',
                        lastName: 'TAYLOR',
                        middleName: 'B.',
                        name: 'TIMOTHY B. TAYLOR',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDwpNUxYrUBmpR34',
                        normJudgeId: 'NJUDwpNUxYrUBmpR34',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 5,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCcpEmpcRNrt7Bty',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-08-07T00:00:00+00:00',
                          lastCaseFiledDate: '2018-11-30T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'MAURICE',
                        lastName: 'LEITER',
                        middleName: null,
                        name: 'MAURICE LEITER',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDAKQvshAnDKjnJL',
                        normJudgeId: 'NJUDAKQvshAnDKjnJL',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 5,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCRD4xD4tCMkdJnD',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-08-15T00:00:00+00:00',
                          lastCaseFiledDate: '2017-09-07T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'STEVEN',
                        lastName: 'DYLINA',
                        middleName: 'L.',
                        name: 'STEVEN L. DYLINA',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDHGQhMscQ5Gdsh9',
                        normJudgeId: 'NJUDHGQhMscQ5Gdsh9',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 5,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCGQ5E5L6fzfvqt8',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-08-24T00:00:00+00:00',
                          lastCaseFiledDate: '2018-11-13T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'DEIRDRE',
                        lastName: 'HILL',
                        middleName: 'H.',
                        name: 'HILL DEIRDRE H',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDHJwosW6h8Gq2ak',
                        normJudgeId: 'NJUDHJwosW6h8Gq2ak',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 5,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC7rMt29aa3w5iXy',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-12-16T00:00:00+00:00',
                          lastCaseFiledDate: '2020-10-19T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'MURLENE',
                        lastName: 'RANDLE',
                        middleName: 'J.',
                        name: 'MURLENE J. RANDLE',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDd5quttfprqpFRk',
                        normJudgeId: 'NJUDd5quttfprqpFRk',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 5,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRChSK5iSMbvfEVzW',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-03-06T00:00:00+00:00',
                          lastCaseFiledDate: '2019-01-11T00:00:00+00:00',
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
                        caseCount: 5,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCaNgoA9dGrVGj7N',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-11-19T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-23T00:00:00+00:00',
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
                        caseCount: 5,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCnoeHFVAVycXACr',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-08-24T00:00:00+00:00',
                          lastCaseFiledDate: '2018-11-13T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'DEIRDRE',
                        lastName: 'HILL',
                        middleName: null,
                        name: 'DEIRDRE HILL',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDk5iF3FzMYyExXE',
                        normJudgeId: 'NJUDk5iF3FzMYyExXE',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 5,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCKf9L9vW6er9Dti',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-02-28T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-03T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'CLARE',
                        lastName: 'MAIER',
                        middleName: null,
                        name: 'CLARE MAIER',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDmZPUfjh5h7wMUi',
                        normJudgeId: 'NJUDmZPUfjh5h7wMUi',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 5,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCGx5wMz8A7icMCZ',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-12-26T00:00:00+00:00',
                          lastCaseFiledDate: '2020-07-22T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'CHRISTOPHER',
                        lastName: 'RUDY',
                        middleName: 'G.',
                        name: 'CHRISTOPHER G. RUDY',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDmiF8kvYWQCf4eG',
                        normJudgeId: 'NJUDmiF8kvYWQCf4eG',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 5,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCHrVtoQRwNkkPkM',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-03-06T00:00:00+00:00',
                          lastCaseFiledDate: '2019-01-11T00:00:00+00:00',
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
                        caseCount: 5,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC74w2SJ5gtZ7Ytg',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-02-28T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-03T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'CLARE',
                        lastName: 'MAIER',
                        middleName: 'M.',
                        name: 'CLARE M. MAIER',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDsUdw2j6JMDVPgK',
                        normJudgeId: 'NJUDsUdw2j6JMDVPgK',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 5,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCcrCpgXhAz4nrhd',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-11-14T00:00:00+00:00',
                          lastCaseFiledDate: '2020-09-03T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'NANCY',
                        lastName: 'FINEMAN',
                        middleName: 'L.',
                        name: 'NANCY L. FINEMAN',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDvfuHR9YrXA3s9t',
                        normJudgeId: 'NJUDvfuHR9YrXA3s9t',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 4,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCEDYQTXdZrn6UtU',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-22T00:00:00+00:00',
                          lastCaseFiledDate: '2018-07-18T00:00:00+00:00',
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
                        caseCount: 4,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCV6im2SmacfWVp5',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-06T00:00:00+00:00',
                          lastCaseFiledDate: '2020-01-24T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'EDDIE',
                        lastName: 'STURGEON',
                        middleName: 'C.',
                        name: 'EDDIE C. STURGEON',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDA6YEhcHvWJiw7X',
                        normJudgeId: 'NJUDA6YEhcHvWJiw7X',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 4,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC2x8fMfacNybCen',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-06T00:00:00+00:00',
                          lastCaseFiledDate: '2020-01-24T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'EDDIE',
                        lastName: 'STURGEON',
                        middleName: 'C',
                        name: 'STURGEON EDDIE C',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDDJcwQYbfekhLZZ',
                        normJudgeId: 'NJUDDJcwQYbfekhLZZ',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 4,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC9UnfGBJc4LaESn',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-11-03T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-03T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'JOHN',
                        lastName: 'DEVINE',
                        middleName: null,
                        name: 'JOHN DEVINE',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDDSnrCKKjCPPiCN',
                        normJudgeId: 'NJUDDSnrCKKjCPPiCN',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 4,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCfXCRa7UtZMZzwX',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-01-22T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-17T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'STEPHEN',
                        lastName: 'KAUS',
                        middleName: null,
                        name: 'STEPHEN KAUS',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDDkHNWndubNk3r7',
                        normJudgeId: 'NJUDDkHNWndubNk3r7',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                    ],
                    nextPageAPI:
                      'https://enterpriseapi.unicourt.com/normAttorney/NATYfwmXwRHS279WPY/associatedNormJudges?pageNumber=2&q=caseTypeId%3A%22CTYPATMYyaJekdgj2c%22+AND+caseFiledDate%3A%5B2017-01-01T00%3A00%3A00%2B00%3A00TO2021-11-30T00%3A00%3A00%2B00%3A00%5D',
                    previousPageAPI: null,
                    totalCount: 251,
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
      summary: 'Judges faced by the Attorney.',
      tags: ['Attorney Analytics API'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          normAttorneyId: Schema.String.check(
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
    '/normAttorney/:normAttorneyId/associatedNormLawFirms',
    describeRoute({
      description:
        'Returns a list of Law Firms the norm Attorney has worked for.\n## Terms and Connectors\n| Connector | Schema   | Description  | Example |\n| ------| ------| ------|------|\n| **AND** ||Find analytics containing all connected terms. The word AND does not have to be capitalized.|**courtId:"CORTV4vCEaKrhystBz"  AND  courtLocationId:"COLO6b82CkRqS846hx"**|\n| **IN()** || Allows you to specify multiple values, for a limit of up to 10.| **courtId IN ("CORTV4vCEaKrhystBz", "CORTKQiA4LJuv54tEj")**|\n| **courtId** | Multiple Ids Allowed |Find Analytics for a particular Court Object. | **courtId:"CORTV4vCEaKrhystBz"** |\n| **courtSystemId** | Multiple Ids Allowed  |Find Analytics for a particular Court System Object. | **courtSystemId:"COSYACHBdMewtaG5DY"** |\n| **courtTypeId** | Multiple Ids Allowed  |Find Analytics for a particular Court Type Object. | **courtTypeId:"COTPm8jjc2PAydpFhq"** |\n| **courtLocationId** | Multiple Ids Allowed  |Find Analytics for a particular Court Location Object. | **courtLocationId:"COLO6b82CkRqS846hx"** |\n| **caseTypeId** | Multiple Ids Allowed  |Find Analytics for a particular Case Type Object. | **caseTypeId:"CTYPATMYyaJekdgj2c"** |\n| **caseTypeGroupId** | Multiple Ids Allowed  |Find Analytics for a particular Case Type Group Object. | **caseTypeGroupId:"CTYG8gZ6hPRKhhYi4Y"** |\n| **areaOfLawId** | Multiple Ids Allowed  |Find Analytics for a particular Area Of Law Object. | **areaOfLawId:"AOFL2UxEWfVmTPMyqf"** |\n| **caseClassId** | Multiple Ids Allowed  |Find Analytics for a particular Case Class Category Object. | **caseClassId:"CSCLNjbKTN7Yfo2wdb"** |\n| **partyRoleId** | Multiple Ids Allowed  |Find Analytics for a particular Party Type Object. | **partyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **partyRoleGroupId** | Multiple Ids Allowed  |Find Analytics for a particular Party Type Group Object. | **partyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **attorneyPartyRoleId** | Multiple Ids Allowed  |Find Analytics for a particular Attorney Party Type Object. | **attorneyPartyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **attorneyPartyRoleGroupId** | Multiple Ids Allowed  |Find Analytics for a particular Attorney Party Type Group Object. | **attorneyPartyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **caseFiledDate** | Single Allowed  |Find Analytics within a particular date range. | **caseFiledDate:[2018-05-08T00:00:00+00:00TO2019-05-08T00:00:00+00:00]** |\n| **JurisdictionGeo** | Multiple Ids Allowed  |Find Analytics within a particular Jurisdiction Geo. | **(JurisdictionGeo:(state:"California"))** |\n| **confidenceScore** | Single Allowed |Find Analytics for a given ConfidenceScore  | **confidenceScore>=0.5** |\n| **bestMatch** | Single Allowed |True if the normEntity has the highest Confidence Score of all possible normEntities | **bestMatch:true** |\n<br>\n## Example Query\nQuery to get all LawFirms associated with attorney with norm id NATYfwmXwRHS279WPY of all cases with case type id CTYPATMYyaJekdgj2c and  case filed date between Jan 1st, 2017 to Nov 30th,2021<br>\nq=caseTypeId:"CTYPATMYyaJekdgj2c" AND caseFiledDate:[2017-01-01T00:00:00+00:00TO2021-11-30T00:00:00+00:00]\n<br><br>\n',
      operationId: 'getNormLawFirmsAssociatedWithNormAttorney',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleAnalyticsQuery: {
                  value: {
                    associatedNormLawFirmArray: [
                      {
                        caseCount: 9302,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCKmcgG9346VxHQp',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-03T00:00:00+00:00',
                          lastCaseFiledDate: '2021-10-29T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'HUNT & HENRIQUES, INC.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGYevnGAWWENhEQ9',
                        normLawFirmId: 'NORGYevnGAWWENhEQ9',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '03859431', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 82,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCWeGNxsDj3JbBrM',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-05-05T00:00:00+00:00',
                          lastCaseFiledDate: '2020-04-14T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'MANDARICH LAW GROUP, L.L.P.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGTDJbwMuJaoP6GB',
                        normLawFirmId: 'NORGTDJbwMuJaoP6GB',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '1319646', stateCode: 'NV' },
                          { object: 'SOSDataPreview', sosNumber: 'PF001410139', stateCode: 'MO' },
                          { object: 'SOSDataPreview', sosNumber: '202010301001', stateCode: 'CA' },
                          { object: 'SOSDataPreview', sosNumber: '5425532', stateCode: 'NY' },
                        ],
                      },
                      {
                        caseCount: 34,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCbkvJw9p9GoZW4h',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-08-04T00:00:00+00:00',
                          lastCaseFiledDate: '2021-10-29T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'MIDLAND FUNDING L.L.C.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGDiJQPjeed2mtvx',
                        normLawFirmId: 'NORGDiJQPjeed2mtvx',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '200801710065', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 34,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCiZvyg4cyAw5h5z',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-08-30T00:00:00+00:00',
                          lastCaseFiledDate: '2017-08-30T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'LAW OFFICE OF ROBIN GROSS (PROF. CORP)',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGb6mgFbLuDfhMg9',
                        normLawFirmId: 'NORGb6mgFbLuDfhMg9',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '02728216', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 24,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCUVQk3wS9Jxg5cG',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-08-29T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-21T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'QUALL CARDOT L.L.P.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGvg8zvoym28D3D6',
                        normLawFirmId: 'NORGvg8zvoym28D3D6',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '202014338001', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 20,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCGMmMWTos2FGfXg',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-06-03T00:00:00+00:00',
                          lastCaseFiledDate: '2020-06-04T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'LEADER-PICONE & YOUNG, L.L.P.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGZZxpRvd6Gz8eDX',
                        normLawFirmId: 'NORGZZxpRvd6Gz8eDX',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '201998105004', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 16,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCfy4YRrEBqmEnEk',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-04-03T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-21T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'LAW OFFICE OF HARRIS & ZIDE, L.L.P.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGVZZJWPJpfCAr6p',
                        normLawFirmId: 'NORGVZZJWPJpfCAr6p',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '202002016016', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 13,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCAA2cAgGaRkHubX',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-03-08T00:00:00+00:00',
                          lastCaseFiledDate: '2020-07-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'SHASTA PORTFOLIO ASSOCIATES L.L.C.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGJZWceBM2famVx9',
                        normLawFirmId: 'NORGJZWceBM2famVx9',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '201908010739', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 13,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCYDvWBfm9VjEFNs',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-03-08T00:00:00+00:00',
                          lastCaseFiledDate: '2020-07-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ENERGY PORTFOLIO ASSOCIATES L.L.C.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGKu9PCVPDXKdXbu',
                        normLawFirmId: 'NORGKu9PCVPDXKdXbu',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '201713710521', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 13,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCVk48Y4gmfpXcaH',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-04T00:00:00+00:00',
                          lastCaseFiledDate: '2018-07-03T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'KENOSIAN & MIELE, L.L.P.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGNfy5Ca84arywvw',
                        normLawFirmId: 'NORGNfy5Ca84arywvw',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '202006140004', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 13,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCdFDYX7GFdWYAor',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-03-08T00:00:00+00:00',
                          lastCaseFiledDate: '2020-07-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'PARAMETRIC PORTFOLIO ASSOCIATES L.L.C.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGWtwZKxBkfmJ9u4',
                        normLawFirmId: 'NORGWtwZKxBkfmJ9u4',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '201315110252', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 13,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRChARuK7QDBCozFf',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-03-08T00:00:00+00:00',
                          lastCaseFiledDate: '2020-07-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'PORTFOLIO REALTY ASSOCIATES, L.P.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGcBsSQNBiiLxqsV',
                        normLawFirmId: 'NORGcBsSQNBiiLxqsV',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: 'B99000000208', stateCode: 'FL' },
                          { object: 'SOSDataPreview', sosNumber: '199331400014', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 13,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCbNpM5SPHYc6JXJ',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-03-08T00:00:00+00:00',
                          lastCaseFiledDate: '2020-07-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'CARIBFORNIA PORTFOLIO ASSOCIATES L.L.C.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGpUnpSZ8AzStNXq',
                        normLawFirmId: 'NORGpUnpSZ8AzStNXq',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '201700510477', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 13,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCPfaAyW6fooAjnj',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-07-16T00:00:00+00:00',
                          lastCaseFiledDate: '2018-07-23T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'WALKER, WRIGHT, TYLER & WARD L.L.P.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGr9Qx2ocZm5fPVt',
                        normLawFirmId: 'NORGr9Qx2ocZm5fPVt',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '201996362002', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 13,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCjiMtHLv4NKtaso',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-03-08T00:00:00+00:00',
                          lastCaseFiledDate: '2020-07-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'PORTFOLIO RECOVERY ASSOCIATES, L.L.C.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGrPmQyLdx9NGHcT',
                        normLawFirmId: 'NORGrPmQyLdx9NGHcT',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '200413310140', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 13,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCJx8hdyVHzFLU6V',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-03-08T00:00:00+00:00',
                          lastCaseFiledDate: '2020-07-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'CONSERVATIVE PORTFOLIO ASSOCIATES',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGvqEg3wWMbvMnzg',
                        normLawFirmId: 'NORGvqEg3wWMbvMnzg',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '03497817', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 13,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCELQsD4cqgu5KH3',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-03-08T00:00:00+00:00',
                          lastCaseFiledDate: '2020-07-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'PARAMETRIC PORTFOLIO ASSOCIATES, INC.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGwJXq4yuDfoGFNw',
                        normLawFirmId: 'NORGwJXq4yuDfoGFNw',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '01104578', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 11,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCJ525SfvdCtHFdV',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-02-19T00:00:00+00:00',
                          lastCaseFiledDate: '2019-03-06T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'TERRY A. DUREE, INC.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORG67iWrxRvGjZe9h',
                        normLawFirmId: 'NORG67iWrxRvGjZe9h',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '01075373', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 11,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCK4aZFbWiWDSTfY',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-05-31T00:00:00+00:00',
                          lastCaseFiledDate: '2019-08-13T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'NIVINSKUS LAW GROUP, A LAW CORPORATION',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGFkshfCEd6ohH7n',
                        normLawFirmId: 'NORGFkshfCEd6ohH7n',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '01652820', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 10,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCCtLRGFboxoCmNL',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-05-08T00:00:00+00:00',
                          lastCaseFiledDate: '2020-09-21T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'FULTON, FRIEDMAN, & GULLACE, L.L.P.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGJE26Ct7oWE994A',
                        normLawFirmId: 'NORGJE26Ct7oWE994A',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '202010097002', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 9,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCoYSoJQp6jMJiyk',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-24T00:00:00+00:00',
                          lastCaseFiledDate: '2018-11-28T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'KIMBALL, TIREY & ST. JOHN, L.L.P.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGUWqUYz5A5s9Qk8',
                        normLawFirmId: 'NORGUWqUYz5A5s9Qk8',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '202006137001', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 8,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCE72ChkejxinJwc',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-10-16T00:00:00+00:00',
                          lastCaseFiledDate: '2018-11-13T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'BIRD, MARELLA, BOXER, WOLPERT, NESSIM, DROOKS, LINCENBERG & RHOW, A PROFESSIONAL CORPORATION',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGWvbEnU9XXuMVwa',
                        normLawFirmId: 'NORGWvbEnU9XXuMVwa',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '01168107', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 8,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCFPD7aVmNTqriYH',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-29T00:00:00+00:00',
                          lastCaseFiledDate: '2019-09-05T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'BREWER & BREWER L.L.P.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGpZQCktHk3kDbsz',
                        normLawFirmId: 'NORGpZQCktHk3kDbsz',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '202014360004', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 7,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCYESKcdLVHRKQG8',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-22T00:00:00+00:00',
                          lastCaseFiledDate: '2019-04-24T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'PHANCAO & SHAFFER, L.L.P.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGYja5jwkggL26Sc',
                        normLawFirmId: 'NORGYja5jwkggL26Sc',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '202004308008', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 6,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCgyvinRMd9254hG',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-08-14T00:00:00+00:00',
                          lastCaseFiledDate: '2018-08-20T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'CHOLAKIAN & ASSOCIATES, A PROFESSIONAL CORPORATION',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORG7VmmAdhFDGMJ5v',
                        normLawFirmId: 'NORG7VmmAdhFDGMJ5v',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '02078278', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 6,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCF3Dkhzwc6AsbDy',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-08-27T00:00:00+00:00',
                          lastCaseFiledDate: '2019-10-24T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'HEMAR, ROUSSO & HEALD, L.L.P.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGg3Q9q2kCkFAVzw',
                        normLawFirmId: 'NORGg3Q9q2kCkFAVzw',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '201998197001', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 5,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCQPDtRAXJtvwB2v',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-10-29T00:00:00+00:00',
                          lastCaseFiledDate: '2019-11-27T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'MILLER LAW FIRM LLP, THE',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORG5RsXFv9UNyNyXL',
                        normLawFirmId: 'NORG5RsXFv9UNyNyXL',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '202012160006', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 5,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCMzswWQ5fYBLpYo',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-04-20T00:00:00+00:00',
                          lastCaseFiledDate: '2018-02-15T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'GORDON & WONG LAW GROUP, P.C.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGFKfDVBfELnR832',
                        normLawFirmId: 'NORGFKfDVBfELnR832',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '01959287', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 5,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCak6guwV8xxmSUn',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-12-26T00:00:00+00:00',
                          lastCaseFiledDate: '2018-01-17T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'FISHER & PHILLIPS L.L.P.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGGPGhdZJfa37HC8',
                        normLawFirmId: 'NORGGPGhdZJfa37HC8',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '201997358001', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 5,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCgMtde4RwpKg3b7',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-10-29T00:00:00+00:00',
                          lastCaseFiledDate: '2019-11-27T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'MILLER LAW FIRM LLP',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGa3UV9svzPfNMHS',
                        normLawFirmId: 'NORGa3UV9svzPfNMHS',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '201998274004', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 5,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCMRFMdffHaECC33',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-10-29T00:00:00+00:00',
                          lastCaseFiledDate: '2019-11-27T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'THOMAS E. MILLER LAW CORPORATION',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGecycno9kJiscQ5',
                        normLawFirmId: 'NORGecycno9kJiscQ5',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '01572172', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 5,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCZUC42XHCzLhnbS',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-10-29T00:00:00+00:00',
                          lastCaseFiledDate: '2019-11-27T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'MILLER & STEELE LAW FIRM L.L.P.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGyKFtBT7azSxhxt',
                        normLawFirmId: 'NORGyKFtBT7azSxhxt',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '202013109003', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 4,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCbPqK42rTLS6sBM',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-06-25T00:00:00+00:00',
                          lastCaseFiledDate: '2018-11-01T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'INDUSTRIAL RENTALS',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORG7d79dcQx5BUza6',
                        normLawFirmId: 'NORG7d79dcQx5BUza6',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '00306918', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 4,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCXJCmLvMzruyvw2',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-08-08T00:00:00+00:00',
                          lastCaseFiledDate: '2017-08-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'MEDEL LAW GROUP, A.P.C.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGFLimQutPNyPxct',
                        normLawFirmId: 'NORGFLimQutPNyPxct',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '03437267', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 4,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCgGqbZbZ3hdy9kr',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-29T00:00:00+00:00',
                          lastCaseFiledDate: '2017-09-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'BLEIER & COX, L.L.P.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGZfEzC6q48vu2Ae',
                        normLawFirmId: 'NORGZfEzC6q48vu2Ae',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '202006144003', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCAMeMspKcYrioy7',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-08-15T00:00:00+00:00',
                          lastCaseFiledDate: '2019-08-22T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'THE CENTER FOR DISABILITY STUDIES',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORG2ZYJm8NbaQWFkW',
                        normLawFirmId: 'NORG2ZYJm8NbaQWFkW',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '01613667', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCM2nw36jpGmeWfg',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-05-11T00:00:00+00:00',
                          lastCaseFiledDate: '2017-05-17T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'CLERKIN, SINCLAIR & MAHFOUZ, L.L.P.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORG5odEKsHWqrkv3i',
                        normLawFirmId: 'NORG5odEKsHWqrkv3i',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '1436186', stateCode: 'NV' },
                          { object: 'SOSDataPreview', sosNumber: '802044645', stateCode: 'TX' },
                          { object: 'SOSDataPreview', sosNumber: '202005281002', stateCode: 'CA' },
                          { object: 'SOSDataPreview', sosNumber: '5587598', stateCode: 'NY' },
                        ],
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCJkdRihp7Y583in',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-09-16T00:00:00+00:00',
                          lastCaseFiledDate: '2020-09-16T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'BROWN AND STANSBURY, INC.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORG67BGsb8VbWDska',
                        normLawFirmId: 'NORG67BGsb8VbWDska',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '00357052', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC4DTCjh6c8eTaTq',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-08-15T00:00:00+00:00',
                          lastCaseFiledDate: '2019-08-22T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'POTTER HANDY, L.L.P.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGEYH5XZKrFXgfdX',
                        normLawFirmId: 'NORGEYH5XZKrFXgfdX',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '201998173003', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCXFP68CGHXCeTqX',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-08-15T00:00:00+00:00',
                          lastCaseFiledDate: '2019-08-22T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'CENTER FOR ACCESS AND RESOURCE DEFENSE',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGQMiEGPcHBd9EzR',
                        normLawFirmId: 'NORGQMiEGPcHBd9EzR',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '03047916', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCE5E4CMzYZ63CHk',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-08-15T00:00:00+00:00',
                          lastCaseFiledDate: '2019-08-22T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'THE DISABILITY CENTER',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGhWav9XXQpmpeM9',
                        normLawFirmId: 'NORGhWav9XXQpmpeM9',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '02345802', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCgxTLxYTkrn8ea9',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-08-15T00:00:00+00:00',
                          lastCaseFiledDate: '2019-08-22T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ACCESS CENTER FOR EDUCATION',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGkvRTykVtuqd4nq',
                        normLawFirmId: 'NORGkvRTykVtuqd4nq',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '02644435', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCg6oiESUYL76QWH',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-27T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-27T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'MORSE & ASSOCIATES, P.C.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGmTsrVfuB9JKm48',
                        normLawFirmId: 'NORGmTsrVfuB9JKm48',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '00802085', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCo7GDzVevNJvmbJ',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-05-21T00:00:00+00:00',
                          lastCaseFiledDate: '2019-05-21T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'DOWNS & ASSOCIATES L.L.C.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGqNqKeMuGqzY8zn',
                        normLawFirmId: 'NORGqNqKeMuGqzY8zn',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '201218410081', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCEiPvP9oA5fXctv',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-27T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-27T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'MORSE AND ASSOCIATES, INC.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGyKU3tKbBsqpqnY',
                        normLawFirmId: 'NORGyKU3tKbBsqpqnY',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '00676535', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCYmnZ2tnoCUvoV5',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-21T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-21T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'LAW OFFICES OF NADER A. NADER, A.P.C.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORG37U82aKM5ciSM5',
                        normLawFirmId: 'NORG37U82aKM5ciSM5',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '04026191', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCXEKEhAPCkAZWUi',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-02-08T00:00:00+00:00',
                          lastCaseFiledDate: '2017-12-04T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'BLAU KEANE LAW GROUP, PROFESSIONAL CORPORATION',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORG3HhsQemRGnkZHf',
                        normLawFirmId: 'NORG3HhsQemRGnkZHf',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '02939232', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCbMia5hJg2YkGaX',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-17T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-20T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ACCESS APPLIANCE SERVICES INC.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORG4WyLc4VNrrexki',
                        normLawFirmId: 'NORG4WyLc4VNrrexki',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '03152818', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC4EdgeMWYAm56Q7',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-07-14T00:00:00+00:00',
                          lastCaseFiledDate: '2017-07-14T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'JONES CLIFFORN, L.L.P.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORG5SdE79sYefNniE',
                        normLawFirmId: 'NORG5SdE79sYefNniE',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '201997044001', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCmBd5mfVQWonRQ4',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-17T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-20T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ACCESS ELECTRICAL SERVICES, INC.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORG6ordipTecPPzsE',
                        normLawFirmId: 'NORG6ordipTecPPzsE',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '04152262', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCexGBk4Tzv8xqew',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-17T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-20T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ACCESS HEALTHCARE SERVICES, INC.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORG9PUbLqvzm4kLLm',
                        normLawFirmId: 'NORG9PUbLqvzm4kLLm',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '03843848', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC8CnhuYXkoqgm7s',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-17T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-20T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ACCESS CREDIT SERVICES, INC.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGCEZNSeDo7fN6xK',
                        normLawFirmId: 'NORGCEZNSeDo7fN6xK',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '01417769', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRChU9viLhkqB6rej',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-17T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-20T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ACCESS STAFFING SERVICES, INC.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGCweuWs9ZDiNv5z',
                        normLawFirmId: 'NORGCweuWs9ZDiNv5z',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '02603347', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCDdA6vk39URN83r',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-17T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-20T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ACCESS FACILITY SERVICES, INC.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGEjSz3SNY5bTR6i',
                        normLawFirmId: 'NORGEjSz3SNY5bTR6i',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '02894847', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCTdA9HttsWyTSeh',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-17T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-20T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ACCESS MEDICAL SERVICES, INC.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGF3thECo2XUNPNP',
                        normLawFirmId: 'NORGF3thECo2XUNPNP',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '01735943', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCjzVsCDSDCwbyjH',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-17T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-20T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ACCESS MERCHANT SERVICES, INC.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGFBd9jiyW7KAzWY',
                        normLawFirmId: 'NORGFBd9jiyW7KAzWY',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '02455362', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC7PXbsbxaZLyQeD',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-07-19T00:00:00+00:00',
                          lastCaseFiledDate: '2017-10-12T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'MCDOWELL ASSOCIATES, L.L.C.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGHDsq3ERU43rAah',
                        normLawFirmId: 'NORGHDsq3ERU43rAah',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '200807010317', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC8gmAJLZPrixqHP',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-22T00:00:00+00:00',
                          lastCaseFiledDate: '2017-03-30T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'THE LAW OFFICES OF JACOB EMRANI A PROFESSIONAL CORPORATION',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGHyd3W69Tg3R2jc',
                        normLawFirmId: 'NORGHyd3W69Tg3R2jc',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '02016404', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCAvTE5NaAG8mfCm',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-09-11T00:00:00+00:00',
                          lastCaseFiledDate: '2019-09-11T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'BURKE, WILLIAMS & SORENSEN, L.L.P.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGJQ8y7YnJouELkA',
                        normLawFirmId: 'NORGJQ8y7YnJouELkA',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '201997255001', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC3rxv8dvx2onQkH',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-17T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-20T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ACCESS PROPERTY SERVICES, INC., A CALIFORNIA CORPORATION',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGJVWYXeBtAu6sZX',
                        normLawFirmId: 'NORGJVWYXeBtAu6sZX',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: 'F2092122', stateCode: 'VA' },
                          { object: 'SOSDataPreview', sosNumber: '02003476', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCgrqwY8D2p4NMfk',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-17T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-20T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ACCESS CAPITAL SOLUTIONS INC.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGJxX8FHNAz92esM',
                        normLawFirmId: 'NORGJxX8FHNAz92esM',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '02780917', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCZ3oAahvMQPCbbK',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-01-30T00:00:00+00:00',
                          lastCaseFiledDate: '2018-02-01T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'FOX ROTHSCHILD L.L.P.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGNbxZJvPtkdmzy7',
                        normLawFirmId: 'NORGNbxZJvPtkdmzy7',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '202006279001', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCYvauVW6Kmahb3H',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-07-19T00:00:00+00:00',
                          lastCaseFiledDate: '2017-10-12T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'MCDOWELL ASSOCIATES, INC.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGNkaPHYvtN64CW7',
                        normLawFirmId: 'NORGNkaPHYvtN64CW7',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '01129007', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCA9YLM8a3HY5BMm',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-17T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-20T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ACCESS FINANCIAL SERVICES, INC.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGQs6VjUuPL2ihUj',
                        normLawFirmId: 'NORGQs6VjUuPL2ihUj',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '03041675', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCfbrFrvb4Ttf8Eh',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-17T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-20T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ACCESS CAPITAL INC',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGQw7pTs2LuH8Xnj',
                        normLawFirmId: 'NORGQw7pTs2LuH8Xnj',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '03697246', stateCode: 'CA' },
                          { object: 'SOSDataPreview', sosNumber: '1055484', stateCode: 'NY' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCTuYMzJSfkMi7nw',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-17T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-20T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'GREGORY COMMERCIAL INVESTMENTS, INC.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGS9gDGJAZHtiSZB',
                        normLawFirmId: 'NORGS9gDGJAZHtiSZB',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '01861382', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCmtR8gmnztvNDQf',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-17T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-20T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ACCESS LOAN SERVICES INC.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGT8ov8j5gNXdPbk',
                        normLawFirmId: 'NORGT8ov8j5gNXdPbk',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '03595812', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCkmuRoQCFtGpDXJ',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-17T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-20T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ACCESS CAPITAL SERVICES, INC.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGTnz4pZFXE7jjoY',
                        normLawFirmId: 'NORGTnz4pZFXE7jjoY',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '02428387', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCHZusRNVpKM8d2S',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-17T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-20T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ACCESS AUCTION SERVICES INC.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGWW5B7zWchgJJSo',
                        normLawFirmId: 'NORGWW5B7zWchgJJSo',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '02710088', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC5XpWugtj3awodc',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-05T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-07T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'LAW OFFICES OF JANICE M. BANDUCCI, P.C.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGXGotwnwVr3EGan',
                        normLawFirmId: 'NORGXGotwnwVr3EGan',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '02900147', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCD2eVnYhgM82nre',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-17T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-20T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ACCESS POINT SERVICES INC.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGXuZz5v9ngyTkqK',
                        normLawFirmId: 'NORGXuZz5v9ngyTkqK',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '03343732', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC3E4i8SebUzwWh7',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-17T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-20T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'SKOR RECORDS, INC.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGY2yTaKz6m2UuvW',
                        normLawFirmId: 'NORGY2yTaKz6m2UuvW',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '02337329', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCEEfv5frqYTmZNv',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-17T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-20T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ACCESS CAPITAL, INC.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGabSJCYBmbtJ7Vw',
                        normLawFirmId: 'NORGabSJCYBmbtJ7Vw',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '03639154', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCTU4CTDfG2pby7m',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-10-18T00:00:00+00:00',
                          lastCaseFiledDate: '2018-10-25T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'HUESTON HENNIGAN L.L.P.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGcNpCLppydabhpy',
                        normLawFirmId: 'NORGcNpCLppydabhpy',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '202015006004', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCZdSQcsUhFFodYP',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-17T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-20T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ACCESS HOMECARE SERVICES, INC.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGedt9RXATb5LFac',
                        normLawFirmId: 'NORGedt9RXATb5LFac',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '04005590', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCA675SASDUv3tRc',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-17T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-20T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ACCESS INTERNET SERVICES, INC.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGg7DLPyjxTAupfC',
                        normLawFirmId: 'NORGg7DLPyjxTAupfC',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '02742744', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCeRfrajHsDUoC7v',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-17T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-20T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ACCESS RELOCATION SERVICES, INC.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGgSKMNuQEbKYokY',
                        normLawFirmId: 'NORGgSKMNuQEbKYokY',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: 'P98000101520', stateCode: 'FL' },
                          { object: 'SOSDataPreview', sosNumber: '02204640', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCPgLpgMCgnF4JWW',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-17T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-20T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ACCESS LEGAL SERVICES, INC.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGhq6xcFfXHMurwD',
                        normLawFirmId: 'NORGhq6xcFfXHMurwD',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '02625770', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCfxeLddc33Ld7sh',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-17T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-20T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ACCESS MANAGE SERVICES INC.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGkkzhxHUFM5NkYy',
                        normLawFirmId: 'NORGkkzhxHUFM5NkYy',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '03789491', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC98avpAojpbyrh4',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-17T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-20T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ACCESS EDUCATIONAL SERVICES, INC.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGoD7sieuTndZMYC',
                        normLawFirmId: 'NORGoD7sieuTndZMYC',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '03747956', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCWMsSP5oRMSEUCd',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-17T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-20T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ACCESS LANGUAGE SERVICES, INC.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGoGiLYseb6Af2y6',
                        normLawFirmId: 'NORGoGiLYseb6Af2y6',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '01726654', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCQdaVSjyNDJN2K4',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-07-19T00:00:00+00:00',
                          lastCaseFiledDate: '2017-10-12T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'INDUSTRIAL AND COMMERCIAL MARKETING, INC.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGr6PBN2vKdKubSo',
                        normLawFirmId: 'NORGr6PBN2vKdKubSo',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '00856302', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCTttsfVAAQSY8q6',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-02-01T00:00:00+00:00',
                          lastCaseFiledDate: '2017-02-01T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'LAW OFFICE OF GRANT K. PETO, A.P.C.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGv9jpGNhgiCFDsf',
                        normLawFirmId: 'NORGv9jpGNhgiCFDsf',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '04050190', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCiAymkh3sGQzqZW',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-10T00:00:00+00:00',
                          lastCaseFiledDate: '2017-03-21T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'FIDELITY LAW GROUP, INC.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGwewEbjp8VrmrVH',
                        normLawFirmId: 'NORGwewEbjp8VrmrVH',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '03252038', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCaRW9TZVjMYv2E6',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-17T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-20T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ACCESS PATROL SERVICES, INC.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGwnAfdXVkMkFu5m',
                        normLawFirmId: 'NORGwnAfdXVkMkFu5m',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '03695339', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCZBXENfcK3pbC7Q',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-17T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-20T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ACCESS MEDIA SERVICES, INC.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGwpsZiNEwp9xgdb',
                        normLawFirmId: 'NORGwpsZiNEwp9xgdb',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '03643926', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCfcDzgDx3P8fFXA',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-17T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-20T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ACCESS WHEELCHAIR SERVICES, INC.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGyRj8aNv8ktF9pC',
                        normLawFirmId: 'NORGyRj8aNv8ktF9pC',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '02045852', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCcMypVDBRW2fT2p',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-06-14T00:00:00+00:00',
                          lastCaseFiledDate: '2018-06-14T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'COHEN & RICHARDSON, L.L.P.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGyYtobq76NiPoBe',
                        normLawFirmId: 'NORGyYtobq76NiPoBe',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '202009014005', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCM4FcGSP7T9sRr2',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-20T00:00:00+00:00',
                          lastCaseFiledDate: '2017-01-20T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'SCHNADER HARRISON SEGAL & LEWIS L.L.P.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORG2AYXUAhrqiVSxj',
                        normLawFirmId: 'NORG2AYXUAhrqiVSxj',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '201999160015', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCVauunq63ipcw5J',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-08-04T00:00:00+00:00',
                          lastCaseFiledDate: '2017-08-04T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ROBERT L. WEINER MASTER BROKER, INC.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORG2GYhJF7GmRProR',
                        normLawFirmId: 'NORG2GYhJF7GmRProR',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '01160419', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCjna6Fs7eA8bpQ9',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-07-12T00:00:00+00:00',
                          lastCaseFiledDate: '2017-07-12T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'LAW OFFICE OF ANDREW PARK, A PROFESSIONAL LAW CORPORATION',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORG2rBiLWW8PY75zb',
                        normLawFirmId: 'NORG2rBiLWW8PY75zb',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '03669920', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC7k48v5Y7G9454Q',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-03-16T00:00:00+00:00',
                          lastCaseFiledDate: '2018-03-16T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'LAW OFFICES GEORGE L COHN',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORG34UonZRY6EXNcG',
                        normLawFirmId: 'NORG34UonZRY6EXNcG',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '03584337', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCk9a7KvLLCeseTr',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-03-16T00:00:00+00:00',
                          lastCaseFiledDate: '2018-03-16T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'LAW OFFICES OF VICTOR SARGAZY',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORG3jmYbqaamQGBDb',
                        normLawFirmId: 'NORG3jmYbqaamQGBDb',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '04023349', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCGs3vLbGTxuxupQ',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-13T00:00:00+00:00',
                          lastCaseFiledDate: '2018-02-13T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ARTIANO & ASSOCIATES, A PROFESSIONAL CORPORATION',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORG3tTPwkddJW3xQF',
                        normLawFirmId: 'NORG3tTPwkddJW3xQF',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '03013435', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCKL3twMK8HQFfHV',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-11-27T00:00:00+00:00',
                          lastCaseFiledDate: '2018-11-27T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'BRADLEY GROMBACHER L.L.P.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORG5ffsp5zihef2iX',
                        normLawFirmId: 'NORG5ffsp5zihef2iX',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '202016231001', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCbU5BLronBVW6jX',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-13T00:00:00+00:00',
                          lastCaseFiledDate: '2018-02-13T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'HEYWOOD G. FRIEDMAN, A PROFESSIONAL CORPORATION',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORG63HZJsUe2F6npy',
                        normLawFirmId: 'NORG63HZJsUe2F6npy',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '01491323', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCVk5hQduboanrpN',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-11-15T00:00:00+00:00',
                          lastCaseFiledDate: '2017-11-15T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'LAW OFFICES OF BRYAN CASTORINA P.C.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORG9VdEoLoYu4hNrU',
                        normLawFirmId: 'NORG9VdEoLoYu4hNrU',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '03887255', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCfbSaqsWMXMumEV',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-10-10T00:00:00+00:00',
                          lastCaseFiledDate: '2017-10-10T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'FRANK L. KUCERA & ASSOCIATES, P.C.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGAH8pctc9KPQKRS',
                        normLawFirmId: 'NORGAH8pctc9KPQKRS',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '03230657', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCcbRTe2RUi9kV3L',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-07-12T00:00:00+00:00',
                          lastCaseFiledDate: '2017-07-12T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'LAW OFFICE OF ANDREW WOLFF, P.C.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGCF8dkrFc8EWbRz',
                        normLawFirmId: 'NORGCF8dkrFc8EWbRz',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '03448737', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCafP3rTSpbZ8qbS',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-04-19T00:00:00+00:00',
                          lastCaseFiledDate: '2017-04-19T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'LAW OFFICES OF STUART A KATZ, P.C.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGEg85SvTpAvU6TZ',
                        normLawFirmId: 'NORGEg85SvTpAvU6TZ',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '03868698', stateCode: 'CA' },
                        ],
                      },
                    ],
                    nextPageAPI:
                      'https://enterpriseapi.unicourt.com/normAttorney/NATYfwmXwRHS279WPY/associatedNormLawFirms?pageNumber=2&q=caseTypeId%3A%22CTYPATMYyaJekdgj2c%22+AND+caseFiledDate%3A%5B2017-01-01T00%3A00%3A00%2B00%3A00TO2021-11-30T00%3A00%3A00%2B00%3A00%5D',
                    previousPageAPI: null,
                    totalCount: 142,
                    totalPages: 2,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(AssociatedNormLawFirmResponseSchema)),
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
      summary: 'Law Firms the attorney has worked for.',
      tags: ['Attorney Analytics API'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          normAttorneyId: Schema.String.check(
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
    '/normAttorney/:normAttorneyId/associatedNormParties',
    describeRoute({
      description:
        'Returns a list of Parties the Attorney has represented.\n<br><br>\n## Terms and Connectors\n| Connector | Schema   | Description  | Example |\n| ------| ------| ------|------|\n| **AND** ||Find analytics containing all connected terms. The word AND does not have to be capitalized.|**courtId:"CORTV4vCEaKrhystBz"  AND  courtLocationId:"COLO6b82CkRqS846hx"**|\n| **IN()** || Allows you to specify multiple values, for a limit of up to 10.| **courtId IN ("CORTV4vCEaKrhystBz", "CORTKQiA4LJuv54tEj")**|\n| **courtId** | Multiple Ids Allowed  |Find Analytics for a particular Court Object. | **courtId:"CORTV4vCEaKrhystBz"** |\n| **courtSystemId** | Multiple Ids Allowed  |Find Analytics for a particular Court System Object. | **courtSystemId:"COSYACHBdMewtaG5DY"** |\n| **courtTypeId** | Multiple Ids Allowed  |Find Analytics for a particular Court Type Object. | **courtTypeId:"COTPm8jjc2PAydpFhq"** |\n| **courtLocationId** | Multiple Ids Allowed  |Find Analytics for a particular Court Location Object. | **courtLocationId:"COLO6b82CkRqS846hx"** |\n| **caseTypeId** | Multiple Ids Allowed  |Find Analytics for a particular Case Type Object. | **caseTypeId:"CTYPATMYyaJekdgj2c"** |\n| **caseTypeGroupId** | Multiple Ids Allowed  |Find Analytics for a particular Case Type Group Object. | **caseTypeGroupId:"CTYG8gZ6hPRKhhYi4Y"** |\n| **areaOfLawId** | Multiple Ids Allowed  |Find Analytics for a particular Area Of Law Object. | **areaOfLawId:"AOFL2UxEWfVmTPMyqf"** |\n| **caseClassId** | Multiple Ids Allowed  |Find Analytics for a particular Case Class Category Object. | **caseClassId:"CSCLNjbKTN7Yfo2wdb"** |\n| **partyRoleId** | Multiple Ids Allowed  |Find Analytics for a particular Party Type Object. | **partyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **partyRoleGroupId** | Multiple Ids Allowed  |Find Analytics for a particular Party Type Group Object. | **partyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **attorneyPartyRoleId** | Multiple Ids Allowed  |Find Analytics for a particular Attorney Party Type Object. | **attorneyPartyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **attorneyPartyRoleGroupId** | Multiple Ids Allowed  |Find Analytics for a particular Attorney Party Type Group Object.. | **attorneyPartyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **caseFiledDate** | Single Allowed   |Find Analytics within a particular date range. | **caseFiledDate:[2018-05-08T00:00:00+00:00TO2019-05-08T00:00:00+00:00]** |\n| **JurisdictionGeo** | Multiple Ids Allowed  |Find Analytics within a particular Jurisdiction Geo. | **(JurisdictionGeo:(state:"California"))** |\n| **confidenceScore** | Single Allowed |Find Analytics for a given ConfidenceScore  | **confidenceScore>=0.5** |\n| **bestMatch** | Single Allowed |True if the normEntity has the highest Confidence Score of all possible normEntities | **bestMatch:true** |\n<br>\n## Example Query\nQuery to get all parties associated with attorney with norm id NATYfwmXwRHS279WPY of all cases with case type id CTYPATMYyaJekdgj2c and  case filed date between Jan 1st, 2017 to Nov 30th,2021<br>\nq=caseTypeId:"CTYPATMYyaJekdgj2c" AND caseFiledDate:[2017-01-01T00:00:00+00:00TO2021-11-30T00:00:00+00:00]\n<br><br>\n',
      operationId: 'getNormPartiesAssociatedWithNormAttorney',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleAnalyticsQuery: {
                  value: {
                    associatedNormPartyArray: [
                      {
                        caseCount: 3864,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCEUZAqAgQskeuPe',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-05T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-25T00:00:00+00:00',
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
                        caseCount: 3801,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCBrqPSm9DST6btS',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-05T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-25T00:00:00+00:00',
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
                        caseCount: 3801,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCEbPjGTEmA4wXJp',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-05T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-25T00:00:00+00:00',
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
                        caseCount: 3800,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCY4qoVbRqYXy85Y',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-05T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-25T00:00:00+00:00',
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
                        caseCount: 3800,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCPEZww9wrR6ySY6',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-05T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-25T00:00:00+00:00',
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
                        caseCount: 911,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCAWmAKQLvEbknrK',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-17T00:00:00+00:00',
                          lastCaseFiledDate: '2021-10-19T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'CITIBANK SERVICE CORPORATION',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGMZSznvVjGpUrn7',
                        normPartyId: 'NORGMZSznvVjGpUrn7',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '00544188', stateCode: 'CA' },
                          { object: 'SOSDataPreview', sosNumber: 'F94000002939', stateCode: 'FL' },
                        ],
                      },
                      {
                        caseCount: 904,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCZCMRDmymikXamr',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-03T00:00:00+00:00',
                          lastCaseFiledDate: '2019-03-20T00:00:00+00:00',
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
                        caseCount: 267,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCXUhEUnkCLsFxGj',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-06-26T00:00:00+00:00',
                          lastCaseFiledDate: '2018-04-16T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'MERRICK MUSICAL CORPORATION',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGXMhSyyupeb8c8k',
                        normPartyId: 'NORGXMhSyyupeb8c8k',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '01964184', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 267,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCLr8QH6ev559ekY',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-06-26T00:00:00+00:00',
                          lastCaseFiledDate: '2018-04-16T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'MERRICK STUDIOS CORPORATION',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGiz5Uib7shyUujr',
                        normPartyId: 'NORGiz5Uib7shyUujr',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '00774288', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 89,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCMLuULHNMkTUWJF',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-01-30T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-10T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'JPMORGAN CHASE CALIFORNIA CORPORATION',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGERs3rgNvCExTTP',
                        normPartyId: 'NORGERs3rgNvCExTTP',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '03297309', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 89,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCSGsc8sveQAKsgX',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-01-30T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-10T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'JPMORGAN CHASE HOLDINGS L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGFwuD7zFcKPtsMT',
                        normPartyId: 'NORGFwuD7zFcKPtsMT',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '201701410144', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 89,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCGFcg69zMK5AFGE',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-01-30T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-10T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'J.P. MORGAN CHASE NATIONAL CORPORATE SERVICES, INC.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGUvmHXJzEg759XQ',
                        normPartyId: 'NORGUvmHXJzEg759XQ',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '237593', stateCode: 'NY' },
                          { object: 'SOSDataPreview', sosNumber: '00750701', stateCode: 'CA' },
                          { object: 'SOSDataPreview', sosNumber: '857349', stateCode: 'FL' },
                        ],
                      },
                      {
                        caseCount: 89,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCRRQfjD45tvn3TC',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-01-30T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-10T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'JPMORGAN CHASE BANK, NATIONAL ASSOCIATION',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGmvQFK3inz9ZFC4',
                        normPartyId: 'NORGmvQFK3inz9ZFC4',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '04244333', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 89,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCM4cTwRjDtDoh4B',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-01-30T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-10T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'JPMORGAN CHASE & CO.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGzSg9ZXixSyfTRL',
                        normPartyId: 'NORGzSg9ZXixSyfTRL',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '271359', stateCode: 'NY' },
                          { object: 'SOSDataPreview', sosNumber: '03830176', stateCode: 'CA' },
                          { object: 'SOSDataPreview', sosNumber: '800140016', stateCode: 'TX' },
                          { object: 'SOSDataPreview', sosNumber: 'F02000006289', stateCode: 'FL' },
                        ],
                      },
                      {
                        caseCount: 44,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCnLS8JSZ6TFiPZD',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-21T00:00:00+00:00',
                          lastCaseFiledDate: '2020-03-27T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'CAPITOL VALLEY BANK',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGJ2VbTua6be43mQ',
                        normPartyId: 'NORGJ2VbTua6be43mQ',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '02127831', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 11,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCWwsALTX4TjH3G9',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-05-08T00:00:00+00:00',
                          lastCaseFiledDate: '2019-06-21T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'CAPITOLBANK SACRAMENTO',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORG2383ePGgNMQKmS',
                        normPartyId: 'NORG2383ePGgNMQKmS',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '00760878', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 7,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCK6BuUQLiVTJ3ES',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-04-17T00:00:00+00:00',
                          lastCaseFiledDate: '2020-08-26T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'CITIBANK',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGpFQKkW3Ry8hjCa',
                        normPartyId: 'NORGpFQKkW3Ry8hjCa',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '00449214', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC3CLDKqM96eaqvW',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-08-11T00:00:00+00:00',
                          lastCaseFiledDate: '2020-09-11T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'HUNT & HENRIQUES, INC.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGYevnGAWWENhEQ9',
                        normPartyId: 'NORGYevnGAWWENhEQ9',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '03859431', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCKd86gGoLprr9ew',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-28T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-28T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'PORTFOLIO 21',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORG6BcZYZB579FeEe',
                        normPartyId: 'NORG6BcZYZB579FeEe',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '02180329', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCEigaxE2fjHZs6N',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-28T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-28T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'PORTFOLIO, INC.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGGo59xgUtYBJyS5',
                        normPartyId: 'NORGGo59xgUtYBJyS5',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '02633323', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCFM4uDWszB8HAaX',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-07-31T00:00:00+00:00',
                          lastCaseFiledDate: '2017-07-31T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'MERCEDES-BENZ FINANCIAL SERVICES USA L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGKduKPLKeDw8mDc',
                        normPartyId: 'NORGKduKPLKeDw8mDc',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '200708510018', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCfBvaA5iRhcdb6z',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-28T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-28T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: "PORTFOLIO'S, INC.",
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGNwcCg5E4WyG87D',
                        normPartyId: 'NORGNwcCg5E4WyG87D',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '01315900', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCTtxKGEgyA6R4dn',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-28T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-28T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'PORTFOLIO L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGWMbS2G4QQ5aVQL',
                        normPartyId: 'NORGWMbS2G4QQ5aVQL',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '199835710099', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCoRSJo9XiA6HTUU',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-28T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-28T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'PORTFOLIOS, LTD.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGWd5oDiaRLtuhv7',
                        normPartyId: 'NORGWd5oDiaRLtuhv7',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '00656645', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCbuGJejHWFC2Shw',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-28T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-28T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'PORTFOLIO, ETC., INC.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGm9h3XvJdX7UjEb',
                        normPartyId: 'NORGm9h3XvJdX7UjEb',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '02313737', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC2LCgXPTqK4dTiV',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-07-31T00:00:00+00:00',
                          lastCaseFiledDate: '2017-07-31T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'MERCEDES-BENZ USA, L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGnD89e7x9pjsCkY',
                        normPartyId: 'NORGnD89e7x9pjsCkY',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '200015210035', stateCode: 'CA' },
                        ],
                      },
                    ],
                    nextPageAPI: null,
                    previousPageAPI: null,
                    totalCount: 26,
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
      summary: 'Parties Represented By the Attorney.',
      tags: ['Attorney Analytics API'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          normAttorneyId: Schema.String.check(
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
    '/normAttorney/:normAttorneyId/caseCountAnalyticsByOpposingNormAttorney',
    describeRoute({
      description:
        'Returns Case Analytics by Attorney.\n## Terms and Connectors\n| Connector | Schema   | Description  | Example |\n| ------| ------| ------|------|\n| **AND** ||Find analytics containing all connected terms. The word AND does not have to be capitalized.|**courtId:"CORTV4vCEaKrhystBz" AND courtLocationId:"COLO6b82CkRqS846hx"**|\n| **IN()** || Allows you to specify multiple values, for a limit of up to 10.| **courtId IN ("CORTKQiA4LJuv54tEj","CORTV4vCEaKrhystBz")**|\n| **courtId** | Multiple Ids Allowed |Find Analytics for a particular Court Object. | **courtId:"CORTV4vCEaKrhystBz"** |\n| **courtSystemId** | Multiple Ids Allowed |Find Analytics for a particular Court System Object. | **courtSystemId:"COSYACHBdMewtaG5DY"** |\n| **courtTypeId** | Multiple Ids Allowed |Find Analytics for a particular Court Type Object. | **courtTypeId:"COTPm8jjc2PAydpFhq"** |\n| **courtLocationId** | Multiple Ids Allowed |Find Analytics for a particular Court Location Object. | **courtLocationId:"COLO6b82CkRqS846hx"** |\n| **caseTypeId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Object. | **caseTypeId:"CTYPATMYyaJekdgj2c"** |\n| **caseTypeGroupId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Group Object. | **caseTypeGroupId:"CTYG8gZ6hPRKhhYi4Y"** |\n| **areaOfLawId** | Multiple Ids Allowed |Find Analytics for a particular Area Of Law Object. | **areaOfLawId:"AOFL2UxEWfVmTPMyqf"** |\n| **caseClassId** | Multiple Ids Allowed |Find Analytics for a particular Case Class Category Object. | **caseClassId:"CSCLNjbKTN7Yfo2wdb"** |\n| **partyRoleId** | Multiple Ids Allowed |Find Analytics for a particular Party Type Object. | **partyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **partyRoleGroupId** | Multiple Ids Allowed |Find Analytics for a particular Party Type Group Object. | **partyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **attorneyPartyRoleId** | Multiple Ids Allowed |Find Analytics for a particular Attorney Party Type Object. | **attorneyPartyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **attorneyPartyRoleGroupId** | Multiple Ids Allowed |Find Analytics for a particular Attorney Party Type Group Object. | **attorneyPartyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **normPartyId** | Single Allowed  |Find Analytics for a particular Party Object. | **normPartyId:"NORGrPmQyLdx9NGHcT"** |\n| **normLawFirmId** | Single Allowed |Find Analytics for a particular Norm LawFirm Object. | **normLawFirmId:"NORGrPmQyLdx9NGHcT"** |\n| **normJudgeId** | Single Allowed |Find Analytics for a particular Judge Object. | **normJudgeId:"NJUDT7jCZyFNeLGpRq"** |\n| **caseFiledDate** | Single Allowed |Find Analytics within a particular date range. | **caseFiledDate:[2018-05-08T00:00:00+00:00TO2019-05-08T00:00:00+00:00]** |\n| **JurisdictionGeo** | Multiple filters Allowed |Find Analytics within a particular Jurisdiction Geo. | **(JurisdictionGeo:(state:"California"))** |\n| **confidenceScore** | Single Allowed |Find Analytics for a given ConfidenceScore  | **confidenceScore>=0.5** |\n| **bestMatch** | Single Allowed |True if the normEntity has the highest Confidence Score of all possible normEntities | **bestMatch:true** |\n<br>\n## Example Query\nQuery to get case count grouped by norm attorney with norm id NATYY29p78c7UoyJJ of all cases with case type id CTYPATMYyaJekdgj2c and filed between Jan 1st, 2017 to Nov 30th,2021<br>\nq=caseTypeId:"CTYPATMYyaJekdgj2c" AND caseFiledDate:[2017-01-01T00:00:00+00:00TO2021-11-30T00:00:00+00:00]\n',
      operationId: 'getCaseCountAnalyticsByOpposingNormAttorneyForANormAttorney',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleAnalyticsQuery: {
                  value: {
                    nextPageAPI: null,
                    object: 'CaseCountAnalyticsByNormAttorneyResponse',
                    previousPageAPI: null,
                    results: [
                      {
                        caseCount: 79,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCVGD7vqQmDnAbSw',
                        normAttorneyId: 'NATYt7pBEH8qMXcnuF',
                        normAttorneyName: 'STANLEY ROBERT APPS',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 17,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCMAeAsatG7Br5n4',
                        normAttorneyId: 'NATYZNM8MaPKYLpLnY',
                        normAttorneyName: 'DUSTIN ARTHUR YOUNG',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 16,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCUFmCutyzZgU6S7',
                        normAttorneyId: 'NATYVkpFGJhxABu4hR',
                        normAttorneyName: 'LYNDA E. JACOBS',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 15,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCQPky4pvh3YUaZa',
                        normAttorneyId: 'NATYJ5TEKNBJXLYn6U',
                        normAttorneyName: 'TIMOTHY DANIEL DUCAR',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 10,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC6KtM39BbWwxeu2',
                        normAttorneyId: 'NATYCAzdYGQXrpd4uB',
                        normAttorneyName: 'JENNIFER LYNN TUNDER',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 9,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC4e6tmpXPW4ndHv',
                        normAttorneyId: 'NATYxjzsbWXautzYLz',
                        normAttorneyName: 'KHALIL AHMAD',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 8,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCo7LaMszbbYUa5m',
                        normAttorneyId: 'NATY2yzDmw4uoGJSDX',
                        normAttorneyName: 'ROBERT SCHOEN',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 7,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCis8r8e9AtDjSiH',
                        normAttorneyId: 'NATYCURs4yjh7EMzPn',
                        normAttorneyName: 'ROBERT LEWIS SHEPARD',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 4,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCTDmp9h24sjMmux',
                        normAttorneyId: 'NATYNT26R9CsSH2mFk',
                        normAttorneyName: 'LISA JANE ESPADA',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 4,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCBYQUazJRdjCEKV',
                        normAttorneyId: 'NATYQ3GktcgyUH4tJG',
                        normAttorneyName: 'ADAM CHRISTIAN FULLMAN',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 4,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCLgMjBZVTkVGmWU',
                        normAttorneyId: 'NATYdJXuRUTPZHS734',
                        normAttorneyName: 'JOSEPH GEORGE SWEENEY III',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 4,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCGToCwAjpfP8VBb',
                        normAttorneyId: 'NATYdiERXcgj5QutzP',
                        normAttorneyName: 'MATHEW KIDMAN HIGBEE',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 4,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCdLQ7GjtaDQvGJ2',
                        normAttorneyId: 'NATYnvfxDLU9r8vdrR',
                        normAttorneyName: 'LINDA DIANNE DEOS',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCTZ9FzRxq7rsqXY',
                        normAttorneyId: 'NATYAkDSnfdm2YCEa3',
                        normAttorneyName: 'MR. CURTIS WAYNE MOLLOY',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCBJHokZXPRhDocZ',
                        normAttorneyId: 'NATYMXai4niHbzTvUd',
                        normAttorneyName: 'CARL H STARRETT II',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCgvKJiao29pCDwf',
                        normAttorneyId: 'NATYcWv3FAaf9tyQnQ',
                        normAttorneyName: 'KEVIN SAMUEL SULLIVAN',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC6FNE9L4bxgfKXH',
                        normAttorneyId: 'NATYiQ8HqbKbGcdNX7',
                        normAttorneyName: 'ANDREW E BENZINGER',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCTiuicwpuFDkwRU',
                        normAttorneyId: 'NATY7k4XJjkJMFBHUc',
                        normAttorneyName: 'DANIEL STEPHEN MARCH',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCUSDtvtDJ5KfZME',
                        normAttorneyId: 'NATYC7USTTUNxZD6mt',
                        normAttorneyName: 'SCOTT MICHAEL GRACE',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCCGn9RuuHzLUr3h',
                        normAttorneyId: 'NATYDnCJnMwmYMDCBq',
                        normAttorneyName: 'JANALIE ANN HENRIQUES',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCZQxQM7NqchpF5T',
                        normAttorneyId: 'NATYG4T8hthK2t4jkJ',
                        normAttorneyName: 'KATHY RABII',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCaNiiEdsoBPhjYt',
                        normAttorneyId: 'NATYPR4AFus4FWzyFx',
                        normAttorneyName: 'S. DAVID KOZICH',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC9HLFPcXJJmmGsP',
                        normAttorneyId: 'NATYRmLwGUDfDS92Qz',
                        normAttorneyName: 'CHRISTOPHER JAMES PETERS',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCLKas8nRM5gjiuV',
                        normAttorneyId: 'NATYZnY8Exmoe2rWGJ',
                        normAttorneyName: 'THOMAS DOMENICO SANDS',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCmMPF3gyzGEcx2s',
                        normAttorneyId: 'NATYbh4ZYzGcF2n4je',
                        normAttorneyName: 'MIKA KODA WILBUR',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCUaEzbeKW9u6cZJ',
                        normAttorneyId: 'NATY866f6fztb8ou8H',
                        normAttorneyName: 'ADRIEANNETTE LYNN CICCONE',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCjRmMpm8c7KpLsb',
                        normAttorneyId: 'NATY9ZoXkeLZ5XzXyP',
                        normAttorneyName: 'RACHEL HAVERKORN',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC3iyffehxTcHTUc',
                        normAttorneyId: 'NATYAhx5mpJtp8F9Je',
                        normAttorneyName: 'JORDAN ACHINS SUSSMAN',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC8CffRLXNTpczjT',
                        normAttorneyId: 'NATYDWH6EvUUK2TgtD',
                        normAttorneyName: 'KARI ANNETTE RUDD',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC56mPfvp6VwyW3d',
                        normAttorneyId: 'NATYEEwmQRn2zfoy96',
                        normAttorneyName: 'KERI L. SALET',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCVts9r4NPFS8sPZ',
                        normAttorneyId: 'NATYEj6Z8ekqh6C8kR',
                        normAttorneyName: 'PAUL LAWRENCE BRISSON',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCdQXtsWnBXvKFkt',
                        normAttorneyId: 'NATYGZ3Z7e89Fvopxj',
                        normAttorneyName: 'TYNEIA GENE MERRITT',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCKeuLfi8Fy7qEnS',
                        normAttorneyId: 'NATYHHdFA3LUhD882W',
                        normAttorneyName: 'LORENDA S STERN',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC5Vfis8Hr4fyeVz',
                        normAttorneyId: 'NATYHU3NC3GZay7suP',
                        normAttorneyName: 'TRACY LEE WOOD',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC8AZ8mGjVK7V6jS',
                        normAttorneyId: 'NATYHk4zgDtiJmrCfq',
                        normAttorneyName: 'DEVIN B. JACOBSEN',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCo6b7a9wVCt7XXQ',
                        normAttorneyId: 'NATYMCjTLeD3JvXRzH',
                        normAttorneyName: 'STEPHEN THOMAS CAMMACK',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCnfVjxxQoZuQFZS',
                        normAttorneyId: 'NATYPnEvNTUoifJB9A',
                        normAttorneyName: 'DHEERAJ KUMAR SINGHAL',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCDc6QphoDr85SeV',
                        normAttorneyId: 'NATYS8ZtKbzXwxopRi',
                        normAttorneyName: 'MATTHEW CHARLES MULLHOFER',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCPgcpMWZRz4GnxE',
                        normAttorneyId: 'NATYSk58mDmkikjutN',
                        normAttorneyName: 'MICHAEL FREDERICK CARDOZA',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCC2VMHxsmYh7ayy',
                        normAttorneyId: 'NATYUN4Z8vwB5tjDxJ',
                        normAttorneyName: 'CROSBY SCOTT CONNOLLY',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCm54HghzYtMawhq',
                        normAttorneyId: 'NATYUYJG9qZpSRUp8a',
                        normAttorneyName: 'S. JENNA MORENO-CORTEZ',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC2NXSYwGjEjjYn7',
                        normAttorneyId: 'NATYUfsZBcdZyevtkk',
                        normAttorneyName: 'MR. PHILIP MAURICE GREEN',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCk3x2pwwNPENYk4',
                        normAttorneyId: 'NATYVDsHR5EV3c3b3f',
                        normAttorneyName: 'OLIVER OKEY OLUMBA',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCN5Atxo8QdEzb3A',
                        normAttorneyId: 'NATYWZ8GfRLqQUVhiK',
                        normAttorneyName: 'RYAN PAUL KNUTSON',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCPGZYJQNoAgdmYR',
                        normAttorneyId: 'NATYZF6pk6D2qhhDPm',
                        normAttorneyName: 'TARA J MACOMBER',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCbiGaZYJqPp2igU',
                        normAttorneyId: 'NATYcKASwfY6Nx8wfp',
                        normAttorneyName: 'PAMELA FRANCES KLEINKAUF',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCZiMCbyT4wqDvua',
                        normAttorneyId: 'NATYcx74g3T6L2DSo6',
                        normAttorneyName: 'MICHAEL WILLIAM RUPPRECHT',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCQFUXaywjHP52Ka',
                        normAttorneyId: 'NATYdDvuawbCCQtMU5',
                        normAttorneyName: 'SAM DEHBOZORGI',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCDneVkyGeJW5Ldw',
                        normAttorneyId: 'NATYdverG7po7Zm4w2',
                        normAttorneyName: 'MARTIN DAVID GROSS',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC8aBqZXnzxP4AGq',
                        normAttorneyId: 'NATYfNJakBA6J4MZGk',
                        normAttorneyName: 'JESSICA LUCILLE CHYLIK',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCfaY5kdEuP47kM7',
                        normAttorneyId: 'NATYfpgEum7VMprSwB',
                        normAttorneyName: 'SAL PEREZ I',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC4Pi9hpHQhkXYUZ',
                        normAttorneyId: 'NATYgekmfwEG22b3fH',
                        normAttorneyName: 'DOUGLAS JOSEPH ROSNER',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCaEYgrc6bnMu3jV',
                        normAttorneyId: 'NATYhGZXsUmSSDKvx8',
                        normAttorneyName: 'JONATHAN GREGG STEIN',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCRL6McQRdtnibCM',
                        normAttorneyId: 'NATYhnsJkpEHz7nCzp',
                        normAttorneyName: 'ANDREW KASSOUF QUAN',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCUpwYLQww2kLXnM',
                        normAttorneyId: 'NATYkgEhQ2HrduzSTd',
                        normAttorneyName: 'WILLIAM ROUDOLPH HOPKINS',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCSMKRZwF7Y3795C',
                        normAttorneyId: 'NATYnSfNFrfxhaHKdc',
                        normAttorneyName: 'HEIDI JOYA',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCVKssNdBQ2j6NtS',
                        normAttorneyId: 'NATYp3zL2KotmcMc9W',
                        normAttorneyName: 'FRANK LADA KUCERA',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCfNXKSJKwbB8jdK',
                        normAttorneyId: 'NATYpQdpij5rDUqzeg',
                        normAttorneyName: 'ANTONIO VALLA',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCcHdwDcbDVTFAe8',
                        normAttorneyId: 'NATYrJVJy7q4c9GYFr',
                        normAttorneyName: 'ROBERT JOHN SPITZ',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCGfhWRytULGvZ3g',
                        normAttorneyId: 'NATYrq8hKQhTj3ezNw',
                        normAttorneyName: 'DOUGLAS BRAM JACOBS',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCmYCo26rCEoX8iJ',
                        normAttorneyId: 'NATYskDivgRyn36PLn',
                        normAttorneyName: 'JAMES ANTHONY MICHEL',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCKo6GVFfLKiKAFV',
                        normAttorneyId: 'NATYtUmCKUNN7NoSMz',
                        normAttorneyName: 'STEPHEN PAUL REIDER',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCBN5wrhwMCGVPKs',
                        normAttorneyId: 'NATYwsW5hBqgEjCEeW',
                        normAttorneyName: 'IAN DIPAK CHOWDHURY',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCGywP66TSPWT2ZG',
                        normAttorneyId: 'NATYyJejcFoxnXBjdv',
                        normAttorneyName: 'WILLIAM JAMES CAMPBELL JR',
                        object: 'CaseCountAnalyticsByNormAttorney',
                      },
                    ],
                    totalCaseCount: 248,
                    totalNormAttorneyCount: 64,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(CaseCountAnalyticsByNormAttorneyResponseSchema),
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
      summary: 'Case Count Analytics by Opposing Norm Attorney.',
      tags: ['Case Analytics API'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          normAttorneyId: Schema.String.check(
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
