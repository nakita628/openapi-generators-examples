import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CaseCountAnalyticsByCourtSystemResponseSchema, ExceptionSchema } from '../components'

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

export const caseCountAnalyticsByCourtSystemHandler = new Hono().get(
  '/caseCountAnalyticsByCourtSystem',
  describeRoute({
    description:
      'Get Case Count Analytics grouped by Court System.\n## Terms and Connectors\n| Connector | Schema   | Description  | Example |\n| ------| ------| ------|------|\n| **AND** ||Find analytics containing all connected terms. The word AND does not have to be capitalized.|**courtId:"CORTV4vCEaKrhystBz" AND courtLocationId:"COLO6b82CkRqS846hx"**|\n| **IN()** || Allows you to specify multiple values, for a limit of up to 10.| **courtId IN ("CORTKQiA4LJuv54tEj","CORTV4vCEaKrhystBz")**|\n| **courtId** | Multiple Ids Allowed |Find Analytics for a particular Court Object. | **courtId:"CORTV4vCEaKrhystBz"** |\n| **courtSystemId** | Multiple Ids Allowed |Find Analytics for a particular Court System Object. | **courtSystemId:"COSYACHBdMewtaG5DY"** |\n| **courtTypeId** | Multiple Ids Allowed |Find Analytics for a particular Court Type Object. | **courtTypeId:"COTPm8jjc2PAydpFhq"** |\n| **courtLocationId** | Multiple Ids Allowed |Find Analytics for a particular Court Location Object. | **courtLocationId:"COLO6b82CkRqS846hx"** |\n| **caseTypeId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Object. | **caseTypeId:"CTYPATMYyaJekdgj2c"** |\n| **caseTypeGroupId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Group Object. | **caseTypeGroupId:"CTYG8gZ6hPRKhhYi4Y"** |\n| **areaOfLawId** | Multiple Ids Allowed |Find Analytics for a particular Area Of Law Object. | **areaOfLawId:"AOFL2UxEWfVmTPMyqf"** |\n| **caseClassId** | Multiple Ids Allowed |Find Analytics for a particular Case Class Category Object. | **caseClassId:"CSCLNjbKTN7Yfo2wdb"** |\n| **partyRoleId** | Multiple Ids Allowed |Find Analytics for a particular Party Type Object. | **partyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **partyRoleGroupId** | Multiple Ids Allowed |Find Analytics for a particular Party Type Group Object. | **partyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **attorneyPartyRoleId** | Multiple Ids Allowed |Find Analytics for a particular Attorney Party Type Object. | **attorneyPartyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **attorneyPartyRoleGroupId** | Multiple Ids Allowed |Find Analytics for a particular Attorney Party Type Group Object. | **attorneyPartyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **normAttorneyId** | Multiple Ids Allowed  |Find Analytics for a particular norm Attorney Object. | **normAttorneyId:"NATYfwmXwRHS279WPY"** |\n| **normPartyId** | Multiple Ids Allowed |Find Analytics for a particular Party Object. | **normPartyId:"NORGrPmQyLdx9NGHcT"** |\n| **normLawFirmId** | Multiple Ids Allowed |Find Analytics for a particular Norm LawFirm Object. | **normLawFirmId:"NORGrPmQyLdx9NGHcT"** |\n| **normJudgeId** | Multiple Ids Allowed |Find Analytics for a particular Judge Object. | **normJudgeId:"NJUDT7jCZyFNeLGpRq"** |\n| **caseFiledDate** | Single Allowed  |Find Analytics within a particular date range. | **caseFiledDate:[2018-05-08T00:00:00+00:00TO2019-05-08T00:00:00+00:00]** |\n| **JurisdictionGeo** | Multiple filters Allowed  |Find Analytics within a particular Jurisdiction Geo. | **(JurisdictionGeo:(state:"California"))** |\n| **confidenceScore** | Single Allowed |Find Analytics for a given ConfidenceScore  | **confidenceScore>=0.5** |\n| **bestMatch** | Single Allowed |True if the normEntity has the highest Confidence Score of all possible normEntities | **bestMatch:true** |\n<br>\n## Example Query\nQuery to get case count grouped by court system of all cases with case type id CTYPATMYyaJekdgj2c and filed between Jan 1st, 2017 to Nov 30th,2021<br>\nq=caseTypeId:"CTYPATMYyaJekdgj2c" AND caseFiledDate:[2017-01-01T00:00:00+00:00TO2021-11-30T00:00:00+00:00]\n',
    operationId: 'getCaseCountAnalyticsByCourtSystem',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              sampleAnalyticsQuery: {
                value: {
                  nextPageAPI: null,
                  object: 'CaseCountAnalyticsByCourtSystemResponse',
                  previousPageAPI: null,
                  results: [
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 1035954,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC5TTz96SQSLttvp',
                      courtSystem: {
                        courtSystemId: 'COSYACHBdMewtaG5DY',
                        courtType: 'State',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:04+00:00',
                        name: 'California Superior Courts',
                        object: 'CourtSystem',
                      },
                      object: 'CaseCountAnalyticsByCourtSystem',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 485001,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC9hkdr3azEW7QPz',
                      courtSystem: {
                        courtSystemId: 'COSY4vuCtGQeAmdDdN',
                        courtType: 'State',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:24+00:00',
                        name: 'Florida County Courts',
                        object: 'CourtSystem',
                      },
                      object: 'CaseCountAnalyticsByCourtSystem',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 480030,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCE8nhVSZMEkSma4',
                      courtSystem: {
                        courtSystemId: 'COSY53DJ9jCL9U4iUt',
                        courtType: 'State',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:00+00:00',
                        name: 'Texas Justice of the Peace Courts',
                        object: 'CourtSystem',
                      },
                      object: 'CaseCountAnalyticsByCourtSystem',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 152205,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCdxrASEzhB5uoYw',
                      courtSystem: {
                        courtSystemId: 'COSYGzMRVkZDPLotfw',
                        courtType: 'State',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:46+00:00',
                        name: 'New York Supreme Courts',
                        object: 'CourtSystem',
                      },
                      object: 'CaseCountAnalyticsByCourtSystem',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 75448,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCGVyrpdPbMfoym3',
                      courtSystem: {
                        courtSystemId: 'COSY4BQSK7HBZc2ymW',
                        courtType: 'State',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:51:58+00:00',
                        name: 'Texas County Courts',
                        object: 'CourtSystem',
                      },
                      object: 'CaseCountAnalyticsByCourtSystem',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 72256,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC8RT4uQBfXtv8Ao',
                      courtSystem: {
                        courtSystemId: 'COSYXjbiiAha8b6qW9',
                        courtType: 'State',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:52:00+00:00',
                        name: 'Texas District Courts',
                        object: 'CourtSystem',
                      },
                      object: 'CaseCountAnalyticsByCourtSystem',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 17882,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCezuQWFQUvkogvc',
                      courtSystem: {
                        courtSystemId: 'COSYJsiQhCtkP6fm8m',
                        courtType: 'State',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-07-08T05:50:15+00:00',
                        name: 'Florida Circuit Courts',
                        object: 'CourtSystem',
                      },
                      object: 'CaseCountAnalyticsByCourtSystem',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 1918,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCH2Hzfh4vXqN8UR',
                      courtSystem: {
                        courtSystemId: 'COSY8rpkvJ4kMi4ZYD',
                        courtType: 'Federal',
                        courtTypeId: 'COTPLurdwRD5jyKSYb',
                        createdDate: '2022-07-08T05:49:48+00:00',
                        name: 'U.S. District Courts',
                        object: 'CourtSystem',
                      },
                      object: 'CaseCountAnalyticsByCourtSystem',
                    },
                    {
                      Geo: { latitude: null, longitude: null },
                      caseCount: 173,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCjZYzK8Fv9QLvKL',
                      courtSystem: {
                        courtSystemId: 'COSYKbTM5W3zTCNN6j',
                        courtType: 'Federal',
                        courtTypeId: 'COTPLurdwRD5jyKSYb',
                        createdDate: '2022-07-08T05:49:48+00:00',
                        name: 'U.S. Courts of Appeals',
                        object: 'CourtSystem',
                      },
                      object: 'CaseCountAnalyticsByCourtSystem',
                    },
                  ],
                  totalCaseCount: 2320867,
                  totalCourtSystemCount: 9,
                  totalPages: 1,
                },
              },
            },
            schema: resolver(toStandardSchemaV1(CaseCountAnalyticsByCourtSystemResponseSchema)),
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
    summary: 'Case Count Analytics by Court System.',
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
