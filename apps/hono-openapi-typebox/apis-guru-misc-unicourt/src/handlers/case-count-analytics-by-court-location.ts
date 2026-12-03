import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CaseCountAnalyticsByCourtLocationResponseSchema, ExceptionSchema } from '../components'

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

export const caseCountAnalyticsByCourtLocationHandler = new Hono().get(
  '/caseCountAnalyticsByCourtLocation',
  describeRoute({
    description:
      'Get Case Count Analytics grouped by Court Location.\n## Terms and Connectors\n| Connector | Schema   | Description  | Example |\n| ------| ------| ------|------|\n| **AND** ||Find analytics containing all connected terms. The word AND does not have to be capitalized.|**courtId:"CORTV4vCEaKrhystBz" AND courtLocationId:"COLO6b82CkRqS846hx"**|\n| **IN()** || Allows you to specify multiple values, for a limit of up to 10.| **courtId IN ("CORTKQiA4LJuv54tEj","CORTV4vCEaKrhystBz")**|\n| **courtId** | Multiple Ids Allowed |Find Analytics for a particular Court Object. | **courtId:"CORTV4vCEaKrhystBz"** |\n| **courtSystemId** | Multiple Ids Allowed |Find Analytics for a particular Court System Object. | **courtSystemId:"COSYACHBdMewtaG5DY"** |\n| **courtTypeId** | Multiple Ids Allowed |Find Analytics for a particular Court Type Object. | **courtTypeId:"COTPm8jjc2PAydpFhq"** |\n| **courtLocationId** | Multiple Ids Allowed |Find Analytics for a particular Court Location Object. | **courtLocationId:"COLO6b82CkRqS846hx"** |\n| **caseTypeId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Object. | **caseTypeId:"CTYPATMYyaJekdgj2c"** |\n| **caseTypeGroupId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Group Object. | **caseTypeGroupId:"CTYG8gZ6hPRKhhYi4Y"** |\n| **areaOfLawId** | Multiple Ids Allowed |Find Analytics for a particular Area Of Law Object. | **areaOfLawId:"AOFL2UxEWfVmTPMyqf"** |\n| **caseClassId** | Multiple Ids Allowed |Find Analytics for a particular Case Class Category Object. | **caseClassId:"CSCLNjbKTN7Yfo2wdb"** |\n| **partyRoleId** | Multiple Ids Allowed |Find Analytics for a particular Party Type Object. | **partyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **partyRoleGroupId** | Multiple Ids Allowed |Find Analytics for a particular Party Type Group Object. | **partyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **attorneyPartyRoleId** | Multiple Ids Allowed |Find Analytics for a particular Attorney Party Type Object. | **attorneyPartyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **attorneyPartyRoleGroupId** | Multiple Ids Allowed |Find Analytics for a particular Attorney Party Type Group Object. | **attorneyPartyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **normAttorneyId** | Multiple Ids Allowed  |Find Analytics for a particular norm Attorney Object. | **normAttorneyId:"NATYfwmXwRHS279WPY"** |\n| **normPartyId** | Multiple Ids Allowed |Find Analytics for a particular Party Object. | **normPartyId:"NORGrPmQyLdx9NGHcT"** |\n| **normLawFirmId** | Multiple Ids Allowed  |Find Analytics for a particular Norm LawFirm Object. | **normLawFirmId:"NORGrPmQyLdx9NGHcT"** |\n| **normJudgeId** | Multiple Ids Allowed  |Find Analytics for a particular Judge Object. | **normJudgeId:"NJUDT7jCZyFNeLGpRq"** |\n| **caseFiledDate** | Single Allowed |Find Analytics within a particular date range. | **caseFiledDate:[2018-05-08T00:00:00+00:00TO2019-05-08T00:00:00+00:00]** |\n| **JurisdictionGeo** | Multiple filters Allowed |Find Analytics within a particular Jurisdiction Geo. | **(JurisdictionGeo:(state:"California"))** |\n| **confidenceScore** | Single Allowed |Find Analytics for a given ConfidenceScore  | **confidenceScore>=0.5** |\n| **bestMatch** | Single Allowed |True if the normEntity has the highest Confidence Score of all possible normEntities | **bestMatch:true** |\n<br>\n## Example Query\nQuery to get case count grouped by court location  of all cases with court id CORTV4vCEaKrhystBz and filed between Jan 1st, 2017 to Nov 30th,2021<br>\nq=courtId:"CORTV4vCEaKrhystBz" AND caseFiledDate:[2017-01-01T00:00:00+00:00TO2021-11-30T00:00:00+00:00]\n',
    operationId: 'getCaseCountAnalyticsByCourtLocation',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              sampleAnalyticsQuery: {
                value: {
                  nextPageAPI: null,
                  object: 'CaseCountAnalyticsByCourtLocationResponse',
                  previousPageAPI: null,
                  results: [
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 454776,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCDFexmN4uH3fgJT',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTV4vCEaKrhystBz',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTV4vCEaKrhystBz%22%29',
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
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=CourtLocation%3A%28courtLocationId%3A%22COLO6b82CkRqS846hx%22%29',
                        courtsForCourtLocationAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLO6b82CkRqS846hx/courts',
                        createdDate: '2022-07-08T05:50:08+00:00',
                        name: 'Stanley Mosk Courthouse',
                        object: 'CourtLocation',
                        stateName: 'California',
                        streetAddress1: '111 North Hill Street',
                        streetAddress2: null,
                      },
                      object: 'CaseCountAnalyticsByCourtLocation',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 229066,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCgfC3Qz4nhjx6ww',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTV4vCEaKrhystBz',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTV4vCEaKrhystBz%22%29',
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
                        city: 'Chatsworth',
                        courtLocationId: 'COLODj4BBVTho3pKpz',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=CourtLocation%3A%28courtLocationId%3A%22COLODj4BBVTho3pKpz%22%29',
                        courtsForCourtLocationAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLODj4BBVTho3pKpz/courts',
                        createdDate: '2022-07-08T05:50:07+00:00',
                        name: 'Chatsworth Courthouse',
                        object: 'CourtLocation',
                        stateName: 'California',
                        streetAddress1: '9425 Penfield Ave',
                        streetAddress2: null,
                      },
                      object: 'CaseCountAnalyticsByCourtLocation',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 213046,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCBAeHB8TxzQJi3f',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTV4vCEaKrhystBz',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTV4vCEaKrhystBz%22%29',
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
                        city: 'Norwalk',
                        courtLocationId: 'COLOPUfJRhw5yPxgRi',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=CourtLocation%3A%28courtLocationId%3A%22COLOPUfJRhw5yPxgRi%22%29',
                        courtsForCourtLocationAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLOPUfJRhw5yPxgRi/courts',
                        createdDate: '2022-07-08T05:50:09+00:00',
                        name: 'Norwalk Courthouse',
                        object: 'CourtLocation',
                        stateName: 'California',
                        streetAddress1: '12720 Norwalk Blvd',
                        streetAddress2: null,
                      },
                      object: 'CaseCountAnalyticsByCourtLocation',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 118963,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC22acdvdMrfqrcn',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTV4vCEaKrhystBz',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTV4vCEaKrhystBz%22%29',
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
                        courtLocationId: 'COLOjNP4yqYuqz8qTs',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=CourtLocation%3A%28courtLocationId%3A%22COLOjNP4yqYuqz8qTs%22%29',
                        courtsForCourtLocationAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLOjNP4yqYuqz8qTs/courts',
                        createdDate: '2022-07-08T05:50:08+00:00',
                        name: 'Spring Street Courthouse',
                        object: 'CourtLocation',
                        stateName: 'California',
                        streetAddress1: '312 North Spring Street',
                        streetAddress2: null,
                      },
                      object: 'CaseCountAnalyticsByCourtLocation',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 103938,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCJZEmckRsp3JcVp',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTV4vCEaKrhystBz',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTV4vCEaKrhystBz%22%29',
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
                        city: 'Van Nuys',
                        courtLocationId: 'COLO4K6FgnqJd5nPWc',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=CourtLocation%3A%28courtLocationId%3A%22COLO4K6FgnqJd5nPWc%22%29',
                        courtsForCourtLocationAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLO4K6FgnqJd5nPWc/courts',
                        createdDate: '2022-07-08T05:50:10+00:00',
                        name: 'Van Nuys Courthouse East',
                        object: 'CourtLocation',
                        stateName: 'California',
                        streetAddress1: '6230 Sylmar Ave',
                        streetAddress2: null,
                      },
                      object: 'CaseCountAnalyticsByCourtLocation',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 85835,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCWMnyPDnztsbCNW',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTV4vCEaKrhystBz',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTV4vCEaKrhystBz%22%29',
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
                        city: 'Lancaster',
                        courtLocationId: 'COLO4qykLrqacEpYxU',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=CourtLocation%3A%28courtLocationId%3A%22COLO4qykLrqacEpYxU%22%29',
                        courtsForCourtLocationAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLO4qykLrqacEpYxU/courts',
                        createdDate: '2022-07-08T05:50:08+00:00',
                        name: 'Michael Antonovich Antelope Valley Courthouse',
                        object: 'CourtLocation',
                        stateName: 'California',
                        streetAddress1: '42011 4Th Street West',
                        streetAddress2: null,
                      },
                      object: 'CaseCountAnalyticsByCourtLocation',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 83935,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCCAng9DXfvBsmVs',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTV4vCEaKrhystBz',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTV4vCEaKrhystBz%22%29',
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
                        city: 'Long Beach',
                        courtLocationId: 'COLO8XVisBxabAo4Qb',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=CourtLocation%3A%28courtLocationId%3A%22COLO8XVisBxabAo4Qb%22%29',
                        courtsForCourtLocationAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLO8XVisBxabAo4Qb/courts',
                        createdDate: '2022-07-08T05:50:08+00:00',
                        name: 'Governor George Deukmejian Courthouse',
                        object: 'CourtLocation',
                        stateName: 'California',
                        streetAddress1: '275 Magnolia',
                        streetAddress2: null,
                      },
                      object: 'CaseCountAnalyticsByCourtLocation',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 77993,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCHjByH49U3NNf2R',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTV4vCEaKrhystBz',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTV4vCEaKrhystBz%22%29',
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
                        courtLocationId: 'COLOF2HEMwomMD5Bcx',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=CourtLocation%3A%28courtLocationId%3A%22COLOF2HEMwomMD5Bcx%22%29',
                        courtsForCourtLocationAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLOF2HEMwomMD5Bcx/courts',
                        createdDate: '2022-07-08T05:50:09+00:00',
                        name: 'Central Civil West Courthouse',
                        object: 'CourtLocation',
                        stateName: 'California',
                        streetAddress1: '600 South Commonwealth Ave',
                        streetAddress2: null,
                      },
                      object: 'CaseCountAnalyticsByCourtLocation',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 77806,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCL7zWbRusvWyhM9',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTV4vCEaKrhystBz',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTV4vCEaKrhystBz%22%29',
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
                        city: 'Compton',
                        courtLocationId: 'COLOK7frMgqJiF8KcM',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=CourtLocation%3A%28courtLocationId%3A%22COLOK7frMgqJiF8KcM%22%29',
                        courtsForCourtLocationAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLOK7frMgqJiF8KcM/courts',
                        createdDate: '2022-07-08T05:50:07+00:00',
                        name: 'Compton Courthouse',
                        object: 'CourtLocation',
                        stateName: 'California',
                        streetAddress1: '200 West Compton Blvd',
                        streetAddress2: null,
                      },
                      object: 'CaseCountAnalyticsByCourtLocation',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 73479,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCmtiDPZfxynTUJp',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTV4vCEaKrhystBz',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTV4vCEaKrhystBz%22%29',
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
                        city: 'Downey',
                        courtLocationId: 'COLOh3u7ExTwiNPoZX',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=CourtLocation%3A%28courtLocationId%3A%22COLOh3u7ExTwiNPoZX%22%29',
                        courtsForCourtLocationAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLOh3u7ExTwiNPoZX/courts',
                        createdDate: '2022-07-08T05:50:07+00:00',
                        name: 'Downey Courthouse',
                        object: 'CourtLocation',
                        stateName: 'California',
                        streetAddress1: '7500 East Imperial Highway',
                        streetAddress2: null,
                      },
                      object: 'CaseCountAnalyticsByCourtLocation',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 70454,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC26M9WSM2jynb5D',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTV4vCEaKrhystBz',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTV4vCEaKrhystBz%22%29',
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
                        courtLocationId: 'COLO6dwmsnh7bzM6oC',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=CourtLocation%3A%28courtLocationId%3A%22COLO6dwmsnh7bzM6oC%22%29',
                        courtsForCourtLocationAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLO6dwmsnh7bzM6oC/courts',
                        createdDate: '2022-07-08T05:50:08+00:00',
                        name: 'Central Arraignment Courthouse',
                        object: 'CourtLocation',
                        stateName: 'California',
                        streetAddress1: '429 Bauchet St.',
                        streetAddress2: null,
                      },
                      object: 'CaseCountAnalyticsByCourtLocation',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 65488,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCD3NzbSrKSQe7ii',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTV4vCEaKrhystBz',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTV4vCEaKrhystBz%22%29',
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
                        city: 'Pasadena',
                        courtLocationId: 'COLOZpjsm3Xnn47Qu7',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=CourtLocation%3A%28courtLocationId%3A%22COLOZpjsm3Xnn47Qu7%22%29',
                        courtsForCourtLocationAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLOZpjsm3Xnn47Qu7/courts',
                        createdDate: '2022-07-08T05:50:09+00:00',
                        name: 'Pasadena Courthouse',
                        object: 'CourtLocation',
                        stateName: 'California',
                        streetAddress1: '300 East Walnut Ave',
                        streetAddress2: null,
                      },
                      object: 'CaseCountAnalyticsByCourtLocation',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 60015,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCQHfQp2GLDzCko5',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTV4vCEaKrhystBz',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTV4vCEaKrhystBz%22%29',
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
                        city: 'West Covina',
                        courtLocationId: 'COLON8Ho6q4SpwBBNS',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=CourtLocation%3A%28courtLocationId%3A%22COLON8Ho6q4SpwBBNS%22%29',
                        courtsForCourtLocationAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLON8Ho6q4SpwBBNS/courts',
                        createdDate: '2022-07-08T05:50:10+00:00',
                        name: 'West Covina Courthouse',
                        object: 'CourtLocation',
                        stateName: 'California',
                        streetAddress1: '1427 West Covina Parkway',
                        streetAddress2: null,
                      },
                      object: 'CaseCountAnalyticsByCourtLocation',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 58362,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCSY7Wkk4KVhAPUe',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTV4vCEaKrhystBz',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTV4vCEaKrhystBz%22%29',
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
                        city: 'Pomona',
                        courtLocationId: 'COLO6vjBS9oznhJ3SW',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=CourtLocation%3A%28courtLocationId%3A%22COLO6vjBS9oznhJ3SW%22%29',
                        courtsForCourtLocationAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLO6vjBS9oznhJ3SW/courts',
                        createdDate: '2022-07-08T05:50:09+00:00',
                        name: 'Pomona Courthouse South',
                        object: 'CourtLocation',
                        stateName: 'California',
                        streetAddress1: '400 Civic Center Plaza',
                        streetAddress2: null,
                      },
                      object: 'CaseCountAnalyticsByCourtLocation',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 55630,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCQEVY3Y3pdYbsWu',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTV4vCEaKrhystBz',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTV4vCEaKrhystBz%22%29',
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
                        city: 'Inglewood',
                        courtLocationId: 'COLO5EQDkQEeTCajLw',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=CourtLocation%3A%28courtLocationId%3A%22COLO5EQDkQEeTCajLw%22%29',
                        courtsForCourtLocationAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLO5EQDkQEeTCajLw/courts',
                        createdDate: '2022-07-08T05:50:07+00:00',
                        name: 'Inglewood Courthouse',
                        object: 'CourtLocation',
                        stateName: 'California',
                        streetAddress1: 'One Regent Street',
                        streetAddress2: null,
                      },
                      object: 'CaseCountAnalyticsByCourtLocation',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 54298,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC7a5B5eJYWy9zk7',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTV4vCEaKrhystBz',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTV4vCEaKrhystBz%22%29',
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
                        city: 'Bellflower',
                        courtLocationId: 'COLOWexLChQDe8XBsU',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=CourtLocation%3A%28courtLocationId%3A%22COLOWexLChQDe8XBsU%22%29',
                        courtsForCourtLocationAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLOWexLChQDe8XBsU/courts',
                        createdDate: '2022-07-08T05:50:07+00:00',
                        name: 'Bellflower Courthouse',
                        object: 'CourtLocation',
                        stateName: 'California',
                        streetAddress1: '10025 East Flower Street',
                        streetAddress2: null,
                      },
                      object: 'CaseCountAnalyticsByCourtLocation',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 54291,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCntFLXyEfLYgB8Z',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTV4vCEaKrhystBz',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTV4vCEaKrhystBz%22%29',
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
                        courtLocationId: 'COLOQjgHKVS2sYNQCp',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=CourtLocation%3A%28courtLocationId%3A%22COLOQjgHKVS2sYNQCp%22%29',
                        courtsForCourtLocationAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLOQjgHKVS2sYNQCp/courts',
                        createdDate: '2022-07-08T05:50:08+00:00',
                        name: 'Clara Shortridge Foltz Criminal Justice Center',
                        object: 'CourtLocation',
                        stateName: 'California',
                        streetAddress1: '210 West Temple Street',
                        streetAddress2: null,
                      },
                      object: 'CaseCountAnalyticsByCourtLocation',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 42771,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCGuGps38TXWN2PG',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTV4vCEaKrhystBz',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTV4vCEaKrhystBz%22%29',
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
                        city: 'Torrance',
                        courtLocationId: 'COLOXupiWaZSFHH3EU',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=CourtLocation%3A%28courtLocationId%3A%22COLOXupiWaZSFHH3EU%22%29',
                        courtsForCourtLocationAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLOXupiWaZSFHH3EU/courts',
                        createdDate: '2022-07-08T05:50:10+00:00',
                        name: 'Torrance Courthouse',
                        object: 'CourtLocation',
                        stateName: 'California',
                        streetAddress1: '825 Maple Ave',
                        streetAddress2: null,
                      },
                      object: 'CaseCountAnalyticsByCourtLocation',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 36671,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC4NDpgGLtb2Sne3',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTV4vCEaKrhystBz',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTV4vCEaKrhystBz%22%29',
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
                        courtLocationId: 'COLO76pSAJpBZZ6KuK',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=CourtLocation%3A%28courtLocationId%3A%22COLO76pSAJpBZZ6KuK%22%29',
                        courtsForCourtLocationAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLO76pSAJpBZZ6KuK/courts',
                        createdDate: '2022-07-08T05:50:08+00:00',
                        name: 'Metropolitan Courthouse',
                        object: 'CourtLocation',
                        stateName: 'California',
                        streetAddress1: '1945 South Hill Street',
                        streetAddress2: null,
                      },
                      object: 'CaseCountAnalyticsByCourtLocation',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 35957,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC7nFcVcrJe2YGk9',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTV4vCEaKrhystBz',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTV4vCEaKrhystBz%22%29',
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
                        city: 'El Monte',
                        courtLocationId: 'COLODGUV3nDYcnD4wo',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=CourtLocation%3A%28courtLocationId%3A%22COLODGUV3nDYcnD4wo%22%29',
                        courtsForCourtLocationAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLODGUV3nDYcnD4wo/courts',
                        createdDate: '2022-07-08T05:50:07+00:00',
                        name: 'El Monte Courthouse',
                        object: 'CourtLocation',
                        stateName: 'California',
                        streetAddress1: '11234 East Valley Blvd',
                        streetAddress2: null,
                      },
                      object: 'CaseCountAnalyticsByCourtLocation',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 31205,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCEoVjiBqN9wv3sk',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTV4vCEaKrhystBz',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTV4vCEaKrhystBz%22%29',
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
                        city: 'Santa Monica',
                        courtLocationId: 'COLOdxXZEDNgP8iYAn',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=CourtLocation%3A%28courtLocationId%3A%22COLOdxXZEDNgP8iYAn%22%29',
                        courtsForCourtLocationAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLOdxXZEDNgP8iYAn/courts',
                        createdDate: '2022-07-08T05:50:09+00:00',
                        name: 'Santa Monica Courthouse',
                        object: 'CourtLocation',
                        stateName: 'California',
                        streetAddress1: '1725 Main Street',
                        streetAddress2: null,
                      },
                      object: 'CaseCountAnalyticsByCourtLocation',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 30162,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCUFt5mgHBUyFbkH',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTV4vCEaKrhystBz',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTV4vCEaKrhystBz%22%29',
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
                        city: 'Alhambra',
                        courtLocationId: 'COLOdUi4dMLYMemUPd',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=CourtLocation%3A%28courtLocationId%3A%22COLOdUi4dMLYMemUPd%22%29',
                        courtsForCourtLocationAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLOdUi4dMLYMemUPd/courts',
                        createdDate: '2022-07-08T05:50:06+00:00',
                        name: 'Alhambra Courthouse',
                        object: 'CourtLocation',
                        stateName: 'California',
                        streetAddress1: '150 West Commonwealth Ave',
                        streetAddress2: null,
                      },
                      object: 'CaseCountAnalyticsByCourtLocation',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 30029,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCSJJS3MXyuCGs3t',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTV4vCEaKrhystBz',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTV4vCEaKrhystBz%22%29',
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
                        courtLocationId: 'COLOE7vjzasRZ6nHjR',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=CourtLocation%3A%28courtLocationId%3A%22COLOE7vjzasRZ6nHjR%22%29',
                        courtsForCourtLocationAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLOE7vjzasRZ6nHjR/courts',
                        createdDate: '2022-07-08T05:50:08+00:00',
                        name: 'East Los Angeles Courthouse',
                        object: 'CourtLocation',
                        stateName: 'California',
                        streetAddress1: '4848 East Civic Center Way',
                        streetAddress2: null,
                      },
                      object: 'CaseCountAnalyticsByCourtLocation',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 28602,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCD5AybNbEHf8zZ2',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTV4vCEaKrhystBz',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTV4vCEaKrhystBz%22%29',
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
                        city: 'Glendale',
                        courtLocationId: 'COLOFHf7RmSLRML7DQ',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=CourtLocation%3A%28courtLocationId%3A%22COLOFHf7RmSLRML7DQ%22%29',
                        courtsForCourtLocationAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLOFHf7RmSLRML7DQ/courts',
                        createdDate: '2022-07-08T05:50:07+00:00',
                        name: 'Glendale Courthouse',
                        object: 'CourtLocation',
                        stateName: 'California',
                        streetAddress1: '600 East Broadway',
                        streetAddress2: null,
                      },
                      object: 'CaseCountAnalyticsByCourtLocation',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 25324,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC7ZvNaN9ptBZL9N',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTV4vCEaKrhystBz',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTV4vCEaKrhystBz%22%29',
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
                        city: 'Burbank',
                        courtLocationId: 'COLOa2VJGwTxEs5su2',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=CourtLocation%3A%28courtLocationId%3A%22COLOa2VJGwTxEs5su2%22%29',
                        courtsForCourtLocationAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLOa2VJGwTxEs5su2/courts',
                        createdDate: '2022-07-08T05:50:07+00:00',
                        name: 'Burbank Courthouse',
                        object: 'CourtLocation',
                        stateName: 'California',
                        streetAddress1: '300 East Olive Ave',
                        streetAddress2: null,
                      },
                      object: 'CaseCountAnalyticsByCourtLocation',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 24976,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCBLwUBe78vjo3wm',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTV4vCEaKrhystBz',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTV4vCEaKrhystBz%22%29',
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
                        city: 'San Fernando',
                        courtLocationId: 'COLOUU8dHgcwUXmNGE',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=CourtLocation%3A%28courtLocationId%3A%22COLOUU8dHgcwUXmNGE%22%29',
                        courtsForCourtLocationAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLOUU8dHgcwUXmNGE/courts',
                        createdDate: '2022-07-08T05:50:09+00:00',
                        name: 'San Fernando Courthouse',
                        object: 'CourtLocation',
                        stateName: 'California',
                        streetAddress1: '900 3Rd Street',
                        streetAddress2: null,
                      },
                      object: 'CaseCountAnalyticsByCourtLocation',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 23382,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCZgYpsmAVYnrd9T',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTV4vCEaKrhystBz',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTV4vCEaKrhystBz%22%29',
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
                        city: 'Whittier',
                        courtLocationId: 'COLOXeozRzUhBJqozx',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=CourtLocation%3A%28courtLocationId%3A%22COLOXeozRzUhBJqozx%22%29',
                        courtsForCourtLocationAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLOXeozRzUhBJqozx/courts',
                        createdDate: '2022-07-08T05:50:10+00:00',
                        name: 'Whittier Courthouse',
                        object: 'CourtLocation',
                        stateName: 'California',
                        streetAddress1: '7339 South Painter Ave',
                        streetAddress2: null,
                      },
                      object: 'CaseCountAnalyticsByCourtLocation',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 22731,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCRkR9S4bbhdj8Qe',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTV4vCEaKrhystBz',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTV4vCEaKrhystBz%22%29',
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
                        courtLocationId: 'COLOV75AKgqMqnfVhM',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=CourtLocation%3A%28courtLocationId%3A%22COLOV75AKgqMqnfVhM%22%29',
                        courtsForCourtLocationAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLOV75AKgqMqnfVhM/courts',
                        createdDate: '2022-07-08T05:50:08+00:00',
                        name: 'Airport Courthouse',
                        object: 'CourtLocation',
                        stateName: 'California',
                        streetAddress1: '11701 South La Cienega Blvd',
                        streetAddress2: null,
                      },
                      object: 'CaseCountAnalyticsByCourtLocation',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 4334,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCbWAfNivJcCCYzS',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTV4vCEaKrhystBz',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTV4vCEaKrhystBz%22%29',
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
                        city: 'Santa Clarita',
                        courtLocationId: 'COLOCTTk9MXvnmqVaD',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=CourtLocation%3A%28courtLocationId%3A%22COLOCTTk9MXvnmqVaD%22%29',
                        courtsForCourtLocationAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLOCTTk9MXvnmqVaD/courts',
                        createdDate: '2022-07-08T05:50:09+00:00',
                        name: 'Santa Clarita Courthouse',
                        object: 'CourtLocation',
                        stateName: 'California',
                        streetAddress1: '23747 West Valencia Blvd',
                        streetAddress2: null,
                      },
                      object: 'CaseCountAnalyticsByCourtLocation',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 2768,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCfu54ka93ZaiYDH',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTV4vCEaKrhystBz',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTV4vCEaKrhystBz%22%29',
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
                        city: 'Avalon',
                        courtLocationId: 'COLOkPVMAuWSr7eCWw',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=CourtLocation%3A%28courtLocationId%3A%22COLOkPVMAuWSr7eCWw%22%29',
                        courtsForCourtLocationAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLOkPVMAuWSr7eCWw/courts',
                        createdDate: '2022-07-08T05:50:06+00:00',
                        name: 'Catalina Courthouse',
                        object: 'CourtLocation',
                        stateName: 'California',
                        streetAddress1: '215 Summer Avenue',
                        streetAddress2: null,
                      },
                      object: 'CaseCountAnalyticsByCourtLocation',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 2703,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCUQzWzDgMGDbNDG',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTV4vCEaKrhystBz',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTV4vCEaKrhystBz%22%29',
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
                        city: 'Van Nuys',
                        courtLocationId: 'COLONsHWtFkfA9mmaN',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=CourtLocation%3A%28courtLocationId%3A%22COLONsHWtFkfA9mmaN%22%29',
                        courtsForCourtLocationAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLONsHWtFkfA9mmaN/courts',
                        createdDate: '2022-07-08T05:50:10+00:00',
                        name: 'Van Nuys Courthouse West',
                        object: 'CourtLocation',
                        stateName: 'California',
                        streetAddress1: '14400 Erwin Street Mall',
                        streetAddress2: null,
                      },
                      object: 'CaseCountAnalyticsByCourtLocation',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 634,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCm6aiwUogRsi5bX',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTV4vCEaKrhystBz',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTV4vCEaKrhystBz%22%29',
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
                        city: 'Beverly Hills',
                        courtLocationId: 'COLOFJc7guY6VMAJcu',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=CourtLocation%3A%28courtLocationId%3A%22COLOFJc7guY6VMAJcu%22%29',
                        courtsForCourtLocationAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLOFJc7guY6VMAJcu/courts',
                        createdDate: '2022-07-08T05:50:07+00:00',
                        name: 'Beverly Hills Courthouse',
                        object: 'CourtLocation',
                        stateName: 'California',
                        streetAddress1: '9355 Burton Way',
                        streetAddress2: null,
                      },
                      object: 'CaseCountAnalyticsByCourtLocation',
                    },
                  ],
                  totalCaseCount: 2279624,
                  totalCourtLocationCount: 32,
                  totalPages: 1,
                },
              },
            },
            schema: resolver(toStandardSchemaV1(CaseCountAnalyticsByCourtLocationResponseSchema)),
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
            schema: resolver(toStandardSchemaV1(ExceptionSchema)),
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
            schema: resolver(toStandardSchemaV1(ExceptionSchema)),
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
            schema: resolver(toStandardSchemaV1(ExceptionSchema)),
          },
        },
        description: 'Internal Server Error',
      },
    },
    security: [{ bearerAuth: [] }],
    summary: 'Case Count Analytics by Court Location.',
    tags: ['Case Analytics API'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        q: Type.Optional(Type.String({ maxLength: 2048 })),
        pageNumber: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
