import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CaseCountAnalyticsByJurisdictionGeoResponseSchema, ExceptionSchema } from '../components'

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

export const caseCountAnalyticsByJurisdictionGeoHandler = new Hono().get(
  '/caseCountAnalyticsByJurisdictionGeo',
  describeRoute({
    description:
      'Get Case Count Analytics grouped by Jurisdiction Geo.\n## Terms and Connectors\n| Connector | Schema   | Description  | Example |\n| ------| ------| ------|------|\n| **AND** ||Find analytics containing all connected terms. The word AND does not have to be capitalized.|**courtId:"CORTV4vCEaKrhystBz" AND courtLocationId:"COLO6b82CkRqS846hx"**|\n| **IN()** || Allows you to specify multiple values, for a limit of up to 10.| **courtId IN ("CORTKQiA4LJuv54tEj","CORTV4vCEaKrhystBz")**|\n| **courtId** | Multiple Ids Allowed |Find Analytics for a particular Court Object. | **courtId:"CORTV4vCEaKrhystBz"** |\n| **courtSystemId** | Multiple Ids Allowed |Find Analytics for a particular Court System Object. | **courtSystemId:"COSYACHBdMewtaG5DY"** |\n| **courtTypeId** | Multiple Ids Allowed |Find Analytics for a particular Court Type Object. | **courtTypeId:"COTPm8jjc2PAydpFhq"** |\n| **courtLocationId** | Multiple Ids Allowed |Find Analytics for a particular Court Location Object. | **courtLocationId:"COLO6b82CkRqS846hx"** |\n| **caseTypeId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Object. | **caseTypeId:"CTYPATMYyaJekdgj2c"** |\n| **caseTypeGroupId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Group Object. | **caseTypeGroupId:"CTYG8gZ6hPRKhhYi4Y"** |\n| **areaOfLawId** | Multiple Ids Allowed |Find Analytics for a particular Area Of Law Object. | **areaOfLawId:"AOFL2UxEWfVmTPMyqf"** |\n| **caseClassId** | Multiple Ids Allowed |Find Analytics for a particular Case Class Category Object. | **caseClassId:"CSCLNjbKTN7Yfo2wdb"** |\n| **partyRoleId** | Multiple Ids Allowed |Find Analytics for a particular Party Type Object. | **partyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **partyRoleGroupId** | Multiple Ids Allowed |Find Analytics for a particular Party Type Group Object. | **partyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **attorneyPartyRoleId** | Multiple Ids Allowed |Find Analytics for a particular Attorney Party Type Object. | **attorneyPartyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **attorneyPartyRoleGroupId** | Multiple Ids Allowed |Find Analytics for a particular Attorney Party Type Group Object. | **attorneyPartyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **normAttorneyId** | Multiple Ids Allowed  |Find Analytics for a particular norm Attorney Object. | **normAttorneyId:"NATYfwmXwRHS279WPY"** |\n| **normPartyId** | Multiple Ids Allowed |Find Analytics for a particular Party Object. | **normPartyId:"NORGrPmQyLdx9NGHcT"** |\n| **normLawFirmId** | Multiple Ids Allowed |Find Analytics for a particular Norm LawFirm Object. | **normLawFirmId:"NORGrPmQyLdx9NGHcT"** |\n| **normJudgeId** | Multiple Ids Allowed |Find Analytics for a particular Judge Object. | **normJudgeId:"NJUDT7jCZyFNeLGpRq"** |\n| **caseFiledDate** | Single Allowed  |Find Analytics within a particular date range. | **caseFiledDate:[2018-05-08T00:00:00+00:00TO2019-05-08T00:00:00+00:00]** |\n| **JurisdictionGeo** | Multiple filters Allowed  |Find Analytics within a particular Jurisdiction Geo. | **(JurisdictionGeo:(state:"California"))** |\n| **confidenceScore** | Single Allowed |Find Analytics for a given ConfidenceScore  | **confidenceScore>=0.5** |\n| **bestMatch** | Single Allowed |True if the normEntity has the highest Confidence Score of all possible normEntities | **bestMatch:true** |\n<br>\n## Example Query\nQuery to get case count grouped by jurisdiction geo of all cases with case type id CTYPATMYyaJekdgj2c and filed between Jan 1st, 2017 to Nov 30th,2021<br>\nq=caseTypeId:"CTYPATMYyaJekdgj2c" AND caseFiledDate:[2017-01-01T00:00:00+00:00TO2021-11-30T00:00:00+00:00]\n',
    operationId: 'getCaseCountAnalyticsByJurisdictionGeo',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              sampleAnalyticsQuery: {
                value: {
                  nextPageAPI:
                    'https://enterpriseapi.unicourt.com/caseCountAnalyticsByJurisdictionGeo?pageNumber=2&q=caseTypeId%3A%22CTYPATMYyaJekdgj2c%22+AND+caseFiledDate%3A%5B2017-01-01T00%3A00%3A00%2B00%3A00TO2021-11-30T00%3A00%3A00%2B00%3A00%5D',
                  object: 'CaseCountAnalyticsByJurisdictionGeoResponse',
                  previousPageAPI: null,
                  results: [
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 410201,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCbNcjGHXks9W4ra',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Los Angeles',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGO8Mep3ckEkD2SFk/courts',
                        createdDate: '2022-07-08T05:50:06+00:00',
                        fipsCode: '06037',
                        jurisdictionGeoId: 'JUGO8Mep3ckEkD2SFk',
                        object: 'JurisdictionGeo',
                        state: 'California',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 328017,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCSVwwSjqMBjsJjZ',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Dade',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOGtHeG4DRX3ySmn/courts',
                        createdDate: '2022-07-08T05:50:20+00:00',
                        fipsCode: '12025',
                        jurisdictionGeoId: 'JUGOGtHeG4DRX3ySmn',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 319665,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCBhjn3xckYHq9WP',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Harris',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOKSjNLYA2ZEdg4i/courts',
                        createdDate: '2022-07-08T05:51:59+00:00',
                        fipsCode: '48201',
                        jurisdictionGeoId: 'JUGOKSjNLYA2ZEdg4i',
                        object: 'JurisdictionGeo',
                        state: 'Texas',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 108916,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCSAHoduqVPEzKNS',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Orange',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOJgv89K497vRNog/courts',
                        createdDate: '2022-07-08T05:50:10+00:00',
                        fipsCode: '06059',
                        jurisdictionGeoId: 'JUGOJgv89K497vRNog',
                        object: 'JurisdictionGeo',
                        state: 'California',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 99951,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC2TdAvfKbarwHRo',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'San Diego',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOJFzn8p2WpHTkTr/courts',
                        createdDate: '2022-07-08T05:50:13+00:00',
                        fipsCode: '06073',
                        jurisdictionGeoId: 'JUGOJFzn8p2WpHTkTr',
                        object: 'JurisdictionGeo',
                        state: 'California',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 97479,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCAgvDFnXfkt9Sh3',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Tarrant',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGORWTUZvxeJ6SSpe/courts',
                        createdDate: '2022-07-08T05:52:00+00:00',
                        fipsCode: '48439',
                        jurisdictionGeoId: 'JUGORWTUZvxeJ6SSpe',
                        object: 'JurisdictionGeo',
                        state: 'Texas',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 86319,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCeSkyLQJX5itd5X',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Riverside',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGONt2pzehwQg2rXv/courts',
                        createdDate: '2022-07-08T05:50:11+00:00',
                        fipsCode: '06065',
                        jurisdictionGeoId: 'JUGONt2pzehwQg2rXv',
                        object: 'JurisdictionGeo',
                        state: 'California',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 66529,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCPSmWQjTEVYqh56',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'San Bernardino',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOmhmDfJeUwjAWAy/courts',
                        createdDate: '2022-07-08T05:50:12+00:00',
                        fipsCode: '06071',
                        jurisdictionGeoId: 'JUGOmhmDfJeUwjAWAy',
                        object: 'JurisdictionGeo',
                        state: 'California',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 60461,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCDUGVrHNLR3GZdU',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Broward',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOnZ95TFa8DaNnEq/courts',
                        createdDate: '2022-07-08T05:50:22+00:00',
                        fipsCode: '12011',
                        jurisdictionGeoId: 'JUGOnZ95TFa8DaNnEq',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 54803,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCQ2wevpDdFN8b7D',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Sacramento',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOoRymGVKeQ7q7Az/courts',
                        createdDate: '2022-07-08T05:50:12+00:00',
                        fipsCode: '06067',
                        jurisdictionGeoId: 'JUGOoRymGVKeQ7q7Az',
                        object: 'JurisdictionGeo',
                        state: 'California',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 51893,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCFpWrZwCtQJCtap',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'El Paso',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOP5XuX78QSxZZ2y/courts',
                        createdDate: '2022-07-08T05:51:59+00:00',
                        fipsCode: '48141',
                        jurisdictionGeoId: 'JUGOP5XuX78QSxZZ2y',
                        object: 'JurisdictionGeo',
                        state: 'Texas',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 43042,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCNNSfkL56iUj85m',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Collin',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOfcdRM92eLqAFoH/courts',
                        createdDate: '2022-07-08T05:51:59+00:00',
                        fipsCode: '48085',
                        jurisdictionGeoId: 'JUGOfcdRM92eLqAFoH',
                        object: 'JurisdictionGeo',
                        state: 'Texas',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 38695,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCWoAdvzJ3QcPd3Q',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Fort Bend',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOHC2NYPg2TPk33J/courts',
                        createdDate: '2022-07-08T05:51:59+00:00',
                        fipsCode: '48157',
                        jurisdictionGeoId: 'JUGOHC2NYPg2TPk33J',
                        object: 'JurisdictionGeo',
                        state: 'Texas',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 36961,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCkjxYwLKTkntm7m',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Denton',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOLrASjeXAf2JtFZ/courts',
                        createdDate: '2022-07-08T05:51:59+00:00',
                        fipsCode: '48121',
                        jurisdictionGeoId: 'JUGOLrASjeXAf2JtFZ',
                        object: 'JurisdictionGeo',
                        state: 'Texas',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 36721,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCD9NAkXMrP9WaKt',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Fresno',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOTCEg9Yd6RABJih/courts',
                        createdDate: '2022-07-08T05:50:05+00:00',
                        fipsCode: '06019',
                        jurisdictionGeoId: 'JUGOTCEg9Yd6RABJih',
                        object: 'JurisdictionGeo',
                        state: 'California',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 34262,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCLkq6ATpWUXJUGw',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Kern',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOPNZkB567oUm598/courts',
                        createdDate: '2022-07-08T05:50:06+00:00',
                        fipsCode: '06029',
                        jurisdictionGeoId: 'JUGOPNZkB567oUm598',
                        object: 'JurisdictionGeo',
                        state: 'California',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 31105,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC3wn6LHkRhQjAju',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Hillsborough',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOiMranA3NtQbDSt/courts',
                        createdDate: '2022-07-08T05:50:21+00:00',
                        fipsCode: '12057',
                        jurisdictionGeoId: 'JUGOiMranA3NtQbDSt',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 30373,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCcaor5BWRtVHKq6',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'San Joaquin',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOmdFqVoHxG99hH4/courts',
                        createdDate: '2022-07-08T05:50:14+00:00',
                        fipsCode: '06077',
                        jurisdictionGeoId: 'JUGOmdFqVoHxG99hH4',
                        object: 'JurisdictionGeo',
                        state: 'California',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 29117,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCmbHc8Xi78G37x6',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Bexar',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOmU5vxfPqsphXzm/courts',
                        createdDate: '2022-07-08T05:51:58+00:00',
                        fipsCode: '48029',
                        jurisdictionGeoId: 'JUGOmU5vxfPqsphXzm',
                        object: 'JurisdictionGeo',
                        state: 'Texas',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 26924,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCDUsN2yrmq4x4zR',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Westchester',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGO9Bsojqb9tVgJGf/courts',
                        createdDate: '2022-07-08T05:50:50+00:00',
                        fipsCode: '36119',
                        jurisdictionGeoId: 'JUGO9Bsojqb9tVgJGf',
                        object: 'JurisdictionGeo',
                        state: 'New York',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 26895,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCTPjvY4bPGo4U44',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Ventura',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOFNqdTaTrSQPC2Q/courts',
                        createdDate: '2022-07-08T05:50:15+00:00',
                        fipsCode: '06111',
                        jurisdictionGeoId: 'JUGOFNqdTaTrSQPC2Q',
                        object: 'JurisdictionGeo',
                        state: 'California',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 25254,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCJ8fe6oFo4CMsTQ',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Pinellas',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOTUmc855TsvZgDE/courts',
                        createdDate: '2022-07-08T05:50:17+00:00',
                        fipsCode: '12103',
                        jurisdictionGeoId: 'JUGOTUmc855TsvZgDE',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 25150,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCLRSiX8VJvWc8ux',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Alameda',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOTG8Zvpwnp2ZBnZ/courts',
                        createdDate: '2022-07-08T05:50:04+00:00',
                        fipsCode: '06001',
                        jurisdictionGeoId: 'JUGOTG8Zvpwnp2ZBnZ',
                        object: 'JurisdictionGeo',
                        state: 'California',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 21432,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCRsuKRgdNqtJtos',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Palm Beach',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOC5obqEtLWDtbtD/courts',
                        createdDate: '2022-07-08T05:50:22+00:00',
                        fipsCode: '12099',
                        jurisdictionGeoId: 'JUGOC5obqEtLWDtbtD',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 20288,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCH5538rMj7X34dv',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Erie',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOmUr4rqmf5Tiwhz/courts',
                        createdDate: '2022-07-08T05:50:47+00:00',
                        fipsCode: '36029',
                        jurisdictionGeoId: 'JUGOmUr4rqmf5Tiwhz',
                        object: 'JurisdictionGeo',
                        state: 'New York',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 18749,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCN786BsayozNY9Q',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'San Francisco',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOQzb2LCQvhjzkvs/courts',
                        createdDate: '2022-07-08T05:50:13+00:00',
                        fipsCode: '06075',
                        jurisdictionGeoId: 'JUGOQzb2LCQvhjzkvs',
                        object: 'JurisdictionGeo',
                        state: 'California',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 18410,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC4XXMYSGc9RrRg3',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'San Mateo',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGO3q85cnTZX7xo7Q/courts',
                        createdDate: '2022-07-08T05:50:14+00:00',
                        fipsCode: '06081',
                        jurisdictionGeoId: 'JUGO3q85cnTZX7xo7Q',
                        object: 'JurisdictionGeo',
                        state: 'California',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 12266,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCDBsYVoyAxGPRYt',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Rockland',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOJKkLTWKwjkv36n/courts',
                        createdDate: '2022-07-08T05:50:49+00:00',
                        fipsCode: '36087',
                        jurisdictionGeoId: 'JUGOJKkLTWKwjkv36n',
                        object: 'JurisdictionGeo',
                        state: 'New York',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 12131,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCQiKFLSsBwZWPJp',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Onondaga',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOKHLRucqJnTgdK5/courts',
                        createdDate: '2022-07-08T05:50:48+00:00',
                        fipsCode: '36067',
                        jurisdictionGeoId: 'JUGOKHLRucqJnTgdK5',
                        object: 'JurisdictionGeo',
                        state: 'New York',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 12049,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCPYGMhjHbE4ozaa',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Contra Costa',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOmPWfBMByfMEyxR/courts',
                        createdDate: '2022-07-08T05:50:05+00:00',
                        fipsCode: '06013',
                        jurisdictionGeoId: 'JUGOmPWfBMByfMEyxR',
                        object: 'JurisdictionGeo',
                        state: 'California',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 11085,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCPKwfDi2MyFNDJh',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Orange',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGO99VEuLuUBKZMEw/courts',
                        createdDate: '2022-07-08T05:50:48+00:00',
                        fipsCode: '36071',
                        jurisdictionGeoId: 'JUGO99VEuLuUBKZMEw',
                        object: 'JurisdictionGeo',
                        state: 'New York',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 9770,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCoWM6YPuu6AeoE3',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Pasco',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOYsKyBdr8NtdKiJ/courts',
                        createdDate: '2022-07-08T05:50:18+00:00',
                        fipsCode: '12101',
                        jurisdictionGeoId: 'JUGOYsKyBdr8NtdKiJ',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 8864,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC67LaKrLTs5h9eR',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Dallas',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOdU4GrpJVh7m9jj/courts',
                        createdDate: '2022-07-08T05:51:59+00:00',
                        fipsCode: '48113',
                        jurisdictionGeoId: 'JUGOdU4GrpJVh7m9jj',
                        object: 'JurisdictionGeo',
                        state: 'Texas',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 7885,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCGkY2RB89vaH2fx',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Dutchess',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOQVVEJzuZCxRexq/courts',
                        createdDate: '2022-07-08T05:50:47+00:00',
                        fipsCode: '36027',
                        jurisdictionGeoId: 'JUGOQVVEJzuZCxRexq',
                        object: 'JurisdictionGeo',
                        state: 'New York',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 7605,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCBufgwhQMDMEyVv',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Duval',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOfN34UuoHCtzMDu/courts',
                        createdDate: '2022-07-08T05:50:17+00:00',
                        fipsCode: '12031',
                        jurisdictionGeoId: 'JUGOfN34UuoHCtzMDu',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 7213,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCiUVAZgjyZxzXL8',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Volusia',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOVRQUSCNMYhvrAS/courts',
                        createdDate: '2022-07-08T05:50:18+00:00',
                        fipsCode: '12127',
                        jurisdictionGeoId: 'JUGOVRQUSCNMYhvrAS',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 6897,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCNJnn6JNGSi78fZ',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Nassau',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOHeHeK7rKK5g8TT/courts',
                        createdDate: '2022-07-08T05:50:45+00:00',
                        fipsCode: '36059',
                        jurisdictionGeoId: 'JUGOHeHeK7rKK5g8TT',
                        object: 'JurisdictionGeo',
                        state: 'New York',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 6626,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCmWMSiJzZke9Pak',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Merced',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOcQ66BjcmGC9bm3/courts',
                        createdDate: '2022-07-08T05:50:10+00:00',
                        fipsCode: '06047',
                        jurisdictionGeoId: 'JUGOcQ66BjcmGC9bm3',
                        object: 'JurisdictionGeo',
                        state: 'California',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 5108,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC5TyMP7ka2DRkqH',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Broome',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGObBNzFoacQbpRX2/courts',
                        createdDate: '2022-07-08T05:50:46+00:00',
                        fipsCode: '36007',
                        jurisdictionGeoId: 'JUGObBNzFoacQbpRX2',
                        object: 'JurisdictionGeo',
                        state: 'New York',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 5028,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCJNxLCzv6u5pcnS',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Albany',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOD2He3REa366Kdg/courts',
                        createdDate: '2022-07-08T05:50:46+00:00',
                        fipsCode: '36001',
                        jurisdictionGeoId: 'JUGOD2He3REa366Kdg',
                        object: 'JurisdictionGeo',
                        state: 'New York',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 4748,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCiguFCqZV6hYqnD',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Niagara',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOifQGFbwTLofGZJ/courts',
                        createdDate: '2022-07-08T05:50:48+00:00',
                        fipsCode: '36063',
                        jurisdictionGeoId: 'JUGOifQGFbwTLofGZJ',
                        object: 'JurisdictionGeo',
                        state: 'New York',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 4444,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRChjhoxJbQwu3Qwo',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Kings',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOAwucoMao748hxv/courts',
                        createdDate: '2022-07-08T05:50:40+00:00',
                        fipsCode: '36047',
                        jurisdictionGeoId: 'JUGOAwucoMao748hxv',
                        object: 'JurisdictionGeo',
                        state: 'New York',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 4338,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCPrBg2NXpZtUPMC',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Escambia',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOEV34xtAdUDtTSv/courts',
                        createdDate: '2022-07-08T05:50:16+00:00',
                        fipsCode: '12033',
                        jurisdictionGeoId: 'JUGOEV34xtAdUDtTSv',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 4179,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCT2ZrG9Fj8WgSJv',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Queens',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGORz8PkfzKbf5mRp/courts',
                        createdDate: '2022-07-08T05:50:40+00:00',
                        fipsCode: '36081',
                        jurisdictionGeoId: 'JUGORz8PkfzKbf5mRp',
                        object: 'JurisdictionGeo',
                        state: 'New York',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 4067,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCaQRhyeCD2zRksR',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Oneida',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOPXz5TMVRx3nNfN/courts',
                        createdDate: '2022-07-08T05:50:48+00:00',
                        fipsCode: '36065',
                        jurisdictionGeoId: 'JUGOPXz5TMVRx3nNfN',
                        object: 'JurisdictionGeo',
                        state: 'New York',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 3507,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCjXcGRcUStBVEio',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Alachua',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOb4xmMQt9axAWoo/courts',
                        createdDate: '2022-07-08T05:50:19+00:00',
                        fipsCode: '12001',
                        jurisdictionGeoId: 'JUGOb4xmMQt9axAWoo',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 3464,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCRnQhXHuYiLrJ59',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Oswego',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOgNrCjDAGB5uNSK/courts',
                        createdDate: '2022-07-08T05:50:48+00:00',
                        fipsCode: '36075',
                        jurisdictionGeoId: 'JUGOgNrCjDAGB5uNSK',
                        object: 'JurisdictionGeo',
                        state: 'New York',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 3395,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCSamFcpym8GoXVT',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Chautauqua',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGO2yiAxDwdqgnQYu/courts',
                        createdDate: '2022-07-08T05:50:46+00:00',
                        fipsCode: '36013',
                        jurisdictionGeoId: 'JUGO2yiAxDwdqgnQYu',
                        object: 'JurisdictionGeo',
                        state: 'New York',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 3207,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCNPeE9meMmrFgox',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Putnam',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOY73XqfvBGbbBpx/courts',
                        createdDate: '2022-07-08T05:50:49+00:00',
                        fipsCode: '36079',
                        jurisdictionGeoId: 'JUGOY73XqfvBGbbBpx',
                        object: 'JurisdictionGeo',
                        state: 'New York',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 3089,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCVsY9aojSBWQEpM',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Wayne',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOBaBDit8thxELtJ/courts',
                        createdDate: '2022-07-08T05:50:50+00:00',
                        fipsCode: '36117',
                        jurisdictionGeoId: 'JUGOBaBDit8thxELtJ',
                        object: 'JurisdictionGeo',
                        state: 'New York',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 2897,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC2X7bemAvx6MmfM',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'New York',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOXF5Zs6RvofDZY6/courts',
                        createdDate: '2022-07-08T05:50:40+00:00',
                        fipsCode: '36061',
                        jurisdictionGeoId: 'JUGOXF5Zs6RvofDZY6',
                        object: 'JurisdictionGeo',
                        state: 'New York',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 2877,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC8BcD3jcGHZBbVK',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Sarasota',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOM9P6uHtDF3SLUz/courts',
                        createdDate: '2022-07-08T05:50:21+00:00',
                        fipsCode: '12115',
                        jurisdictionGeoId: 'JUGOM9P6uHtDF3SLUz',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 2838,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCgkUWufP8DqEbQ9',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Jefferson',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOfgAMUbtDWP6SPy/courts',
                        createdDate: '2022-07-08T05:50:47+00:00',
                        fipsCode: '36045',
                        jurisdictionGeoId: 'JUGOfgAMUbtDWP6SPy',
                        object: 'JurisdictionGeo',
                        state: 'New York',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 2544,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCDhJhHxmLzoiUnF',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'St. Lawrence',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOR4CUVybr65pjSN/courts',
                        createdDate: '2022-07-08T05:50:49+00:00',
                        fipsCode: '36089',
                        jurisdictionGeoId: 'JUGOR4CUVybr65pjSN',
                        object: 'JurisdictionGeo',
                        state: 'New York',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 2463,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCURmhTiZotmupev',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Manatee',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOSecc9T3yhQLZme/courts',
                        createdDate: '2022-07-08T05:50:24+00:00',
                        fipsCode: '12081',
                        jurisdictionGeoId: 'JUGOSecc9T3yhQLZme',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 2018,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCYCGYj2ep78ybXX',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Travis',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOWdVtWud4zM8T9J/courts',
                        createdDate: '2022-07-08T05:52:00+00:00',
                        fipsCode: '48453',
                        jurisdictionGeoId: 'JUGOWdVtWud4zM8T9J',
                        object: 'JurisdictionGeo',
                        state: 'Texas',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 1919,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCS7X3vCuiFhPBEi',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Bradford',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOnW3SAheWVzfViU/courts',
                        createdDate: '2022-07-08T05:50:19+00:00',
                        fipsCode: '12007',
                        jurisdictionGeoId: 'JUGOnW3SAheWVzfViU',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 1882,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC993xjpZ8wtwzEm',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Baker',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOTZ6b9SxS9QchBP/courts',
                        createdDate: '2022-07-08T05:50:19+00:00',
                        fipsCode: '12003',
                        jurisdictionGeoId: 'JUGOTZ6b9SxS9QchBP',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 1879,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCGTHP4f4P3Qa27V',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Gilchrist',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOF8Kogcfr2m3QmT/courts',
                        createdDate: '2022-07-08T05:50:19+00:00',
                        fipsCode: '12041',
                        jurisdictionGeoId: 'JUGOF8Kogcfr2m3QmT',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 1878,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRChxk56mMsfxwLyN',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Union',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOFKs4sFDM2arRAE/courts',
                        createdDate: '2022-07-08T05:50:19+00:00',
                        fipsCode: '12125',
                        jurisdictionGeoId: 'JUGOFKs4sFDM2arRAE',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 1703,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCHbHsky3YoCu5oR',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Okaloosa',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOaRfaF47fXPyF7Q/courts',
                        createdDate: '2022-07-08T05:50:15+00:00',
                        fipsCode: '12091',
                        jurisdictionGeoId: 'JUGOaRfaF47fXPyF7Q',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 1703,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCVqWUHYAbxLtSaC',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Walton',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOKYBNx2jhFrHvRL/courts',
                        createdDate: '2022-07-08T05:50:15+00:00',
                        fipsCode: '12131',
                        jurisdictionGeoId: 'JUGOKYBNx2jhFrHvRL',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 1703,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCag5jXc2kL4VWho',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Santa Rosa',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOBqiokhmLxTaGxR/courts',
                        createdDate: '2022-07-08T05:50:16+00:00',
                        fipsCode: '12113',
                        jurisdictionGeoId: 'JUGOBqiokhmLxTaGxR',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 1664,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCSKWpvD2EcoofeX',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Steuben',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGO4TZxH5uTsH7RU9/courts',
                        createdDate: '2022-07-08T05:50:49+00:00',
                        fipsCode: '36101',
                        jurisdictionGeoId: 'JUGO4TZxH5uTsH7RU9',
                        object: 'JurisdictionGeo',
                        state: 'New York',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 1357,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRChewa4uJiSTPRVC',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Hernando',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOLVCAY49BwKLKXK/courts',
                        createdDate: '2022-07-08T05:50:17+00:00',
                        fipsCode: '12053',
                        jurisdictionGeoId: 'JUGOLVCAY49BwKLKXK',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 1357,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCeLHrLZbpFJmxDP',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Sumter',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOZG8oznZFfm2rEV/courts',
                        createdDate: '2022-07-08T05:50:17+00:00',
                        fipsCode: '12119',
                        jurisdictionGeoId: 'JUGOZG8oznZFfm2rEV',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 1357,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCFsWXyqamwk5jFe',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Marion',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOcLNqwte6YP6V9Y/courts',
                        createdDate: '2022-07-08T05:50:17+00:00',
                        fipsCode: '12083',
                        jurisdictionGeoId: 'JUGOcLNqwte6YP6V9Y',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 1357,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCJ6oVRGsFXodtgk',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Lake',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOB44DJsvFHbgo6B/courts',
                        createdDate: '2022-07-08T05:50:17+00:00',
                        fipsCode: '12069',
                        jurisdictionGeoId: 'JUGOB44DJsvFHbgo6B',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 1297,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCHP37PLmTkV2MyE',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Franklin',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOno8hz8pgjCHUZT/courts',
                        createdDate: '2022-07-08T05:50:47+00:00',
                        fipsCode: '36033',
                        jurisdictionGeoId: 'JUGOno8hz8pgjCHUZT',
                        object: 'JurisdictionGeo',
                        state: 'New York',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 1276,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC4wzfWU8JZagQU6',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Gulf',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOVekq4zT2fQaCHo/courts',
                        createdDate: '2022-07-08T05:50:22+00:00',
                        fipsCode: '12045',
                        jurisdictionGeoId: 'JUGOVekq4zT2fQaCHo',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 1275,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCM2uFU9ndygbERF',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Calhoun',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGO6HDBtWjbyLR6dh/courts',
                        createdDate: '2022-07-08T05:50:22+00:00',
                        fipsCode: '12013',
                        jurisdictionGeoId: 'JUGO6HDBtWjbyLR6dh',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 1275,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCmu63agnSfwvYuJ',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Holmes',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOhWxqtLXzuGwdUP/courts',
                        createdDate: '2022-07-08T05:50:22+00:00',
                        fipsCode: '12059',
                        jurisdictionGeoId: 'JUGOhWxqtLXzuGwdUP',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 1275,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCTZZXV2H4YUhrCf',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Washington',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOJHoaoieu4cYs6r/courts',
                        createdDate: '2022-07-08T05:50:22+00:00',
                        fipsCode: '12133',
                        jurisdictionGeoId: 'JUGOJHoaoieu4cYs6r',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 1275,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCfRq42LHt3Ttcxh',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Jackson',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOd9eHnbUKt8HHA2/courts',
                        createdDate: '2022-07-08T05:50:22+00:00',
                        fipsCode: '12063',
                        jurisdictionGeoId: 'JUGOd9eHnbUKt8HHA2',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 1267,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCgk44GdovovUmF7',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Martin',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOgq83LjPBpa3mkP/courts',
                        createdDate: '2022-07-08T05:50:23+00:00',
                        fipsCode: '12085',
                        jurisdictionGeoId: 'JUGOgq83LjPBpa3mkP',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 1250,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCgZjdnwxhRXPALE',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'St. Lucie',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGO2avaJVNhgMLqhG/courts',
                        createdDate: '2022-07-08T05:50:23+00:00',
                        fipsCode: '12111',
                        jurisdictionGeoId: 'JUGO2avaJVNhgMLqhG',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 1250,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCFmijXvHAxhaTkJ',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Okeechobee',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOKTVtChHGe24Ctr/courts',
                        createdDate: '2022-07-08T05:50:23+00:00',
                        fipsCode: '12093',
                        jurisdictionGeoId: 'JUGOKTVtChHGe24Ctr',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 1225,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCaTzETYNHTMJn99',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Clay',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOaTQDDyndvQFDtb/courts',
                        createdDate: '2022-07-08T05:50:17+00:00',
                        fipsCode: '12019',
                        jurisdictionGeoId: 'JUGOaTQDDyndvQFDtb',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 855,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCmsCWJLEFYFNHqa',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Cayuga',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOmC6Lq3rsgWQKjJ/courts',
                        createdDate: '2022-07-08T05:50:46+00:00',
                        fipsCode: '36011',
                        jurisdictionGeoId: 'JUGOmC6Lq3rsgWQKjJ',
                        object: 'JurisdictionGeo',
                        state: 'New York',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 688,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCBsJ6Xt7GSCe4M7',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Lewis',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOQGSeKmXJ6SYiyD/courts',
                        createdDate: '2022-07-08T05:50:47+00:00',
                        fipsCode: '36049',
                        jurisdictionGeoId: 'JUGOQGSeKmXJ6SYiyD',
                        object: 'JurisdictionGeo',
                        state: 'New York',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 647,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCV6KPEYL6nLTdiG',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Polk',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOaBfriJfdRvdyJa/courts',
                        createdDate: '2022-07-08T05:50:20+00:00',
                        fipsCode: '12105',
                        jurisdictionGeoId: 'JUGOaBfriJfdRvdyJa',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 647,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCQrTfHzEBs8nyGD',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Highlands',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGO2J2BEfCgTkpyH9/courts',
                        createdDate: '2022-07-08T05:50:20+00:00',
                        fipsCode: '12055',
                        jurisdictionGeoId: 'JUGO2J2BEfCgTkpyH9',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 647,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCGKok4GVL7vBQov',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Hardee',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOdqxjpfaCj42xft/courts',
                        createdDate: '2022-07-08T05:50:20+00:00',
                        fipsCode: '12049',
                        jurisdictionGeoId: 'JUGOdqxjpfaCj42xft',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 639,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCmm4EmvcyJvrT4L',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Richmond',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOdMnSauJw9jn4Yb/courts',
                        createdDate: '2022-07-08T05:50:40+00:00',
                        fipsCode: '36085',
                        jurisdictionGeoId: 'JUGOdMnSauJw9jn4Yb',
                        object: 'JurisdictionGeo',
                        state: 'New York',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 603,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCCUfvDqHG9c6V9m',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Putnam',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOk5RLyTxDpRRUoU/courts',
                        createdDate: '2022-07-08T05:50:18+00:00',
                        fipsCode: '12107',
                        jurisdictionGeoId: 'JUGOk5RLyTxDpRRUoU',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 603,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCSMkE39zwY8D3kr',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'St. Johns',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOFWMcLArTSUfVnw/courts',
                        createdDate: '2022-07-08T05:50:18+00:00',
                        fipsCode: '12109',
                        jurisdictionGeoId: 'JUGOFWMcLArTSUfVnw',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 425,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCAjB8XkoTp73Tix',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Dixie',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOPkXC7JpNsBD5Kv/courts',
                        createdDate: '2022-07-08T05:50:16+00:00',
                        fipsCode: '12029',
                        jurisdictionGeoId: 'JUGOPkXC7JpNsBD5Kv',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 416,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCcJz9QbYysVAyaZ',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Hamilton',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOfpgmebra8yJkai/courts',
                        createdDate: '2022-07-08T05:50:16+00:00',
                        fipsCode: '12047',
                        jurisdictionGeoId: 'JUGOfpgmebra8yJkai',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 416,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCMM83Rgo5Bi6cNs',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Columbia',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGO7t7YsNLbqTHym8/courts',
                        createdDate: '2022-07-08T05:50:16+00:00',
                        fipsCode: '12023',
                        jurisdictionGeoId: 'JUGO7t7YsNLbqTHym8',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 416,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCXko2k2riWCfvYG',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Madison',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOgda5vyFamf6Cfm/courts',
                        createdDate: '2022-07-08T05:50:17+00:00',
                        fipsCode: '12079',
                        jurisdictionGeoId: 'JUGOgda5vyFamf6Cfm',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 416,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCWonbtJSYevWJAi',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Lafayette',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOapLgRYjKSgQvaj/courts',
                        createdDate: '2022-07-08T05:50:17+00:00',
                        fipsCode: '12067',
                        jurisdictionGeoId: 'JUGOapLgRYjKSgQvaj',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 334,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCHpSgbWPXL63R8o',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Yates',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOi9FsBEvaa8JKRa/courts',
                        createdDate: '2022-07-08T05:50:50+00:00',
                        fipsCode: '36123',
                        jurisdictionGeoId: 'JUGOi9FsBEvaa8JKRa',
                        object: 'JurisdictionGeo',
                        state: 'New York',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 325,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCPCsabnsReYX4Et',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Liberty',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOipZvgbi2CCTpsZ/courts',
                        createdDate: '2022-07-08T05:50:16+00:00',
                        fipsCode: '12077',
                        jurisdictionGeoId: 'JUGOipZvgbi2CCTpsZ',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 324,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCDGiTqSRrqHdrBr',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Wakulla',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOXfdpsmqKwBvyB6/courts',
                        createdDate: '2022-07-08T05:50:16+00:00',
                        fipsCode: '12129',
                        jurisdictionGeoId: 'JUGOXfdpsmqKwBvyB6',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 324,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCdtpHXPhV7QvtKh',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Jefferson',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOnpoGuCVzDQFTDu/courts',
                        createdDate: '2022-07-08T05:50:16+00:00',
                        fipsCode: '12065',
                        jurisdictionGeoId: 'JUGOnpoGuCVzDQFTDu',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 324,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCcRzqTTpcpv46Fn',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Franklin',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOMVZeruxHjrVsTR/courts',
                        createdDate: '2022-07-08T05:50:16+00:00',
                        fipsCode: '12037',
                        jurisdictionGeoId: 'JUGOMVZeruxHjrVsTR',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 324,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCTvAXkbAHSbdRo3',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Leon',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGO5cZSE6RkCKp7QM/courts',
                        createdDate: '2022-07-08T05:50:16+00:00',
                        fipsCode: '12073',
                        jurisdictionGeoId: 'JUGO5cZSE6RkCKp7QM',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 250,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCZ8zkZnkpjzuvZx',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Lee',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOGWebLHM96GedjV/courts',
                        createdDate: '2022-07-08T05:50:24+00:00',
                        fipsCode: '12071',
                        jurisdictionGeoId: 'JUGOGWebLHM96GedjV',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 250,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCckafmaNBdY85tm',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Hendry',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOKk6uQ2QjUMANtX/courts',
                        createdDate: '2022-07-08T05:50:24+00:00',
                        fipsCode: '12051',
                        jurisdictionGeoId: 'JUGOKk6uQ2QjUMANtX',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 250,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCXJcMCKq9XYsGmT',
                      jurisdictionGeo: {
                        city: null,
                        country: 'United States of America',
                        county: 'Glades',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGOCHCk5tHHwgwhs6/courts',
                        createdDate: '2022-07-08T05:50:24+00:00',
                        fipsCode: '12043',
                        jurisdictionGeoId: 'JUGOCHCk5tHHwgwhs6',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                      object: 'CaseCountAnalyticsByJurisdictionGeo',
                    },
                  ],
                  totalCaseCount: 2805436,
                  totalJurisdictionGeoCount: 105,
                  totalPages: 2,
                },
              },
            },
            schema: resolver(toStandardSchemaV1(CaseCountAnalyticsByJurisdictionGeoResponseSchema)),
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
    summary: 'Case Count Analytics by Jurisdiction Geo.',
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
