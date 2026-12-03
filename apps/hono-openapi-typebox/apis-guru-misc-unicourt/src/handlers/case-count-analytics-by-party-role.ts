import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CaseCountAnalyticsByPartyRoleResponseSchema, ExceptionSchema } from '../components'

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

export const caseCountAnalyticsByPartyRoleHandler = new Hono().get(
  '/caseCountAnalyticsByPartyRole',
  describeRoute({
    description:
      'Returns Case Analytics by Party Type.\n## Terms and Connectors\n| Connector | Schema   | Description  | Example |\n| ------| ------| ------|------|\n| **AND** ||Find analytics containing all connected terms. The word AND does not have to be capitalized.|**courtId:"CORTV4vCEaKrhystBz" AND courtLocationId:"COLO6b82CkRqS846hx"**|\n| **IN()** || Allows you to specify multiple values, for a limit of up to 10.| **courtId IN ("CORTKQiA4LJuv54tEj","CORTV4vCEaKrhystBz")**|\n| **courtId** | Multiple Ids Allowed |Find Analytics for a particular Court Object. | **courtId:"CORTV4vCEaKrhystBz"** |\n| **courtSystemId** | Multiple Ids Allowed |Find Analytics for a particular Court System Object. | **courtSystemId:"COSYACHBdMewtaG5DY"** |\n| **courtTypeId** | Multiple Ids Allowed |Find Analytics for a particular Court Type Object. | **courtTypeId:"COTPm8jjc2PAydpFhq"** |\n| **courtLocationId** | Multiple Ids Allowed |Find Analytics for a particular Court Location Object. | **courtLocationId:"COLO6b82CkRqS846hx"** |\n| **caseTypeId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Object. | **caseTypeId:"CTYPATMYyaJekdgj2c"** |\n| **caseTypeGroupId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Group Object. | **caseTypeGroupId:"CTYG8gZ6hPRKhhYi4Y"** |\n| **areaOfLawId** | Multiple Ids Allowed |Find Analytics for a particular Area Of Law Object. | **areaOfLawId:"AOFL2UxEWfVmTPMyqf"** |\n| **caseClassId** | Multiple Ids Allowed |Find Analytics for a particular Case Class Category Object. | **caseClassId:"CSCLNjbKTN7Yfo2wdb"** |\n| **partyRoleId** | Multiple Ids Allowed |Find Analytics for a particular Party Type Object. | **partyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **partyRoleGroupId** | Multiple Ids Allowed |Find Analytics for a particular Party Type Group Object. | **partyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **attorneyPartyRoleId** | Multiple Ids Allowed |Find Analytics for a particular Attorney Party Type Object. | **attorneyPartyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **attorneyPartyRoleGroupId** | Multiple Ids Allowed |Find Analytics for a particular Attorney Party Type Group Object. | **attorneyPartyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **normPartyId** | Multiple Ids Allowed  |Find Analytics for a particular Party Object. | **normPartyId:"NORGrPmQyLdx9NGHcT"** |\n| **caseFiledDate** | Single Allowed  |Find Analytics within a particular date range. | **caseFiledDate:[2018-05-08T00:00:00+00:00TO2019-05-08T00:00:00+00:00]** |\n| **JurisdictionGeo** | Multiple filters Allowed |Find Analytics within a particular Jurisdiction Geo. | **(JurisdictionGeo:(state:"California"))** |\n| **confidenceScore** | Single Allowed |Find Analytics for a given ConfidenceScore  | **confidenceScore>=0.5** |\n| **bestMatch** | Single Allowed |True if the normEntity has the highest Confidence Score of all possible normEntities | **bestMatch:true** |\n<br>\n## Example Query\nQuery to get case count grouped by party role of all cases with case type id CTYPATMYyaJekdgj2c and filed between Jan 1st, 2017 to Nov 30th,2021<br>\nq=caseTypeId:"CTYPATMYyaJekdgj2c" AND caseFiledDate:[2017-01-01T00:00:00+00:00TO2021-11-30T00:00:00+00:00]\n',
    operationId: 'getCaseCountAnalyticsByPartyRole',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              sampleAnalyticsQuery: {
                value: {
                  nextPageAPI: null,
                  object: 'CaseCountAnalyticsByPartyRoleResponse',
                  previousPageAPI: null,
                  results: [
                    {
                      caseCount: 1420235,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRChAhzxhRWFzkT7U',
                      object: 'CaseCountAnalyticsByPartyRole',
                      partyRole: {
                        createdDate: '2022-05-27T00:50:33+00:00',
                        description: null,
                        name: 'Plaintiff',
                        object: 'PartyRole',
                        partyRoleGroup: 'Party Offensive',
                        partyRoleGroupId: 'PTYGBnjxbx6tKNfVEP',
                        partyRoleId: 'PTYRiP8nMgPxBsPc5i',
                      },
                    },
                    {
                      caseCount: 263270,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCfm6wQsfNyfq6Fj',
                      object: 'CaseCountAnalyticsByPartyRole',
                      partyRole: {
                        createdDate: '2022-05-27T00:50:33+00:00',
                        description: null,
                        name: 'Defendant',
                        object: 'PartyRole',
                        partyRoleGroup: 'Party Defensive',
                        partyRoleGroupId: 'PTYG73uQdgJdpA3ebc',
                        partyRoleId: 'PTYRKo8tkTBFvJdCQp',
                      },
                    },
                    {
                      caseCount: 37211,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCaB22cf7do9TEQM',
                      object: 'CaseCountAnalyticsByPartyRole',
                      partyRole: {
                        createdDate: '2022-05-27T00:50:33+00:00',
                        description: null,
                        name: 'Petitioner',
                        object: 'PartyRole',
                        partyRoleGroup: 'Party Offensive',
                        partyRoleGroupId: 'PTYGBnjxbx6tKNfVEP',
                        partyRoleId: 'PTYR9F4zbteyj7ehmi',
                      },
                    },
                    {
                      caseCount: 13324,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCTpTyqwiYbmq5wP',
                      object: 'CaseCountAnalyticsByPartyRole',
                      partyRole: {
                        createdDate: '2022-05-27T00:50:33+00:00',
                        description: null,
                        name: 'Respondent',
                        object: 'PartyRole',
                        partyRoleGroup: 'Party Defensive',
                        partyRoleGroupId: 'PTYG73uQdgJdpA3ebc',
                        partyRoleId: 'PTYR7HcEREuPGAf853',
                      },
                    },
                    {
                      caseCount: 10150,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCAi7jBZN8JbLf4H',
                      object: 'CaseCountAnalyticsByPartyRole',
                      partyRole: {
                        createdDate: '2022-05-27T00:50:33+00:00',
                        description: null,
                        name: 'Garnishee',
                        object: 'PartyRole',
                        partyRoleGroup: 'Participant',
                        partyRoleGroupId: 'PTYGZPUbQam7EQqkoN',
                        partyRoleId: 'PTYRajfhLwjuxpWEq8',
                      },
                    },
                    {
                      caseCount: 1993,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCKrwJVjkD5RHPYJ',
                      object: 'CaseCountAnalyticsByPartyRole',
                      partyRole: {
                        createdDate: '2022-05-27T00:50:33+00:00',
                        description: null,
                        name: 'Assignee',
                        object: 'PartyRole',
                        partyRoleGroup: 'Participant',
                        partyRoleGroupId: 'PTYGZPUbQam7EQqkoN',
                        partyRoleId: 'PTYRZnYB53sdKYzR9p',
                      },
                    },
                    {
                      caseCount: 1947,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCPVoLzMobMzNNdd',
                      object: 'CaseCountAnalyticsByPartyRole',
                      partyRole: {
                        createdDate: '2022-05-27T00:50:33+00:00',
                        description: null,
                        name: 'Assignor',
                        object: 'PartyRole',
                        partyRoleGroup: 'Participant',
                        partyRoleGroupId: 'PTYGZPUbQam7EQqkoN',
                        partyRoleId: 'PTYRGrEEpD5Rupw2mH',
                      },
                    },
                    {
                      caseCount: 1322,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC6Gm2DBfwoXBkaq',
                      object: 'CaseCountAnalyticsByPartyRole',
                      partyRole: {
                        createdDate: '2022-05-27T00:50:33+00:00',
                        description: null,
                        name: 'Garnishor',
                        object: 'PartyRole',
                        partyRoleGroup: 'Participant',
                        partyRoleGroupId: 'PTYGZPUbQam7EQqkoN',
                        partyRoleId: 'PTYRE5RnpcpKEjbPg6',
                      },
                    },
                    {
                      caseCount: 982,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCZS8eVuD6KPdTAb',
                      object: 'CaseCountAnalyticsByPartyRole',
                      partyRole: {
                        createdDate: '2022-05-27T00:50:33+00:00',
                        description: null,
                        name: 'Counter-Defendant',
                        object: 'PartyRole',
                        partyRoleGroup: 'Party Defensive',
                        partyRoleGroupId: 'PTYG73uQdgJdpA3ebc',
                        partyRoleId: 'PTYR5CTkuQ4ondXv3y',
                      },
                    },
                    {
                      caseCount: 886,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCay49Qn9sM9fopg',
                      object: 'CaseCountAnalyticsByPartyRole',
                      partyRole: {
                        createdDate: '2022-05-27T00:50:33+00:00',
                        description: null,
                        name: 'Counter-Plaintiff',
                        object: 'PartyRole',
                        partyRoleGroup: 'Party Offensive',
                        partyRoleGroupId: 'PTYGBnjxbx6tKNfVEP',
                        partyRoleId: 'PTYR3CXaUV8rQVPRap',
                      },
                    },
                    {
                      caseCount: 880,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCkbNRmscGJr4pKk',
                      object: 'CaseCountAnalyticsByPartyRole',
                      partyRole: {
                        createdDate: '2022-05-27T00:50:33+00:00',
                        description: null,
                        name: 'Cross-Defendant',
                        object: 'PartyRole',
                        partyRoleGroup: 'Party Defensive',
                        partyRoleGroupId: 'PTYG73uQdgJdpA3ebc',
                        partyRoleId: 'PTYRKcquhCMhBTc3Eu',
                      },
                    },
                    {
                      caseCount: 541,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCcUjSq3GLzHjkCa',
                      object: 'CaseCountAnalyticsByPartyRole',
                      partyRole: {
                        createdDate: '2022-05-27T00:50:33+00:00',
                        description: null,
                        name: 'Cross-Plaintiff',
                        object: 'PartyRole',
                        partyRoleGroup: 'Party Offensive',
                        partyRoleGroupId: 'PTYGBnjxbx6tKNfVEP',
                        partyRoleId: 'PTYRBpED2qUNFNfJ3x',
                      },
                    },
                    {
                      caseCount: 57,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCG4wJZMFK3pTTs6',
                      object: 'CaseCountAnalyticsByPartyRole',
                      partyRole: {
                        createdDate: '2022-05-27T00:50:33+00:00',
                        description: null,
                        name: 'Trustee',
                        object: 'PartyRole',
                        partyRoleGroup: 'Participant',
                        partyRoleGroupId: 'PTYGZPUbQam7EQqkoN',
                        partyRoleId: 'PTYR89HLCa5Ro6Enp5',
                      },
                    },
                    {
                      caseCount: 41,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCC5J5zwmQyRAiwF',
                      object: 'CaseCountAnalyticsByPartyRole',
                      partyRole: {
                        createdDate: '2022-05-27T00:50:33+00:00',
                        description: null,
                        name: 'Appellant',
                        object: 'PartyRole',
                        partyRoleGroup: 'Party Offensive',
                        partyRoleGroupId: 'PTYGBnjxbx6tKNfVEP',
                        partyRoleId: 'PTYR4EZAKv3KnbrpaU',
                      },
                    },
                    {
                      caseCount: 26,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCJRC3uf4GteVJfu',
                      object: 'CaseCountAnalyticsByPartyRole',
                      partyRole: {
                        createdDate: '2022-05-27T00:50:33+00:00',
                        description: null,
                        name: 'Appellee',
                        object: 'PartyRole',
                        partyRoleGroup: 'Party Defensive',
                        partyRoleGroupId: 'PTYG73uQdgJdpA3ebc',
                        partyRoleId: 'PTYRQ6arXySCzuoRF3',
                      },
                    },
                    {
                      caseCount: 19,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCkGkNKJsCc6Uu9G',
                      object: 'CaseCountAnalyticsByPartyRole',
                      partyRole: {
                        createdDate: '2022-05-27T00:50:33+00:00',
                        description: null,
                        name: 'Debtor',
                        object: 'PartyRole',
                        partyRoleGroup: 'Participant',
                        partyRoleGroupId: 'PTYGZPUbQam7EQqkoN',
                        partyRoleId: 'PTYRUmwhfc2gFHhbMu',
                      },
                    },
                    {
                      caseCount: 13,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRChxvqC2jfAoM5Hp',
                      object: 'CaseCountAnalyticsByPartyRole',
                      partyRole: {
                        createdDate: '2022-05-27T00:50:33+00:00',
                        description: null,
                        name: 'Cross-Complainant',
                        object: 'PartyRole',
                        partyRoleGroup: 'Party Offensive',
                        partyRoleGroupId: 'PTYGBnjxbx6tKNfVEP',
                        partyRoleId: 'PTYR5Y6KutcKMSiHS9',
                      },
                    },
                    {
                      caseCount: 9,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC9KXsuVQ4Z28ipX',
                      object: 'CaseCountAnalyticsByPartyRole',
                      partyRole: {
                        createdDate: '2022-05-27T00:50:33+00:00',
                        description: null,
                        name: 'Counter-Claimant',
                        object: 'PartyRole',
                        partyRoleGroup: 'Party Offensive',
                        partyRoleGroupId: 'PTYGBnjxbx6tKNfVEP',
                        partyRoleId: 'PTYRg98gwi5QRm34ok',
                      },
                    },
                    {
                      caseCount: 9,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCAqEmyhT9fTWV7Q',
                      object: 'CaseCountAnalyticsByPartyRole',
                      partyRole: {
                        createdDate: '2022-05-27T00:50:33+00:00',
                        description: null,
                        name: 'Intervenor',
                        object: 'PartyRole',
                        partyRoleGroup: 'Participant',
                        partyRoleGroupId: 'PTYGZPUbQam7EQqkoN',
                        partyRoleId: 'PTYREXqxsFXardDVFz',
                      },
                    },
                    {
                      caseCount: 7,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC8wqpxGQzKxQpGU',
                      object: 'CaseCountAnalyticsByPartyRole',
                      partyRole: {
                        createdDate: '2022-05-27T00:50:33+00:00',
                        description: null,
                        name: 'Claimant',
                        object: 'PartyRole',
                        partyRoleGroup: 'Party Offensive',
                        partyRoleGroupId: 'PTYGBnjxbx6tKNfVEP',
                        partyRoleId: 'PTYRcxPxkhdTMCX4Cj',
                      },
                    },
                    {
                      caseCount: 6,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCSpfGHZga6Ri6S2',
                      object: 'CaseCountAnalyticsByPartyRole',
                      partyRole: {
                        createdDate: '2022-05-27T00:50:33+00:00',
                        description: null,
                        name: 'Interpleader',
                        object: 'PartyRole',
                        partyRoleGroup: 'Participant',
                        partyRoleGroupId: 'PTYGZPUbQam7EQqkoN',
                        partyRoleId: 'PTYRCoNqH3eDkPufoQ',
                      },
                    },
                    {
                      caseCount: 6,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCespMB52us3Jzdg',
                      object: 'CaseCountAnalyticsByPartyRole',
                      partyRole: {
                        createdDate: '2022-05-27T00:50:33+00:00',
                        description: null,
                        name: 'Receiver',
                        object: 'PartyRole',
                        partyRoleGroup: 'Participant',
                        partyRoleGroupId: 'PTYGZPUbQam7EQqkoN',
                        partyRoleId: 'PTYRRYyebgSuxu28MQ',
                      },
                    },
                    {
                      caseCount: 5,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC2quXnEs6yoDNTJ',
                      object: 'CaseCountAnalyticsByPartyRole',
                      partyRole: {
                        createdDate: '2022-05-27T00:50:33+00:00',
                        description: null,
                        name: 'Decedent',
                        object: 'PartyRole',
                        partyRoleGroup: 'Participant',
                        partyRoleGroupId: 'PTYGZPUbQam7EQqkoN',
                        partyRoleId: 'PTYRDv9dMSiy3XDvA6',
                      },
                    },
                    {
                      caseCount: 2,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC6zTtRx8FamJsYk',
                      object: 'CaseCountAnalyticsByPartyRole',
                      partyRole: {
                        createdDate: '2022-05-27T00:50:33+00:00',
                        description: null,
                        name: 'Minor',
                        object: 'PartyRole',
                        partyRoleGroup: 'Participant',
                        partyRoleGroupId: 'PTYGZPUbQam7EQqkoN',
                        partyRoleId: 'PTYRBRNjAAboHZAHma',
                      },
                    },
                    {
                      caseCount: 1,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCj2DhkVcvDcNvG9',
                      object: 'CaseCountAnalyticsByPartyRole',
                      partyRole: {
                        createdDate: '2022-05-27T00:50:33+00:00',
                        description: null,
                        name: 'Estate',
                        object: 'PartyRole',
                        partyRoleGroup: 'Participant',
                        partyRoleGroupId: 'PTYGZPUbQam7EQqkoN',
                        partyRoleId: 'PTYREFXseZTqqaPGU6',
                      },
                    },
                    {
                      caseCount: 1,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCPCBa77rrStUW4W',
                      object: 'CaseCountAnalyticsByPartyRole',
                      partyRole: {
                        createdDate: '2022-05-27T00:50:33+00:00',
                        description: null,
                        name: 'Guardian Ad Litem',
                        object: 'PartyRole',
                        partyRoleGroup: 'Participant',
                        partyRoleGroupId: 'PTYGZPUbQam7EQqkoN',
                        partyRoleId: 'PTYRjNc9C4dqA3CBba',
                      },
                    },
                    {
                      caseCount: 1,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCGMo6ipJRBThtqL',
                      object: 'CaseCountAnalyticsByPartyRole',
                      partyRole: {
                        createdDate: '2022-05-27T00:50:33+00:00',
                        description: null,
                        name: 'Witness',
                        object: 'PartyRole',
                        partyRoleGroup: 'Participant',
                        partyRoleGroupId: 'PTYGZPUbQam7EQqkoN',
                        partyRoleId: 'PTYRWue7JireKFbgJA',
                      },
                    },
                  ],
                  totalCaseCount: 1601246,
                  totalPages: 1,
                  totalPartyRoleCount: 27,
                },
              },
            },
            schema: resolver(toStandardSchemaV1(CaseCountAnalyticsByPartyRoleResponseSchema)),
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
    summary: 'Case Count Analytics by Party Role.',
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
