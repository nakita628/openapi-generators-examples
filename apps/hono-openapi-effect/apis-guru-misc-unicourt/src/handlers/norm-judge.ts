import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  AssociatedNormAttorneyResponseSchema,
  AssociatedNormLawFirmResponseSchema,
  AssociatedNormPartyResponseSchema,
  ExceptionSchema,
  NormJudgeSchema,
} from '../components'

export const normJudgeHandler = new Hono()
  .get(
    '/normJudge/:normJudgeId',
    describeRoute({
      description: 'The Judge API allows you to look up Judge Details by normJudgeId.\n',
      operationId: 'getNormJudgeById',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleAnalyticsQuery: {
                  value: {
                    caseAnalyticsAPI: {
                      caseCountAnalyticsByAreaOfLawAPI:
                        'https://enterpriseapi.unicourt.com/caseCountAnalyticsByAreaOfLaw?q=normJudgeId:NJUDT7jCZyFNeLGpRq&pageNumber=1',
                      caseCountAnalyticsByCaseClassAPI:
                        'https://enterpriseapi.unicourt.com/caseCountAnalyticsByCaseClass?q=normJudgeId:NJUDT7jCZyFNeLGpRq&pageNumber=1',
                      caseCountAnalyticsByCaseTypeAPI:
                        'https://enterpriseapi.unicourt.com/caseCountAnalyticsByCaseType?q=normJudgeId:NJUDT7jCZyFNeLGpRq&pageNumber=1',
                      caseCountAnalyticsByCaseTypeGroupAPI:
                        'https://enterpriseapi.unicourt.com/caseCountAnalyticsByCaseTypeGroup?q=normJudgeId:NJUDT7jCZyFNeLGpRq&pageNumber=1',
                      caseCountAnalyticsByCourtAPI:
                        'https://enterpriseapi.unicourt.com/caseCountAnalyticsByCourt?q=normJudgeId:NJUDT7jCZyFNeLGpRq&pageNumber=1',
                      caseCountAnalyticsByCourtLocationAPI:
                        'https://enterpriseapi.unicourt.com/caseCountAnalyticsByCourtLocation?q=normJudgeId:NJUDT7jCZyFNeLGpRq&pageNumber=1',
                      caseCountAnalyticsByCourtSystemAPI:
                        'https://enterpriseapi.unicourt.com/caseCountAnalyticsByCourtSystem?q=normJudgeId:NJUDT7jCZyFNeLGpRq&pageNumber=1',
                      caseCountAnalyticsByCourtTypeAPI:
                        'https://enterpriseapi.unicourt.com/caseCountAnalyticsByCourtType?q=normJudgeId:NJUDT7jCZyFNeLGpRq&pageNumber=1',
                      caseCountAnalyticsByJurisdictionGeoAPI:
                        'https://enterpriseapi.unicourt.com/caseCountAnalyticsByJurisdictionGeo?q=normJudgeId:NJUDT7jCZyFNeLGpRq&pageNumber=1',
                      caseCountAnalyticsByPartyRoleAPI: null,
                      caseCountAnalyticsByPartyRoleGroupAPI: null,
                      object: 'CaseAnalyticsAPI',
                      totalCases: 67748,
                    },
                    caseSearchAPI:
                      'https://enterpriseapi.unicourt.com/caseSearch/CSRCZX524UqtyR7gMc',
                    firstName: 'ANN',
                    hasAssociatedPublicData: true,
                    judgeAnalyticsAPI: {
                      associatedNormAttorneysAPI:
                        'https://enterpriseapi.unicourt.com/normJudge/NJUDT7jCZyFNeLGpRq/associatedNormAttorneys?pageNumber=1',
                      associatedNormLawFirmsAPI:
                        'https://enterpriseapi.unicourt.com/normJudge/NJUDT7jCZyFNeLGpRq/associatedNormLawFirms?pageNumber=1',
                      associatedNormPartiesAPI:
                        'https://enterpriseapi.unicourt.com/normJudge/NJUDT7jCZyFNeLGpRq/associatedNormParties?pageNumber=1',
                      normJudgeAPI:
                        'https://enterpriseapi.unicourt.com/normJudge/NJUDT7jCZyFNeLGpRq',
                      object: 'JudgeAnalyticsAPI',
                    },
                    judicialDataArray: [
                      {
                        abaRatings: { rating: null, year: null },
                        aliasArray: [],
                        bio: {
                          birthCity: null,
                          birthDate: null,
                          birthState: null,
                          deathCity: null,
                          deathDate: null,
                          deathState: null,
                          ethnicity: null,
                          politicalAffiliation: null,
                        },
                        contact: {
                          addressArray: [
                            {
                              city: 'NORWALK',
                              countryCode: null,
                              countryName: 'OUTSIDE US',
                              firstFetchDate: '2020-01-22T05:46:05+00:00',
                              isVisible: true,
                              lastFetchDate: '2020-05-12T09:35:15+00:00',
                              latitude: null,
                              longitude: null,
                              object: 'Address',
                              stateCode: 'CA',
                              stateName: 'CALIFORNIA',
                              streetAddress1: 'NORWALK COURTHOUSE 12720 NORWALK BLVD.',
                              streetAddress2: null,
                              zip: '90650',
                              zip4: null,
                            },
                          ],
                          emailArray: [],
                          object: 'Contact',
                          phoneNumberArray: [
                            {
                              firstFetchDate: '2020-01-22T05:46:05+00:00',
                              isVisible: true,
                              lastFetchDate: '2020-01-22T05:46:05+00:00',
                              object: 'Phone',
                              phoneNumber: '(562) 345-3722',
                              phoneType: 'DEFAULT',
                            },
                          ],
                        },
                        educationArray: [],
                        firstFetchDate: '2020-01-22T05:46:05+00:00',
                        judicialSource: {
                          name: 'Superior Court of California Los Angeles County',
                          type: 'Website',
                          url: 'https://www.lacourt.org/judicialofficers/ui/SearchResult.aspx',
                        },
                        judicialStatus: 'ACTIVE',
                        lastFetchDate: '2020-01-22T05:46:05+00:00',
                        lastFetchDateWithUpdates: '2020-01-22T05:46:05+00:00',
                        nameHistoryArray: [
                          {
                            firstName: 'Ann',
                            isVisible: true,
                            lastName: 'Park',
                            middleName: 'H.',
                            prefix: null,
                            suffix: null,
                          },
                        ],
                        object: 'NormJudgePublicData',
                        professionalCareerArray: [],
                        serviceHistoryArray: [
                          {
                            appointedBy: null,
                            fromDate: null,
                            fromYear: null,
                            isVisible: true,
                            object: 'ServiceHistory',
                            reasonForTermination: null,
                            sourceCourt: 'LOS ANGELES COUNTY SUPERIOR COURT',
                            title: 'JUDGE',
                            toDate: null,
                            toYear: null,
                          },
                        ],
                      },
                      {
                        abaRatings: { rating: null, year: null },
                        aliasArray: [],
                        bio: {
                          birthCity: null,
                          birthDate: null,
                          birthState: null,
                          deathCity: null,
                          deathDate: null,
                          deathState: null,
                          ethnicity: null,
                          politicalAffiliation: null,
                        },
                        contact: {
                          addressArray: [],
                          emailArray: [],
                          object: 'Contact',
                          phoneNumberArray: [],
                        },
                        educationArray: [],
                        firstFetchDate: '2019-09-19T04:36:32+00:00',
                        judicialSource: { name: 'Ballotpedia', type: 'Other', url: null },
                        judicialStatus: 'CURRENT',
                        lastFetchDate: '2020-09-18T07:25:33+00:00',
                        lastFetchDateWithUpdates: '2020-09-18T07:25:33+00:00',
                        nameHistoryArray: [
                          {
                            firstName: 'Ann',
                            isVisible: true,
                            lastName: 'Park',
                            middleName: 'H.',
                            prefix: null,
                            suffix: null,
                          },
                        ],
                        object: 'NormJudgePublicData',
                        professionalCareerArray: [],
                        serviceHistoryArray: [
                          {
                            appointedBy: 'Election',
                            fromDate: null,
                            fromYear: null,
                            isVisible: true,
                            object: 'ServiceHistory',
                            reasonForTermination: null,
                            sourceCourt: 'SUPERIOR COURT OF MARIPOSA COUNTY',
                            title: 'JUDGE',
                            toDate: '2027-01-04T00:00:00+00:00',
                            toYear: 2027,
                          },
                          {
                            appointedBy: 'Election',
                            fromDate: null,
                            fromYear: null,
                            isVisible: true,
                            object: 'ServiceHistory',
                            reasonForTermination: null,
                            sourceCourt: 'SUPERIOR COURT OF LOS ANGELES COUNTY',
                            title: 'JUDGE',
                            toDate: '2027-01-04T00:00:00+00:00',
                            toYear: 2027,
                          },
                        ],
                      },
                    ],
                    lastName: 'PARK',
                    middleName: 'H.',
                    name: 'ANN H. PARK',
                    normJudgeId: 'NJUDT7jCZyFNeLGpRq',
                    object: 'NormJudge',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(NormJudgeSchema)),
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
                    details: 'Normalised Judge Not Found',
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
      summary: 'Norm Judge Details.',
      tags: ['Judge Analytics API'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          normJudgeId: Schema.String.check(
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
    '/normJudge/:normJudgeId/associatedNormAttorneys',
    describeRoute({
      description:
        'Returns a list of attorneys associated with a judge.\n## Terms and Connectors\n| Connector | Schema   | Description  | Example |\n| ------| ------| ------|------|\n| **AND** ||Find analytics containing all connected terms. The word AND does not have to be capitalized.|**courtId:"CORTV4vCEaKrhystBz" AND courtLocationId:"COLO6b82CkRqS846hx"**|\n| **IN()** || Allows you to specify multiple values, for a limit of up to 10.| **courtLocationId IN ("COLOOY8WTHDBLL0eWv","COLOItKA5pBVovpQSZ")**|\n| **courtId** | Multiple Ids Allowed  |Find Analytics for a particular Court Object. | **courtId:"CORTV4vCEaKrhystBz"** |\n| **courtSystemId** | Multiple Ids Allowed  |Find Analytics for a particular Court System Object. | **courtSystemId:"COSYACHBdMewtaG5DY"** |\n| **courtTypeId** | Multiple Ids Allowed  |Find Analytics for a particular Court Type Object. | **courtTypeId:"COTPm8jjc2PAydpFhq"** |\n| **courtLocationId** | Multiple Ids Allowed  |Find Analytics for a particular Court Location Object. | **courtLocationId:"COLO6b82CkRqS846hx"** |\n| **caseTypeId** | Multiple Ids Allowed  |Find Analytics for a particular Case Type Object. | **caseTypeId:"CTYPATMYyaJekdgj2c"** |\n| **caseTypeGroupId** | Multiple Ids Allowed  |Find Analytics for a particular Case Type Group Object. | **caseTypeGroupId:"CTYG8gZ6hPRKhhYi4Y"** |\n| **areaOfLawId** | Multiple Ids Allowed  |Find Analytics for a particular Area Of Law Object. | **areaOfLawId:"AOFL2UxEWfVmTPMyqf"** |\n| **caseClassId** | Multiple Ids Allowed  |Find Analytics for a particular Case Class Category Object. | **caseClassId:"CSCLNjbKTN7Yfo2wdb"** |\n| **caseFiledDate** | Single Allowed |Find Analytics within a particular date range. | **caseFiledDate:[2018-05-08T00:00:00+00:00TO2019-05-08T00:00:00+00:00]** |\n| **JurisdictionGeo** | Multiple Ids Allowed  |Find Analytics within a particular Jurisdiction Geo. | **(JurisdictionGeo:(state:"California"))** |\n| **confidenceScore** | Single Allowed |Find Analytics for a given ConfidenceScore  | **confidenceScore>=0.5** |\n| **bestMatch** | Single Allowed |True if the normEntity has the highest Confidence Score of all possible normEntities | **bestMatch:true** |\n<br>\n## Example Query\nQuery to get all attorneys associated with judge with norm id NJUDT7jCZyFNeLGpRq of all cases with case type id CTYPATMYyaJekdgj2c and case filed date between Jan 1st, 2017 to Nov 30th,2021<br>\nq=caseTypeId:"CTYPATMYyaJekdgj2c" AND caseFiledDate:[2017-01-01T00:00:00+00:00TO2021-11-30T00:00:00+00:00]\n<br><br>\n',
      operationId: 'getNormAttorneysAssociatedWithNormJudge',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleAnalyticsQuery: {
                  value: {
                    associatedNormAttorneyArray: [
                      {
                        caseCount: 2298,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCNtrAJZEudbEThP',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-13T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-08T00:00:00+00:00',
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
                        caseCount: 2117,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCUPHn2xmWnNKBNz',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-04-24T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'KERI',
                        lastName: 'SALET',
                        middleName: 'L.',
                        name: 'KERI L. SALET',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYEEwmQRn2zfoy96',
                        normAttorneyId: 'NATYEEwmQRn2zfoy96',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '318913',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 1642,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCcpuu383Debwf4S',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-18T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'ROBERT',
                        lastName: 'KENNARD',
                        middleName: 'SCOTT',
                        name: 'ROBERT SCOTT KENNARD',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYeuDMqQWYVXZ4JT',
                        normAttorneyId: 'NATYeuDMqQWYVXZ4JT',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '117017',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                          {
                            barNumber: '43371',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'WA',
                          },
                        ],
                      },
                      {
                        caseCount: 1577,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCRDKmWJf8Y6Qayk',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-10-22T00:00:00+00:00',
                          lastCaseFiledDate: '2020-05-11T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'TODD',
                        lastName: 'SIMONSON',
                        middleName: 'CHRISTOPHER',
                        name: 'TODD CHRISTOPHER SIMONSON',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYG87cVd75Ucf3NH',
                        normAttorneyId: 'NATYG87cVd75Ucf3NH',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '224346',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 1387,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCmSpYZujvi3i39h',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-01-17T00:00:00+00:00',
                          lastCaseFiledDate: '2020-05-11T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'TODD',
                        lastName: 'SIMONSON',
                        middleName: 'CHARLES',
                        name: 'TODD CHARLES SIMONSON',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYhnBQJ2xocfEohA',
                        normAttorneyId: 'NATYhnBQJ2xocfEohA',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '203234',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 1328,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC6f4rN3NamXJCaw',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-13T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-30T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'CHRISTOPHER',
                        lastName: 'MANDARICH',
                        middleName: 'D',
                        name: 'CHRISTOPHER D MANDARICH',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYwaE6TJ4G39BUqh',
                        normAttorneyId: 'NATYwaE6TJ4G39BUqh',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '220693',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 985,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCgSnBwoDBnt8bNy',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-07T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-05T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'FLINT',
                        lastName: 'ZIDE',
                        middleName: 'COREY',
                        name: 'FLINT COREY ZIDE',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYszbut5by4KFqjn',
                        normAttorneyId: 'NATYszbut5by4KFqjn',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '160369',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 869,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCSELL73ggtbsaNR',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-01-05T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-06T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'JOHN',
                        lastName: 'KENOSIAN',
                        middleName: 'PAUL',
                        name: 'JOHN PAUL KENOSIAN',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYvaVnCmFSRAuSbL',
                        normAttorneyId: 'NATYvaVnCmFSRAuSbL',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '80261',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 836,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCYvDR2C7ykS9R4Z',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-01-25T00:00:00+00:00',
                          lastCaseFiledDate: '2020-02-18T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'JOSIE',
                        lastName: 'ZIMMERMANN',
                        middleName: 'SUE',
                        name: 'JOSIE SUE ZIMMERMANN',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATY3TcqEy7MWhL8s2',
                        normAttorneyId: 'NATY3TcqEy7MWhL8s2',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '324511',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 836,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC2mTyvBtKq5je5V',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-04-25T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-06T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'THOMAS',
                        lastName: 'SEBOURN',
                        middleName: 'J',
                        name: 'THOMAS J SEBOURN',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYoBRRsvPR84FiSW',
                        normAttorneyId: 'NATYoBRRsvPR84FiSW',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '279272',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 786,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCJSxUb5aQRRkUHh',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-08T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-29T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'JASON',
                        lastName: 'TANG',
                        middleName: 'W.',
                        name: 'JASON W. TANG',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYoy7T73GVhHRNh3',
                        normAttorneyId: 'NATYoy7T73GVhHRNh3',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '314337',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 785,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCgrUUefu7wEFWfh',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-06T00:00:00+00:00',
                          lastCaseFiledDate: '2020-08-28T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'JACK',
                        lastName: 'POGOSIAN',
                        middleName: 'H.',
                        name: 'JACK H. POGOSIAN',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYxBxhpjtZGGWq4G',
                        normAttorneyId: 'NATYxBxhpjtZGGWq4G',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '305741',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 777,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRChJtnXHm2ehBGwx',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-10-23T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'SARKIS',
                        lastName: 'KARAYAN',
                        middleName: 'SERGO',
                        name: 'SARKIS SERGO KARAYAN',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYf8xb8JRErB3EJn',
                        normAttorneyId: 'NATYf8xb8JRErB3EJn',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '316926',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 771,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCMnvhiex4bBwWZT',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-08-31T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-29T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'NICHOLAS',
                        lastName: 'BABILIS',
                        middleName: 'JOHN',
                        name: 'NICHOLAS JOHN BABILIS',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYtMUk8YnQLQQDDZ',
                        normAttorneyId: 'NATYtMUk8YnQLQQDDZ',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '291676',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                          {
                            barNumber: '14942',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'UT',
                          },
                        ],
                      },
                      {
                        caseCount: 750,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCELrw3FA8MAtR4d',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-05T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-29T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'RANJEET',
                        lastName: 'BRAR',
                        middleName: 'KAUR',
                        name: 'RANJEET KAUR BRAR',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYQ2t5CQTm8ohNqu',
                        normAttorneyId: 'NATYQ2t5CQTm8ohNqu',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '297142',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 744,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCoH3Rqa9aPpcPJD',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-12-03T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-23T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'CAMRYN',
                        lastName: 'BERK',
                        middleName: 'P.',
                        name: 'CAMRYN P. BERK',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYd63CyvSyTnXKw6',
                        normAttorneyId: 'NATYd63CyvSyTnXKw6',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '317565',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 739,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCXo6V2Pesi65DXf',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-12-04T00:00:00+00:00',
                          lastCaseFiledDate: '2020-07-27T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'CHRISTINE',
                        lastName: 'SIDUGUEN',
                        middleName: 'SUFEN-CHANG',
                        name: 'SIDUGUEN CHRISTINE S',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYbpfT97upBenSvg',
                        normAttorneyId: 'NATYbpfT97upBenSvg',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '240380',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 730,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCjnyvY3UnwoTgiX',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-05T00:00:00+00:00',
                          lastCaseFiledDate: '2019-04-24T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'ELIZABETH',
                        lastName: 'BLEIER',
                        middleName: 'ANN',
                        name: 'ELIZABETH ANN BLEIER',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYUnW9nHqi2K3hHU',
                        normAttorneyId: 'NATYUnW9nHqi2K3hHU',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '81470',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 691,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC7qGbXYTRPE2Zhn',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-04-05T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'TIFFANY',
                        lastName: 'PACK',
                        middleName: 'ANNE',
                        name: 'TIFFANY ANNE PACK',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYySgsw4fFnAnoUX',
                        normAttorneyId: 'NATYySgsw4fFnAnoUX',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '323159',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 666,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCWJcgx8EsAQmGsR',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-27T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-10T00:00:00+00:00',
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
                        caseCount: 660,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCUgDgVtwJusjGTC',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-10-22T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-16T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'ADAM',
                        lastName: 'RIVERA',
                        middleName: 'MICHAEL',
                        name: 'ADAM MICHAEL RIVERA',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYjhwxXFVwTo6iVk',
                        normAttorneyId: 'NATYjhwxXFVwTo6iVk',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '321236',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 654,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCPX6QaXfAn868Ke',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-13T00:00:00+00:00',
                          lastCaseFiledDate: '2018-11-30T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'DEVIN',
                        lastName: 'JACOBSEN',
                        middleName: 'B.',
                        name: 'DEVIN B. JACOBSEN',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYHk4zgDtiJmrCfq',
                        normAttorneyId: 'NATYHk4zgDtiJmrCfq',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '308722',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 640,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC3xurmtyXcjmsd9',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-04-12T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-06T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'CARINA',
                        lastName: 'JORDAN',
                        middleName: 'MARIE',
                        name: 'CARINA MARIE JORDAN',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYH6in6PmbyWM6Mm',
                        normAttorneyId: 'NATYH6in6PmbyWM6Mm',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '302099',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 620,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC9BfX8j4DiZHzM3',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-09T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-31T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'BRYANT',
                        lastName: 'BURNSTAD',
                        middleName: 'MICHAEL',
                        name: 'BRYANT MICHAEL BURNSTAD',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYx3ojtSZJ88JdPD',
                        normAttorneyId: 'NATYx3ojtSZJ88JdPD',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '297286',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 565,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCkGetvWg9zDEzGQ',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-16T00:00:00+00:00',
                          lastCaseFiledDate: '2018-11-30T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'EMILY',
                        lastName: 'COLLINS',
                        middleName: 'BLAKE',
                        name: 'EMILY ANNE BLAKE',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYHvD82kLpEx2vZW',
                        normAttorneyId: 'NATYHvD82kLpEx2vZW',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '311804',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 502,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC3GQf5e2DYHvBhW',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-07T00:00:00+00:00',
                          lastCaseFiledDate: '2019-07-12T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'MICHAEL',
                        lastName: 'KAHN',
                        middleName: 'DOUGLAS',
                        name: 'MICHAEL DOUGLAS KAHN',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYfekGEc4PWKEzx8',
                        normAttorneyId: 'NATYfekGEc4PWKEzx8',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '236898',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 490,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCkYNkho2CbGt7tr',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-13T00:00:00+00:00',
                          lastCaseFiledDate: '2018-11-16T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'MICHAEL',
                        lastName: 'VLACHOS',
                        middleName: 'GEORGE',
                        name: 'MICHAEL GEORGE VLACHOS',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYJsbtx5UmAsF4QQ',
                        normAttorneyId: 'NATYJsbtx5UmAsF4QQ',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '312398',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                          {
                            barNumber: '52290',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'WA',
                          },
                          {
                            barNumber: null,
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'IL',
                          },
                          {
                            barNumber: 'P80201',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'MI',
                          },
                        ],
                      },
                      {
                        caseCount: 471,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCLpkVFixQyju4j4',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-06-21T00:00:00+00:00',
                          lastCaseFiledDate: '2019-06-07T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'BRIAN',
                        lastName: 'WINN',
                        middleName: 'NEVINS',
                        name: 'BRIAN NEVINS WINN',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYxPSLTmwjGeuAGZ',
                        normAttorneyId: 'NATYxPSLTmwjGeuAGZ',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '86779',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 469,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC85GujSHKLzvaFH',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-13T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-24T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'ANGIE',
                        lastName: 'HOAR',
                        middleName: 'HONG',
                        name: 'ANGIE HONG HOAR',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYAvjGaWG92ggvLn',
                        normAttorneyId: 'NATYAvjGaWG92ggvLn',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '212152',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 458,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC4VVsAucSyuN6Cj',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-13T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-29T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'LAURA',
                        lastName: 'HOALST',
                        middleName: 'MCCARTHY',
                        name: 'LAURA MCCARTHY HOALST',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYFCZhsZcpHFigzc',
                        normAttorneyId: 'NATYFCZhsZcpHFigzc',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '101082',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 426,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCEf47jcnGttMrY7',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-05T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-07T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'DAVID',
                        lastName: 'MCGAFFEY',
                        middleName: 'C.',
                        name: 'DAVID C. MCGAFFEY',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYbEo2jauwyaQzzj',
                        normAttorneyId: 'NATYbEo2jauwyaQzzj',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '315632',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 425,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCS384RjmyHaUQz2',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-05T00:00:00+00:00',
                          lastCaseFiledDate: '2018-11-30T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'ANTHONY',
                        lastName: 'DIPIERO',
                        middleName: 'J',
                        name: 'ANTHONY J DIPIERO',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATY2r4VdnvZzB3qeD',
                        normAttorneyId: 'NATY2r4VdnvZzB3qeD',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '268246',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 424,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCSkePoqRM7HRMiX',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-05T00:00:00+00:00',
                          lastCaseFiledDate: '2018-11-30T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'LISA',
                        lastName: 'HERME',
                        middleName: 'MELISSA',
                        name: 'LISA MELISSA HERME',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYVgpD4pCwhKEsko',
                        normAttorneyId: 'NATYVgpD4pCwhKEsko',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '283111',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                          {
                            barNumber: '54713',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'WA',
                          },
                        ],
                      },
                      {
                        caseCount: 406,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCjXXVWR5dPbBmKh',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-28T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-07T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'LINA',
                        lastName: 'MICHAEL',
                        middleName: 'M',
                        name: 'LINA M MICHAEL',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYPmgnWrrXjUeCX5',
                        normAttorneyId: 'NATYPmgnWrrXjUeCX5',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '237842',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 401,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCYw7Fott2bfbHwr',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-07T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-01T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'JASON',
                        lastName: 'BURROWS',
                        middleName: 'MICHAEL',
                        name: 'MR. JASON MICHAEL BURROWS',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYWrjEe3XSAse6cg',
                        normAttorneyId: 'NATYWrjEe3XSAse6cg',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '309882',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                          {
                            barNumber: '16793',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'UT',
                          },
                          {
                            barNumber: '16051',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'NV',
                          },
                        ],
                      },
                      {
                        caseCount: 401,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC3LbD8v29BoVg58',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-07T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-01T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'JASON',
                        lastName: 'BURROWS',
                        middleName: 'MCEWING',
                        name: 'JASON MCEWING BURROWS',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYhWus6xE6VnLW4x',
                        normAttorneyId: 'NATYhWus6xE6VnLW4x',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '190159',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                          {
                            barNumber: '6920',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'NV',
                          },
                        ],
                      },
                      {
                        caseCount: 399,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCZQmT46NL7gjjQV',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-22T00:00:00+00:00',
                          lastCaseFiledDate: '2020-02-06T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'PATRICK',
                        lastName: 'LAYMAN',
                        middleName: 'JAMES',
                        name: 'PATRICK JAMES LAYMAN',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYYDFV8GPE5opJJq',
                        normAttorneyId: 'NATYYDFV8GPE5opJJq',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '59643',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                          {
                            barNumber: '025612',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'OR',
                          },
                          {
                            barNumber: '5707',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'WA',
                          },
                        ],
                      },
                      {
                        caseCount: 384,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCitbhxPVXTAUVEx',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-04-04T00:00:00+00:00',
                          lastCaseFiledDate: '2018-10-24T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'MICHAEL',
                        lastName: 'BOULANGER',
                        middleName: 'RICHARD',
                        name: 'MICHAEL RICHARD BOULANGER',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYtrdpszHMXD2Rg3',
                        normAttorneyId: 'NATYtrdpszHMXD2Rg3',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '226294',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 372,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCHGdjJiRcxV6N2z',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-07T00:00:00+00:00',
                          lastCaseFiledDate: '2020-07-24T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'AMIT',
                        lastName: 'TANEJA',
                        middleName: 'ALEJANDRO',
                        name: 'AMIT ALEJANDRO TANEJA',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATY7YmYNCkAQ6zyca',
                        normAttorneyId: 'NATY7YmYNCkAQ6zyca',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '304559',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 366,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCdnxkChhmmTkY4W',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-06T00:00:00+00:00',
                          lastCaseFiledDate: '2020-08-03T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'HYO',
                        lastName: 'JUNG',
                        middleName: 'JIN JULIA',
                        name: 'JUNG HYO JIN JULIA',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATY4mCRumseJY2ddS',
                        normAttorneyId: 'NATY4mCRumseJY2ddS',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '316090',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 363,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC9gzoYUDqA8jAHP',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-07T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-04T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'TODD',
                        lastName: 'MACDOWELL',
                        middleName: 'ALFRED',
                        name: 'TODD ALFRED MACDOWELL',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYbNq9JbZUkZFapo',
                        normAttorneyId: 'NATYbNq9JbZUkZFapo',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '170651',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                          {
                            barNumber: null,
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'GA',
                          },
                        ],
                      },
                      {
                        caseCount: 362,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC8Gx3iNJHfRZ9sa',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-05-16T00:00:00+00:00',
                          lastCaseFiledDate: '2019-10-03T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'CHRISTINA',
                        lastName: 'ARNOLD',
                        middleName: 'MONTEIRO',
                        name: 'CHRISTINA MONTEIRO ARNOLD',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYkBnPCGCF9BEBey',
                        normAttorneyId: 'NATYkBnPCGCF9BEBey',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '297590',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 361,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCRvbgPvAHBMNTzf',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-05T00:00:00+00:00',
                          lastCaseFiledDate: '2020-09-01T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'ALEXA',
                        lastName: 'CHRISOS',
                        middleName: 'ANNE',
                        name: 'ALEXA ANNE CHRISOS',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYtKX9TGB7Saro7r',
                        normAttorneyId: 'NATYtKX9TGB7Saro7r',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '308302',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                          {
                            barNumber: '688479',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'MA',
                          },
                        ],
                      },
                      {
                        caseCount: 349,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCFaygKFLsS7Wcfz',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-26T00:00:00+00:00',
                          lastCaseFiledDate: '2019-02-26T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'CAROLINE',
                        lastName: 'LUTZ',
                        middleName: 'MARY',
                        name: 'CAROLINE MARY LUTZ',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYB72CF3jvZVb4Mb',
                        normAttorneyId: 'NATYB72CF3jvZVb4Mb',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '274836',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                          {
                            barNumber: null,
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'IL',
                          },
                        ],
                      },
                      {
                        caseCount: 349,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCRWELa4fw6fdPFH',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-04-24T00:00:00+00:00',
                          lastCaseFiledDate: '2020-10-20T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'CHRISTOPHER',
                        lastName: 'BEYER',
                        middleName: 'ALLEN',
                        name: 'CHRISTOPHER ALLEN BEYER',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYmDPk4fhtT4Z8Jz',
                        normAttorneyId: 'NATYmDPk4fhtT4Z8Jz',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '213264',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 338,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCZyeEtdAAFKqTTV',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-05-14T00:00:00+00:00',
                          lastCaseFiledDate: '2019-02-19T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'MISHAELA',
                        lastName: 'KIRKPATRICK',
                        middleName: 'JANIELLE',
                        name: 'MISHAELA JANIELLE KIRKPATRICK',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYzPTYE7NhjvGRtv',
                        normAttorneyId: 'NATYzPTYE7NhjvGRtv',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '24118065',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'TX',
                          },
                          {
                            barNumber: '259765',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 324,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCZrHxKVqoJj2Ng3',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-06T00:00:00+00:00',
                          lastCaseFiledDate: '2018-11-14T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'JENNIFER',
                        lastName: 'WONG',
                        middleName: 'MICHELLE',
                        name: 'JENNIFER MICHELLE WONG',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYjhp6Z8vWsnbSDr',
                        normAttorneyId: 'NATYjhp6Z8vWsnbSDr',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '341634',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                          {
                            barNumber: '5327648',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'NY',
                          },
                        ],
                      },
                      {
                        caseCount: 292,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCGipZerGxutWgoE',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-05-04T00:00:00+00:00',
                          lastCaseFiledDate: '2018-12-11T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'MAXWELL',
                        lastName: 'MEYERING',
                        middleName: 'R',
                        name: 'MAXWELL R MEYERING',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYGwkyVrbAEMYgHk',
                        normAttorneyId: 'NATYGwkyVrbAEMYgHk',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '316975',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 283,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCQszW4QC4bfXnfg',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-02-08T00:00:00+00:00',
                          lastCaseFiledDate: '2019-06-14T00:00:00+00:00',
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
                        caseCount: 258,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCTdQ3ButmUQmsjY',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-07T00:00:00+00:00',
                          lastCaseFiledDate: '2019-07-12T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'STEPHANIE',
                        lastName: 'BOONE',
                        middleName: 'JO',
                        name: 'STEPHANIE JO BOONE',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYhSRux5PuemQNoi',
                        normAttorneyId: 'NATYhSRux5PuemQNoi',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '160182',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 257,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCEWRavqrm8kdJiW',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-03-09T00:00:00+00:00',
                          lastCaseFiledDate: '2018-12-11T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'STASIA',
                        lastName: 'RUDIMAN',
                        middleName: 'A.',
                        name: 'STASIA A. RUDIMAN',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYGtecDzWwGjAvsF',
                        normAttorneyId: 'NATYGtecDzWwGjAvsF',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '315707',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 244,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCDCt54NLTf5Bhoo',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-13T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'JON',
                        lastName: 'BLANDA',
                        middleName: 'OMAR',
                        name: 'JON OMAR BLANDA',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYpEcqc7TRezf8op',
                        normAttorneyId: 'NATYpEcqc7TRezf8op',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '217222',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 235,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCDrQXBbm9vSXsFw',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-05T00:00:00+00:00',
                          lastCaseFiledDate: '2018-11-07T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'LORI',
                        lastName: 'BRODBECK',
                        middleName: 'DENISE',
                        name: 'MS. LORI DENISE BRODBECK',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATY2pvcrupQUdUTqc',
                        normAttorneyId: 'NATY2pvcrupQUdUTqc',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '24050326',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'TX',
                          },
                          {
                            barNumber: '291116',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 228,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCNYThiBxCvJfHYB',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-08-14T00:00:00+00:00',
                          lastCaseFiledDate: '2019-05-03T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'RAYMOND',
                        lastName: 'PATENAUDE',
                        middleName: 'ALCIDE',
                        name: 'RAYMOND ALCIDE PATENAUDE',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYsqY5SNLUC7U4qm',
                        normAttorneyId: 'NATYsqY5SNLUC7U4qm',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '128855',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 225,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCmiWiC8UWrWpULo',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-03-06T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-07T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'ADAM',
                        lastName: 'KIDD',
                        middleName: 'LEIGH',
                        name: 'ADAM LEIGH KIDD',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYYtiAeBcyg5weYL',
                        normAttorneyId: 'NATYYtiAeBcyg5weYL',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '328520',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 215,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCCU3dws3jmVrBP8',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-06T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-07T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'WILLIAM',
                        lastName: 'ELDER',
                        middleName: 'NORMAN',
                        name: 'WILLIAM NORMAN ELDER JR',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYMrSYGZCcnazTSx',
                        normAttorneyId: 'NATYMrSYGZCcnazTSx',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '110463',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 210,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCEaqy3KKH4Ygt6y',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-05T00:00:00+00:00',
                          lastCaseFiledDate: '2018-07-13T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'BROOKE',
                        lastName: 'PARK',
                        middleName: 'Y.',
                        name: 'BROOKE Y. PARK',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYcUhH5N5Piqr4w2',
                        normAttorneyId: 'NATYcUhH5N5Piqr4w2',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '314555',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 206,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCVyo5dmPWHkYqvA',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-07T00:00:00+00:00',
                          lastCaseFiledDate: '2020-07-13T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'JEFFERY',
                        lastName: 'MUKAI',
                        middleName: 'K',
                        name: 'JEFFERY K MUKAI',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYsncuAmKjZjQZyS',
                        normAttorneyId: 'NATYsncuAmKjZjQZyS',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '273338',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 193,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC82jVo9e2KZZD5p',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-03-05T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-08T00:00:00+00:00',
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
                        caseCount: 188,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCTmFYZa9ycYwTM7',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-08-30T00:00:00+00:00',
                          lastCaseFiledDate: '2019-08-09T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'REILEY',
                        lastName: 'EWING',
                        middleName: 'F.',
                        name: 'REILEY F. EWING',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYnCx4kKzfgq7N7z',
                        normAttorneyId: 'NATYnCx4kKzfgq7N7z',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '315094',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 187,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCJ4A72HCgdH5rQ7',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-09T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-05T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'PAUL',
                        lastName: 'BRISSON',
                        middleName: 'LAWRENCE',
                        name: 'PAUL LAWRENCE BRISSON',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYEj6Z8ekqh6C8kR',
                        normAttorneyId: 'NATYEj6Z8ekqh6C8kR',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '151524',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 185,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCSqHm3qqU2Jnd2H',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-12-20T00:00:00+00:00',
                          lastCaseFiledDate: '2020-09-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'SHANA',
                        lastName: 'METZGER',
                        middleName: 'JACQUELYN',
                        name: 'SHANA JACQUELYN METZGER',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATY5LMM66YEW6rNSW',
                        normAttorneyId: 'NATY5LMM66YEW6rNSW',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '292368',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 185,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCUubyKbPWiMyhYM',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-06-20T00:00:00+00:00',
                          lastCaseFiledDate: '2018-08-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'GREGORY',
                        lastName: 'COBB',
                        middleName: 'JOHN',
                        name: 'GREGORY JOHN COBB',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYZ5k6SHMz3gsy9K',
                        normAttorneyId: 'NATYZ5k6SHMz3gsy9K',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '133328',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 177,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCjQ9ekoANgxJRmU',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-09T00:00:00+00:00',
                          lastCaseFiledDate: '2020-09-23T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'MATTHEW',
                        lastName: 'QUALL',
                        middleName: 'WARREN',
                        name: 'MATTHEW WARREN QUALL',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYmczNhSaUgqRVjk',
                        normAttorneyId: 'NATYmczNhSaUgqRVjk',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '183759',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 160,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCEQvrzTRLExgwZX',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-15T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-30T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'MICHAEL',
                        lastName: 'RAICHELSON',
                        middleName: 'HARVEY',
                        name: 'MICHAEL HARVEY RAICHELSON',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYukiYyyDyjnj2Tn',
                        normAttorneyId: 'NATYukiYyyDyjnj2Tn',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '174607',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 156,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC5rKQEPNwdvYVKD',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-13T00:00:00+00:00',
                          lastCaseFiledDate: '2018-11-21T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'ABRIL',
                        lastName: 'RUIZ',
                        middleName: 'FIONA',
                        name: 'RUIZ ABRIL FIONA',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYB7UKJhpX69pfzh',
                        normAttorneyId: 'NATYB7UKJhpX69pfzh',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '299586',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 155,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCHhMvBYE57ARzAw',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-09T00:00:00+00:00',
                          lastCaseFiledDate: '2019-11-13T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'TODD',
                        lastName: 'CRAMER',
                        middleName: 'LOREN',
                        name: 'TODD LOREN CRAMER',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYH4SqtzZeKjTfdb',
                        normAttorneyId: 'NATYH4SqtzZeKjTfdb',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '157133',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 153,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCHUi3nWhVt24Tgr',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-21T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-17T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'THOMAS',
                        lastName: 'PRENOVOST',
                        middleName: 'JOSEPH',
                        name: 'THOMAS JOSEPH PRENOVOST JR',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYG4f9pw6nFLWMUK',
                        normAttorneyId: 'NATYG4f9pw6nFLWMUK',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '77813',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 152,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCj9o6XjXWrVvz58',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-03-28T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-06T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'AARON',
                        lastName: 'BALDARO',
                        middleName: 'NAPPO',
                        name: 'AARON NAPPO BALDARO',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYM33scRjs2rkt5E',
                        normAttorneyId: 'NATYM33scRjs2rkt5E',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '261156',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 142,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCdoJcPjJpvhiRSi',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-12-14T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-29T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'ROBERT',
                        lastName: 'WRIGHT',
                        middleName: 'WILLIAM',
                        name: 'ROBERT WILLIAM WRIGHT',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYq45Xuk5CVpA7oX',
                        normAttorneyId: 'NATYq45Xuk5CVpA7oX',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '276653',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 141,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCTxPW7BD2FXMM5F',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-08T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-28T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'JAMIE',
                        lastName: 'FORBES',
                        middleName: 'ALLISON',
                        name: 'JAMIE ALLISON FORBES',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYJJ8FgsHnXg8cz7',
                        normAttorneyId: 'NATYJJ8FgsHnXg8cz7',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '249270',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                          {
                            barNumber: '080680',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'OR',
                          },
                        ],
                      },
                      {
                        caseCount: 141,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCccqGQ4GuQASEV7',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-08T00:00:00+00:00',
                          lastCaseFiledDate: '2019-08-14T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'FRANKLIN',
                        lastName: 'LOVE',
                        middleName: 'JAY',
                        name: 'FRANKLIN JAY LOVE',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYNrQv5Xrjr7DqpB',
                        normAttorneyId: 'NATYNrQv5Xrjr7DqpB',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '80334',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 136,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCXA4sDph9EsWFde',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-21T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-29T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'LAURA',
                        lastName: "D'ANNA",
                        middleName: 'M.',
                        name: "LAURA M. D'ANNA",
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYVcDTWPKrM6MnsZ',
                        normAttorneyId: 'NATYVcDTWPKrM6MnsZ',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '266113',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 135,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCUP55nBtTVNanWv',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-04-02T00:00:00+00:00',
                          lastCaseFiledDate: '2018-11-30T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'JOHN',
                        lastName: 'GOODMAN',
                        middleName: 'MICHAEL',
                        name: 'JOHN MICHAEL GOODMAN',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYaoydRajTneeZmQ',
                        normAttorneyId: 'NATYaoydRajTneeZmQ',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '147569',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                          {
                            barNumber: '1251255',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'NY',
                          },
                        ],
                      },
                      {
                        caseCount: 134,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCYQ5PCMJJyP5rmp',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-08T00:00:00+00:00',
                          lastCaseFiledDate: '2018-11-21T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'KELSEY',
                        lastName: 'HANDCOCK',
                        middleName: 'RENEE',
                        name: 'KELSEY RENEE HANDCOCK',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYsXovBEwR2hdsru',
                        normAttorneyId: 'NATYsXovBEwR2hdsru',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '313063',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 132,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCkKuoz5WAQ9LkuY',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-06T00:00:00+00:00',
                          lastCaseFiledDate: '2019-01-24T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'ANN',
                        lastName: 'DOAN',
                        middleName: 'H.',
                        name: 'ANN H. DOAN',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYEebjBmPo3sCNBt',
                        normAttorneyId: 'NATYEebjBmPo3sCNBt',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '297543',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 131,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCQrq7NBAR4anbQz',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-02-14T00:00:00+00:00',
                          lastCaseFiledDate: '2019-12-04T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'JOSEPH',
                        lastName: 'HELFRICK',
                        middleName: 'GEORGE',
                        name: 'JOSEPH GEORGE HELFRICK',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYNi36cDxgLXY4tv',
                        normAttorneyId: 'NATYNi36cDxgLXY4tv',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '314258',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 130,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCbo4pqj2KDoh6Mz',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-02-05T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'CLAUDIA',
                        lastName: 'CASE',
                        middleName: 'YVETTE',
                        name: 'CLAUDIA YVETTE ESTRADA',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYafkDP4vs4dTvkR',
                        normAttorneyId: 'NATYafkDP4vs4dTvkR',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '328212',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 126,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCGkCz4hbW5kQj9h',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-22T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-06T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'CALVIN',
                        lastName: 'LOVE',
                        middleName: 'F.',
                        name: 'CALVIN F. LOVE',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYSVGrVShtRfFBJ7',
                        normAttorneyId: 'NATYSVGrVShtRfFBJ7',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '307493',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 126,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCCiDAend5odiiqw',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-04-25T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'RACHEL',
                        lastName: 'HANEY',
                        middleName: 'W.',
                        name: 'RACHEL W. HANEY',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYfDRAjxSzgrJ6WM',
                        normAttorneyId: 'NATYfDRAjxSzgrJ6WM',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '308259',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 120,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCbenSpRgSDbVwDn',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-05-18T00:00:00+00:00',
                          lastCaseFiledDate: '2019-04-25T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'KAREN',
                        lastName: 'LUSIS',
                        middleName: 'ETSELL',
                        name: 'LUSIS KAREN ETSELL',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYaYpzuqkMek4LvR',
                        normAttorneyId: 'NATYaYpzuqkMek4LvR',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '272739',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                          {
                            barNumber: '44712',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'WA',
                          },
                          {
                            barNumber: '47941',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CO',
                          },
                        ],
                      },
                      {
                        caseCount: 115,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC6fUHmkPwExSQz7',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-03-07T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-30T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'SARAH',
                        lastName: 'REYNOLDS',
                        middleName: 'JANE',
                        name: 'SARAH JANE REYNOLDS',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYnGcpDtEoaDhrZw',
                        normAttorneyId: 'NATYnGcpDtEoaDhrZw',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '299510',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                          {
                            barNumber: '12853',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'NV',
                          },
                        ],
                      },
                      {
                        caseCount: 114,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCkJFCUXj2z5BQSg',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-05-23T00:00:00+00:00',
                          lastCaseFiledDate: '2018-07-26T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'CHARLES',
                        lastName: 'HOEG',
                        middleName: 'RICHARD',
                        name: 'CHARLES RICHARD HOEG III',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYTQmEA9tD9KdrSn',
                        normAttorneyId: 'NATYTQmEA9tD9KdrSn',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '315852',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 112,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCg6vMGXhnuy5nXa',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-05T00:00:00+00:00',
                          lastCaseFiledDate: '2018-05-02T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'ALEC',
                        lastName: 'HANKINS',
                        middleName: 'WESTON',
                        name: 'ALEC WESTON HANKINS',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYQjqiTZzHDJoicY',
                        normAttorneyId: 'NATYQjqiTZzHDJoicY',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '306538',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 112,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCe9eE3EcfTcYtbU',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-04-18T00:00:00+00:00',
                          lastCaseFiledDate: '2019-05-01T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'ALI',
                        lastName: 'DELFOROUSH',
                        middleName: 'AKBAR',
                        name: 'ALI AKBAR DELFOROUSH',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYkMhEDc3PobPoDd',
                        normAttorneyId: 'NATYkMhEDc3PobPoDd',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '315704',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 111,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCBvQqkzH3hLxxxr',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-05T00:00:00+00:00',
                          lastCaseFiledDate: '2019-09-30T00:00:00+00:00',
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
                        caseCount: 107,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCTcURfw8sU9qWT6',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-07T00:00:00+00:00',
                          lastCaseFiledDate: '2018-11-02T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'STEPHEN',
                        lastName: 'ZELLER',
                        middleName: 'S',
                        name: 'STEPHEN S ZELLER',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYPQDJiE3zyh2gxw',
                        normAttorneyId: 'NATYPQDJiE3zyh2gxw',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '265664',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                          {
                            barNumber: null,
                            barSourceType: 'district_court',
                            object: 'BarRecordPreview',
                            stateCode: 'DC',
                          },
                        ],
                      },
                      {
                        caseCount: 105,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCQbUv8FJ7juyAU7',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-28T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-06T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'STEVEN',
                        lastName: 'BOOSKA',
                        middleName: 'ALFRED',
                        name: 'STEVEN ALFRED BOOSKA',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYVasfnpf7BpejVo',
                        normAttorneyId: 'NATYVasfnpf7BpejVo',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '107899',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 98,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCPYXHNnz229y6b9',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-03-01T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-05T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'JENNIFER',
                        lastName: 'TUNDER',
                        middleName: 'LYNN',
                        name: 'JENNIFER LYNN TUNDER',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYCAzdYGQXrpd4uB',
                        normAttorneyId: 'NATYCAzdYGQXrpd4uB',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '291806',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 97,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCRHpapW8LkBnDCb',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-05T00:00:00+00:00',
                          lastCaseFiledDate: '2018-03-29T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'CATHERINE',
                        lastName: 'FONG',
                        middleName: 'K.',
                        name: 'CATHERINE K. TANG',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYz9sL6gFfs58kvv',
                        normAttorneyId: 'NATYz9sL6gFfs58kvv',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '305349',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 94,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCMPZxYntWd3Svbt',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-09-18T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'INGRID',
                        lastName: 'CAERO',
                        middleName: 'VERONICA',
                        name: 'INGRID VERONICA CAERO',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYmcnEfV7YhDMRes',
                        normAttorneyId: 'NATYmcnEfV7YhDMRes',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '317349',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 92,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCeGwMAcjwUQWQNZ',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-03-01T00:00:00+00:00',
                          lastCaseFiledDate: '2019-07-05T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'CHRISTINA',
                        lastName: 'RYMSZA',
                        middleName: 'LYNN',
                        name: 'RYMSZA CHRISTINA LYNN',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYu6JLRDDHsTDFAB',
                        normAttorneyId: 'NATYu6JLRDDHsTDFAB',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '233631',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 91,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCmtGFxF3Vww2LRW',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-03-05T00:00:00+00:00',
                          lastCaseFiledDate: '2019-05-30T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'JOEL',
                        lastName: 'SHERER',
                        middleName: 'EVERETT',
                        name: 'JOEL EVERETT SHERER',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATY375svJTD6NddLt',
                        normAttorneyId: 'NATY375svJTD6NddLt',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '321988',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                          {
                            barNumber: '10844',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'ID',
                          },
                        ],
                      },
                      {
                        caseCount: 88,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCA4X4WRukCaodE5',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-04-12T00:00:00+00:00',
                          lastCaseFiledDate: '2019-08-07T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'DANIEL',
                        lastName: 'CARVO',
                        middleName: 'JOHN',
                        name: 'DANIEL JOHN CARVO',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATY9Fbkjwgke8Anvd',
                        normAttorneyId: 'NATY9Fbkjwgke8Anvd',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '201251',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 87,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCnHwNF4bJPnwdRt',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-03-09T00:00:00+00:00',
                          lastCaseFiledDate: '2020-06-22T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'LEE',
                        lastName: 'MENDELSON',
                        middleName: 'MICHAEL',
                        name: 'LEE MICHAEL MENDELSON',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYsP5D8Dix6Wrexv',
                        normAttorneyId: 'NATYsP5D8Dix6Wrexv',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '236819',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                          {
                            barNumber: null,
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'GA',
                          },
                          {
                            barNumber: '018802',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'TN',
                          },
                          {
                            barNumber: '50904',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'WA',
                          },
                        ],
                      },
                      {
                        caseCount: 86,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCKVwyPdQhU8BQfv',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-09T00:00:00+00:00',
                          lastCaseFiledDate: '2018-11-19T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'PANTEA',
                        lastName: 'SHARIFI',
                        middleName: 'R.',
                        name: 'PANTEA R. SHARIFI',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYx4Cuy3fJiWbLEg',
                        normAttorneyId: 'NATYx4Cuy3fJiWbLEg',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '292666',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 85,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC4KtrvxwAdeGEEt',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-03-06T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-07T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'ALANA',
                        lastName: 'ANAYA',
                        middleName: 'BILLA',
                        name: 'ALANA BILLA ANAYA',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYmRov2frZLL4kK9',
                        normAttorneyId: 'NATYmRov2frZLL4kK9',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '195758',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 84,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCVpHmDwEyBtWndQ',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-13T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-09T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'RICHARD',
                        lastName: 'MURPHEY',
                        middleName: 'JOHN',
                        name: 'RICHARD JOHN MURPHEY',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYzckwFgPzGFkmoN',
                        normAttorneyId: 'NATYzckwFgPzGFkmoN',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '102831',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 78,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCQr6iQcrhdkknmt',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-27T00:00:00+00:00',
                          lastCaseFiledDate: '2020-03-13T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'STELIOS',
                        lastName: 'HARRIS',
                        middleName: 'ANDREW',
                        name: 'STELIOS ANDREW HARRIS',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYo53WEkHRgJqve9',
                        normAttorneyId: 'NATYo53WEkHRgJqve9',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '242116',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                          {
                            barNumber: '315537',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'PA',
                          },
                        ],
                      },
                      {
                        caseCount: 77,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC2nAKpAQ8ocBfCN',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-26T00:00:00+00:00',
                          lastCaseFiledDate: '2018-11-19T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'RUSSELL',
                        lastName: 'EMMONS',
                        middleName: 'JAMES',
                        name: 'RUSSELL JAMES EMMONS',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYT8suSDLJL9r79h',
                        normAttorneyId: 'NATYT8suSDLJL9r79h',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '289135',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                    ],
                    nextPageAPI:
                      'https://enterpriseapi.unicourt.com/normJudge/NJUDT7jCZyFNeLGpRq/associatedNormAttorneys?pageNumber=2&q=caseTypeId%3A%22CTYPATMYyaJekdgj2c%22+AND+caseFiledDate%3A%5B2017-01-01T00%3A00%3A00%2B00%3A00TO2021-11-30T00%3A00%3A00%2B00%3A00%5D',
                    previousPageAPI: null,
                    totalCount: 583,
                    totalPages: 6,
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
      summary: 'Attorneys Associated with the Judge.',
      tags: ['Judge Analytics API'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          normJudgeId: Schema.String.check(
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
    '/normJudge/:normJudgeId/associatedNormLawFirms',
    describeRoute({
      description:
        'Returns a list of Law Firms a Judge has heard.\n## Terms and Connectors\n| Connector | Schema   | Description  | Example |\n| ------| ------| ------|------|\n| **AND** ||Find analytics containing all connected terms. The word AND does not have to be capitalized.|**courtId:"CORTV4vCEaKrhystBz" AND courtLocationId:"COLO6b82CkRqS846hx"**|\n| **IN()** || Allows you to specify multiple values, for a limit of up to 10.| **courtLocationId IN ("COLOOY8WTHDBLL0eWv","COLOItKA5pBVovpQSZ")**|\n| **courtId** | Multiple Ids Allowed  |Find Analytics for a particular Court Object. | **courtId:"CORTV4vCEaKrhystBz"** |\n| **courtSystemId** | Multiple Ids Allowed  |Find Analytics for a particular Court System Object. | **courtSystemId:"COSYACHBdMewtaG5DY"** |\n| **courtTypeId** | Multiple Ids Allowed  |Find Analytics for a particular Court Type Object. | **courtTypeId:"COTPm8jjc2PAydpFhq"** |\n| **courtLocationId** | Multiple Ids Allowed  |Find Analytics for a particular Court Location Object. | **courtLocationId:"COLO6b82CkRqS846hx"** |\n| **caseTypeId** | Multiple Ids Allowed  |Find Analytics for a particular Case Type Object. | **caseTypeId:"CTYPATMYyaJekdgj2c"** |\n| **caseTypeGroupId** | Multiple Ids Allowed  |Find Analytics for a particular Case Type Group Object. | **caseTypeGroupId:"CTYG8gZ6hPRKhhYi4Y"** |\n| **areaOfLawId** | Multiple Ids Allowed  |Find Analytics for a particular Area Of Law Object. | **areaOfLawId:"AOFL2UxEWfVmTPMyqf"** |\n| **caseClassId** | Multiple Ids Allowed  |Find Analytics for a particular Case Class Category Object. | **caseClassId:"CSCLNjbKTN7Yfo2wdb"** |\n| **caseFiledDate** | Single Allowed  |Find Analytics within a particular date range. | **caseFiledDate:[2018-05-08T00:00:00+00:00TO2019-05-08T00:00:00+00:00]** |\n| **JurisdictionGeo**  | Multiple Ids Allowed |Find Analytics within a particular Jurisdiction Geo. | **(JurisdictionGeo:(state:"California"))** |\n| **confidenceScore** | Single Allowed |Find Analytics for a given ConfidenceScore  | **confidenceScore>=0.5** |\n| **bestMatch** | Single Allowed |True if the normEntity has the highest Confidence Score of all possible normEntities | **bestMatch:true** |\n<br>\n## Example Query\nQuery to get all Law Firms associated with judge with norm id NJUDT7jCZyFNeLGpRq of all cases with case type id CTYPATMYyaJekdgj2c and case filed date between Jan 1st, 2017 to Nov 30th,2021<br>\nq=caseTypeId:"CTYPATMYyaJekdgj2c" AND caseFiledDate:[2017-01-01T00:00:00+00:00TO2021-11-30T00:00:00+00:00]\n<br><br>\n',
      operationId: 'getNormLawFirmsAssociatedWithNormJudge',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleAnalyticsQuery: {
                  value: {
                    associatedNormLawFirmArray: [
                      {
                        caseCount: 14,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCgiNVyzBhj9Q9pq',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-05-08T00:00:00+00:00',
                          lastCaseFiledDate: '2018-11-27T00:00:00+00:00',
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
                        caseCount: 14,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCJ48ZLCNa84H92o',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-04-25T00:00:00+00:00',
                          lastCaseFiledDate: '2018-11-29T00:00:00+00:00',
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
                        caseCount: 4,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCEAHd7NDx5SxYWh',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-24T00:00:00+00:00',
                          lastCaseFiledDate: '2019-02-08T00:00:00+00:00',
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
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRChW2neKa65ckPPC',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-06-19T00:00:00+00:00',
                          lastCaseFiledDate: '2018-11-27T00:00:00+00:00',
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
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCPZhYY2NvbJwdxW',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-11-27T00:00:00+00:00',
                          lastCaseFiledDate: '2018-12-04T00:00:00+00:00',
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
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC8Zjv73J99wiA4V',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-05-03T00:00:00+00:00',
                          lastCaseFiledDate: '2018-05-03T00:00:00+00:00',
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
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCnZWT3z8uBJaLVk',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-10-09T00:00:00+00:00',
                          lastCaseFiledDate: '2018-10-09T00:00:00+00:00',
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
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC9jXQoyM3nmMVfS',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-06-12T00:00:00+00:00',
                          lastCaseFiledDate: '2018-06-12T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'GARDENER & RIECHMANN, INC.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORG69W58viVFMmmux',
                        normLawFirmId: 'NORG69W58viVFMmmux',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '00790988', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCVUiBsUExBpZUPe',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-04-24T00:00:00+00:00',
                          lastCaseFiledDate: '2018-04-24T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'SUTTELL & HAMMER, A.P.C.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGPbFSUh28SDT2ED',
                        normLawFirmId: 'NORGPbFSUh28SDT2ED',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '03586506', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCBGZMq5f47kwvuX',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-02-11T00:00:00+00:00',
                          lastCaseFiledDate: '2019-02-11T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'BUCHALTER, A PROFESSIONAL CORPORATION',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGQuaT4gfM4reTme',
                        normLawFirmId: 'NORGQuaT4gfM4reTme',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '00593249', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCMepEJrSaWQFnvE',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-08-22T00:00:00+00:00',
                          lastCaseFiledDate: '2018-08-22T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'LAW OFFICES JAY SHERMAN, A.P.C.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGVAhBvYNrmRJ4wi',
                        normLawFirmId: 'NORGVAhBvYNrmRJ4wi',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '03684172', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCSXmqDbH3cq2d2b',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-06-12T00:00:00+00:00',
                          lastCaseFiledDate: '2018-06-12T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'RAUSCH, STURM, ISRAEL, ENERSON & HORNIK L.L.P.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGtzoK4x5WUnXGQM',
                        normLawFirmId: 'NORGtzoK4x5WUnXGQM',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '202017233001', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCJapqrsxVruBe2b',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-07-16T00:00:00+00:00',
                          lastCaseFiledDate: '2018-07-16T00:00:00+00:00',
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
                    ],
                    nextPageAPI: null,
                    previousPageAPI: null,
                    totalCount: 13,
                    totalPages: 1,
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
      summary: 'Law Firms Associated With the Judge.',
      tags: ['Judge Analytics API'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          normJudgeId: Schema.String.check(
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
    '/normJudge/:normJudgeId/associatedNormParties',
    describeRoute({
      description:
        'Returns a list of Parties A Judge has seen.\n## Terms and Connectors\n| Connector | Schema   | Description  | Example |\n| ------| ------| ------|------|\n| **AND** ||Find analytics containing all connected terms. The word AND does not have to be capitalized.|**courtId:"CORTV4vCEaKrhystBz" AND courtLocationId:"COLO6b82CkRqS846hx"**|\n| **IN()** || Allows you to specify multiple values, for a limit of up to 10.| **courtLocationId IN ("COLOOY8WTHDBLL0eWv","COLOItKA5pBVovpQSZ")**|\n| **courtId** | Multiple Ids Allowed  |Find Analytics for a particular Court Object. | **courtId:"CORTV4vCEaKrhystBz"** |\n| **courtSystemId** | Multiple Ids Allowed  |Find Analytics for a particular Court System Object. | **courtSystemId:"COSYACHBdMewtaG5DY"** |\n| **courtTypeId** | Multiple Ids Allowed  |Find Analytics for a particular Court Type Object. | **courtTypeId:"COTPm8jjc2PAydpFhq"** |\n| **courtLocationId** | Multiple Ids Allowed  |Find Analytics for a particular Court Location Object. | **courtLocationId:"COLO6b82CkRqS846hx"** |\n| **caseTypeId** | Multiple Ids Allowed  |Find Analytics for a particular Case Type Object. | **caseTypeId:"CTYPATMYyaJekdgj2c"** |\n| **caseTypeGroupId** | Multiple Ids Allowed  |Find Analytics for a particular Case Type Group Object. | **caseTypeGroupId:"CTYG8gZ6hPRKhhYi4Y"** |\n| **areaOfLawId** | Multiple Ids Allowed  |Find Analytics for a particular Area Of Law Object. | **areaOfLawId:"AOFL2UxEWfVmTPMyqf"** |\n| **caseClassId** | Multiple Ids Allowed  |Find Analytics for a particular Case Class Category Object. | **caseClassId:"CSCLNjbKTN7Yfo2wdb"** |\n| **caseFiledDate** | Single Allowed  |Find Analytics within a particular date range. | **caseFiledDate:[2018-05-08T00:00:00+00:00TO2019-05-08T00:00:00+00:00]** |\n| **JurisdictionGeo** | Multiple Ids Allowed  |Find Analytics within a particular Jurisdiction Geo. | **(JurisdictionGeo:(state:"California"))** |\n| **confidenceScore** | Single Allowed |Find Analytics for a given ConfidenceScore  | **confidenceScore>=0.5** |\n| **bestMatch** | Single Allowed |True if the normEntity has the highest Confidence Score of all possible normEntities | **bestMatch:true** |\n<br>\n## Example Query\nQuery to get all Parties associated with judge with norm id NJUDT7jCZyFNeLGpRq of all cases with case type id CTYPATMYyaJekdgj2c and case filed date between Jan 1st, 2017 to Nov 30th,2021<br>\nq=caseTypeId:"CTYPATMYyaJekdgj2c" AND caseFiledDate:[2017-01-01T00:00:00+00:00TO2021-11-30T00:00:00+00:00]\n<br><br>\n',
      operationId: 'getNormPartiesAssociatedWithNormJudge',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleAnalyticsQuery: {
                  value: {
                    associatedNormPartyArray: [
                      {
                        caseCount: 8608,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCj67vtjevM47cen',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-05T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-08T00:00:00+00:00',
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
                        caseCount: 8598,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCkvKmKpjbrXHfE5',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-05T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-08T00:00:00+00:00',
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
                        caseCount: 8598,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCH7wRDsaf7FypiC',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-05T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-08T00:00:00+00:00',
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
                        caseCount: 8598,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCae4MM9BMdXoDXW',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-05T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-08T00:00:00+00:00',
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
                        caseCount: 8598,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCg5NaemYAVuxEb5',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-05T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-08T00:00:00+00:00',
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
                        caseCount: 7971,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCCRLZQUFnFQELxg',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-06-21T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-05T00:00:00+00:00',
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
                        caseCount: 5137,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCmDCVKwmin8YVpZ',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-08-03T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'CAVALRY SPV I, L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGtQk3WM49eAsaLA',
                        normPartyId: 'NORGtQk3WM49eAsaLA',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '201122710088', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 5135,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCSabMfkdkBCeNNi',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-08-03T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'THE CAVALRY, INC.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGZk3xP6aWE7MjYm',
                        normPartyId: 'NORGZk3xP6aWE7MjYm',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '01920748', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 5135,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCaREU2tgadqaSQn',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-08-03T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'CAVALRY SPV II, L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGhaBWjUZD8hGApz',
                        normPartyId: 'NORGhaBWjUZD8hGApz',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '201402210053', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 5118,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCPETvRgSRgL4N9S',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-08-03T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'CAVALRY SPVIV, L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGwzq2n45B2N4AgH',
                        normPartyId: 'NORGwzq2n45B2N4AgH',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '201012410071', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 2295,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC2HbHVGmPFXTKnH',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-05T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-07T00:00:00+00:00',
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
                        caseCount: 1804,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCHcnNMzFJSeQXua',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-08T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-29T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'SYNCHRONY BANK',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGrvVwM33eGzmESN',
                        normPartyId: 'NORGrvVwM33eGzmESN',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '03714887', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1746,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCRrRBPUuWH6esBN',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-11-20T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-07T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'MIDLAND CREDIT CORPORATION',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORG3Kw7YUJXvGxHY4',
                        normPartyId: 'NORG3Kw7YUJXvGxHY4',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '01476039', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1746,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCbgSFZiEmuXyLdR',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-11-20T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-07T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'MIDLAND CREDIT CORP.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORG7VFV7k6KCziQqE',
                        normPartyId: 'NORG7VFV7k6KCziQqE',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '01966962', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1746,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCW4e2ZaNZDUUnVq',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-11-20T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-07T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'MIDLAND PACIFIC MANAGEMENT CORPORATION',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGAKE65cmTvpMp3s',
                        normPartyId: 'NORGAKE65cmTvpMp3s',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '02507633', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1746,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC5ikBPciYUj4Dt6',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-11-20T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-07T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'MIDLAND BUSINESS MANAGEMENT, INC.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGEXqVKQu7YQgfoG',
                        normPartyId: 'NORGEXqVKQu7YQgfoG',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '02314290', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1746,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCawyNEZy9xBNPja',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-11-20T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-07T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'MIDLAND FUND MANAGEMENT A NEVADA LIMITED PARTNERSHIP',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGNkWAKfyZoHwFJN',
                        normPartyId: 'NORGNkWAKfyZoHwFJN',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '199907100026', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1746,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCBXBpxYq24q9UGm',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-11-20T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-07T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'MIDLAND MANAGEMENT L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGWTLg6zkwFKPLbu',
                        normPartyId: 'NORGWTLg6zkwFKPLbu',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '199713410044', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1746,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCEuwurWisnpfEcT',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-11-20T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-07T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'MIDLANDS MANAGEMENT GROUP, INC.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGbKZ9BxMUAKSRVv',
                        normPartyId: 'NORGbKZ9BxMUAKSRVv',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '03858800', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1746,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC9Z9zb5gWMjdeEX',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-11-20T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-07T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'MIDLAND MANAGEMENT CORPORATION',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGu3ftfVmjf57MWu',
                        normPartyId: 'NORGu3ftfVmjf57MWu',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '01169941', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1746,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCAzPxr2MtbUL2HX',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-11-20T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-07T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'MIDLAND MANAGEMENT, INC.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGyUwdPF7FFjfLxH',
                        normPartyId: 'NORGyUwdPF7FFjfLxH',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '00826822', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1600,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCet8cET3BktTdBY',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-01-05T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-04T00:00:00+00:00',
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
                        caseCount: 1182,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCfBN6cSK7wVdDye',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-05T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'WELLS FARGO BANK, NATIONAL ASSOCIATION',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGYNB3AzmbkUGBen',
                        normPartyId: 'NORGYNB3AzmbkUGBen',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '02649647', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1116,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCZcaEGJZJChpYgM',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-08T00:00:00+00:00',
                          lastCaseFiledDate: '2020-05-26T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'BARCLAY DELAWARE BANK',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGkKvkz6TrRWeWW2',
                        normPartyId: 'NORGkKvkz6TrRWeWW2',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '00489490', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1108,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCZDLTG2qXiT4NZW',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-08T00:00:00+00:00',
                          lastCaseFiledDate: '2020-05-26T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'BARCLAYS BANK P.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGHMQjKHAbW8WZLc',
                        normPartyId: 'NORGHMQjKHAbW8WZLc',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '00491060', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1038,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCkLkVhdj9uuAhif',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-09T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-05T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ONEMAIN FINANCIAL SERVICES, INC.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGTsZQ8yVC4Cgr83',
                        normPartyId: 'NORGTsZQ8yVC4Cgr83',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '1805335', stateCode: 'NY' },
                          { object: 'SOSDataPreview', sosNumber: '01888556', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1037,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCZsZ4Cif3mQRJuw',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-09T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-05T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ONEMAIN FINANCIAL GROUP, L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGHSfScuKDcncQjU',
                        normPartyId: 'NORGHSfScuKDcncQjU',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '201509910229', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1037,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCEWnabpMsdoUzZs',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-09T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-05T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ONEMAIN FINANCIAL, INC.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGgzFkko9cAAmuX9',
                        normPartyId: 'NORGgzFkko9cAAmuX9',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '4048765', stateCode: 'NY' },
                          { object: 'SOSDataPreview', sosNumber: '03339982', stateCode: 'CA' },
                          { object: 'SOSDataPreview', sosNumber: '801362814', stateCode: 'TX' },
                        ],
                      },
                      {
                        caseCount: 728,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCNbriogYMPvXqAQ',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-03-01T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-06T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'JEFFERSON CAPITAL CORP.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORG5fSGoxcpGhtxt7',
                        normPartyId: 'NORG5fSGoxcpGhtxt7',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '1952081', stateCode: 'NY' },
                          { object: 'SOSDataPreview', sosNumber: '01947233', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 728,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCLvzQEdHbbQJZJR',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-03-01T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-06T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'JEFFERSON CAPITAL GROUP, INC.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGAXiczzxvKgobq8',
                        normPartyId: 'NORGAXiczzxvKgobq8',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '02828406', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 728,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCSv4sRZU89bv93Q',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-03-01T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-06T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'JEFFERSON CAPITAL GROUP, A CALIFORNIA LIMITED PARTNERSHIP',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGKew2dpAC7sbdUx',
                        normPartyId: 'NORGKew2dpAC7sbdUx',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '198900600016', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 728,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCnkQpQQ8wfw5KVi',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-03-01T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-06T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'JEFFERSON GAS SYSTEMS, INC.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGNzuhdx7HSX8muu',
                        normPartyId: 'NORGNzuhdx7HSX8muu',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '01824463', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 728,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCcWGebRc7vTXEfR',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-03-01T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-06T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'JEFFERSON CAPITAL MANAGEMENT, INC.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGe8hQadknu4goRm',
                        normPartyId: 'NORGe8hQadknu4goRm',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '02856558', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 728,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC5w7U7XcVLt9uJT',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-03-01T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-06T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'JEFFERSON CAPITAL L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGjtgZbCo6nDCGji',
                        normPartyId: 'NORGjtgZbCo6nDCGji',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '199633010059', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 728,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCkH7RYQFxUM3j3c',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-03-01T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-06T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'JEFFERSON CAPITAL SYSTEMS, L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGsnHVnFbvEQEtQE',
                        normPartyId: 'NORGsnHVnFbvEQEtQE',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '200906510175', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 695,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCHoFxN3F5sw6wqG',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-06T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-07T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'VELOCITY INVESTMENT PROPERTIES L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORG2qf53hjbDAwtn7',
                        normPartyId: 'NORG2qf53hjbDAwtn7',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '200925110192', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 695,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC2VHVY74XZhiuYu',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-06T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-07T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'VELOCITY INVESTMENT INC',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGCjagGumRZ35Mox',
                        normPartyId: 'NORGCjagGumRZ35Mox',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '03414794', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 695,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCLpQNVSgZnaspsn',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-06T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-07T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'VELOCITY INVESTMENTS, L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGEhqxTxWMhPTVmK',
                        normPartyId: 'NORGEhqxTxWMhPTVmK',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '200534910001', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 695,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCXh3pNA5ezBQP7R',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-06T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-07T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'VELOCITY INVESTMENT PARTNERS, L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGGaxKkm9nkcixLV',
                        normPartyId: 'NORGGaxKkm9nkcixLV',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '201210710065', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 695,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCeJJa2ubUZURPEc',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-06T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-07T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'VELOCITY INVESTMENTS, INC.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGQqu4H9rmce4fWd',
                        normPartyId: 'NORGQqu4H9rmce4fWd',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '02012544', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 695,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCbkQpJRLq7jDfss',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-06T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-07T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'VELOCITY INVESTMENT, L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGcFKXL6BWkBJAjz',
                        normPartyId: 'NORGcFKXL6BWkBJAjz',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '200028410038', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 695,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCEFo2TEU58CAnc5',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-06T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-07T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'VELOCITY INVESTMENT SALES, INC.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGcgPUj6Sgyq5bhe',
                        normPartyId: 'NORGcgPUj6Sgyq5bhe',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '02245651', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 695,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCQPMBj7Zp2y6Gbf',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-06T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-07T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'VELOCITY INVESTMENT GROUP, INC.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGqDDnEbVBYGmQYr',
                        normPartyId: 'NORGqDDnEbVBYGmQYr',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: 'F02000000923', stateCode: 'FL' },
                          { object: 'SOSDataPreview', sosNumber: '02407264', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 692,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCQUEUvaR8gxAtki',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-06T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-07T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'VELOCITY NORTH INVESTMENTS, INC.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGVkD5b958ui2Y59',
                        normPartyId: 'NORGVkD5b958ui2Y59',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '03926207', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 692,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCUxCZHAzqx9vab6',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-06T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-07T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'VELOCITY TECHNOLOGIES INVESTMENTS, L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGxa7xsq66N6LxDB',
                        normPartyId: 'NORGxa7xsq66N6LxDB',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '199608910023', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 607,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCH6YwFucmVHnHQn',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-09T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-05T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'CROWN ASSET MANAGEMENT, L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORG9pPeCtuGaG7xKs',
                        normPartyId: 'NORG9pPeCtuGaG7xKs',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '200434210077', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 605,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCdx9F9TDc5wxmu5',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-09T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-05T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'CROWN MANAGEMENT L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORG5aWkTBDJch7kMD',
                        normPartyId: 'NORG5aWkTBDJch7kMD',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '201323910146', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 605,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCSN8pB4JE8rHNTE',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-09T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-05T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'CROWN CAPITAL MANAGEMENT, L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGQHM7Dv9km7r6di',
                        normPartyId: 'NORGQHM7Dv9km7r6di',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '200827510152', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 605,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCgrTHttK6JeRTkh',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-09T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-05T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'CROWN MGMT, L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGfUnESLWFuXTAB2',
                        normPartyId: 'NORGfUnESLWFuXTAB2',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '201101310125', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 605,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC5cLYtJw5nxA4fQ',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-09T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-05T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'CROWN INVESTMENTS AND MANAGEMENT, L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGo6TawJwauEDY6g',
                        normPartyId: 'NORGo6TawJwauEDY6g',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '201025910061', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 605,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCeeAXYE22o8kk3r',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-09T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-05T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'CROWN ISLAND MANAGEMENT, L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGrBSSNS6jkgvdjh',
                        normPartyId: 'NORGrBSSNS6jkgvdjh',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '200406410046', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 519,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCNtVcxKi3LoMhzs',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-05T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ABSOLUTE RESOLUTIONS INVESTMENTS, L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGtZAvgViCV7oYkY',
                        normPartyId: 'NORGtZAvgViCV7oYkY',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '201631510021', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 518,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCBfDWgYiYVCzC8b',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-05T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ABSOLUTE RESOLUTION INVESTIGATIONS L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORG2TjrVYV2vKyKfh',
                        normPartyId: 'NORG2TjrVYV2vKyKfh',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '201509110149', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 518,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCMyzdzs9UV4CzNC',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-05T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ABSOLUTE RESOLUTIONS, L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGC38LmZiiJCRxqm',
                        normPartyId: 'NORGC38LmZiiJCRxqm',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '201328710271', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 518,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC6xsT7pGCrLm8ym',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-05T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ABSOLUTE RESOLUTIONS CORPORATION',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGH3bVpbToPJGwwR',
                        normPartyId: 'NORGH3bVpbToPJGwwR',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '4675250', stateCode: 'NY' },
                          { object: 'SOSDataPreview', sosNumber: '02290019', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 518,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCRWcdvYMWsacYyZ',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-05T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ABSOLUTE RESOLUTIONS VIII, L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGQLLxTBmZpnoSc4',
                        normPartyId: 'NORGQLLxTBmZpnoSc4',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '201417710080', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 518,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC3cZWAJwEoMFdyc',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-05T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ABSOLUTE RESOLUTIONS V, L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGhbA8LrKJt2sdLq',
                        normPartyId: 'NORGhbA8LrKJt2sdLq',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '201405110151', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 518,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC6oCALFFsFuSA3V',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-05T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ABSOLUTE RESOLUTIONS IX, L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGsRw7zmAm5YNtg4',
                        normPartyId: 'NORGsRw7zmAm5YNtg4',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '201426010037', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 515,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCeVRF6AMpCc77Zi',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-05T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ABSOLUTE INVESTMENT, INC.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGZ9GYmh9qZrAzar',
                        normPartyId: 'NORGZ9GYmh9qZrAzar',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '02556952', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 515,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCnLzToD2MnoHQ48',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-05T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ABSOLUTE INVESTMENTS, L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGsmwykvADrAmQJn',
                        normPartyId: 'NORGsmwykvADrAmQJn',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '200506110078', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 515,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCkBwADphyw7ccgY',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-05T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ABSOLUTE REALTY INVESTMENTS, L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGxoVWuUeRwHA8R3',
                        normPartyId: 'NORGxoVWuUeRwHA8R3',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '201115910051', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 458,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCnmh8HV94LpxmpU',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-06-21T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-05T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'SECOND ROUND SUB, L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGixWK4GaH46cujE',
                        normPartyId: 'NORGixWK4GaH46cujE',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '201317010255', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 423,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC66C48hJqG97ZZS',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-01-21T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-07T00:00:00+00:00',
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
                        caseCount: 422,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCRhvfjZkEB4ZLNk',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-01-21T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-07T00:00:00+00:00',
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
                        caseCount: 422,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCZNYYcqnE8GLsgq',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-01-21T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-07T00:00:00+00:00',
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
                        caseCount: 422,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCYaVrKwXMAoJ2AN',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-01-21T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-07T00:00:00+00:00',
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
                        caseCount: 422,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCEPXeovvhEjnDsR',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-01-21T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-07T00:00:00+00:00',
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
                        caseCount: 420,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCDZZryUqdaFxxjr',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-06T00:00:00+00:00',
                          lastCaseFiledDate: '2019-06-24T00:00:00+00:00',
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
                        caseCount: 420,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCo5B83c63HDrZTT',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-06T00:00:00+00:00',
                          lastCaseFiledDate: '2019-06-24T00:00:00+00:00',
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
                        caseCount: 420,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCepQJCekXHBAiZj',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-06T00:00:00+00:00',
                          lastCaseFiledDate: '2019-06-24T00:00:00+00:00',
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
                        caseCount: 355,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC6gjUTYFLKcXW9K',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-06T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-05T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'LOBEL FINANCIAL CORPORATION',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGFbPRfzgncG7nFp',
                        normPartyId: 'NORGFbPRfzgncG7nFp',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '1728647', stateCode: 'NY' },
                          { object: 'SOSDataPreview', sosNumber: '00946714', stateCode: 'CA' },
                          { object: 'SOSDataPreview', sosNumber: '801379532', stateCode: 'TX' },
                          { object: 'SOSDataPreview', sosNumber: 'F14000002157', stateCode: 'FL' },
                        ],
                      },
                      {
                        caseCount: 355,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCfJUnBBD6g54qtX',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-06T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-05T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'LOBEL INVESTMENT CORPORATION',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGpwPt32HTknfp4w',
                        normPartyId: 'NORGpwPt32HTknfp4w',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '01433586', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 225,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCjpsP9qJNySz7nq',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-08-23T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-12T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'JHPDE FINANCE I, L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGA9GBXoTuCRMVYm',
                        normPartyId: 'NORGA9GBXoTuCRMVYm',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '201733910068', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 151,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCAXCagUx5hLF6eP',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-04-11T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-02T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ACHIEVABLE SOLUTIONS, INC.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGyU5GdQ636p4abn',
                        normPartyId: 'NORGyU5GdQ636p4abn',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '03940801', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 143,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC8gzNvt8Cfyh5JU',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-03-16T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-10T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'SECOND ROUND, L.P.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORG9d5FcKpdCmGQ6L',
                        normPartyId: 'NORG9d5FcKpdCmGQ6L',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '200833600016', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 124,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC9wMBDyKJyimbn4',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-12T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-17T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'TOYOTA MOTOR CREDIT CORP AND CAROL ROSEN',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORG8AEpfEQE675FNS',
                        normPartyId: 'NORG8AEpfEQE675FNS',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '03142306', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 124,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCmLkTPKHFMj6qin',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-12T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-17T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'TOYOTA MOTOR CREDIT CORPORATION',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGCjv2xU8BKwtNqL',
                        normPartyId: 'NORGCjv2xU8BKwtNqL',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '942726', stateCode: 'NY' },
                          { object: 'SOSDataPreview', sosNumber: '01123946', stateCode: 'CA' },
                          { object: 'SOSDataPreview', sosNumber: 'P01664', stateCode: 'FL' },
                        ],
                      },
                      {
                        caseCount: 124,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCffhzqLNcXxg5Qm',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-12T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-17T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'TOYOTA MOTOR CREDIT RECEIVABLES CORPORATION',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGM7joxXNs2eafHG',
                        normPartyId: 'NORGM7joxXNs2eafHG',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '01860936', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 120,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCVKiti4phakWWBQ',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-04-12T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-05T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'INVESTMENT RETRIEVERS, INC.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGjQFepvMNNVXsY7',
                        normPartyId: 'NORGjQFepvMNNVXsY7',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '3755757', stateCode: 'NY' },
                          { object: 'SOSDataPreview', sosNumber: '02359594', stateCode: 'CA' },
                          { object: 'SOSDataPreview', sosNumber: '800563357', stateCode: 'TX' },
                          { object: 'SOSDataPreview', sosNumber: 'F08000000483', stateCode: 'FL' },
                        ],
                      },
                      {
                        caseCount: 119,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCQprMwrZtDuE7ZU',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-09T00:00:00+00:00',
                          lastCaseFiledDate: '2019-09-04T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ONEMAIN ASSURANCE SERVICES, INC.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORG9grdXgRSeELm3V',
                        normPartyId: 'NORG9grdXgRSeELm3V',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: 'F11000001249', stateCode: 'FL' },
                          { object: 'SOSDataPreview', sosNumber: '4076469', stateCode: 'NY' },
                          { object: 'SOSDataPreview', sosNumber: '03387251', stateCode: 'CA' },
                          { object: 'SOSDataPreview', sosNumber: '801385152', stateCode: 'TX' },
                        ],
                      },
                      {
                        caseCount: 119,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCekG29JrPyCSXZz',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-09T00:00:00+00:00',
                          lastCaseFiledDate: '2019-09-04T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ONEMAIN MORTGAGE SERVICES, INC.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGrprq87LmJCTo7G',
                        normPartyId: 'NORGrprq87LmJCTo7G',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: 'F12000002449', stateCode: 'FL' },
                          { object: 'SOSDataPreview', sosNumber: '4300936', stateCode: 'NY' },
                          { object: 'SOSDataPreview', sosNumber: '03479919', stateCode: 'CA' },
                          { object: 'SOSDataPreview', sosNumber: '801610896', stateCode: 'TX' },
                        ],
                      },
                      {
                        caseCount: 118,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCPe8JT7p3yACjjK',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-09T00:00:00+00:00',
                          lastCaseFiledDate: '2019-09-04T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ONEMAIN ASSURANCE SERVICES, L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGBtckFYjANa3MWy',
                        normPartyId: 'NORGBtckFYjANa3MWy',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '201517510389', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 118,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCbHRXzxgNNpjMvG',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-09T00:00:00+00:00',
                          lastCaseFiledDate: '2019-09-04T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'ONEMAIN GENERAL SERVICES CORPORATION',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGX7wVeXRwm2h7Mz',
                        normPartyId: 'NORGX7wVeXRwm2h7Mz',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '4531872', stateCode: 'NY' },
                          { object: 'SOSDataPreview', sosNumber: '03577760', stateCode: 'CA' },
                          { object: 'SOSDataPreview', sosNumber: '801801524', stateCode: 'TX' },
                          { object: 'SOSDataPreview', sosNumber: 'F13000002582', stateCode: 'FL' },
                        ],
                      },
                      {
                        caseCount: 115,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCSvoZtscNXx4tHa',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-13T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-13T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'M ADJUSTMENT BUREAU, INC.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORG86v75Hz8tgEznN',
                        normPartyId: 'NORG86v75Hz8tgEznN',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '00676536', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 109,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCcP7jk798C3aZza',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-03-05T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-28T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'AUTOVEST, L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGBen5tqpEndpnjs',
                        normPartyId: 'NORGBen5tqpEndpnjs',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '199600410038', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 107,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCkqte6prfga5n8o',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-13T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-13T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: "CREDITOR'S PROFESSIONAL BUREAU, INC.",
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGAQsmKtGuX3vsTX',
                        normPartyId: 'NORGAQsmKtGuX3vsTX',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '00623319', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 107,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCbjc723nDkqTVaj',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-13T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-13T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'CREDITORS BUSINESS BUREAU, INC.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGCRZ2TxQcQsgFJi',
                        normPartyId: 'NORGCRZ2TxQcQsgFJi',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '01402041', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 107,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCCL5BHpepBpdUTE',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-13T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-13T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'CREDITORS ADJUSTMENT BUREAU INC',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGJYzcbDAg5Gv4vz',
                        normPartyId: 'NORGJYzcbDAg5Gv4vz',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '5471651', stateCode: 'NY' },
                          { object: 'SOSDataPreview', sosNumber: '00562090', stateCode: 'CA' },
                          { object: 'SOSDataPreview', sosNumber: 'F18000000864', stateCode: 'FL' },
                        ],
                      },
                      {
                        caseCount: 107,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCLkiEZkL9MFaMaT',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-13T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-13T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: "CREDITOR'S SERVICE BUREAU, INC.",
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGxKvKsBADZyNpch',
                        normPartyId: 'NORGxKvKsBADZyNpch',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '01974514', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 106,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC4VyBZu9cYm6dQy',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-13T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-13T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'V.I.P. ADJUSTMENT BUREAU, INC.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORG8wTLsAkS2o23Jc',
                        normPartyId: 'NORG8wTLsAkS2o23Jc',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '02879874', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 106,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCJ9Fpvi4yngWpSs',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-13T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-13T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'KEY ADJUSTMENT BUREAU, INC.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGixBAdwXfH5d8rB',
                        normPartyId: 'NORGixBAdwXfH5d8rB',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '01173617', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 101,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCi3nXb2cPemuAqa',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-10-11T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-19T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'GALAXY INTERNATIONAL PURCHASING, L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORG243haSvXWvozNo',
                        normPartyId: 'NORG243haSvXWvozNo',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '201120610118', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 98,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCY8pKxvfvkkQ7H3',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-10-11T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-19T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'GALAXY INTERNATIONAL, INC.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORG44zfQ3xqyY2yaV',
                        normPartyId: 'NORG44zfQ3xqyY2yaV',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '03337646', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 98,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCAuDfsvYMoefwzq',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-06T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-07T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'BANKERS ACCEPTANCE CORPORATION',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORG688PgZMQrg7AbW',
                        normPartyId: 'NORG688PgZMQrg7AbW',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '01830673', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 98,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCRgyLSzD55GswMS',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-10-11T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-19T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'GALAXY INTERNATIONAL USA, INC.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGAs3HwiRSpfvxhe',
                        normPartyId: 'NORGAs3HwiRSpfvxhe',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '02237400', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 98,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC9X8JPxQ46dYhAg',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-10-11T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-19T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'GALAXY INTERNATIONAL COMPANY, L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGKiMbTfQYGTyUZH',
                        normPartyId: 'NORGKiMbTfQYGTyUZH',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '200628510167', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 98,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCnByfyeDGLuRKiS',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-10-11T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-19T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'GALAXY INTERNATIONAL TRADING INC.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGWLvHvYgeZFX5ut',
                        normPartyId: 'NORGWLvHvYgeZFX5ut',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '03929569', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 98,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCj5nSc7Vjxu6Uq6',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-06T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-07T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: "BANKER'S MORTGAGE ACCEPTANCE CORPORATION",
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGcN2tQfTANrXiXM',
                        normPartyId: 'NORGcN2tQfTANrXiXM',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '01640112', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 98,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCRdKvfb5e7C6SQk',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-02-06T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-07T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'BANKERS AUTO ACCEPTANCE CORP.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGfPSkKjQ2qu4gQq',
                        normPartyId: 'NORGfPSkKjQ2qu4gQq',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '03005604', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 98,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCjyHARaho6cPqzx',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-10-11T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-19T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'GALAXY INTERNATIONAL, L.L.C.',
                        normPartyAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGhKS5vcYy8E5cP3',
                        normPartyId: 'NORGhKS5vcYy8E5cP3',
                        object: 'AssociatedNormParty',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '200709210080', stateCode: 'CA' },
                        ],
                      },
                    ],
                    nextPageAPI:
                      'https://enterpriseapi.unicourt.com/normJudge/NJUDT7jCZyFNeLGpRq/associatedNormParties?pageNumber=2&q=caseTypeId%3A%22CTYPATMYyaJekdgj2c%22+AND+caseFiledDate%3A%5B2017-01-01T00%3A00%3A00%2B00%3A00TO2021-11-30T00%3A00%3A00%2B00%3A00%5D',
                    previousPageAPI: null,
                    totalCount: 5413,
                    totalPages: 55,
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
      summary: 'Parties Associated with the Judge.',
      tags: ['Judge Analytics API'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          normJudgeId: Schema.String.check(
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
