import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CaseCountAnalyticsByCourtResponseSchema, ExceptionSchema } from '../components'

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

export const caseCountAnalyticsByCourtHandler = new Hono().get(
  '/caseCountAnalyticsByCourt',
  describeRoute({
    description:
      'Get Case Count Analytics grouped by Court.\n## Terms and Connectors\n| Connector | Schema   | Description  | Example |\n| ------| ------| ------|------|\n| **AND** ||Find analytics containing all connected terms. The word AND does not have to be capitalized.|**courtId:"CORTV4vCEaKrhystBz" AND courtLocationId:"COLO6b82CkRqS846hx"**|\n| **IN()** || Allows you to specify multiple values, for a limit of up to 10.| **courtId IN ("CORTKQiA4LJuv54tEj","CORTV4vCEaKrhystBz")**|\n| **courtId** | Multiple Ids Allowed |Find Analytics for a particular Court Object. | **courtId:"CORTV4vCEaKrhystBz"** |\n| **courtSystemId** | Multiple Ids Allowed |Find Analytics for a particular Court System Object. | **courtSystemId:"COSYACHBdMewtaG5DY"** |\n| **courtTypeId** | Multiple Ids Allowed |Find Analytics for a particular Court Type Object. | **courtTypeId:"COTPm8jjc2PAydpFhq"** |\n| **courtLocationId** | Multiple Ids Allowed |Find Analytics for a particular Court Location Object. | **courtLocationId:"COLO6b82CkRqS846hx"** |\n| **caseTypeId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Object. | **caseTypeId:"CTYPATMYyaJekdgj2c"** |\n| **caseTypeGroupId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Group Object. | **caseTypeGroupId:"CTYG8gZ6hPRKhhYi4Y"** |\n| **areaOfLawId** | Multiple Ids Allowed |Find Analytics for a particular Area Of Law Object. | **areaOfLawId:"AOFL2UxEWfVmTPMyqf"** |\n| **caseClassId** | Multiple Ids Allowed |Find Analytics for a particular Case Class Category Object. | **caseClassId:"CSCLNjbKTN7Yfo2wdb"** |\n| **partyRoleId** | Multiple Ids Allowed |Find Analytics for a particular Party Type Object. | **partyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **partyRoleGroupId** | Multiple Ids Allowed |Find Analytics for a particular Party Type Group Object. | **partyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **attorneyPartyRoleId** | Multiple Ids Allowed |Find Analytics for a particular Attorney Party Type Object. | **attorneyPartyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **attorneyPartyRoleGroupId** | Multiple Ids Allowed |Find Analytics for a particular Attorney Party Type Group Object. | **attorneyPartyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **normAttorneyId** | Multiple Ids Allowed  |Find Analytics for a particular norm Attorney Object. | **normAttorneyId:"NATYfwmXwRHS279WPY"** |\n| **normPartyId** | Multiple Ids Allowed |Find Analytics for a particular Party Object. | **normPartyId:"NORGrPmQyLdx9NGHcT"** |\n| **normLawFirmId** | Multiple Ids Allowed  |Find Analytics for a particular Norm LawFirm Object. | **normLawFirmId:"NORGrPmQyLdx9NGHcT"** |\n| **normJudgeId** | Multiple Ids Allowed  |Find Analytics for a particular Judge Object. | **normJudgeId:"NJUDT7jCZyFNeLGpRq"** |\n| **caseFiledDate** | Single Allowed  |Find Analytics within a particular date range. | **caseFiledDate:[2018-05-08T00:00:00+00:00TO2019-05-08T00:00:00+00:00]** |\n| **JurisdictionGeo** | Multiple filters Allowed |Find Analytics within a particular Jurisdiction Geo. | **(JurisdictionGeo:(state:"California"))** |\n| **confidenceScore** | Single Allowed |Find Analytics for a given ConfidenceScore  | **confidenceScore>=0.5** |\n| **bestMatch** | Single Allowed |True if the normEntity has the highest Confidence Score of all possible normEntities | **bestMatch:true** |\n<br>\n## Example Query\nQuery to get case count grouped by Court of all cases with case type id CTYPATMYyaJekdgj2c and filed between Jan 1st, 2017 to Nov 30th,2021<br>\nq=caseTypeId:"CTYPATMYyaJekdgj2c" AND caseFiledDate:[2017-01-01T00:00:00+00:00TO2021-11-30T00:00:00+00:00]\n',
    operationId: 'getCaseCountAnalyticsByCourt',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              sampleAnalyticsQuery: {
                value: {
                  nextPageAPI:
                    'https://enterpriseapi.unicourt.com/caseCountAnalyticsByCourt?pageNumber=2&q=caseTypeId%3A%22CTYPATMYyaJekdgj2c%22+AND+caseFiledDate%3A%5B2017-01-01T00%3A00%3A00%2B00%3A00TO2021-11-30T00%3A00%3A00%2B00%3A00%5D',
                  object: 'CaseCountAnalyticsByCourtResponse',
                  previousPageAPI: null,
                  results: [
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 410201,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCB56UZyRUJqT42S',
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
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 328017,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCHu9oGsf6UFhMGS',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTnZMp8ZmqoeXvvh/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTnZMp8ZmqoeXvvh',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTnZMp8ZmqoeXvvh/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTnZMp8ZmqoeXvvh%22%29',
                        courtSystemId: 'COSY4vuCtGQeAmdDdN',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:26+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTnZMp8ZmqoeXvvh/jurisdictionGeo',
                        name: 'Dade County Court',
                        nameAka: 'Dade County Court of Florida',
                        object: 'Court',
                        system: 'Florida County Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 108916,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC8Uh67pY7hePkA5',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTWMygTBww9BG5bU/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTWMygTBww9BG5bU',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTWMygTBww9BG5bU/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTWMygTBww9BG5bU%22%29',
                        courtSystemId: 'COSYACHBdMewtaG5DY',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:10+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTWMygTBww9BG5bU/jurisdictionGeo',
                        name: 'Orange County Superior Court',
                        nameAka: 'Orange County Superior Court of California',
                        object: 'Court',
                        system: 'California Superior Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 99951,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCcP3eSNhFjMLpNz',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT3tv4GNBcsFGmsi/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORT3tv4GNBcsFGmsi',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT3tv4GNBcsFGmsi/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORT3tv4GNBcsFGmsi%22%29',
                        courtSystemId: 'COSYACHBdMewtaG5DY',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:13+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT3tv4GNBcsFGmsi/jurisdictionGeo',
                        name: 'San Diego County Superior Court',
                        nameAka: 'San Diego County Superior Court of California',
                        object: 'Court',
                        system: 'California Superior Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 86319,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC7BSPo58KDSV9dQ',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTeEBGTHQvamZaxo/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTeEBGTHQvamZaxo',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTeEBGTHQvamZaxo/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTeEBGTHQvamZaxo%22%29',
                        courtSystemId: 'COSYACHBdMewtaG5DY',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:11+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTeEBGTHQvamZaxo/jurisdictionGeo',
                        name: 'Riverside County Superior Court',
                        nameAka: 'Riverside County Superior Court of California',
                        object: 'Court',
                        system: 'California Superior Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 66529,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCX9h2MrXXRtLsb8',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTNNv9SxXgQg6Ynv/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTNNv9SxXgQg6Ynv',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTNNv9SxXgQg6Ynv/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTNNv9SxXgQg6Ynv%22%29',
                        courtSystemId: 'COSYACHBdMewtaG5DY',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:12+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTNNv9SxXgQg6Ynv/jurisdictionGeo',
                        name: 'San Bernardino County Superior Court',
                        nameAka: 'San Bernardino County Superior Court of California',
                        object: 'Court',
                        system: 'California Superior Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 60461,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCEiLo3WWDALYsvW',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTkEg5dXwj3tkV75/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTkEg5dXwj3tkV75',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTkEg5dXwj3tkV75/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTkEg5dXwj3tkV75%22%29',
                        courtSystemId: 'COSY4vuCtGQeAmdDdN',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:25+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTkEg5dXwj3tkV75/jurisdictionGeo',
                        name: 'Broward County Court',
                        nameAka: 'Broward County Court of Florida',
                        object: 'Court',
                        system: 'Florida County Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 55990,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCAdYaGY9JSzSece',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT9m8tuUi4TrtmaR/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORT9m8tuUi4TrtmaR',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT9m8tuUi4TrtmaR/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORT9m8tuUi4TrtmaR%22%29',
                        courtSystemId: 'COSY4BQSK7HBZc2ymW',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:51:59+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT9m8tuUi4TrtmaR/jurisdictionGeo',
                        name: 'Harris County Court',
                        nameAka: 'Harris County Court of Texas',
                        object: 'Court',
                        system: 'Texas County Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 54803,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCAjcCZYEePJVdi2',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT5gbsA7gvQ5JGpt/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORT5gbsA7gvQ5JGpt',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT5gbsA7gvQ5JGpt/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORT5gbsA7gvQ5JGpt%22%29',
                        courtSystemId: 'COSYACHBdMewtaG5DY',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:12+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT5gbsA7gvQ5JGpt/jurisdictionGeo',
                        name: 'Sacramento County Superior Court',
                        nameAka: 'Sacramento County Superior Court of California',
                        object: 'Court',
                        system: 'California Superior Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 50287,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCK5JFytGwdAos2M',
                      court: {
                        additionalLevels: {
                          level1: 'Precinct 5',
                          level2: 'Place 1',
                          level3: null,
                          level4: null,
                          object: 'AdditionalLevels',
                        },
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTmKXk5EdnhAppWR/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTmKXk5EdnhAppWR',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTmKXk5EdnhAppWR/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTmKXk5EdnhAppWR%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:05+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTmKXk5EdnhAppWR/jurisdictionGeo',
                        name: 'Harris County Justice of the Peace Court',
                        nameAka: 'Harris County Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 36721,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC4oC7fNAPFA8rvt',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTcTkxTTLRwLgsEP/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTcTkxTTLRwLgsEP',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTcTkxTTLRwLgsEP/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTcTkxTTLRwLgsEP%22%29',
                        courtSystemId: 'COSYACHBdMewtaG5DY',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:05+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTcTkxTTLRwLgsEP/jurisdictionGeo',
                        name: 'Fresno County Superior Court',
                        nameAka: 'Fresno County Superior Court of California',
                        object: 'Court',
                        system: 'California Superior Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 34262,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCRWzHoBzy2XwumJ',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTKQiA4LJuv54tEj/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTKQiA4LJuv54tEj',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTKQiA4LJuv54tEj/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTKQiA4LJuv54tEj%22%29',
                        courtSystemId: 'COSYACHBdMewtaG5DY',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:06+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTKQiA4LJuv54tEj/jurisdictionGeo',
                        name: 'Kern County Superior Court',
                        nameAka: 'Kern County Superior Court of California',
                        object: 'Court',
                        system: 'California Superior Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 32106,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCanHKzxkVJetpCN',
                      court: {
                        additionalLevels: {
                          level1: 'Precinct 4',
                          level2: 'Place 1',
                          level3: null,
                          level4: null,
                          object: 'AdditionalLevels',
                        },
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTfcU6QvWG3SbA5H/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTfcU6QvWG3SbA5H',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTfcU6QvWG3SbA5H/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTfcU6QvWG3SbA5H%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:05+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTfcU6QvWG3SbA5H/jurisdictionGeo',
                        name: 'Harris County Justice of the Peace Court',
                        nameAka: 'Harris County Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 31105,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCLXmknR5knkCusU',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTffVfGo5UwJXRrV/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTffVfGo5UwJXRrV',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTffVfGo5UwJXRrV/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTffVfGo5UwJXRrV%22%29',
                        courtSystemId: 'COSY4vuCtGQeAmdDdN',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:30+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTffVfGo5UwJXRrV/jurisdictionGeo',
                        name: 'Hillsborough County Court',
                        nameAka: 'Hillsborough County Court of Florida',
                        object: 'Court',
                        system: 'Florida County Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 30373,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCFiRfAsKp5rEnhT',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTg7DXfYQhpg637L/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTg7DXfYQhpg637L',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTg7DXfYQhpg637L/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTg7DXfYQhpg637L%22%29',
                        courtSystemId: 'COSYACHBdMewtaG5DY',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:14+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTg7DXfYQhpg637L/jurisdictionGeo',
                        name: 'San Joaquin County Superior Court',
                        nameAka: 'San Joaquin County Superior Court of California',
                        object: 'Court',
                        system: 'California Superior Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 29117,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCbwkb9hoAGJSLjr',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTDWtdTX3PpY7esW/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTDWtdTX3PpY7esW',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTDWtdTX3PpY7esW/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTDWtdTX3PpY7esW%22%29',
                        courtSystemId: 'COSYXjbiiAha8b6qW9',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:00+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTDWtdTX3PpY7esW/jurisdictionGeo',
                        name: 'Bexar County District Court',
                        nameAka: 'Bexar County District Court of Texas',
                        object: 'Court',
                        system: 'Texas District Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 28565,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCGDCkBPSHCxTdec',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTk8eZzjJ35gCpLU/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTk8eZzjJ35gCpLU',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTk8eZzjJ35gCpLU/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTk8eZzjJ35gCpLU%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:01+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTk8eZzjJ35gCpLU/jurisdictionGeo',
                        name: 'Collin County Justice of the Peace Court',
                        nameAka: 'Collin County Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 26924,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCYSpwJwRLaK7deD',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTVpmBYP8vggX4Qg/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTVpmBYP8vggX4Qg',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTVpmBYP8vggX4Qg/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTVpmBYP8vggX4Qg%22%29',
                        courtSystemId: 'COSYGzMRVkZDPLotfw',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:50+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTVpmBYP8vggX4Qg/jurisdictionGeo',
                        name: 'Westchester County Supreme Court',
                        nameAka: 'Westchester County Supreme Court of New York',
                        object: 'Court',
                        system: 'New York Supreme Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 26895,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCg4jKp7Syw8rU5b',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTLmr3s9mbzktTZ7/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTLmr3s9mbzktTZ7',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTLmr3s9mbzktTZ7/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTLmr3s9mbzktTZ7%22%29',
                        courtSystemId: 'COSYACHBdMewtaG5DY',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:15+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTLmr3s9mbzktTZ7/jurisdictionGeo',
                        name: 'Ventura County Superior Court',
                        nameAka: 'Ventura County Superior Court of California',
                        object: 'Court',
                        system: 'California Superior Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 26859,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCWSwbZ78bTYWwrW',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT6LaaGbX2qPRryA/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORT6LaaGbX2qPRryA',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT6LaaGbX2qPRryA/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORT6LaaGbX2qPRryA%22%29',
                        courtSystemId: 'COSYXjbiiAha8b6qW9',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:00+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT6LaaGbX2qPRryA/jurisdictionGeo',
                        name: 'Harris County District Court',
                        nameAka: 'Harris County District Court of Texas',
                        object: 'Court',
                        system: 'Texas District Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 26592,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCDbxa7qCTMfJzbC',
                      court: {
                        additionalLevels: {
                          level1: 'Precinct 4',
                          level2: 'Place 2',
                          level3: null,
                          level4: null,
                          object: 'AdditionalLevels',
                        },
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTjdRJQd8F7TD2di/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTjdRJQd8F7TD2di',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTjdRJQd8F7TD2di/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTjdRJQd8F7TD2di%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:05+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTjdRJQd8F7TD2di/jurisdictionGeo',
                        name: 'Harris County Justice of the Peace Court',
                        nameAka: 'Harris County Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 26578,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCRXq7knb6pggRi9',
                      court: {
                        additionalLevels: {
                          level1: 'Precinct 1',
                          level2: 'Place 2',
                          level3: null,
                          level4: null,
                          object: 'AdditionalLevels',
                        },
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTCsn48ZfAkwkmc5/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTCsn48ZfAkwkmc5',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTCsn48ZfAkwkmc5/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTCsn48ZfAkwkmc5%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:05+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTCsn48ZfAkwkmc5/jurisdictionGeo',
                        name: 'Harris County Justice of the Peace Court',
                        nameAka: 'Harris County Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 25150,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCS7TxV9uUra54KR',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTYsomR6GiiiPovp/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTYsomR6GiiiPovp',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTYsomR6GiiiPovp/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTYsomR6GiiiPovp%22%29',
                        courtSystemId: 'COSYACHBdMewtaG5DY',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:04+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTYsomR6GiiiPovp/jurisdictionGeo',
                        name: 'Alameda County Superior Court',
                        nameAka: 'Alameda County Superior Court of California',
                        object: 'Court',
                        system: 'California Superior Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 21432,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCP8r6Ld4J3dxV4j',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTmDBp2gcTfXFkvK/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTmDBp2gcTfXFkvK',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTmDBp2gcTfXFkvK/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTmDBp2gcTfXFkvK%22%29',
                        courtSystemId: 'COSY4vuCtGQeAmdDdN',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:35+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTmDBp2gcTfXFkvK/jurisdictionGeo',
                        name: 'Palm Beach County Court',
                        nameAka: 'Palm Beach County Court of Florida',
                        object: 'Court',
                        system: 'Florida County Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 20288,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCSobAYNCyStRcy7',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTPsq4vPhdH8TdHs/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTPsq4vPhdH8TdHs',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTPsq4vPhdH8TdHs/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTPsq4vPhdH8TdHs%22%29',
                        courtSystemId: 'COSYGzMRVkZDPLotfw',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:47+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTPsq4vPhdH8TdHs/jurisdictionGeo',
                        name: 'Erie County Supreme Court',
                        nameAka: 'Erie County Supreme Court of New York',
                        object: 'Court',
                        system: 'New York Supreme Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 20232,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRChz8Hxv8mbpWikt',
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
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTSZU6FW3DDbikGj%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:07+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTSZU6FW3DDbikGj/jurisdictionGeo',
                        name: 'Tarrant County Justice of the Peace Court',
                        nameAka: 'Tarrant County Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 19901,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCgq6S9ZdMdZCQNt',
                      court: {
                        additionalLevels: {
                          level1: 'Precinct 6',
                          level2: 'Place 1',
                          level3: null,
                          level4: null,
                          object: 'AdditionalLevels',
                        },
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTB6SqnU2ya3vxru/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTB6SqnU2ya3vxru',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTB6SqnU2ya3vxru/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTB6SqnU2ya3vxru%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:06+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTB6SqnU2ya3vxru/jurisdictionGeo',
                        name: 'Harris County Justice of the Peace Court',
                        nameAka: 'Harris County Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 18749,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCZqcgbLhgXdTyQj',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT3mPQHqz7ZP2kse/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORT3mPQHqz7ZP2kse',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT3mPQHqz7ZP2kse/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORT3mPQHqz7ZP2kse%22%29',
                        courtSystemId: 'COSYACHBdMewtaG5DY',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:13+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT3mPQHqz7ZP2kse/jurisdictionGeo',
                        name: 'San Francisco County Superior Court',
                        nameAka: 'San Francisco County Superior Court of California',
                        object: 'Court',
                        system: 'California Superior Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 18410,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCSMicYKmF9a8Wrm',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT2HDQUmhCv5mugX/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORT2HDQUmhCv5mugX',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT2HDQUmhCv5mugX/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORT2HDQUmhCv5mugX%22%29',
                        courtSystemId: 'COSYACHBdMewtaG5DY',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:14+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT2HDQUmhCv5mugX/jurisdictionGeo',
                        name: 'San Mateo County Superior Court',
                        nameAka: 'San Mateo County Superior Court of California',
                        object: 'Court',
                        system: 'California Superior Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 18373,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCAihj8vUiCbt9Ft',
                      court: {
                        additionalLevels: {
                          level1: 'Precinct 3',
                          level2: 'Place 1',
                          level3: null,
                          level4: null,
                          object: 'AdditionalLevels',
                        },
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTGEMM69FiKWxJBY/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTGEMM69FiKWxJBY',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTGEMM69FiKWxJBY/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTGEMM69FiKWxJBY%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:05+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTGEMM69FiKWxJBY/jurisdictionGeo',
                        name: 'Harris County Justice of the Peace Court',
                        nameAka: 'Harris County Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 17212,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCVj3xKME8sGsyqt',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTAieXGKvDrXgPJW/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTAieXGKvDrXgPJW',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTAieXGKvDrXgPJW/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTAieXGKvDrXgPJW%22%29',
                        courtSystemId: 'COSY4vuCtGQeAmdDdN',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:35+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTAieXGKvDrXgPJW/jurisdictionGeo',
                        name: 'Pinellas County Court',
                        nameAka: 'Pinellas County Court of Florida',
                        object: 'Court',
                        system: 'Florida County Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 16836,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC2M5nhFiw72abS3',
                      court: {
                        additionalLevels: {
                          level1: 'Precinct 1',
                          level2: 'Place 1',
                          level3: null,
                          level4: null,
                          object: 'AdditionalLevels',
                        },
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTHdxZnRscqXjgfh/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTHdxZnRscqXjgfh',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTHdxZnRscqXjgfh/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTHdxZnRscqXjgfh%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:05+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTHdxZnRscqXjgfh/jurisdictionGeo',
                        name: 'Harris County Justice of the Peace Court',
                        nameAka: 'Harris County Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 15814,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCmn89qjojrqiG59',
                      court: {
                        additionalLevels: {
                          level1: 'Precinct 1',
                          level2: null,
                          level3: null,
                          level4: null,
                          object: 'AdditionalLevels',
                        },
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTN7X348oUhf6wah/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTN7X348oUhf6wah',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTN7X348oUhf6wah/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTN7X348oUhf6wah%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:06+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTN7X348oUhf6wah/jurisdictionGeo',
                        name: 'Tarrant County Justice of the Peace Court',
                        nameAka: 'Tarrant County Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 14955,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRChmcU623J6NUxHQ',
                      court: {
                        additionalLevels: {
                          level1: 'Precinct 8',
                          level2: 'Place 1',
                          level3: null,
                          level4: null,
                          object: 'AdditionalLevels',
                        },
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTJ2wDkCAK7JASSx/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTJ2wDkCAK7JASSx',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTJ2wDkCAK7JASSx/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTJ2wDkCAK7JASSx%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:06+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTJ2wDkCAK7JASSx/jurisdictionGeo',
                        name: 'Harris County Justice of the Peace Court',
                        nameAka: 'Harris County Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 13193,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC2YMMPYnpgGErLC',
                      court: {
                        additionalLevels: {
                          level1: 'Precinct 3',
                          level2: null,
                          level3: null,
                          level4: null,
                          object: 'AdditionalLevels',
                        },
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTGv494ZCVdHkrq6/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTGv494ZCVdHkrq6',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTGv494ZCVdHkrq6/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTGv494ZCVdHkrq6%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:06+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTGv494ZCVdHkrq6/jurisdictionGeo',
                        name: 'Tarrant County Justice of the Peace Court',
                        nameAka: 'Tarrant County Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 12942,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCThjFi3nVEL7Hra',
                      court: {
                        additionalLevels: {
                          level1: 'Precinct 6',
                          level2: null,
                          level3: null,
                          level4: null,
                          object: 'AdditionalLevels',
                        },
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTmUuycCMbjzQg8r/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTmUuycCMbjzQg8r',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTmUuycCMbjzQg8r/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTmUuycCMbjzQg8r%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:07+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTmUuycCMbjzQg8r/jurisdictionGeo',
                        name: 'Tarrant County Justice of the Peace Court',
                        nameAka: 'Tarrant County Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 12383,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCJqfazLqndTmUMb',
                      court: {
                        additionalLevels: {
                          level1: 'Precinct 2',
                          level2: 'Place 2',
                          level3: null,
                          level4: null,
                          object: 'AdditionalLevels',
                        },
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTbyvUWX3A64CuBz/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTbyvUWX3A64CuBz',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTbyvUWX3A64CuBz/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTbyvUWX3A64CuBz%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:05+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTbyvUWX3A64CuBz/jurisdictionGeo',
                        name: 'Harris County Justice of the Peace Court',
                        nameAka: 'Harris County Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 12318,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCMSq5Lo2zafLpE8',
                      court: {
                        additionalLevels: {
                          level1: 'Precinct 4',
                          level2: null,
                          level3: null,
                          level4: null,
                          object: 'AdditionalLevels',
                        },
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT4Kny825gknNP35/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORT4Kny825gknNP35',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT4Kny825gknNP35/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORT4Kny825gknNP35%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:06+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT4Kny825gknNP35/jurisdictionGeo',
                        name: 'Tarrant County Justice of the Peace Court',
                        nameAka: 'Tarrant County Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 12266,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCFgoNaNc3ZZMxcH',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTdrbCQPBVoLH37r/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTdrbCQPBVoLH37r',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTdrbCQPBVoLH37r/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTdrbCQPBVoLH37r%22%29',
                        courtSystemId: 'COSYGzMRVkZDPLotfw',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:49+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTdrbCQPBVoLH37r/jurisdictionGeo',
                        name: 'Rockland County Supreme Court',
                        nameAka: 'Rockland County Supreme Court of New York',
                        object: 'Court',
                        system: 'New York Supreme Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 12131,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC9AzPRxEToKbseH',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT5dsQDAuw9ctWLp/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORT5dsQDAuw9ctWLp',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT5dsQDAuw9ctWLp/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORT5dsQDAuw9ctWLp%22%29',
                        courtSystemId: 'COSYGzMRVkZDPLotfw',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:48+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT5dsQDAuw9ctWLp/jurisdictionGeo',
                        name: 'Onondaga County Supreme Court',
                        nameAka: 'Onondaga County Supreme Court of New York',
                        object: 'Court',
                        system: 'New York Supreme Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 12049,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCcnWF8LCHceuU97',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT7ffyBSuDi5Zjua/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORT7ffyBSuDi5Zjua',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT7ffyBSuDi5Zjua/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORT7ffyBSuDi5Zjua%22%29',
                        courtSystemId: 'COSYACHBdMewtaG5DY',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:05+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT7ffyBSuDi5Zjua/jurisdictionGeo',
                        name: 'Contra Costa County Superior Court',
                        nameAka: 'Contra Costa County Court of California',
                        object: 'Court',
                        system: 'California Superior Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 11550,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCasLZ6o3tPopEmR',
                      court: {
                        additionalLevels: {
                          level1: 'Precinct 2',
                          level2: null,
                          level3: null,
                          level4: null,
                          object: 'AdditionalLevels',
                        },
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTFKaRdGKGqba2AN/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTFKaRdGKGqba2AN',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTFKaRdGKGqba2AN/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTFKaRdGKGqba2AN%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:06+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTFKaRdGKGqba2AN/jurisdictionGeo',
                        name: 'Tarrant County Justice of the Peace Court',
                        nameAka: 'Tarrant County Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 11085,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCguNPpMUyUcfsMf',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT7Ms8EmHiSALLSW/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORT7Ms8EmHiSALLSW',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT7Ms8EmHiSALLSW/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORT7Ms8EmHiSALLSW%22%29',
                        courtSystemId: 'COSYGzMRVkZDPLotfw',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:48+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT7Ms8EmHiSALLSW/jurisdictionGeo',
                        name: 'Orange County Supreme Court',
                        nameAka: 'Orange County Supreme Court of New York',
                        object: 'Court',
                        system: 'New York Supreme Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 9935,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRChva3erePTeo6kE',
                      court: {
                        additionalLevels: {
                          level1: 'Precinct 4',
                          level2: null,
                          level3: null,
                          level4: null,
                          object: 'AdditionalLevels',
                        },
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTSdV2vCxUpnwG5m/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTSdV2vCxUpnwG5m',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTSdV2vCxUpnwG5m/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTSdV2vCxUpnwG5m%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:04+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTSdV2vCxUpnwG5m/jurisdictionGeo',
                        name: 'El Paso County Justice of the Peace Court',
                        nameAka: 'El Paso County Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 9319,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCAckZPhXQe8kWMB',
                      court: {
                        additionalLevels: {
                          level1: 'Precinct 2',
                          level2: null,
                          level3: null,
                          level4: null,
                          object: 'AdditionalLevels',
                        },
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTgrvCyVcfQvx7fZ/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTgrvCyVcfQvx7fZ',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTgrvCyVcfQvx7fZ/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTgrvCyVcfQvx7fZ%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:04+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTgrvCyVcfQvx7fZ/jurisdictionGeo',
                        name: 'Fort Bend County Justice of the Peace Court',
                        nameAka: 'Fort Bend Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 9136,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCSrTGU82UDKv2qX',
                      court: {
                        additionalLevels: {
                          level1: 'Precinct 2',
                          level2: 'Place 1',
                          level3: null,
                          level4: null,
                          object: 'AdditionalLevels',
                        },
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTfhijeU54GTnn7w/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTfhijeU54GTnn7w',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTfhijeU54GTnn7w/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTfhijeU54GTnn7w%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:05+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTfhijeU54GTnn7w/jurisdictionGeo',
                        name: 'Harris County Justice of the Peace Court',
                        nameAka: 'Harris County Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 8864,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCJwtjNoZ4eR242v',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTkgcbEh9erq3Hvs/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTkgcbEh9erq3Hvs',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTkgcbEh9erq3Hvs/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTkgcbEh9erq3Hvs%22%29',
                        courtSystemId: 'COSY4BQSK7HBZc2ymW',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:51:59+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTkgcbEh9erq3Hvs/jurisdictionGeo',
                        name: 'Dallas County Court',
                        nameAka: 'Dallas County Court of Texas',
                        object: 'Court',
                        system: 'Texas County Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 8576,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCJjhe25x6Ab7GZp',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTFQmuKqnmTgaked/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTFQmuKqnmTgaked',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTFQmuKqnmTgaked/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTFQmuKqnmTgaked%22%29',
                        courtSystemId: 'COSY4BQSK7HBZc2ymW',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:51:58+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTFQmuKqnmTgaked/jurisdictionGeo',
                        name: 'Collin County Court',
                        nameAka: 'Collin County Court of Texas',
                        object: 'Court',
                        system: 'Texas County Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 8042,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC49VRWJWTNqibVx',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTBiyKKUFyvjPBre/appealCourts',
                        container: '6',
                        containerType: 'Circuit',
                        courtId: 'CORTBiyKKUFyvjPBre',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTBiyKKUFyvjPBre/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTBiyKKUFyvjPBre%22%29',
                        courtSystemId: 'COSYJsiQhCtkP6fm8m',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:17+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTBiyKKUFyvjPBre/jurisdictionGeo',
                        name: 'Sixth Judicial Circuit',
                        nameAka: 'Sixth Judicial Circuit of Florida',
                        object: 'Court',
                        system: 'Florida Circuit Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 7885,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCcWDWgt8dPRncjp',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTDd3aEWydCc2GFt/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTDd3aEWydCc2GFt',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTDd3aEWydCc2GFt/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTDd3aEWydCc2GFt%22%29',
                        courtSystemId: 'COSYGzMRVkZDPLotfw',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:47+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTDd3aEWydCc2GFt/jurisdictionGeo',
                        name: 'Dutchess County Supreme Court',
                        nameAka: 'Dutchess County Supreme Court of New York',
                        object: 'Court',
                        system: 'New York Supreme Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 7631,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC7qaAsQSygPjXtq',
                      court: {
                        additionalLevels: {
                          level1: 'Precinct 2',
                          level2: null,
                          level3: null,
                          level4: null,
                          object: 'AdditionalLevels',
                        },
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTj49DrWbB5e6yps/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTj49DrWbB5e6yps',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTj49DrWbB5e6yps/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTj49DrWbB5e6yps%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:03+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTj49DrWbB5e6yps/jurisdictionGeo',
                        name: 'El Paso County Justice of the Peace Court',
                        nameAka: 'El Paso County Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 7605,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCLEPhc5HEfXpsvF',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTiFhqjnvRh9P4vg/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTiFhqjnvRh9P4vg',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTiFhqjnvRh9P4vg/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTiFhqjnvRh9P4vg%22%29',
                        courtSystemId: 'COSY4vuCtGQeAmdDdN',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:28+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTiFhqjnvRh9P4vg/jurisdictionGeo',
                        name: 'Duval County Court',
                        nameAka: 'Duval County Court of Florida',
                        object: 'Court',
                        system: 'Florida County Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 7475,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCQfrZsJqhxRHJYr',
                      court: {
                        additionalLevels: {
                          level1: 'Precinct 3',
                          level2: null,
                          level3: null,
                          level4: null,
                          object: 'AdditionalLevels',
                        },
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4aEeXrmSPoLiX/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTV4aEeXrmSPoLiX',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4aEeXrmSPoLiX/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTV4aEeXrmSPoLiX%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:04+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4aEeXrmSPoLiX/jurisdictionGeo',
                        name: 'Fort Bend County Justice of the Peace Court',
                        nameAka: 'Fort Bend Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 7462,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCA3QXc76saCxHFL',
                      court: {
                        additionalLevels: {
                          level1: 'Precinct 3',
                          level2: null,
                          level3: null,
                          level4: null,
                          object: 'AdditionalLevels',
                        },
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTc4CbicYNnSYfbG/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTc4CbicYNnSYfbG',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTc4CbicYNnSYfbG/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTc4CbicYNnSYfbG%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:03+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTc4CbicYNnSYfbG/jurisdictionGeo',
                        name: 'El Paso County Justice of the Peace Court',
                        nameAka: 'El Paso County Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 7053,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCTESu3zcbET4o9U',
                      court: {
                        additionalLevels: {
                          level1: 'Precinct 6',
                          level2: 'Place 2',
                          level3: null,
                          level4: null,
                          object: 'AdditionalLevels',
                        },
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTRt4tjakHxcDvym/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTRt4tjakHxcDvym',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTRt4tjakHxcDvym/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTRt4tjakHxcDvym%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:04+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTRt4tjakHxcDvym/jurisdictionGeo',
                        name: 'El Paso County Justice of the Peace Court',
                        nameAka: 'El Paso County Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 6931,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCMDfwGNS4eMdJ8m',
                      court: {
                        additionalLevels: {
                          level1: 'Precinct 8',
                          level2: null,
                          level3: null,
                          level4: null,
                          object: 'AdditionalLevels',
                        },
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTBPeyaxCsiYUear/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTBPeyaxCsiYUear',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTBPeyaxCsiYUear/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTBPeyaxCsiYUear%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:07+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTBPeyaxCsiYUear/jurisdictionGeo',
                        name: 'Tarrant County Justice of the Peace Court',
                        nameAka: 'Tarrant County Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 6897,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCoYi4TPkdkGD785',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTjQenxn6hvELHU9/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTjQenxn6hvELHU9',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTjQenxn6hvELHU9/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTjQenxn6hvELHU9%22%29',
                        courtSystemId: 'COSYGzMRVkZDPLotfw',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:48+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTjQenxn6hvELHU9/jurisdictionGeo',
                        name: 'Nassau County Supreme Court',
                        nameAka: 'Nassau County Supreme Court of New York',
                        object: 'Court',
                        system: 'New York Supreme Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 6846,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCnqwhNPXUoXodMv',
                      court: {
                        additionalLevels: {
                          level1: 'Precinct 3',
                          level2: 'Place 2',
                          level3: null,
                          level4: null,
                          object: 'AdditionalLevels',
                        },
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTeJWPRFbV5Swdch/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTeJWPRFbV5Swdch',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTeJWPRFbV5Swdch/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTeJWPRFbV5Swdch%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:05+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTeJWPRFbV5Swdch/jurisdictionGeo',
                        name: 'Harris County Justice of the Peace Court',
                        nameAka: 'Harris County Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 6626,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCRR25yQS9jyWggS',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTmfGoW94bhbLtkH/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTmfGoW94bhbLtkH',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTmfGoW94bhbLtkH/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTmfGoW94bhbLtkH%22%29',
                        courtSystemId: 'COSYACHBdMewtaG5DY',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:10+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTmfGoW94bhbLtkH/jurisdictionGeo',
                        name: 'Merced County Superior Court',
                        nameAka: 'Merced County Superior Court of California',
                        object: 'Court',
                        system: 'California Superior Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 6610,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCN5aUqifSSDQEoF',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTEXKGq7TsiDt7qq/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTEXKGq7TsiDt7qq',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTEXKGq7TsiDt7qq/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTEXKGq7TsiDt7qq%22%29',
                        courtSystemId: 'COSY4vuCtGQeAmdDdN',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:38+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTEXKGq7TsiDt7qq/jurisdictionGeo',
                        name: 'Volusia County Court',
                        nameAka: 'Volusia County Court of Florida',
                        object: 'Court',
                        system: 'Florida County Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 6383,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCToT2tpMDZSevwB',
                      court: {
                        additionalLevels: {
                          level1: 'Precinct 1',
                          level2: null,
                          level3: null,
                          level4: null,
                          object: 'AdditionalLevels',
                        },
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTjeSxVcdBXAaQdN/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTjeSxVcdBXAaQdN',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTjeSxVcdBXAaQdN/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTjeSxVcdBXAaQdN%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:03+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTjeSxVcdBXAaQdN/jurisdictionGeo',
                        name: 'Denton County Justice of the Peace Court',
                        nameAka: 'Denton County Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 6239,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCRY7gRdUSKSshmF',
                      court: {
                        additionalLevels: {
                          level1: 'Precinct 3',
                          level2: null,
                          level3: null,
                          level4: null,
                          object: 'AdditionalLevels',
                        },
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTKFhQuEMJfRJ9YD/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTKFhQuEMJfRJ9YD',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTKFhQuEMJfRJ9YD/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTKFhQuEMJfRJ9YD%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:03+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTKFhQuEMJfRJ9YD/jurisdictionGeo',
                        name: 'Denton County Justice of the Peace Court',
                        nameAka: 'Denton County Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 6184,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC6PyVvBD9zcYK8q',
                      court: {
                        additionalLevels: {
                          level1: 'Precinct 4',
                          level2: null,
                          level3: null,
                          level4: null,
                          object: 'AdditionalLevels',
                        },
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTc6yA9LdueEeq6s/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTc6yA9LdueEeq6s',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTc6yA9LdueEeq6s/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTc6yA9LdueEeq6s%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:05+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTc6yA9LdueEeq6s/jurisdictionGeo',
                        name: 'Fort Bend County Justice of the Peace Court',
                        nameAka: 'Fort Bend Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 6123,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC4toMGFUMXoCPew',
                      court: {
                        additionalLevels: {
                          level1: 'Precinct 2',
                          level2: null,
                          level3: null,
                          level4: null,
                          object: 'AdditionalLevels',
                        },
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTjDLPrZXbHDsYo8/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTjDLPrZXbHDsYo8',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTjDLPrZXbHDsYo8/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTjDLPrZXbHDsYo8%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:03+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTjDLPrZXbHDsYo8/jurisdictionGeo',
                        name: 'Denton County Justice of the Peace Court',
                        nameAka: 'Denton County Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 5901,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCGTjBLyijbdCtXk',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTXUGA2aMBDj3rf9/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTXUGA2aMBDj3rf9',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTXUGA2aMBDj3rf9/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTXUGA2aMBDj3rf9%22%29',
                        courtSystemId: 'COSYXjbiiAha8b6qW9',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:00+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTXUGA2aMBDj3rf9/jurisdictionGeo',
                        name: 'Collin County District Court',
                        nameAka: 'Collin County District Court of Texas',
                        object: 'Court',
                        system: 'Texas District Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 5897,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCFDk3bQN83DnLBk',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTVLdvVHX9TRtjaG/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTVLdvVHX9TRtjaG',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTVLdvVHX9TRtjaG/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTVLdvVHX9TRtjaG%22%29',
                        courtSystemId: 'COSYXjbiiAha8b6qW9',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:00+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTVLdvVHX9TRtjaG/jurisdictionGeo',
                        name: 'Fort Bend County District Court',
                        nameAka: 'Fort Bend County District Court of Texas',
                        object: 'Court',
                        system: 'Texas District Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 5886,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCNN7WoDYJCdhwtT',
                      court: {
                        additionalLevels: {
                          level1: 'Precinct 5',
                          level2: null,
                          level3: null,
                          level4: null,
                          object: 'AdditionalLevels',
                        },
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTbe73hMcLsvYu4i/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTbe73hMcLsvYu4i',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTbe73hMcLsvYu4i/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTbe73hMcLsvYu4i%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:04+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTbe73hMcLsvYu4i/jurisdictionGeo',
                        name: 'El Paso County Justice of the Peace Court',
                        nameAka: 'El Paso County Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 5604,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCFkgB7Gpsx85YkA',
                      court: {
                        additionalLevels: {
                          level1: 'Precinct 1',
                          level2: null,
                          level3: null,
                          level4: null,
                          object: 'AdditionalLevels',
                        },
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTMae7F2ovDr7gHP/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTMae7F2ovDr7gHP',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTMae7F2ovDr7gHP/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTMae7F2ovDr7gHP%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:03+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTMae7F2ovDr7gHP/jurisdictionGeo',
                        name: 'El Paso County Justice of the Peace Court',
                        nameAka: 'El Paso County Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 5308,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCLGE4vbwNDqenDU',
                      court: {
                        additionalLevels: {
                          level1: 'Precinct 1',
                          level2: 'Place 1',
                          level3: null,
                          level4: null,
                          object: 'AdditionalLevels',
                        },
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTiZhKezviB4476p/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTiZhKezviB4476p',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTiZhKezviB4476p/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTiZhKezviB4476p%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:04+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTiZhKezviB4476p/jurisdictionGeo',
                        name: 'Fort Bend County Justice of the Peace Court',
                        nameAka: 'Fort Bend Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 5108,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCnTzi6atw8BdoLh',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTVjecJtNAKRWw7Z/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTVjecJtNAKRWw7Z',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTVjecJtNAKRWw7Z/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTVjecJtNAKRWw7Z%22%29',
                        courtSystemId: 'COSYGzMRVkZDPLotfw',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:46+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTVjecJtNAKRWw7Z/jurisdictionGeo',
                        name: 'Broome County Supreme Court',
                        nameAka: 'Broome County Supreme Court of New York',
                        object: 'Court',
                        system: 'New York Supreme Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 5080,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCJTzR925dH6X9Sh',
                      court: {
                        additionalLevels: {
                          level1: 'Precinct 5',
                          level2: null,
                          level3: null,
                          level4: null,
                          object: 'AdditionalLevels',
                        },
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTj7CYKTQQJyUYFh/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTj7CYKTQQJyUYFh',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTj7CYKTQQJyUYFh/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTj7CYKTQQJyUYFh%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:03+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTj7CYKTQQJyUYFh/jurisdictionGeo',
                        name: 'Denton County Justice of the Peace Court',
                        nameAka: 'Denton County Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 5028,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCchvDJGHqCmUGP9',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTL44WTqF63bJPAY/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTL44WTqF63bJPAY',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTL44WTqF63bJPAY/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTL44WTqF63bJPAY%22%29',
                        courtSystemId: 'COSYGzMRVkZDPLotfw',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:46+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTL44WTqF63bJPAY/jurisdictionGeo',
                        name: 'Albany County Supreme Court',
                        nameAka: 'Albany County Supreme Court of New York',
                        object: 'Court',
                        system: 'New York Supreme Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 4748,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCZDmv9BSBGH7HAh',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTA8LzK3Vg9WTBBj/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTA8LzK3Vg9WTBBj',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTA8LzK3Vg9WTBBj/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTA8LzK3Vg9WTBBj%22%29',
                        courtSystemId: 'COSYGzMRVkZDPLotfw',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:48+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTA8LzK3Vg9WTBBj/jurisdictionGeo',
                        name: 'Niagara County Supreme Court',
                        nameAka: 'Niagara County Supreme Court of New York',
                        object: 'Court',
                        system: 'New York Supreme Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 4669,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCXPX8QMGcb4zo2z',
                      court: {
                        additionalLevels: {
                          level1: 'Precinct 6',
                          level2: null,
                          level3: null,
                          level4: null,
                          object: 'AdditionalLevels',
                        },
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTf2zjy8daAK9cLN/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTf2zjy8daAK9cLN',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTf2zjy8daAK9cLN/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTf2zjy8daAK9cLN%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:03+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTf2zjy8daAK9cLN/jurisdictionGeo',
                        name: 'Denton County Justice of the Peace Court',
                        nameAka: 'Denton County Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 4512,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCYxkpChvcjwEjfB',
                      court: {
                        additionalLevels: {
                          level1: 'Precinct 1',
                          level2: 'Place 2',
                          level3: null,
                          level4: null,
                          object: 'AdditionalLevels',
                        },
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORThhL89U8NwCp6Hi/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORThhL89U8NwCp6Hi',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORThhL89U8NwCp6Hi/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORThhL89U8NwCp6Hi%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:04+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORThhL89U8NwCp6Hi/jurisdictionGeo',
                        name: 'Fort Bend County Justice of the Peace Court',
                        nameAka: 'Fort Bend Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 4499,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC7DNAuwauq79Vjz',
                      court: {
                        additionalLevels: {
                          level1: 'Precinct 5',
                          level2: null,
                          level3: null,
                          level4: null,
                          object: 'AdditionalLevels',
                        },
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT9a4qDo6qe5kTR8/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORT9a4qDo6qe5kTR8',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT9a4qDo6qe5kTR8/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORT9a4qDo6qe5kTR8%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:07+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT9a4qDo6qe5kTR8/jurisdictionGeo',
                        name: 'Tarrant County Justice of the Peace Court',
                        nameAka: 'Tarrant County Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 4482,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCYWQfZan5D2BJ9S',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT838ri8ho9qhfnj/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORT838ri8ho9qhfnj',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT838ri8ho9qhfnj/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORT838ri8ho9qhfnj%22%29',
                        courtSystemId: 'COSYXjbiiAha8b6qW9',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:00+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT838ri8ho9qhfnj/jurisdictionGeo',
                        name: 'Denton County District Court',
                        nameAka: 'Denton County District Court of Texas',
                        object: 'Court',
                        system: 'Texas District Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 4444,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCYseSVD6Bmougth',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTVmkhuFEoS9hcyF/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTVmkhuFEoS9hcyF',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTVmkhuFEoS9hcyF/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTVmkhuFEoS9hcyF%22%29',
                        courtSystemId: 'COSYGzMRVkZDPLotfw',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:47+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTVmkhuFEoS9hcyF/jurisdictionGeo',
                        name: 'Kings County Supreme Court',
                        nameAka: 'Kings County Supreme Court of New York',
                        object: 'Court',
                        system: 'New York Supreme Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 4325,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC6C58ykTj7VEuFd',
                      court: {
                        additionalLevels: {
                          level1: 'Precinct 6',
                          level2: 'Place 1',
                          level3: null,
                          level4: null,
                          object: 'AdditionalLevels',
                        },
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTCsnbBJgSTEPnku/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTCsnbBJgSTEPnku',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTCsnbBJgSTEPnku/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTCsnbBJgSTEPnku%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:04+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTCsnbBJgSTEPnku/jurisdictionGeo',
                        name: 'El Paso County Justice of the Peace Court',
                        nameAka: 'El Paso County Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 4179,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCX4TVtWUFUU9E3S',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTZmi7KMMh2LgYy5/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTZmi7KMMh2LgYy5',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTZmi7KMMh2LgYy5/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTZmi7KMMh2LgYy5%22%29',
                        courtSystemId: 'COSYGzMRVkZDPLotfw',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:49+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTZmi7KMMh2LgYy5/jurisdictionGeo',
                        name: 'Queens County Supreme Court',
                        nameAka: 'Queens County Supreme Court of New York',
                        object: 'Court',
                        system: 'New York Supreme Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 4067,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCkqrjgxZHAWyZMV',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTXg6BsNaTw3ze6V/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTXg6BsNaTw3ze6V',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTXg6BsNaTw3ze6V/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTXg6BsNaTw3ze6V%22%29',
                        courtSystemId: 'COSYGzMRVkZDPLotfw',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:48+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTXg6BsNaTw3ze6V/jurisdictionGeo',
                        name: 'Oneida County Supreme Court',
                        nameAka: 'Oneida County Supreme Court of New York',
                        object: 'Court',
                        system: 'New York Supreme Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 3997,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC7JQ3BUNFhmW5Va',
                      court: {
                        additionalLevels: {
                          level1: 'Precinct 7',
                          level2: null,
                          level3: null,
                          level4: null,
                          object: 'AdditionalLevels',
                        },
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTMmZ2kCyAguMmyZ/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTMmZ2kCyAguMmyZ',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTMmZ2kCyAguMmyZ/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTMmZ2kCyAguMmyZ%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:04+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTMmZ2kCyAguMmyZ/jurisdictionGeo',
                        name: 'El Paso County Justice of the Peace Court',
                        nameAka: 'El Paso County Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 3985,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCmRAZUQe2mkT5Zp',
                      court: {
                        additionalLevels: {
                          level1: 'Precinct 4',
                          level2: null,
                          level3: null,
                          level4: null,
                          object: 'AdditionalLevels',
                        },
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTknwWuNm7LiFUzb/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTknwWuNm7LiFUzb',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTknwWuNm7LiFUzb/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTknwWuNm7LiFUzb%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:03+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTknwWuNm7LiFUzb/jurisdictionGeo',
                        name: 'Denton County Justice of the Peace Court',
                        nameAka: 'Denton County Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 3464,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCeBxHiK9zxdT2p2',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTHtN2mRqfDh7yVn/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTHtN2mRqfDh7yVn',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTHtN2mRqfDh7yVn/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTHtN2mRqfDh7yVn%22%29',
                        courtSystemId: 'COSYGzMRVkZDPLotfw',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:48+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTHtN2mRqfDh7yVn/jurisdictionGeo',
                        name: 'Oswego County Supreme Court',
                        nameAka: 'Oswego County Supreme Court of New York',
                        object: 'Court',
                        system: 'New York Supreme Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 3395,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCCMmsoJZg9yacSN',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT2kbrMe6pWKWwaz/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORT2kbrMe6pWKWwaz',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT2kbrMe6pWKWwaz/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORT2kbrMe6pWKWwaz%22%29',
                        courtSystemId: 'COSYGzMRVkZDPLotfw',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:46+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT2kbrMe6pWKWwaz/jurisdictionGeo',
                        name: 'Chautauqua County Supreme Court',
                        nameAka: 'Chautauqua County Supreme Court of New York',
                        object: 'Court',
                        system: 'New York Supreme Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 3207,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCZKRwbxhXb8unTk',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT2Ewa5m2Q2vgYbC/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORT2Ewa5m2Q2vgYbC',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT2Ewa5m2Q2vgYbC/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORT2Ewa5m2Q2vgYbC%22%29',
                        courtSystemId: 'COSYGzMRVkZDPLotfw',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:49+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORT2Ewa5m2Q2vgYbC/jurisdictionGeo',
                        name: 'Putnam County Supreme Court',
                        nameAka: 'Putnam County Supreme Court of New York',
                        object: 'Court',
                        system: 'New York Supreme Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 3089,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC7dRMvG8TQfGHT8',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTFg9jXWodXVcSBe/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTFg9jXWodXVcSBe',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTFg9jXWodXVcSBe/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTFg9jXWodXVcSBe%22%29',
                        courtSystemId: 'COSYGzMRVkZDPLotfw',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:50+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTFg9jXWodXVcSBe/jurisdictionGeo',
                        name: 'Wayne County Supreme Court',
                        nameAka: 'Wayne County Supreme Court of New York',
                        object: 'Court',
                        system: 'New York Supreme Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 2897,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCaMGCuMg2Fw9Jza',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTCovPWdUpgendpJ/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTCovPWdUpgendpJ',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTCovPWdUpgendpJ/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTCovPWdUpgendpJ%22%29',
                        courtSystemId: 'COSYGzMRVkZDPLotfw',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:48+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTCovPWdUpgendpJ/jurisdictionGeo',
                        name: 'New York County Supreme Court',
                        nameAka: 'New York County Supreme Court of New York',
                        object: 'Court',
                        system: 'New York Supreme Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 2838,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCin7fRC3VBeneod',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTDmCm9Yvn74Gjd9/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTDmCm9Yvn74Gjd9',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTDmCm9Yvn74Gjd9/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTDmCm9Yvn74Gjd9%22%29',
                        courtSystemId: 'COSYGzMRVkZDPLotfw',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:47+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTDmCm9Yvn74Gjd9/jurisdictionGeo',
                        name: 'Jefferson County Supreme Court',
                        nameAka: 'Jefferson County Supreme Court of New York',
                        object: 'Court',
                        system: 'New York Supreme Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 2740,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCeNCFxGuN2XzRR9',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTjrNa7m7Q57DLc6/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTjrNa7m7Q57DLc6',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTjrNa7m7Q57DLc6/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTjrNa7m7Q57DLc6%22%29',
                        courtSystemId: 'COSY4vuCtGQeAmdDdN',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:37+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTjrNa7m7Q57DLc6/jurisdictionGeo',
                        name: 'Sarasota County Court',
                        nameAka: 'Sarasota County Court of Florida',
                        object: 'Court',
                        system: 'Florida County Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 2635,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC3aT2YmxLQ6FPTf',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORToNbiuhnQjcjmF4/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORToNbiuhnQjcjmF4',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORToNbiuhnQjcjmF4/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORToNbiuhnQjcjmF4%22%29',
                        courtSystemId: 'COSY4vuCtGQeAmdDdN',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:28+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORToNbiuhnQjcjmF4/jurisdictionGeo',
                        name: 'Escambia County Court',
                        nameAka: 'Escambia County Court of Florida',
                        object: 'Court',
                        system: 'Florida County Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 2544,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCm3PNWVoEdoYJ5T',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTDZ3zAE2QMedZgN/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTDZ3zAE2QMedZgN',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTDZ3zAE2QMedZgN/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTDZ3zAE2QMedZgN%22%29',
                        courtSystemId: 'COSYGzMRVkZDPLotfw',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:49+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTDZ3zAE2QMedZgN/jurisdictionGeo',
                        name: 'St. Lawrence County Supreme Court',
                        nameAka: 'St. Lawrence County Supreme Court of New York',
                        object: 'Court',
                        system: 'New York Supreme Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 2326,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCDkPqf86qupeTNG',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTVkEvPXmq3TXMku/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTVkEvPXmq3TXMku',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTVkEvPXmq3TXMku/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTVkEvPXmq3TXMku%22%29',
                        courtSystemId: 'COSY4vuCtGQeAmdDdN',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:33+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTVkEvPXmq3TXMku/jurisdictionGeo',
                        name: 'Manatee County Court',
                        nameAka: 'Manatee County Court of Florida',
                        object: 'Court',
                        system: 'Florida County Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 2194,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCjxRAQqCDG84N5D',
                      court: {
                        additionalLevels: {
                          level1: 'Precinct 6',
                          level2: 'Place 2',
                          level3: null,
                          level4: null,
                          object: 'AdditionalLevels',
                        },
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTJieHXH4DvjkrrV/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTJieHXH4DvjkrrV',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTJieHXH4DvjkrrV/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTJieHXH4DvjkrrV%22%29',
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:06+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTJieHXH4DvjkrrV/jurisdictionGeo',
                        name: 'Harris County Justice of the Peace Court',
                        nameAka: 'Harris County Justice of the Peace Court of Texas',
                        object: 'Court',
                        system: 'Texas Justice of the Peace Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 2018,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCPh4tfFoY98Kkrm',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTWDD8SeiFEBubcn/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTWDD8SeiFEBubcn',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTWDD8SeiFEBubcn/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTWDD8SeiFEBubcn%22%29',
                        courtSystemId: 'COSY4BQSK7HBZc2ymW',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:00+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTWDD8SeiFEBubcn/jurisdictionGeo',
                        name: 'Travis County Court',
                        nameAka: 'Travis County Court of Texas',
                        object: 'Court',
                        system: 'Texas County Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 1878,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCjYNmkamgiYXb25',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTXMv4ET4GWdA9Th/appealCourts',
                        container: '8',
                        containerType: 'Circuit',
                        courtId: 'CORTXMv4ET4GWdA9Th',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTXMv4ET4GWdA9Th/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTXMv4ET4GWdA9Th%22%29',
                        courtSystemId: 'COSYJsiQhCtkP6fm8m',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:19+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTXMv4ET4GWdA9Th/jurisdictionGeo',
                        name: 'Eighth Judicial Circuit',
                        nameAka: 'Eighth Judicial Circuit of Florida',
                        object: 'Court',
                        system: 'Florida Circuit Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 1728,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCLrKvUDKADPCRJs',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTfLvrCx6vDhzntS/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTfLvrCx6vDhzntS',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTfLvrCx6vDhzntS/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTfLvrCx6vDhzntS%22%29',
                        courtSystemId: 'COSY4vuCtGQeAmdDdN',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:35+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTfLvrCx6vDhzntS/jurisdictionGeo',
                        name: 'Pasco County Court',
                        nameAka: 'Pasco County Court of Florida',
                        object: 'Court',
                        system: 'Florida County Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 1703,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCftRpMzYXTfX7t7',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTjHxNrDH58otCJa/appealCourts',
                        container: '1',
                        containerType: 'Circuit',
                        courtId: 'CORTjHxNrDH58otCJa',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTjHxNrDH58otCJa/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTjHxNrDH58otCJa%22%29',
                        courtSystemId: 'COSYJsiQhCtkP6fm8m',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:15+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTjHxNrDH58otCJa/jurisdictionGeo',
                        name: 'First Judicial Circuit',
                        nameAka: 'First Judicial Circuit of Florida',
                        object: 'Court',
                        system: 'Florida Circuit Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 1664,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCjfBYCGjCWwkhJv',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTdS4qcaBuvSqnZC/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTdS4qcaBuvSqnZC',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTdS4qcaBuvSqnZC/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTdS4qcaBuvSqnZC%22%29',
                        courtSystemId: 'COSYGzMRVkZDPLotfw',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:49+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTdS4qcaBuvSqnZC/jurisdictionGeo',
                        name: 'Steuben County Supreme Court',
                        nameAka: 'Steuben County Supreme Court of New York',
                        object: 'Court',
                        system: 'New York Supreme Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 1629,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCoXzpxGaxPX9GNS',
                      court: {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTYf9GuJPS6khYK3/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTYf9GuJPS6khYK3',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTYf9GuJPS6khYK3/courtLocations',
                        courtServiceStatusAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=Court%3A%28courtId%3A%22CORTYf9GuJPS6khYK3%22%29',
                        courtSystemId: 'COSY4vuCtGQeAmdDdN',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:24+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTYf9GuJPS6khYK3/jurisdictionGeo',
                        name: 'Alachua County Court',
                        nameAka: 'Alachua County Court of Florida',
                        object: 'Court',
                        system: 'Florida County Courts',
                        type: 'State',
                      },
                      object: 'CaseCountAnalyticsByCourt',
                    },
                  ],
                  totalCaseCount: 2320867,
                  totalCourtCount: 225,
                  totalPages: 3,
                },
              },
            },
            schema: resolver(toStandardSchemaV1(CaseCountAnalyticsByCourtResponseSchema)),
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
    summary: 'Case Count Analytics by Court.',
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
