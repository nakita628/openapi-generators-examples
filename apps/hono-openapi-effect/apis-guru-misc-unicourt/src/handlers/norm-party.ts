import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  AssociatedNormAttorneyResponseSchema,
  AssociatedNormJudgeResponseSchema,
  AssociatedNormLawFirmResponseSchema,
  CaseCountAnalyticsByNormPartyResponseSchema,
  ExceptionSchema,
  NormPartySchema,
} from '../components'

export const normPartyHandler = new Hono()
  .get(
    '/normParty/:normPartyId',
    describeRoute({
      description: 'The Party Details API allows you to look up Parties by normPartyId.\n',
      operationId: 'getNormPartyById',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleAnalyticsQuery: {
                  value: {
                    caseAnalyticsAPI: {
                      caseCountAnalyticsByAreaOfLawAPI:
                        'https://enterpriseapi.unicourt.com/caseCountAnalyticsByAreaOfLaw?q=normPartyId:NORGrPmQyLdx9NGHcT&pageNumber=1',
                      caseCountAnalyticsByCaseClassAPI:
                        'https://enterpriseapi.unicourt.com/caseCountAnalyticsByCaseClass?q=normPartyId:NORGrPmQyLdx9NGHcT&pageNumber=1',
                      caseCountAnalyticsByCaseTypeAPI:
                        'https://enterpriseapi.unicourt.com/caseCountAnalyticsByCaseType?q=normPartyId:NORGrPmQyLdx9NGHcT&pageNumber=1',
                      caseCountAnalyticsByCaseTypeGroupAPI:
                        'https://enterpriseapi.unicourt.com/caseCountAnalyticsByCaseTypeGroup?q=normPartyId:NORGrPmQyLdx9NGHcT&pageNumber=1',
                      caseCountAnalyticsByCourtAPI:
                        'https://enterpriseapi.unicourt.com/caseCountAnalyticsByCourt?q=normPartyId:NORGrPmQyLdx9NGHcT&pageNumber=1',
                      caseCountAnalyticsByCourtLocationAPI:
                        'https://enterpriseapi.unicourt.com/caseCountAnalyticsByCourtLocation?q=normPartyId:NORGrPmQyLdx9NGHcT&pageNumber=1',
                      caseCountAnalyticsByCourtSystemAPI:
                        'https://enterpriseapi.unicourt.com/caseCountAnalyticsByCourtSystem?q=normPartyId:NORGrPmQyLdx9NGHcT&pageNumber=1',
                      caseCountAnalyticsByCourtTypeAPI:
                        'https://enterpriseapi.unicourt.com/caseCountAnalyticsByCourtType?q=normPartyId:NORGrPmQyLdx9NGHcT&pageNumber=1',
                      caseCountAnalyticsByJurisdictionGeoAPI:
                        'https://enterpriseapi.unicourt.com/caseCountAnalyticsByJurisdictionGeo?q=normPartyId:NORGrPmQyLdx9NGHcT&pageNumber=1',
                      caseCountAnalyticsByPartyRoleAPI:
                        'https://enterpriseapi.unicourt.com/caseCountAnalyticsByPartyRole?q=normPartyId:NORGrPmQyLdx9NGHcT&pageNumber=1',
                      caseCountAnalyticsByPartyRoleGroupAPI:
                        'https://enterpriseapi.unicourt.com/caseCountAnalyticsByPartyRoleGroup?q=normPartyId:NORGrPmQyLdx9NGHcT&pageNumber=1',
                      object: 'CaseAnalyticsAPI',
                      totalCases: 4341,
                    },
                    caseSearchAPI:
                      'https://enterpriseapi.unicourt.com/caseSearch/CSRCBcC8GZG3WfMxLi',
                    individualData: null,
                    name: 'PORTFOLIO RECOVERY ASSOCIATES, L.L.C.',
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
                    normPartyId: 'NORGrPmQyLdx9NGHcT',
                    object: 'NormParty',
                    partyAnalyticsAPI: {
                      associatedNormAttorneysAPI:
                        'https://enterpriseapi.unicourt.com/normParty/NORGrPmQyLdx9NGHcT/associatedNormAttorneys?pageNumber=1',
                      associatedNormJudgesAPI:
                        'https://enterpriseapi.unicourt.com/normParty/NORGrPmQyLdx9NGHcT/associatedNormJudges?pageNumber=1',
                      associatedNormLawFirmsAPI:
                        'https://enterpriseapi.unicourt.com/normParty/NORGrPmQyLdx9NGHcT/associatedNormLawFirms?pageNumber=1',
                      caseCountAnalyticsByOpposingNormAttorneyAPI: null,
                      caseCountAnalyticsByOpposingNormLawFirmAPI: null,
                      caseCountAnalyticsByOpposingNormPartyAPI:
                        'https://enterpriseapi.unicourt.com/normParty/NORGrPmQyLdx9NGHcT/caseCountAnalyticsByOpposingNormParty?pageNumber=1',
                      normPartyAPI:
                        'https://enterpriseapi.unicourt.com/normParty/NORGrPmQyLdx9NGHcT',
                      object: 'PartyAnalyticsAPI',
                    },
                    partyClassificationType: 'Organization',
                    relatedNormPartyArray: [],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(NormPartySchema)),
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
                    details: 'Normalised Party Not Found',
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
      summary: 'Norm Party Details.',
      tags: ['Party Analytics API'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          normPartyId: Schema.String.check(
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
    '/normParty/:normPartyId/associatedNormAttorneys',
    describeRoute({
      description:
        'Returns a list of  Attorneys the Party has been represented by.\n## Terms and Connectors\n| Connector | Schema   | Description  | Example |\n| ------| ------| ------|------|\n| **AND** ||Find analytics containing all connected terms. The word AND does not have to be capitalized.|**courtId:"CORTV4vCEaKrhystBz" AND courtLocationId:"COLO6b82CkRqS846hx"**|\n| **IN()** || Allows you to specify multiple values, for a limit of up to 10.| **courtId IN ("CORTKQiA4LJuv54tEj","CORTqrgr5iFOXfIBmk")**|\n| **courtId** | Multiple Ids Allowed |Find Analytics for a particular Court Object. | **courtId:"CORTV4vCEaKrhystBz"** |\n| **courtSystemId** | Multiple Ids Allowed |Find Analytics for a particular Court System Object. | **courtSystemId:"COSYACHBdMewtaG5DY"** |\n| **courtTypeId** | Multiple Ids Allowed |Find Analytics for a particular Court Type Object. | **courtTypeId:"COTPm8jjc2PAydpFhq"** |\n| **courtLocationId** | Multiple Ids Allowed |Find Analytics for a particular Court Location Object. | **courtLocationId:"COLO6b82CkRqS846hx"** |\n| **caseTypeId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Object. | **caseTypeId:"CTYPATMYyaJekdgj2c"** |\n| **caseTypeGroupId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Group Object. | **caseTypeGroupId:"CTYG8gZ6hPRKhhYi4Y"** |\n| **areaOfLawId** | Multiple Ids Allowed |Find Analytics for a particular Area Of Law Object. | **areaOfLawId:"AOFL2UxEWfVmTPMyqf"** |\n| **caseClassId** | Multiple Ids Allowed |Find Analytics for a particular Case Class Category Object. | **caseClassId:"CSCLNjbKTN7Yfo2wdb"** |\n| **partyRoleId** | Multiple Ids Allowed |Find Analytics for a particular Party Type Object. | **partyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **partyRoleGroupId** | Multiple Ids Allowed |Find Analytics for a particular Party Type Group Object. | **partyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **attorneyPartyRoleId** | Multiple Ids Allowed |Find Analytics for a particular Attorney Party Type Object. | **attorneyPartyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **attorneyPartyRoleGroupId** | Multiple Ids Allowed |Find Analytics for a particular Attorney Party Type Group Object. | **attorneyPartyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **caseFiledDate** | Single Allowed  |Find Analytics within a particular date range. | **caseFiledDate:[2018-05-08T00:00:00+00:00TO2019-05-08T00:00:00+00:00]** |\n| **JurisdictionGeo** | Multiple filters Allowed |Find Analytics within a particular Jurisdiction Geo. | **(JurisdictionGeo:(state:"California"))** |\n| **confidenceScore** | Single Allowed |Find Analytics for a given ConfidenceScore  | **confidenceScore>=0.5** |\n| **bestMatch** | Single Allowed |True if the normEntity has the highest Confidence Score of all possible normEntities | **bestMatch:true** |\n<br>\n## Example Query\nQuery to get all attorneys associated with Party with norm id NORGrPmQyLdx9NGHcT of all cases with case type id CTYPATMYyaJekdgj2c and  case filed date between Jan 1st, 2017 to Nov 30th,2021<br>\nq=caseTypeId:"CTYPATMYyaJekdgj2c" AND caseFiledDate:[2017-01-01T00:00:00+00:00TO2021-11-30T00:00:00+00:00]\n<br><br>\n',
      operationId: 'getNormAttorneysAssociatedWithNormParty',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleAnalyticsQuery: {
                  value: {
                    associatedNormAttorneyArray: [
                      {
                        caseCount: 13187,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCPmKFXW6gvPVgpz',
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
                        caseCount: 7534,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC5gpMw3KSk8PSJC',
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
                        caseCount: 6960,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCPgwPtnanozNcYT',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-30T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-30T00:00:00+00:00',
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
                        caseCount: 5501,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCSEBeS2hY5Waytx',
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
                        caseCount: 4878,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCkG4g7RW5mYYx4T',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-04T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-29T00:00:00+00:00',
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
                        caseCount: 4737,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCmTeeSRT89k58D4',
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
                        caseCount: 4060,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCnHPKy49DBJSqVe',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-05T00:00:00+00:00',
                          lastCaseFiledDate: '2020-09-17T00:00:00+00:00',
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
                        caseCount: 3996,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCoUyZQvZf2eALym',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-04T00:00:00+00:00',
                          lastCaseFiledDate: '2021-09-22T00:00:00+00:00',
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
                        caseCount: 3864,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCEUZAqAgQskeuPe',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-05T00:00:00+00:00',
                          lastCaseFiledDate: '2020-11-25T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'MICHAEL',
                        lastName: 'HUNT',
                        middleName: 'SCOTT',
                        name: 'MICHAEL SCOTT HUNT',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYfwmXwRHS279WPY',
                        normAttorneyId: 'NATYfwmXwRHS279WPY',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '99804',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 3709,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCbdABn24EFiXunB',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-04-19T00:00:00+00:00',
                          lastCaseFiledDate: '2020-06-16T00:00:00+00:00',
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
                        caseCount: 2090,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCoD8wRRFAL6wfH6',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-05-17T00:00:00+00:00',
                          lastCaseFiledDate: '2020-06-16T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'EMILY',
                        lastName: 'COLLINS',
                        middleName: 'CHANDLER',
                        name: 'EMILY CHANDLER COLLINS',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYG3NkRxxBsvhoke',
                        normAttorneyId: 'NATYG3NkRxxBsvhoke',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '329549',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                          {
                            barNumber: '011498',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'HI',
                          },
                        ],
                      },
                      {
                        caseCount: 1892,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCYaJS5zhZeSPujn',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-01-17T00:00:00+00:00',
                          lastCaseFiledDate: '2020-02-25T00:00:00+00:00',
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
                        caseCount: 1710,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCfLX9xbgffNjSjr',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-12-13T00:00:00+00:00',
                          lastCaseFiledDate: '2021-10-27T00:00:00+00:00',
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
                        caseCount: 1015,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCoXTYiZwD9aahu5',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-09T00:00:00+00:00',
                          lastCaseFiledDate: '2018-03-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'JAIME',
                        lastName: 'RITTON',
                        middleName: 'YOSHIMI',
                        name: 'JAIME YOSHIMI RITTON',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYuQkhYFm5NXBaqP',
                        normAttorneyId: 'NATYuQkhYFm5NXBaqP',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '303483',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                          {
                            barNumber: '54873',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'WA',
                          },
                        ],
                      },
                      {
                        caseCount: 760,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCWZ7bQNEbuGtXQD',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-09T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-29T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'DONALD',
                        lastName: 'SHERRILL',
                        middleName: null,
                        name: 'DONALD SHERRILL',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYHssASbhYuTLYrt',
                        normAttorneyId: 'NATYHssASbhYuTLYrt',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '266038',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 675,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCJG4SfPLUk3mbLV',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-09-19T00:00:00+00:00',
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
                        caseCount: 647,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRChYBMfnnrB9MBRt',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-10-15T00:00:00+00:00',
                          lastCaseFiledDate: '2021-03-08T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'HARMONY',
                        lastName: 'OSWALD',
                        middleName: 'N.',
                        name: 'HARMONY N. OSWALD',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYRLezxXZvxNyp8L',
                        normAttorneyId: 'NATYRLezxXZvxNyp8L',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '312726',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 635,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCaRxFdveAnQ6DXd',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-12-10T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-30T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'KEVIN',
                        lastName: 'BUIZA',
                        middleName: 'BRENDON',
                        name: 'KEVIN BRENDON BUIZA',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATY9STzbaLnDVeSeS',
                        normAttorneyId: 'NATY9STzbaLnDVeSeS',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '318691',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 553,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCVfZLbKF4CAe68G',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-04-16T00:00:00+00:00',
                          lastCaseFiledDate: '2021-04-14T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'REGINALDO',
                        lastName: 'VILLARREAL',
                        middleName: 'JAVIER GONZALES',
                        name: 'REGINALDO JAVIER GONZALES VILLARREAL JR',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYsUtM2SrDaZ3k2b',
                        normAttorneyId: 'NATYsUtM2SrDaZ3k2b',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '321475',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 546,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC5XjHP8eJu7fuai',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-22T00:00:00+00:00',
                          lastCaseFiledDate: '2018-03-12T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'RACHEL',
                        lastName: 'NAPIER',
                        middleName: 'NIKKOLE',
                        name: 'RACHEL NIKKOLE NAPIER',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYFwFWF7fANydayY',
                        normAttorneyId: 'NATYFwFWF7fANydayY',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '314000',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 521,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCMneTftcbZvnJm2',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-17T00:00:00+00:00',
                          lastCaseFiledDate: '2021-02-05T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'JANALIE',
                        lastName: 'HENRIQUES',
                        middleName: 'ANN',
                        name: 'JANALIE ANN HENRIQUES',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYDnCJnMwmYMDCBq',
                        normAttorneyId: 'NATYDnCJnMwmYMDCBq',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '111589',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 306,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCecpWTc8jDnmgfN',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-05-31T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-29T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'MICHELLE',
                        lastName: 'MITCHELL',
                        middleName: 'DENISE',
                        name: 'MICHELLE DENISE MITCHELL',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATY3i5XcMBub2PdH8',
                        normAttorneyId: 'NATY3i5XcMBub2PdH8',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '221841',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 300,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCY4AFhmk2BHoNVF',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-04-06T00:00:00+00:00',
                          lastCaseFiledDate: '2020-06-16T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'KURTISS',
                        lastName: 'JACOBS',
                        middleName: 'ANTHONY',
                        name: 'KURTISS ANTHONY JACOBS',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYFqAmYszeU4hos8',
                        normAttorneyId: 'NATYFqAmYszeU4hos8',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '218950',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 195,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCUULLJ7Au4zL3bh',
                        caseTimeline: {
                          firstCaseFiledDate: '2021-02-09T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-29T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'MICHELLE',
                        lastName: 'MITCHELL',
                        middleName: 'M',
                        name: 'MICHELLE M MITCHELL',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYcQxHDcqj9kA5hZ',
                        normAttorneyId: 'NATYcQxHDcqj9kA5hZ',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '188467',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 169,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCghNYzsxJCyPxiq',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-24T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-29T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'LORI',
                        lastName: 'WILLIAMS',
                        middleName: 'LYNN',
                        name: 'LORI LYNN WILLIAMS',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYeaLS5kQG4WQLSk',
                        normAttorneyId: 'NATYeaLS5kQG4WQLSk',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '172219',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 127,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCAYieFG2Lspz4Y2',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-05-11T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-17T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'GURINDER',
                        lastName: 'KHAIRA',
                        middleName: 'SINGH',
                        name: 'GURINDER SINGH KHAIRA',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYQxbPcAEu2LcZhs',
                        normAttorneyId: 'NATYQxbPcAEu2LcZhs',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '319957',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 66,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCdW7g9V9mtNyjpd',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-12-02T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-30T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'NICHOLAS',
                        lastName: 'MORTL',
                        middleName: 'PATRICK',
                        name: 'NICHOLAS PATRICK MORTL',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYSSVe6FtdC7f99s',
                        normAttorneyId: 'NATYSSVe6FtdC7f99s',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '337745',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 44,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCSuanuaSSktPdWy',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-26T00:00:00+00:00',
                          lastCaseFiledDate: '2017-04-03T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'JESSICA',
                        lastName: 'DANIELSKI',
                        middleName: 'LEE',
                        name: 'JESSICA LEE DANIELSKI',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYAAvuqLrpNZnN8i',
                        normAttorneyId: 'NATYAAvuqLrpNZnN8i',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '308940',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 27,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRChFyh3WqqgMsUhw',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-09-21T00:00:00+00:00',
                          lastCaseFiledDate: '2021-07-29T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'TODD',
                        lastName: 'MASUDA',
                        middleName: 'N.',
                        name: 'TODD N. MASUDA',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYAjygYYieqHiKWz',
                        normAttorneyId: 'NATYAjygYYieqHiKWz',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '335420',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 15,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCVEyazdFYNFnXiq',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-03-13T00:00:00+00:00',
                          lastCaseFiledDate: '2019-08-05T00:00:00+00:00',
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
                        caseCount: 15,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCdkuTEsM3v5qq5U',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-03-13T00:00:00+00:00',
                          lastCaseFiledDate: '2019-08-05T00:00:00+00:00',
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
                        caseCount: 15,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCiwWU8zGJXJDv5B',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-05-21T00:00:00+00:00',
                          lastCaseFiledDate: '2019-08-12T00:00:00+00:00',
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
                        caseCount: 14,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCFEKrQL5RNsHAgF',
                        caseTimeline: {
                          firstCaseFiledDate: '2021-09-10T00:00:00+00:00',
                          lastCaseFiledDate: '2021-09-16T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'KEVIN',
                        lastName: 'HOLST',
                        middleName: 'LEE',
                        name: 'KEVIN LEE HOLST',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYdT69uiBZZWEejk',
                        normAttorneyId: 'NATYdT69uiBZZWEejk',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '221360',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                          {
                            barNumber: 'P66274',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'MI',
                          },
                        ],
                      },
                      {
                        caseCount: 13,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCRB8WehTyHNRRVm',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-09T00:00:00+00:00',
                          lastCaseFiledDate: '2017-05-31T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'GRETCHEN',
                        lastName: 'SHAFFER',
                        middleName: 'TOMANEK',
                        name: 'GRETCHEN TOMANEK SHAFFER',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYbDfTgsuLPzKE3L',
                        normAttorneyId: 'NATYbDfTgsuLPzKE3L',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '254033',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 8,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCihwCjvWD673WNW',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-07-15T00:00:00+00:00',
                          lastCaseFiledDate: '2019-09-13T00:00:00+00:00',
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
                        caseCount: 6,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCcJrsV9DauzFQTe',
                        caseTimeline: {
                          firstCaseFiledDate: '2021-04-09T00:00:00+00:00',
                          lastCaseFiledDate: '2021-08-06T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'ANNA',
                        lastName: 'KARKOON',
                        middleName: 'CHAPLAIN',
                        name: 'ANNA CHAPLAIN KARKOON',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYg5NmVVwynpYhrN',
                        normAttorneyId: 'NATYg5NmVVwynpYhrN',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '295797',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 5,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCbrvPb7J53zZdy6',
                        caseTimeline: {
                          firstCaseFiledDate: '2021-09-10T00:00:00+00:00',
                          lastCaseFiledDate: '2021-09-15T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'GREGORY',
                        lastName: 'BABCOCK',
                        middleName: 'JAMES',
                        name: 'GREGORY JAMES BABCOCK',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYsstVGymekhTXYx',
                        normAttorneyId: 'NATYsstVGymekhTXYx',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '260437',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                          {
                            barNumber: '004682',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'DE',
                          },
                          {
                            barNumber: '205061',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'PA',
                          },
                        ],
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC5Wq6PxykG2oQhM',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-08-27T00:00:00+00:00',
                          lastCaseFiledDate: '2020-05-18T00:00:00+00:00',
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
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCKMpszQ7UpCyeqk',
                        caseTimeline: {
                          firstCaseFiledDate: '2021-10-27T00:00:00+00:00',
                          lastCaseFiledDate: '2021-10-29T00:00:00+00:00',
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
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC3TSkDu7NhZFSAC',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-01-25T00:00:00+00:00',
                          lastCaseFiledDate: '2019-01-25T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'MELINE',
                        lastName: 'GRIGORYAN',
                        middleName: null,
                        name: 'MELINE GRIGORYAN',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATY2DerghwKgpeXXn',
                        normAttorneyId: 'NATY2DerghwKgpeXXn',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '321133',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCieYxas5LJCTaWE',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-04-13T00:00:00+00:00',
                          lastCaseFiledDate: '2018-04-13T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'JOHN',
                        lastName: 'GOODMAN',
                        middleName: 'CHARLES',
                        name: 'JOHN CHARLES GOODMAN',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATY3VA5nzHvgnNYbY',
                        normAttorneyId: 'NATY3VA5nzHvgnNYbY',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '176375',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC2PHhYhetoanL3N',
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
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCAhbCSyNAnufsdP',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-12-16T00:00:00+00:00',
                          lastCaseFiledDate: '2019-12-16T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'RAMSEYFAIZ',
                        lastName: 'ABBOUSHI',
                        middleName: 'M.',
                        name: 'RAMSEYFAIZ M. ABBOUSHI',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYAGZqLEoMGPKiHB',
                        normAttorneyId: 'NATYAGZqLEoMGPKiHB',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '315237',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCHj2hGVytkWTtz3',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-11-09T00:00:00+00:00',
                          lastCaseFiledDate: '2018-11-09T00:00:00+00:00',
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
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCUp55wM9er9QJAk',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-07-06T00:00:00+00:00',
                          lastCaseFiledDate: '2020-07-06T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'RUTH',
                        lastName: 'ROWLETTE',
                        middleName: 'ANN',
                        name: 'RUTH ANN ROWLETTE',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYFmwpMCw4ZLks6U',
                        normAttorneyId: 'NATYFmwpMCw4ZLks6U',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '164419',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCMDS2uq5vJxZD2b',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-03-06T00:00:00+00:00',
                          lastCaseFiledDate: '2018-03-06T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'PAUL',
                        lastName: 'PEYRAT',
                        middleName: 'IRVING',
                        name: 'PAUL IRVING PEYRAT',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYPCU2jCQ9LH9Rz2',
                        normAttorneyId: 'NATYPCU2jCQ9LH9Rz2',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '31423',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCCjZfRaxc2FwBkZ',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-04-13T00:00:00+00:00',
                          lastCaseFiledDate: '2018-04-13T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'JOHN',
                        lastName: 'GOODMAN',
                        middleName: 'ADRIAN',
                        name: 'JOHN ADRIAN GOODMAN',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYQycsAN7653hmDB',
                        normAttorneyId: 'NATYQycsAN7653hmDB',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '131608',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCDBX8oXWGpKWKsx',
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
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCJBQimnTMJ2iRuP',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-04-13T00:00:00+00:00',
                          lastCaseFiledDate: '2018-04-13T00:00:00+00:00',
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
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRChZU9ms5xWiMutm',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-09T00:00:00+00:00',
                          lastCaseFiledDate: '2017-03-09T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'GARY',
                        lastName: 'LOBEL',
                        middleName: 'DEAN',
                        name: 'LOBEL GARY DEAN',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYjx3goCmFxgVgw6',
                        normAttorneyId: 'NATYjx3goCmFxgVgw6',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '105983',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCRU8cwFb8H8BbLH',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-07-19T00:00:00+00:00',
                          lastCaseFiledDate: '2018-07-19T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'DAVID',
                        lastName: 'PIKE',
                        middleName: 'MATTHEW',
                        name: 'DAVID MATTHEW PIKE',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYmMamZTFMeTkNUF',
                        normAttorneyId: 'NATYmMamZTFMeTkNUF',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '139720',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                          {
                            barNumber: '2196053',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'NY',
                          },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC6K3nb4eKZdxGhN',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-10-25T00:00:00+00:00',
                          lastCaseFiledDate: '2018-10-25T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'JAMAL',
                        lastName: 'MUHAMMAD',
                        middleName: 'SADAT',
                        name: 'JAMAL SADAT MUHAMMAD',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYn3HiWi5HNmraKC',
                        normAttorneyId: 'NATYn3HiWi5HNmraKC',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '290712',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCTSKghHWZPV88ND',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-03-05T00:00:00+00:00',
                          lastCaseFiledDate: '2020-03-05T00:00:00+00:00',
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
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCgodz3w6ELfifDk',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-09-25T00:00:00+00:00',
                          lastCaseFiledDate: '2018-09-25T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'BRIAN',
                        lastName: 'LANGEDYK',
                        middleName: 'T.',
                        name: 'BRIAN T. LANGEDYK',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYqp4yiNRxAyNE4t',
                        normAttorneyId: 'NATYqp4yiNRxAyNE4t',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '337250',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCoKtvspe7fJRHKM',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-02-13T00:00:00+00:00',
                          lastCaseFiledDate: '2020-02-13T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'STEVE',
                        lastName: 'LEVY',
                        middleName: null,
                        name: 'STEVE LEVY',
                        normAttorneyAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYsYdH4n4Q2QhEKm',
                        normAttorneyId: 'NATYsYdH4n4Q2QhEKm',
                        object: 'AssociatedNormAttorney',
                        stateBarDataArray: [
                          {
                            barNumber: '180062',
                            barSourceType: 'state_bar',
                            object: 'BarRecordPreview',
                            stateCode: 'CA',
                          },
                        ],
                      },
                    ],
                    nextPageAPI: null,
                    previousPageAPI: null,
                    totalCount: 55,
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
      summary: 'Attorneys that represented the Party.',
      tags: ['Party Analytics API'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          normPartyId: Schema.String.check(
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
    '/normParty/:normPartyId/associatedNormJudges',
    describeRoute({
      description:
        'Returns a list of Judges the party has faced.\n<br><br>\n## Terms and Connectors\n| Connector | Schema   | Description  | Example |\n| ------| ------| ------|------|\n| **AND** ||Find analytics containing all connected terms. The word AND does not have to be capitalized.|**courtId:"CORTV4vCEaKrhystBz" AND courtLocationId:"COLO6b82CkRqS846hx"**|\n| **IN()** || Allows you to specify multiple values, for a limit of up to 10.| **courtId IN ("CORTKQiA4LJuv54tEj","CORTqrgr5iFOXfIBmk")**|\n| **courtId** | Multiple Ids Allowed |Find Analytics for a particular Court Object. | **courtId:"CORTV4vCEaKrhystBz"** |\n| **courtSystemId** | Multiple Ids Allowed |Find Analytics for a particular Court System Object. | **courtSystemId:"COSYACHBdMewtaG5DY"** |\n| **courtTypeId** | Multiple Ids Allowed |Find Analytics for a particular Court Type Object. | **courtTypeId:"COTPm8jjc2PAydpFhq"** |\n| **courtLocationId** | Multiple Ids Allowed |Find Analytics for a particular Court Location Object. | **courtLocationId:"COLO6b82CkRqS846hx"** |\n| **caseTypeId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Object. | **caseTypeId:"CTYPATMYyaJekdgj2c"** |\n| **caseTypeGroupId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Group Object. | **caseTypeGroupId:"CTYG8gZ6hPRKhhYi4Y"** |\n| **areaOfLawId** | Multiple Ids Allowed |Find Analytics for a particular Area Of Law Object. | **areaOfLawId:"AOFL2UxEWfVmTPMyqf"** |\n| **caseClassId** | Multiple Ids Allowed |Find Analytics for a particular Case Class Category Object. | **caseClassId:"CSCLNjbKTN7Yfo2wdb"** |\n| **caseFiledDate** | Single Allowed  |Find Analytics within a particular date range. | **caseFiledDate:[2018-05-08T00:00:00+00:00TO2019-05-08T00:00:00+00:00]** |\n| **JurisdictionGeo** | Multiple filters Allowed |Find Analytics within a particular Jurisdiction Geo. | **(JurisdictionGeo:(state:"California"))** |\n| **confidenceScore** | Single Allowed |Find Analytics for a given ConfidenceScore  | **confidenceScore>=0.5** |\n| **bestMatch** | Single Allowed |True if the normEntity has the highest Confidence Score of all possible normEntities | **bestMatch:true** |\n<br>\n## Example Query\nQuery to get all judges associated with Party with norm id NORGrPmQyLdx9NGHcT of all cases with case type id CTYPATMYyaJekdgj2c and  case filed date between Jan 1st, 2017 to Nov 30th,2021<br>\nq=caseTypeId:"CTYPATMYyaJekdgj2c" AND caseFiledDate:[2017-01-01T00:00:00+00:00TO2021-11-30T00:00:00+00:00]\n<br><br>\n',
      operationId: 'getNormJudgesAssociatedWithNormParty',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleAnalyticsQuery: {
                  value: {
                    associatedNormJudgeArray: [
                      {
                        caseCount: 8608,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCj67vtjevM47cen',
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
                        caseCount: 5759,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCCzeXfhxFWqmWTZ',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-05T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-31T00:00:00+00:00',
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
                        caseCount: 5759,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCBbZR2ZuvWQChgT',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-05T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-31T00:00:00+00:00',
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
                        caseCount: 3357,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC4h2FYEVJdM86vC',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-01-08T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-30T00:00:00+00:00',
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
                        caseCount: 3212,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCUgv7xT6ri4rZ4x',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-01-11T00:00:00+00:00',
                          lastCaseFiledDate: '2020-08-25T00:00:00+00:00',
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
                        caseCount: 2893,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCQtFPwJWwF5u9rw',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-03T00:00:00+00:00',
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
                        caseCount: 2891,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC8rxXz6DYTj37M5',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-03T00:00:00+00:00',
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
                        caseCount: 1462,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCbhELHFTCdxnEBf',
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
                        caseCount: 1462,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRChn2AR8RcZ44TTK',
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
                        caseCount: 1225,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCWmzoK8ogwDndQn',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-23T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-29T00:00:00+00:00',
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
                        caseCount: 1217,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCnxFD9hpwnq7PPh',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-05-22T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-29T00:00:00+00:00',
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
                        caseCount: 1101,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCJG7MohYtjF7St5',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-05T00:00:00+00:00',
                          lastCaseFiledDate: '2017-10-10T00:00:00+00:00',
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
                        caseCount: 1097,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCjneWB5QbYfhKAV',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-09T00:00:00+00:00',
                          lastCaseFiledDate: '2021-04-06T00:00:00+00:00',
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
                        caseCount: 1097,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCT7hzfJG3c6iJ7w',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-09T00:00:00+00:00',
                          lastCaseFiledDate: '2021-04-06T00:00:00+00:00',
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
                        caseCount: 1073,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCjW5KVFJ7WbFr8g',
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
                        caseCount: 744,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC9gPTLXYkraG66U',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-01-11T00:00:00+00:00',
                          lastCaseFiledDate: '2021-09-22T00:00:00+00:00',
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
                        caseCount: 669,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCnLSf4AE7Cy9t2J',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-07-24T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-24T00:00:00+00:00',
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
                        caseCount: 669,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCbwUr4vX2N84pKc',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-07-24T00:00:00+00:00',
                          lastCaseFiledDate: '2020-12-24T00:00:00+00:00',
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
                        caseCount: 612,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCLaABn2C9KdjXEK',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-05T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-23T00:00:00+00:00',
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
                        caseCount: 612,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC3Z265KCXyeyepq',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-05T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-23T00:00:00+00:00',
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
                        caseCount: 591,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC7HNXg83xbsJkty',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-10T00:00:00+00:00',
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
                        caseCount: 563,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCDGcfK95EyYqA4v',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-05T00:00:00+00:00',
                          lastCaseFiledDate: '2021-02-10T00:00:00+00:00',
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
                        caseCount: 562,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCSq3qCrzWVNr2Dh',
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
                        caseCount: 562,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCMcZrnz8cowvnxY',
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
                        caseCount: 545,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCkuBVU9NyJiV8Cu',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-05T00:00:00+00:00',
                          lastCaseFiledDate: '2021-04-09T00:00:00+00:00',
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
                        caseCount: 545,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCB8MBJzKwWY5oHH',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-05T00:00:00+00:00',
                          lastCaseFiledDate: '2021-04-09T00:00:00+00:00',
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
                        caseCount: 538,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCHqnQig7tFuNrWH',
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
                        caseCount: 538,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCd6u8Bp6nGopCfS',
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
                        caseCount: 471,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC6DSbUQFkvp2zvm',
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
                        caseCount: 463,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCgZ4YwWVNtovqau',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-30T00:00:00+00:00',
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
                        caseCount: 463,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCZqcAvfcnGPqo6P',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-30T00:00:00+00:00',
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
                        caseCount: 450,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC5ZidkhvZHzEwU2',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-03T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-29T00:00:00+00:00',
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
                        caseCount: 450,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCXFsRVXHAkNorBW',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-03T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-29T00:00:00+00:00',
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
                        caseCount: 332,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCg4H6reYVRztv4p',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-19T00:00:00+00:00',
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
                        caseCount: 325,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCgBVAoWqJ8MJXEo',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-06T00:00:00+00:00',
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
                        caseCount: 302,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCeduH2rrCFkqQso',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-17T00:00:00+00:00',
                          lastCaseFiledDate: '2017-10-23T00:00:00+00:00',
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
                        caseCount: 256,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCSkDBedxV4CQcic',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-02-14T00:00:00+00:00',
                          lastCaseFiledDate: '2021-04-06T00:00:00+00:00',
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
                        caseCount: 240,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCcjKrQPMXjHSwZ8',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-09T00:00:00+00:00',
                          lastCaseFiledDate: '2019-02-08T00:00:00+00:00',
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
                        caseCount: 240,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCnrCxTUUuhXnKL5',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-09T00:00:00+00:00',
                          lastCaseFiledDate: '2019-02-08T00:00:00+00:00',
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
                        caseCount: 236,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC7wDjNuVU3uutFc',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-26T00:00:00+00:00',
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
                        caseCount: 236,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCBba2jnW6jLcmY7',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-26T00:00:00+00:00',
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
                        caseCount: 219,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC9v85xWmf8Hn2qx',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-01-03T00:00:00+00:00',
                          lastCaseFiledDate: '2019-09-11T00:00:00+00:00',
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
                        caseCount: 219,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCSnunc5RNKaEQb8',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-01-03T00:00:00+00:00',
                          lastCaseFiledDate: '2019-09-11T00:00:00+00:00',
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
                        caseCount: 217,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCVVdM3fR6GFqdwM',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-04T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-06T00:00:00+00:00',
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
                        caseCount: 217,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC5eRdvEuXW4VqL5',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-04T00:00:00+00:00',
                          lastCaseFiledDate: '2021-01-06T00:00:00+00:00',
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
                        caseCount: 211,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCEJEiSK4xzoLoV2',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-17T00:00:00+00:00',
                          lastCaseFiledDate: '2019-04-30T00:00:00+00:00',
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
                        caseCount: 211,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCMWorSUkaBk9Pxx',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-17T00:00:00+00:00',
                          lastCaseFiledDate: '2019-04-30T00:00:00+00:00',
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
                        caseCount: 211,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCK98mGUxiG2g23B',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-05T00:00:00+00:00',
                          lastCaseFiledDate: '2018-07-06T00:00:00+00:00',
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
                        caseCount: 210,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCHE3w3Q4tN8PmbR',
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
                        caseCount: 206,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCicEEuWQeAJGVaV',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-06-26T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-30T00:00:00+00:00',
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
                        caseCount: 205,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCFz7L5Fwar8AM6d',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-06T00:00:00+00:00',
                          lastCaseFiledDate: '2019-02-15T00:00:00+00:00',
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
                        caseCount: 205,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCDMGZGdq8FC3PZK',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-06T00:00:00+00:00',
                          lastCaseFiledDate: '2019-02-15T00:00:00+00:00',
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
                        caseCount: 203,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCeaJ3YXZ4FgSsRJ',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-12T00:00:00+00:00',
                          lastCaseFiledDate: '2021-04-02T00:00:00+00:00',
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
                        caseCount: 201,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCRQu58wEqNuktgF',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-21T00:00:00+00:00',
                          lastCaseFiledDate: '2019-03-15T00:00:00+00:00',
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
                        caseCount: 198,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCivA4D9PZVJZ79t',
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
                        caseCount: 198,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCEvecBw9dTQkEFC',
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
                        caseCount: 197,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCTWNDkZwUBqW8vt',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-30T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-29T00:00:00+00:00',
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
                        caseCount: 175,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCSnyVqHauufa7X5',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-01-07T00:00:00+00:00',
                          lastCaseFiledDate: '2020-10-07T00:00:00+00:00',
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
                        caseCount: 168,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCZJZhz5y8pb4dXJ',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-02-21T00:00:00+00:00',
                          lastCaseFiledDate: '2021-07-21T00:00:00+00:00',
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
                        caseCount: 168,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCUf9axNX5gGykF2',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-02-21T00:00:00+00:00',
                          lastCaseFiledDate: '2021-07-21T00:00:00+00:00',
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
                        caseCount: 162,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCP2BBTZDWqNDKTX',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-12-19T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-29T00:00:00+00:00',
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
                        caseCount: 145,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCSeXyjqrsugJk2w',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-10-05T00:00:00+00:00',
                          lastCaseFiledDate: '2020-09-15T00:00:00+00:00',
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
                        caseCount: 143,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCArsHKwJL6DsV7S',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-11-17T00:00:00+00:00',
                          lastCaseFiledDate: '2021-09-29T00:00:00+00:00',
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
                        caseCount: 140,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC6aEQamC7bUkwBb',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-06-28T00:00:00+00:00',
                          lastCaseFiledDate: '2021-08-24T00:00:00+00:00',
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
                        caseCount: 129,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCoUBo9GceibM7gE',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-26T00:00:00+00:00',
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
                        caseCount: 125,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCo6x9py7qFnpEbc',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-02-10T00:00:00+00:00',
                          lastCaseFiledDate: '2020-04-17T00:00:00+00:00',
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
                        caseCount: 114,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCfPyt5TRAXo8Jd5',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-04-17T00:00:00+00:00',
                          lastCaseFiledDate: '2021-03-30T00:00:00+00:00',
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
                        caseCount: 112,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCEtaFwAJ9VhFi3L',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-09T00:00:00+00:00',
                          lastCaseFiledDate: '2019-02-08T00:00:00+00:00',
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
                        caseCount: 112,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCgbUjNqDewsdu7K',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-09T00:00:00+00:00',
                          lastCaseFiledDate: '2019-02-08T00:00:00+00:00',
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
                        caseCount: 111,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCFp75Ui55mW2XSh',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-12-18T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-23T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'JOSE',
                        lastName: 'ALVA',
                        middleName: null,
                        name: 'JOSE ALVA',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDCgWdmsbZZGtWd6',
                        normJudgeId: 'NJUDCgWdmsbZZGtWd6',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 111,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCPc9kTWdQLykWE9',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-12-18T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-23T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'JOSE',
                        lastName: 'ALVA',
                        middleName: 'L',
                        name: 'JOSE L ALVA',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDG5xZXehEQsXjEL',
                        normJudgeId: 'NJUDG5xZXehEQsXjEL',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 100,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCcBkmfR8zoncUuB',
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
                        caseCount: 87,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCmMx4CPGEcx7r7t',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-13T00:00:00+00:00',
                          lastCaseFiledDate: '2020-09-10T00:00:00+00:00',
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
                        caseCount: 83,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCjJg9oTtZQdFXuj',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-30T00:00:00+00:00',
                          lastCaseFiledDate: '2020-10-07T00:00:00+00:00',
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
                        caseCount: 83,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCiD4b5uVJJhUc45',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-30T00:00:00+00:00',
                          lastCaseFiledDate: '2020-10-07T00:00:00+00:00',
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
                        caseCount: 80,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCRHuBxQjCPQ9spB',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-04-28T00:00:00+00:00',
                          lastCaseFiledDate: '2020-05-15T00:00:00+00:00',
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
                        caseCount: 80,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCSFxG43SMYSTE6N',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-02-05T00:00:00+00:00',
                          lastCaseFiledDate: '2021-10-05T00:00:00+00:00',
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
                        caseCount: 80,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCFdSGwLrsvXuYBv',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-02-05T00:00:00+00:00',
                          lastCaseFiledDate: '2021-10-05T00:00:00+00:00',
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
                        caseCount: 74,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCiNAz8tYqGnXToY',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-11T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-01T00:00:00+00:00',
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
                        caseCount: 73,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCB2t9ocHBgifbhF',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-11-14T00:00:00+00:00',
                          lastCaseFiledDate: '2021-09-29T00:00:00+00:00',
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
                        caseCount: 71,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCKsMXGWMzcm2YDW',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-31T00:00:00+00:00',
                          lastCaseFiledDate: '2018-11-27T00:00:00+00:00',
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
                        caseCount: 71,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC8wNKmxtkMCaxY3',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-31T00:00:00+00:00',
                          lastCaseFiledDate: '2018-11-27T00:00:00+00:00',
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
                        caseCount: 68,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC2fa8dXj3GS7veo',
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
                        caseCount: 68,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCETmk4HPzDGD5Yf',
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
                        caseCount: 67,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC9TZK37W58hvfVU',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-11-01T00:00:00+00:00',
                          lastCaseFiledDate: '2021-02-03T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'BRYAN',
                        lastName: 'FOSTER',
                        middleName: null,
                        name: 'BRYAN FOSTER',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUD8jbXPZgPSiUEQ5',
                        normJudgeId: 'NJUD8jbXPZgPSiUEQ5',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 66,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCZLoLRREpvSVL3k',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-09T00:00:00+00:00',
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
                        caseCount: 66,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCJeHw9FT6ob7j9k',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-09T00:00:00+00:00',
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
                        caseCount: 62,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCExUwESzb3goGsz',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-10T00:00:00+00:00',
                          lastCaseFiledDate: '2019-08-05T00:00:00+00:00',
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
                        caseCount: 62,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCFLCjstSd9cbCmT',
                        caseTimeline: {
                          firstCaseFiledDate: '2019-11-22T00:00:00+00:00',
                          lastCaseFiledDate: '2021-03-05T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'JANET',
                        lastName: 'FRANGIE',
                        middleName: 'M.',
                        name: 'JANET M. FRANGIE',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDfU7ontppAEuU6V',
                        normJudgeId: 'NJUDfU7ontppAEuU6V',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 57,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC3EMwQgwMrHbtoL',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-04-13T00:00:00+00:00',
                          lastCaseFiledDate: '2020-07-13T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'RANDALL',
                        lastName: 'WHITE',
                        middleName: 'D.',
                        name: 'RANDALL D. WHITE',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUD2enxx8B2HwwTNR',
                        normJudgeId: 'NJUD2enxx8B2HwwTNR',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 57,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCNQFmLkB5oh9Yrd',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-09T00:00:00+00:00',
                          lastCaseFiledDate: '2020-10-26T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'JUDITH',
                        lastName: 'HAYES',
                        middleName: 'F.',
                        name: 'JUDITH F. HAYES',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUD4x4ikRtxnqhkfM',
                        normJudgeId: 'NJUD4x4ikRtxnqhkfM',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 57,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC6gAfKiTA7UYXLD',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-10-20T00:00:00+00:00',
                          lastCaseFiledDate: '2021-09-29T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'ROBERT',
                        lastName: 'FOILES',
                        middleName: 'D.',
                        name: 'ROBERT D. FOILES',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDt4ccVV9ZuaaoCB',
                        normJudgeId: 'NJUDt4ccVV9ZuaaoCB',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 56,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCZ8pqV57we6JjdA',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-05T00:00:00+00:00',
                          lastCaseFiledDate: '2019-08-14T00:00:00+00:00',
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
                        caseCount: 56,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC25Ph26Uj7FxN6F',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-05T00:00:00+00:00',
                          lastCaseFiledDate: '2019-08-14T00:00:00+00:00',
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
                        caseCount: 55,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCgUDdMDtY7XWouZ',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-05-01T00:00:00+00:00',
                          lastCaseFiledDate: '2021-09-29T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'DANNY',
                        lastName: 'CHOU',
                        middleName: 'Y.',
                        name: 'DANNY Y. CHOU',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDE5ZijnSfC6aNQX',
                        normJudgeId: 'NJUDE5ZijnSfC6aNQX',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 55,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCFrfMFFQdeSjvA7',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-04T00:00:00+00:00',
                          lastCaseFiledDate: '2017-08-11T00:00:00+00:00',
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
                        caseCount: 55,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCBeYM3xUQSXPHth',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-04T00:00:00+00:00',
                          lastCaseFiledDate: '2017-08-11T00:00:00+00:00',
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
                        caseCount: 54,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC2VWJ82ieqqFkAp',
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
                        caseCount: 53,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCSqNAuU3nMCxf5U',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-02-21T00:00:00+00:00',
                          lastCaseFiledDate: '2021-04-01T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'PATRICK',
                        lastName: 'MCKINNEY',
                        middleName: null,
                        name: 'PATRICK MCKINNEY II',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDRqt5UYed4kqMbD',
                        normJudgeId: 'NJUDRqt5UYed4kqMbD',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                      {
                        caseCount: 53,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCYG8wAVdTwRTNTo',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-02-21T00:00:00+00:00',
                          lastCaseFiledDate: '2021-04-01T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        firstName: 'PATRICK',
                        lastName: 'MCKINNEY',
                        middleName: null,
                        name: 'PATRICK MCKINNEY',
                        normJudgeAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUDUcbnLsdJJDzYUj',
                        normJudgeId: 'NJUDUcbnLsdJJDzYUj',
                        object: 'AssociatedNormJudge',
                        version: 'version',
                      },
                    ],
                    nextPageAPI:
                      'https://enterpriseapi.unicourt.com/normParty/NORGrPmQyLdx9NGHcT/associatedNormJudges?pageNumber=2&q=caseTypeId%3A%22CTYPATMYyaJekdgj2c%22+AND+caseFiledDate%3A%5B2017-01-01T00%3A00%3A00%2B00%3A00TO2021-11-30T00%3A00%3A00%2B00%3A00%5D',
                    previousPageAPI: null,
                    totalCount: 352,
                    totalPages: 4,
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
      summary: 'Judges Faced By the Party.',
      tags: ['Party Analytics API'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          normPartyId: Schema.String.check(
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
    '/normParty/:normPartyId/associatedNormLawFirms',
    describeRoute({
      description:
        'Returns a list of Law Firms the Party has been represented by.\n## Terms and Connectors\n| Connector | Schema   | Description  | Example |\n| ------| ------| ------|------|\n| **AND** ||Find analytics containing all connected terms. The word AND does not have to be capitalized.|**courtId:"CORTV4vCEaKrhystBz" AND courtLocationId:"COLO6b82CkRqS846hx"**|\n| **IN()** || Allows you to specify multiple values, for a limit of up to 10.| **courtId IN ("CORTKQiA4LJuv54tEj","CORTqrgr5iFOXfIBmk")**|\n| **courtId** | Multiple Ids Allowed |Find Analytics for a particular Court Object. | **courtId:"CORTV4vCEaKrhystBz"** |\n| **courtSystemId** | Multiple Ids Allowed |Find Analytics for a particular Court System Object. | **courtSystemId:"COSYACHBdMewtaG5DY"** |\n| **courtTypeId** | Multiple Ids Allowed |Find Analytics for a particular Court Type Object. | **courtTypeId:"COTPm8jjc2PAydpFhq"** |\n| **courtLocationId** | Multiple Ids Allowed |Find Analytics for a particular Court Location Object. | **courtLocationId:"COLO6b82CkRqS846hx"** |\n| **caseTypeId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Object. | **caseTypeId:"CTYPATMYyaJekdgj2c"** |\n| **caseTypeGroupId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Group Object. | **caseTypeGroupId:"CTYG8gZ6hPRKhhYi4Y"** |\n| **areaOfLawId** | Multiple Ids Allowed |Find Analytics for a particular Area Of Law Object. | **areaOfLawId:"AOFL2UxEWfVmTPMyqf"** |\n| **caseClassId** | Multiple Ids Allowed |Find Analytics for a particular Case Class Category Object. | **caseClassId:"CSCLNjbKTN7Yfo2wdb"** |\n| **partyRoleId** | Multiple Ids Allowed |Find Analytics for a particular Party Type Object. | **partyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **partyRoleGroupId** | Multiple Ids Allowed |Find Analytics for a particular Party Type Group Object. | **partyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **attorneyPartyRoleId** | Multiple Ids Allowed |Find Analytics for a particular Attorney Party Type Object. | **attorneyPartyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **attorneyPartyRoleGroupId** | Multiple Ids Allowed |Find Analytics for a particular Attorney Party Type Group Object. | **attorneyPartyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **caseFiledDate** | Single Allowed |Find Analytics within a particular date range. | **caseFiledDate:[2018-05-08T00:00:00+00:00TO2019-05-08T00:00:00+00:00]** |\n| **JurisdictionGeo** | Multiple filters Allowed |Find Analytics within a particular Jurisdiction Geo. | **(JurisdictionGeo:(state:"California"))** |\n| **confidenceScore** | Single Allowed |Find Analytics for a given ConfidenceScore  | **confidenceScore>=0.5** |\n| **bestMatch** | Single Allowed |True if the normEntity has the highest Confidence Score of all possible normEntities | **bestMatch:true** |\n<br>\n## Example Query\nQuery to get all lawfirms associated with Party with norm id NORGrPmQyLdx9NGHcT of all cases with case type id CTYPATMYyaJekdgj2c and  case filed date between Jan 1st, 2017 to Nov 30th,2021<br>\nq=caseTypeId:"CTYPATMYyaJekdgj2c" AND caseFiledDate:[2017-01-01T00:00:00+00:00TO2021-11-30T00:00:00+00:00]\n',
      operationId: 'getNormLawFirmsAssociatedWithNormParty',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleAnalyticsQuery: {
                  value: {
                    associatedNormLawFirmArray: [
                      {
                        caseCount: 39156,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC8r8pPYp87LU3Q6',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-04T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-30T00:00:00+00:00',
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
                        caseCount: 26316,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCnUqNVMU83vjKnn',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-03T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-30T00:00:00+00:00',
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
                        caseCount: 26316,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC5QxEf7QYj6jLVR',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-03T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-30T00:00:00+00:00',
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
                        caseCount: 26316,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC4p5EFNBm92kUw4',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-03T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-30T00:00:00+00:00',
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
                        caseCount: 26316,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC6REkepSawFE5p5',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-03T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-30T00:00:00+00:00',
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
                        caseCount: 26316,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCGkJY2niRbvyjDt',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-03T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-30T00:00:00+00:00',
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
                        caseCount: 26316,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCRWgqEx3oT94dga',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-03T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-30T00:00:00+00:00',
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
                        caseCount: 26316,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCKcN42jx3SeSkSx',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-03T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-30T00:00:00+00:00',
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
                        caseCount: 26316,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCXrCF8S8qzXDpTA',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-03T00:00:00+00:00',
                          lastCaseFiledDate: '2021-11-30T00:00:00+00:00',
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
                        caseCount: 13,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCHxmtMJbMptA5qa',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-01-09T00:00:00+00:00',
                          lastCaseFiledDate: '2017-05-31T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'DLA PIPER LLP US',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGTQt5fZtPFuDgBx',
                        normLawFirmId: 'NORGTQt5fZtPFuDgBx',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '202001197001', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 6,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC5DT4akJrE2FNrF',
                        caseTimeline: {
                          firstCaseFiledDate: '2017-03-08T00:00:00+00:00',
                          lastCaseFiledDate: '2020-05-18T00:00:00+00:00',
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
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCVVpE7XNgfjFTCc',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-07-15T00:00:00+00:00',
                          lastCaseFiledDate: '2020-07-15T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: "PATTY - O'",
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORG4zywXkYAPD7Dmf',
                        normLawFirmId: 'NORG4zywXkYAPD7Dmf',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '01710095', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC44TsTtEYpZfcTW',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-10-25T00:00:00+00:00',
                          lastCaseFiledDate: '2018-10-25T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'FEDERAL DEFENDERS OF SAN DIEGO INC.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORG7ejWyQQdd2tabK',
                        normLawFirmId: 'NORG7ejWyQQdd2tabK',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '00617276', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC9FPYVRTSFmmqNT',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-02-13T00:00:00+00:00',
                          lastCaseFiledDate: '2020-02-13T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'LAW OFFICES OF STEVE S. OH',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORG9iAWUT37NrjdJa',
                        normLawFirmId: 'NORG9iAWUT37NrjdJa',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '02560047', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCYs232UpW4CuQkZ',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-07-15T00:00:00+00:00',
                          lastCaseFiledDate: '2020-07-15T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'LAW OFFICES OF EDUARDO LOPEZ, INC.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGBhA77imYLQXVNQ',
                        normLawFirmId: 'NORGBhA77imYLQXVNQ',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '03131990', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCWJ9EDTdXKorMy7',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-07-15T00:00:00+00:00',
                          lastCaseFiledDate: '2020-07-15T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'FATTY',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGTZ4NHiUdkTHFDD',
                        normLawFirmId: 'NORGTZ4NHiUdkTHFDD',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '02828663', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC5v4PbxacDDjdug',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-02-13T00:00:00+00:00',
                          lastCaseFiledDate: '2020-02-13T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'LAW OFFICES OF STEVE GIMBLIN, P.C.',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGXuPNMbJs9jhVv7',
                        normLawFirmId: 'NORGXuPNMbJs9jhVv7',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '03978714', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC2dbJjTuQW42tvw',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-07-15T00:00:00+00:00',
                          lastCaseFiledDate: '2020-07-15T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'LAW OFFICES OF LOPEZ AND LOPEZ',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGZQW8h3NFFRmFuh',
                        normLawFirmId: 'NORGZQW8h3NFFRmFuh',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '200619210050', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCQwgcgisd6hSkJS',
                        caseTimeline: {
                          firstCaseFiledDate: '2020-02-13T00:00:00+00:00',
                          lastCaseFiledDate: '2020-02-13T00:00:00+00:00',
                          object: 'CaseTimeline',
                        },
                        name: 'LAW OFFICE OF STEVE LEVY',
                        normLawFirmAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGfwiVLEXJ6AKbyN',
                        normLawFirmId: 'NORGfwiVLEXJ6AKbyN',
                        object: 'AssociatedNormLawFirm',
                        sosDataArray: [
                          { object: 'SOSDataPreview', sosNumber: '02885355', stateCode: 'CA' },
                        ],
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCdWxSxFqtJqkFBi',
                        caseTimeline: {
                          firstCaseFiledDate: '2018-11-09T00:00:00+00:00',
                          lastCaseFiledDate: '2018-11-09T00:00:00+00:00',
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
                    totalCount: 20,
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
      summary: 'Law Firms that represented the Party.',
      tags: ['Party Analytics API'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          normPartyId: Schema.String.check(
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
    '/normParty/:normPartyId/caseCountAnalyticsByOpposingNormParty',
    describeRoute({
      description:
        'Returns Case Analytics by Opposing Norm Party.\n## Terms and Connectors\n| Connector | Schema   | Description  | Example |\n| ------| ------| ------|------|\n| **AND** ||Find analytics containing all connected terms. The word AND does not have to be capitalized.|**courtId:"CORTV4vCEaKrhystBz" AND courtLocationId:"COLO6b82CkRqS846hx"**|\n| **IN()** || Allows you to specify multiple values, for a limit of up to 10.| **courtId IN ("CORTKQiA4LJuv54tEj","CORTV4vCEaKrhystBz")**|\n| **courtId** | Multiple Ids Allowed |Find Analytics for a particular Court Object. | **courtId:"CORTV4vCEaKrhystBz"** |\n| **courtSystemId** | Multiple Ids Allowed |Find Analytics for a particular Court System Object. | **courtSystemId:"COSYACHBdMewtaG5DY"** |\n| **courtTypeId** | Multiple Ids Allowed |Find Analytics for a particular Court Type Object. | **courtTypeId:"COTPm8jjc2PAydpFhq"** |\n| **courtLocationId** | Multiple Ids Allowed |Find Analytics for a particular Court Location Object. | **courtLocationId:"COLO6b82CkRqS846hx"** |\n| **caseTypeId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Object. | **caseTypeId:"CTYPATMYyaJekdgj2c"** |\n| **caseTypeGroupId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Group Object. | **caseTypeGroupId:"CTYG8gZ6hPRKhhYi4Y"** |\n| **areaOfLawId** | Multiple Ids Allowed |Find Analytics for a particular Area Of Law Object. | **areaOfLawId:"AOFL2UxEWfVmTPMyqf"** |\n| **caseClassId** | Multiple Ids Allowed |Find Analytics for a particular Case Class Category Object. | **caseClassId:"CSCLNjbKTN7Yfo2wdb"** |\n| **partyRoleId** | Multiple Ids Allowed |Find Analytics for a particular Party Type Object. | **partyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **partyRoleGroupId** | Multiple Ids Allowed |Find Analytics for a particular Party Type Group Object. | **partyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **attorneyPartyRoleId** | Multiple Ids Allowed |Find Analytics for a particular Attorney Party Type Object. | **attorneyPartyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **attorneyPartyRoleGroupId** | Multiple Ids Allowed |Find Analytics for a particular Attorney Party Type Group Object. | **attorneyPartyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **normAttorneyId** | Single Allowed  |Find Analytics for a particular norm Attorney Object. | **normAttorneyId:"NATYfwmXwRHS279WPY"** |\n| **normLawFirmId** | Single Allowed |Find Analytics for a particular Norm LawFirm Object. | **normLawFirmId:"NORGrPmQyLdx9NGHcT"** |\n| **normJudgeId** | Single Allowed  |Find Analytics for a particular Judge Object. | **normJudgeId:"NJUDT7jCZyFNeLGpRq"** |\n| **caseFiledDate** | Single Allowed  |Find Analytics within a particular date range. | **caseFiledDate:[2018-05-08T00:00:00+00:00TO2019-05-08T00:00:00+00:00]** |\n| **JurisdictionGeo** | Multiple filters Allowed |Find Analytics within a particular Jurisdiction Geo. | **(JurisdictionGeo:(state:"California"))** |\n| **confidenceScore** | Single Allowed |Find Analytics for a given ConfidenceScore  | **confidenceScore>=0.5** |\n| **bestMatch** | Single Allowed |True if the normEntity has the highest Confidence Score of all possible normEntities | **bestMatch:true** |\n<br>\n## Example Query\nQuery to get case count grouped by norm party with norm id NORGrPmQyLdx9NGHcT of all cases with case type id CTYPATMYyaJekdgj2c and filed between Jan 1st, 2017 to Nov 30th,2021<br>\nq=caseTypeId:"CTYPATMYyaJekdgj2c" AND caseFiledDate:[2017-01-01T00:00:00+00:00TO2021-11-30T00:00:00+00:00]\n',
      operationId: 'getCaseCountAnalyticsByOpposingNormPartyForANormParty',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleAnalyticsQuery: {
                  value: {
                    nextPageAPI:
                      'https://enterpriseapi.unicourt.com/normParty/NORGrPmQyLdx9NGHcT/caseCountAnalyticsByOpposingNormParty?pageNumber=2&q=caseTypeId%3A%22CTYPATMYyaJekdgj2c%22+AND+caseFiledDate%3A%5B2017-01-01T00%3A00%3A00%2B00%3A00TO2021-11-30T00%3A00%3A00%2B00%3A00%5D',
                    object: 'CaseCountAnalyticsByNormPartyResponse',
                    previousPageAPI: null,
                    results: [
                      {
                        caseCount: 14,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC6z7fiMJFTiVLuS',
                        normPartyId: 'NORGCJ2HBiSjcTuW3V',
                        normPartyName: 'PORTFOLIO ASSOCIATES, INC.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 14,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCMp4hL7yBifW5GH',
                        normPartyId: 'NORGXX6jhQwzhVEuuv',
                        normPartyName: 'PORTFOLIO RECOVERY SERVICES INC.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 14,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCC4VkaxtX2Lwuzx',
                        normPartyId: 'NORGcBsSQNBiiLxqsV',
                        normPartyName: 'PORTFOLIO REALTY ASSOCIATES, L.P.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 14,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCVX3a8r23xVj8GT',
                        normPartyId: 'NORGybh4QVJRZxa8f6',
                        normPartyName: 'PORTFOLIO RECOVERY MANAGEMENT GROUP INC.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 9,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCFNDLPUxMC4LjqV',
                        normPartyId: 'NORGedyBXHz7JCPFPf',
                        normPartyName: 'HERNANDEZ TAX 1040',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 8,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCTy75hzAuciS8Fj',
                        normPartyId: 'NORG5huY4Bkz6VDa3L',
                        normPartyName: 'THE HERNANDEZ L.L.C.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 8,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCkPwifSa5VPNpVB',
                        normPartyId: 'NORGk2NofSpHVQ7pCe',
                        normPartyName: "HERNANDEZ'S, L.L.C.",
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 8,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRChnUpC3qQGDBphy',
                        normPartyId: 'NORGkKFxfSDVGVLzqi',
                        normPartyName: 'HERNANDEZ LLC',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 6,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRChNrtkE53aTjnUr',
                        normPartyId: 'NORGtJUqZUA9UTnpcG',
                        normPartyName: 'THERESA A GREENLEE, INC.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 5,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCBuBHGSUJMNwrL3',
                        normPartyId: 'NORG2DPcsiTB2pyJDi',
                        normPartyName: 'GONZALEZ, A MEDICAL CORPORATION',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 5,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC7KNWCsYrG2sxtg',
                        normPartyId: 'NORG2wU8oVbxtHapuN',
                        normPartyName: 'GONZALEZ, INC.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 5,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCn6zcrBLC2n5aw6',
                        normPartyId: 'NORGHKSyZPhzGvsRGV',
                        normPartyName: 'GONZALEZ CPA, A PROFESSIONAL CORPORATION',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 5,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCXCJQLts9fNSFnv',
                        normPartyId: 'NORGsPvTu5mmoCAtoR',
                        normPartyName: 'GONZALEZ L.L.C.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 5,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCXqfoMXTmMhx7q2',
                        normPartyId: 'NORGx9roHCHfQeyEPK',
                        normPartyName: 'GOMEZ A CONSTRUCTION INC.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 4,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRChgRmjPkYVxHHQt',
                        normPartyId: 'NORGCsfPNrfqPYq6vN',
                        normPartyName: 'NGUYEN ACCT SERVICES, INC.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 4,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCQkZZuoNo6iVYyw',
                        normPartyId: 'NORGDwPQFjinvxA6XS',
                        normPartyName: 'MARTINEZ L.L.C.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 4,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC7mxacJCSzvyvCZ',
                        normPartyId: 'NORGYevnGAWWENhEQ9',
                        normPartyName: 'HUNT & HENRIQUES, INC.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 4,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCJp2hjD38NoRMrh',
                        normPartyId: 'NORGkmC9CVAWhrBQtB',
                        normPartyName: 'MARTINEZ LLC',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCRwd3iGbjDu5nFX',
                        normPartyId: 'NORG2NgEP2PyjyQFEo',
                        normPartyName: 'MATTHEWS A SHARE SELECTIONS FUND, L.L.C.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCP2BeTrHqHddTBg',
                        normPartyId: 'NORG3bj7ZtTCEFizBe',
                        normPartyName: 'RODRIGUEZ INC.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCA3wsT5XvBxJpEU',
                        normPartyId: 'NORG5HcZg5bKLfFF3B',
                        normPartyName: 'MATTHEW F. KATES, M.D., INC.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC6sHojQT5AXe55C',
                        normPartyId: 'NORG9uxX8cmvnAqctn',
                        normPartyName: 'DR. MATTHEW MO, MD, A PROFESSIONAL CORPORATION',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCCAsZdz5AN3ftv8',
                        normPartyId: 'NORGAJGpzXHePcSPQV',
                        normPartyName: 'MATTHEW 25:31-46',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC2DEeE2iSTxHkJm',
                        normPartyId: 'NORGHwAbCFz8MAVr4J',
                        normPartyName: 'MARTINEZ, INC.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC4XY3LjiJ5RURY2',
                        normPartyId: 'NORGRUVsoERHH5ancf',
                        normPartyName: 'ANDERSONS, L.L.C.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCNYnSPkEBQ2MDVf',
                        normPartyId: 'NORGSJBkQEv9vK9g4y',
                        normPartyName: 'RODRIGUEZ, LLC, THE',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCJL92TMDyPduJUa',
                        normPartyId: 'NORGVPMrkKxx9QNcD7',
                        normPartyName: 'MATTHEW A LARDY CONSULTING, L.L.C.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCWsUUHPTpVP6TEP',
                        normPartyId: 'NORGXYekZe8BgWd6dD',
                        normPartyName: "ANDERSON'S L.L.C.",
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCfsvQQuGsjQPAoT',
                        normPartyId: 'NORGbEnVMezCm8i5DX',
                        normPartyName: 'RODRIGUEZ, INC.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCTC8vVVaHFrKrwo',
                        normPartyId: 'NORGeabt4eAmqWonpq',
                        normPartyName: 'RODRIGUEZ, L.L.C.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC8gbtE742J2soYm',
                        normPartyId: 'NORGgcBZLUHKoWXrW2',
                        normPartyName: 'ANDERSON LLC, THE',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCCT7pFDgsc4yY3c',
                        normPartyId: 'NORGhi8bgftvMkw9y2',
                        normPartyName: 'MATTHEW 28',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC5px2SiyQLbNgss',
                        normPartyId: 'NORGr2U696Brj8xt8y',
                        normPartyName: 'ANDERSON AND SON',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCPowzdFHB36cc5D',
                        normPartyId: 'NORGwLeHJS74QKcRtu',
                        normPartyName: 'BAKER & A BLACK CAT, L.L.C.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 3,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCM9JcQVYdEZRJGY',
                        normPartyId: 'NORGwfULUUP9Q5TzjB',
                        normPartyName: 'RODRIGUEZ FLC',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCafQV6WckAc8GEF',
                        normPartyId: 'NORG48ouAebNYDxFiH',
                        normPartyName: "FOSTER'S A L W",
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCHtB2Px4BbAfVww',
                        normPartyId: 'NORG4M7arahRyUKGHA',
                        normPartyName:
                          'GORDON D. BAUMBACHER, M.D., INC., A PROFESSIONAL CORPORATION',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCbtgt2HPwikSoA3',
                        normPartyId: 'NORG4U3YwMiQoP4gm5',
                        normPartyName: 'ALVARADO 847, L.P.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC453M6mCAJoe5SK',
                        normPartyId: 'NORG6gMbQK5Q7Ernie',
                        normPartyName: 'FOSTER A DREAM, INC.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCPy7sWJTgjKKWTR',
                        normPartyId: 'NORG6t73ePvpy49Py4',
                        normPartyName: 'CAMPO (COALICION AGRICOLA DE MEMBRECIA PROFESIONAL OBRERA)',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCZemgfraa9Jdgq6',
                        normPartyId: 'NORG7ytiykkv7HTi4n',
                        normPartyName: 'CAYABYAB & WHITAKER, L.L.C.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCGqTT4tqALwUgec',
                        normPartyId: 'NORG8aMbPcQ65LKYRF',
                        normPartyName: 'FIGUEROA L.L.C.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCmFRoBTVQgEYJhs',
                        normPartyId: 'NORG9GnLVTmwwxWdMi',
                        normPartyName: 'TAYLOR WATT ELKHORN, L.P.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCBc3LRyKuZUYttZ',
                        normPartyId: 'NORG9ZUeafwTti9qEm',
                        normPartyName: 'SALGUERO CORPORATION',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCSXmdS5qBmegkjs',
                        normPartyId: 'NORGAGuPXrJqsMSkMc',
                        normPartyName: 'CASTILLO L.L.C.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCRWaeiW49dgGejU',
                        normPartyId: 'NORGB3VnBmyPMJ3hTt',
                        normPartyName: 'TAYLOR J',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCd4ooou2h7MRDFZ',
                        normPartyId: 'NORGCCepN3FETpLPJ6',
                        normPartyName: 'BRAVO A WINE AND GOURMET FOOD SOCIETY',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC5sCq8jSNGtmnrp',
                        normPartyId: 'NORGCXSPBMNiqef8T4',
                        normPartyName: 'MEDINA, L.P.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCLbMyoE6ANFetTd',
                        normPartyId: 'NORGCwFAJJYLisnwDS',
                        normPartyName: 'TAYLOR 800 K STREET PARTNERS, L.P.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCJD6996g85HonPX',
                        normPartyId: 'NORGH8goZm5iLtyXjD',
                        normPartyName: 'CERVANTES, INC.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCdnjczExDvzhs79',
                        normPartyId: 'NORGHE6unq2giMuRVR',
                        normPartyName: 'BLOCKER TRANSPORTATION',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCZSHYHTEysivJUU',
                        normPartyId: 'NORGHcYQaZ6oN8ksaQ',
                        normPartyName: 'VASQUEZ 1168',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCDwuHpP7GLZCKyg',
                        normPartyId: 'NORGJS5GssAFKDKmTB',
                        normPartyName: 'CERVANTES INC',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCVJWMMNb48b56Bn',
                        normPartyId: 'NORGJXRnDMXhB6VpQC',
                        normPartyName: 'TAYLOR 830 K STREET PARTNERS, L.P.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCZ2YwJDpGugXKqz',
                        normPartyId: 'NORGJXbJ52h5CRC9bc',
                        normPartyName: 'TAYLOR PRATT ASSOCIATES, INC.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC2zBL2cwZDaXzs6',
                        normPartyId: 'NORGKaEHuoyjGZfcN2',
                        normPartyName: "CASTILLO'S L.L.C.",
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCHhKNXDXqig6ZY2',
                        normPartyId: 'NORGLcFQhB9wy5npQc',
                        normPartyName: 'HEDGEMON REAL L.L.C.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCkeWEbRT33zoCRY',
                        normPartyId: 'NORGM7v9W73EHHQ4EJ',
                        normPartyName: 'TAYLOR R.E.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCd8Qmvpw6krAEhQ',
                        normPartyId: 'NORGPvZEJfp6Ur8W2S',
                        normPartyName: 'GABRIEL A ALBANEZ, L.L.C.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCm7CfbMVePDXqii',
                        normPartyId: 'NORGQPN5R4XRPW29Wi',
                        normPartyName: 'VALDIVIA L.L.C.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCPcexPR7SXGGyCB',
                        normPartyId: 'NORGUi6yyNSqDVJc9c',
                        normPartyName: 'FOSTER A MIRACLE, INC.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCj9XV6qhq4y33ir',
                        normPartyId: 'NORGXEQLQyzi4DudWm',
                        normPartyName: 'NGUYEN MANAGEMENT COMPANY, INC.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCRXo3zjMLd6pPKg',
                        normPartyId: 'NORGY9UdQ6eaZVWRbn',
                        normPartyName: 'GORDON A GILKES, M.D., A MEDICAL CORPORATION',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCc5GKmVvwsxNLwZ',
                        normPartyId: 'NORGYSTVY8S9P8JnNo',
                        normPartyName: 'FIGUEROA, INC.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC4kwxXwNRv8VxKv',
                        normPartyId: 'NORGYdcL3RDHwg9xGK',
                        normPartyName: 'ALVARADO, INC.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCdSZwt43RToEw3v',
                        normPartyId: 'NORGcUAjUvDQZFAv3t',
                        normPartyName: 'ALVARADO INN',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCjHURtBzdLXpM6k',
                        normPartyId: 'NORGeJLQCESsYHTGsz',
                        normPartyName: 'COLEMAN, L.P.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCAMC2gdbMcu9Aks',
                        normPartyId: 'NORGebbfA7nShgJSrB',
                        normPartyName: 'FIGUEROA 7621, L.P.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCenLEJukfZ8eMy3',
                        normPartyId: 'NORGheA8UkmXHvLPer',
                        normPartyName: 'JASSO AND PARTNERS, L.L.C.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCTRPWMz8vzK7wga',
                        normPartyId: 'NORGi8bXPLKAEPXjpd',
                        normPartyName: 'HEDGEMON SC, L.L.C.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCJMBU9bJKZytxVV',
                        normPartyId: 'NORGjjrzFS732y24F7',
                        normPartyName: 'HEDGEMON L.L.C.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCimWhbsMoNuNQhi',
                        normPartyId: 'NORGkcCyeMDVjhAaBB',
                        normPartyName: "SALGUERO'S ENTERPRISES, INC.",
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCNZ6XQzLSHM3XcC',
                        normPartyId: 'NORGkfb8hkNdAcMgea',
                        normPartyName: 'CERVANTES L.L.C.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCjArCTh2pxxhhXr',
                        normPartyId: 'NORGmVYuVzLUyHJeiK',
                        normPartyName: 'SALGUERO PALLETS, INC.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCCVzbA8w9Sx97Si',
                        normPartyId: 'NORGmbiiPKFMMATGYa',
                        normPartyName: 'SALGUERO TRUCKING L.L.C.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCTTZQswwVgqc23r',
                        normPartyId: 'NORGnF4eDHt8ZiAvoh',
                        normPartyName: 'TAYLOR 801 L STREET PARTNERS, L.P.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCcSaJXmhNVQ54he',
                        normPartyId: 'NORGpa44GAKWcftzAh',
                        normPartyName: 'VALDIVIA, INC.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCbnyNvMWcNbYvar',
                        normPartyId: 'NORGrdBBexSfLNp4Qg',
                        normPartyName: "QUINTANILLA'S L.L.C.",
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCfmiquQSK2D4hct',
                        normPartyId: 'NORGrumLaUR76jVRgE',
                        normPartyName: 'RIVERA L.P.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRChbyQuryrWcdeCK',
                        normPartyId: 'NORGthAGRuU4soo5M6',
                        normPartyName: 'ALVARADO L.L.C.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCLg2ZEAZGR7XJZR',
                        normPartyId: 'NORGvq7pkRYH6svoNX',
                        normPartyName: "CASTILLO'S, INC.",
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCGZULmEHJW9Bbtf',
                        normPartyId: 'NORGyWEaWM6fXkePYq',
                        normPartyName: 'CASTILLO, INC.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 2,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC4YbwVT9RzWkzGL',
                        normPartyId: 'NORGyfA6JRRXs8KLkp',
                        normPartyName: 'TAYLOR-HYATT COMPANY, INC.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCMpDZb39u7N6NvF',
                        normPartyId: 'NORG2CMeXAvCdpghps',
                        normPartyName: 'DOREN REAL ESTATE, L.P.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC8MgeKyW26ovHT7',
                        normPartyId: 'NORG2EQznnrEk5SH47',
                        normPartyName: 'BOARD AS A PLATFORM',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCPK5HRvFYhAJuiU',
                        normPartyId: 'NORG2TxsQ92VJaxkJ2',
                        normPartyName: 'ESTOQUE CAPITAL, L.L.C.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC8dBozEZ5jXgUrv',
                        normPartyId: 'NORG2bGxiHexYm3Yiz',
                        normPartyName: 'HAMPTON, A CALIFORNIA LIMITED PARTNERSHIP',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCipU3cpggJQvA8g',
                        normPartyId: 'NORG2bkX5nJ4viEAj2',
                        normPartyName: 'TOSTI, INC.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCX94N2pTNDKWrDT',
                        normPartyId: 'NORG2ivdq5RM9Vvm48',
                        normPartyName: 'STEPHANY L.L.C.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCAGqHwLma9kftX9',
                        normPartyId: 'NORG2mRFqUcT4x7jtA',
                        normPartyName: 'TURCIOS INC.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCPG86YHq5kysHD4',
                        normPartyId: 'NORG2pLJCSqG4vpfNJ',
                        normPartyName: "BLACKARD'S DRILLING, INC.",
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCjmDspDd9GEcdPq',
                        normPartyId: 'NORG2xJKFTaRNJGQYw',
                        normPartyName: 'DON LEHMANN ENTERPRISES, INC.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC6hrEFdoCodqPMz',
                        normPartyId: 'NORG2zvvzhwbkVGBFa',
                        normPartyName: 'RUBALCAVA INDUSTRIES, INC.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCPNJvTqw6uzXGXD',
                        normPartyId: 'NORG36jtgRH8fmh5jN',
                        normPartyName: "MORFIN'S TRAILER REPAIR INC.",
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCQwiNb8MSBzbGqC',
                        normPartyId: 'NORG3ANA8edwU4Uj3c',
                        normPartyName: 'SORROW ENTERTAINMENT, L.L.C.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCDygDTjABNLLezr',
                        normPartyId: 'NORG3CyERy7kFHz68V',
                        normPartyName: 'ALEXANDER, THE',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCo58R2TocbwN8Tf',
                        normPartyId: 'NORG3ErexR9Bit8hoU',
                        normPartyName: 'WINNIFRED BEACH, INC.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC7m9E4wgdMzkPVx',
                        normPartyId: 'NORG3G5zaddyYncsrv',
                        normPartyName: 'BONDOC CONSULTING, L.L.C.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRC7PwjA8DC6ZjdTa',
                        normPartyId: 'NORG3J9brVQUGX8KUP',
                        normPartyName: 'URIAS MOTORS INC.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                      {
                        caseCount: 1,
                        caseSearchAPI:
                          'https://enterpriseapi.unicourt.com/caseSearch/CSRCVBtoFxfuNomjGq',
                        normPartyId: 'NORG3K2KFYhGybfKjs',
                        normPartyName: 'HUONG AND TRAN, INC.',
                        object: 'CaseCountAnalyticsByNormParty',
                      },
                    ],
                    totalCaseCount: 331,
                    totalNormPartyCount: 692,
                    totalPages: 7,
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(CaseCountAnalyticsByNormPartyResponseSchema),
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
      summary: 'Case Count Analytics by Opposing Norm Party.',
      tags: ['Case Analytics API'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          normPartyId: Schema.String.check(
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
