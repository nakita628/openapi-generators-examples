import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CaseCountAnalyticsByNormPartyResponseSchema, ExceptionSchema } from '../components'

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

export const caseCountAnalyticsByNormPartyHandler = new Hono().get(
  '/caseCountAnalyticsByNormParty',
  describeRoute({
    description:
      'Returns Case Analytics by Party.\n## Terms and Connectors\n| Connector | Schema   | Description  | Example |\n| ------| ------| ------|------|\n| **AND** ||Find analytics containing all connected terms. The word AND does not have to be capitalized.|**courtId:"CORTV4vCEaKrhystBz" AND courtLocationId:"COLO6b82CkRqS846hx"**|\n| **IN()** || Allows you to specify multiple values, for a limit of up to 10.| **courtId IN ("CORTKQiA4LJuv54tEj","CORTV4vCEaKrhystBz")**|\n| **courtId** | Multiple Ids Allowed |Find Analytics for a particular Court Object. | **courtId:"CORTV4vCEaKrhystBz"** |\n| **courtSystemId** | Multiple Ids Allowed |Find Analytics for a particular Court System Object. | **courtSystemId:"COSYACHBdMewtaG5DY"** |\n| **courtTypeId** | Multiple Ids Allowed |Find Analytics for a particular Court Type Object. | **courtTypeId:"COTPm8jjc2PAydpFhq"** |\n| **courtLocationId** | Multiple Ids Allowed |Find Analytics for a particular Court Location Object. | **courtLocationId:"COLO6b82CkRqS846hx"** |\n| **caseTypeId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Object. | **caseTypeId:"CTYPATMYyaJekdgj2c"** |\n| **caseTypeGroupId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Group Object. | **caseTypeGroupId:"CTYG8gZ6hPRKhhYi4Y"** |\n| **areaOfLawId** | Multiple Ids Allowed |Find Analytics for a particular Area Of Law Object. | **areaOfLawId:"AOFL2UxEWfVmTPMyqf"** |\n| **caseClassId** | Multiple Ids Allowed |Find Analytics for a particular Case Class Category Object. | **caseClassId:"CSCLNjbKTN7Yfo2wdb"** |\n| **partyRoleId** | Multiple Ids Allowed |Find Analytics for a particular Party Type Object. | **partyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **partyRoleGroupId** | Multiple Ids Allowed |Find Analytics for a particular Party Type Group Object. | **partyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **attorneyPartyRoleId** | Multiple Ids Allowed |Find Analytics for a particular Attorney Party Type Object. | **attorneyPartyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **attorneyPartyRoleGroupId** | Multiple Ids Allowed |Find Analytics for a particular Attorney Party Type Group Object. | **attorneyPartyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **normAttorneyId** | Multiple Ids Allowed  |Find Analytics for a particular norm Attorney Object. | **normAttorneyId:"NATYfwmXwRHS279WPY"** |\n| **normLawFirmId** | Multiple Ids Allowed  |Find Analytics for a particular Norm LawFirm Object. | **normLawFirmId:"NORGrPmQyLdx9NGHcT"** |\n| **normPartyId** | Multiple Ids Allowed |Find Analytics for a particular Party Object. | **normPartyId:"NORGrPmQyLdx9NGHcT"** |\n| **normJudgeId** | Multiple Ids Allowed  |Find Analytics for a particular Judge Object. | **normJudgeId:"NJUDT7jCZyFNeLGpRq"** |\n| **caseFiledDate** | Single Allowed  |Find Analytics within a particular date range. | **caseFiledDate:[2018-05-08T00:00:00+00:00TO2019-05-08T00:00:00+00:00]** |\n| **JurisdictionGeo** | Multiple filters Allowed |Find Analytics within a particular Jurisdiction Geo. | **(JurisdictionGeo:(state:"California"))** |\n| **confidenceScore** | Single Allowed |Find Analytics for a given ConfidenceScore  | **confidenceScore>=0.5** |\n| **bestMatch** | Single Allowed |True if the normEntity has the highest Confidence Score of all possible normEntities | **bestMatch:true** |\n<br>\n## Example Query\nQuery to get case count grouped by norm party of all cases with case type id CTYPATMYyaJekdgj2c and filed between Jan 1st, 2017 to Nov 30th,2021<br>\nq=caseTypeId:"CTYPATMYyaJekdgj2c" AND caseFiledDate:[2017-01-01T00:00:00+00:00TO2021-11-30T00:00:00+00:00]\n',
    operationId: 'getCaseCountAnalyticsByNormParty',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              sampleAnalyticsQuery: {
                value: {
                  nextPageAPI:
                    'https://enterpriseapi.unicourt.com/caseCountAnalyticsByNormParty?pageNumber=2&q=caseTypeId%3A%22CTYPATMYyaJekdgj2c%22+AND+caseFiledDate%3A%5B2017-01-01T00%3A00%3A00%2B00%3A00TO2021-11-30T00%3A00%3A00%2B00%3A00%5D',
                  object: 'CaseCountAnalyticsByNormPartyResponse',
                  previousPageAPI: null,
                  results: [
                    {
                      caseCount: 135513,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCkPwkAFaPPRSFaH',
                      normPartyId: 'NORGjzurFTsVAN82PR',
                      normPartyName: 'PORTFOLIO RECOVERY ASSOCIATES, L.L.C.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 128860,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC6z7fiMJFTiVLuS',
                      normPartyId: 'NORGCJ2HBiSjcTuW3V',
                      normPartyName: 'PORTFOLIO ASSOCIATES, INC.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 128859,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCC4VkaxtX2Lwuzx',
                      normPartyId: 'NORGcBsSQNBiiLxqsV',
                      normPartyName: 'PORTFOLIO REALTY ASSOCIATES, L.P.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 102373,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCM4xKSJYkyDMoND',
                      normPartyId: 'NORGQFjdNb32YcU547',
                      normPartyName: 'MIDLAND FUNDING L.L.C.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 96542,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCXSpUBYGZFi6ekk',
                      normPartyId: 'NORGrPmQyLdx9NGHcT',
                      normPartyName: 'PORTFOLIO RECOVERY ASSOCIATES, L.L.C.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 95660,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC5fck5Rsvkfa7Fm',
                      normPartyId: 'NORGfe2EQTksGAKtwf',
                      normPartyName: 'PORTFOLIO RECOVERY GROUP L.L.C.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 95441,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCMp4hL7yBifW5GH',
                      normPartyId: 'NORGXX6jhQwzhVEuuv',
                      normPartyName: 'PORTFOLIO RECOVERY SERVICES INC.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 95441,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCVX3a8r23xVj8GT',
                      normPartyId: 'NORGybh4QVJRZxa8f6',
                      normPartyName: 'PORTFOLIO RECOVERY MANAGEMENT GROUP INC.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 91756,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCb4WcwRpvy6CkSv',
                      normPartyId: 'NORGdVzfQatfij3Gas',
                      normPartyName: 'PORTFOLIO RECOVERY ASSOCIATES L.L.C.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 91689,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCmQJ2vtf8p4SWyv',
                      normPartyId: 'NORGT9ofbDsKakpgm2',
                      normPartyName: 'PORTFOLIO RECOVERY GROUP, INC.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 91605,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCkpTRUqJNmyro92',
                      normPartyId: 'NORG327cRwWhthxjUA',
                      normPartyName: 'PORTFOLIO ASSOCIATES A/D, L.P.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 91605,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCoFUjQhtwKuSgQL',
                      normPartyId: 'NORGueQmSdRKnnGRxe',
                      normPartyName: 'PORTFOLIO ASSOCIATES, INCORPORATED',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 90108,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC4c9wBMdXazLcRy',
                      normPartyId: 'NORGDiJQPjeed2mtvx',
                      normPartyName: 'MIDLAND FUNDING L.L.C.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 81619,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCZD4JurtQjACjpe',
                      normPartyId: 'NORGtQk3WM49eAsaLA',
                      normPartyName: 'CAVALRY SPV I, L.L.C.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 81522,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCeRH6J39Dfd3h9o',
                      normPartyId: 'NORGZk3xP6aWE7MjYm',
                      normPartyName: 'THE CAVALRY, INC.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 81519,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCmAWq9JxQH5nZzR',
                      normPartyId: 'NORGhaBWjUZD8hGApz',
                      normPartyName: 'CAVALRY SPV II, L.L.C.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 81135,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC26nADCC5PGzLMs',
                      normPartyId: 'NORGwzq2n45B2N4AgH',
                      normPartyName: 'CAVALRY SPVIV, L.L.C.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 54227,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCXUuoT8JWezrVAA',
                      normPartyId: 'NORGtbZVREzjwmD9pR',
                      normPartyName: 'CAVALRY SPV I, L.L.C.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 49970,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCRenNjBe6FVybvH',
                      normPartyId: 'NORGAfXE3XPAhURpgg',
                      normPartyName: 'CAVALRY SPV II, L.L.C.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 41684,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCh9VY8yz8fxdwtq',
                      normPartyId: 'NORGXGSBxkZLZSyds4',
                      normPartyName: 'CONN APPLIANCES, INC.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 41532,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCbRbd7BCohqooUv',
                      normPartyId: 'NORG5vJS3987rhDquK',
                      normPartyName: 'CONN APPLIANCES CHARITABLE FOUNDATION, INC.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 41109,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCYGqHG2D8wVikBt',
                      normPartyId: 'NORGNkWAKfyZoHwFJN',
                      normPartyName: 'MIDLAND FUND MANAGEMENT A NEVADA LIMITED PARTNERSHIP',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 41083,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCiyX42Spiwz5UUR',
                      normPartyId: 'NORG3Kw7YUJXvGxHY4',
                      normPartyName: 'MIDLAND CREDIT CORPORATION',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 41083,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCenDnRkKQocCKPK',
                      normPartyId: 'NORG7VFV7k6KCziQqE',
                      normPartyName: 'MIDLAND CREDIT CORP.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 40978,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCazzDfHjpaVTnLz',
                      normPartyId: 'NORGyUwdPF7FFjfLxH',
                      normPartyName: 'MIDLAND MANAGEMENT, INC.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 40974,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCFB9vvSrvL3QXuJ',
                      normPartyId: 'NORGWTLg6zkwFKPLbu',
                      normPartyName: 'MIDLAND MANAGEMENT L.L.C.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 40973,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC7rPieqaFPpAU4d',
                      normPartyId: 'NORGEXqVKQu7YQgfoG',
                      normPartyName: 'MIDLAND BUSINESS MANAGEMENT, INC.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 40972,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCZCvKw6JvYkomVf',
                      normPartyId: 'NORGbKZ9BxMUAKSRVv',
                      normPartyName: 'MIDLANDS MANAGEMENT GROUP, INC.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 40947,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCnErwh6XWqkJXvK',
                      normPartyId: 'NORGu3ftfVmjf57MWu',
                      normPartyName: 'MIDLAND MANAGEMENT CORPORATION',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 40943,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC52QfricJtDm8Cn',
                      normPartyId: 'NORGAKE65cmTvpMp3s',
                      normPartyName: 'MIDLAND PACIFIC MANAGEMENT CORPORATION',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 39867,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC8hgZJPFp6XupDi',
                      normPartyId: 'NORG5eayRXqm6B3jdK',
                      normPartyName: 'PORTFOLIO RECOVERY, L.L.C.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 39867,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCNEuhJ38UtV6Mv6',
                      normPartyId: 'NORGbQVhtu2aF4ivuc',
                      normPartyName: 'PORTFOLIO RECOVERIES, INC.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 39867,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCkyrwkkhuwCSTE8',
                      normPartyId: 'NORGd6JARUenRxafyZ',
                      normPartyName: 'PORTFOLIO RECOVERY SERVICES, INC.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 39867,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRChVGAJ8kEbPyLAB',
                      normPartyId: 'NORGzoUCttSqhjjMzY',
                      normPartyName: 'PORTFOLIO RECOVERY L.L.C.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 36071,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCgqekBM4yb6E8sx',
                      normPartyId: 'NORGDNSZgTpdDuSxdB',
                      normPartyName: 'PORTFOLIO RECOVERY SOLUTIONS, L.L.C.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 35836,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCSAFaTGEVbnyEGJ',
                      normPartyId: 'NORGMZSznvVjGpUrn7',
                      normPartyName: 'CITIBANK SERVICE CORPORATION',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 35624,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCWdXmomd9wb2MNh',
                      normPartyId: 'NORGdwFfoLF6z2noav',
                      normPartyName: 'USA PROPERTY & CASUALTY INSURANCE COMPANY',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 33420,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCgw7GzZo37SD7Rx',
                      normPartyId: 'NORGKDdsXtktanDmiS',
                      normPartyName: 'PORTFOLIO SERVICE ASSOCIATES, INC.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 33420,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCFcvTmKCfyavMxZ',
                      normPartyId: 'NORGeB33otpypxapbm',
                      normPartyName: 'PORTFOLIO MANAGEMENT ASSOCIATES L.L.C.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 31645,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCb8VRtLGStANqAJ',
                      normPartyId: 'NORGvGCsFQBFWJU4hV',
                      normPartyName: 'UNITED PROPERTY & CASUALTY INSURANCE COMPANY',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 31435,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCLKjsnAKPg2o7Em',
                      normPartyId: 'NORGi4BCoPHA29x2mk',
                      normPartyName: 'PCA PROPERTY & CASUALTY INSURANCE COMPANY',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 31353,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCZxvY8ESgS3ciLb',
                      normPartyId: 'NORGx4N5MzqhEmhuFK',
                      normPartyName: 'OPORTUN, INC.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 31193,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCQBDpcgG67ZLnEZ',
                      normPartyId: 'NORGE3WXkwfpniE7df',
                      normPartyName: 'MIDLAND PROPERTY MANAGEMENT, INC.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 31193,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCjxYP5bYE4FBbZG',
                      normPartyId: 'NORGKH7HuSNuvyStu8',
                      normPartyName: 'MIDLAND PLATINUM MANAGEMENT, INC.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 31193,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRChk7TZPWCoiGBAX',
                      normPartyId: 'NORGKVnVGbepDGKc79',
                      normPartyName: 'MIDLAND TPS MANAGEMENT, INC.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 31193,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC3oYAhGqDPT2eGS',
                      normPartyId: 'NORGWKAazzK4BS3SM7',
                      normPartyName: 'MIDLAND POOL MANAGEMENT, INC.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 31193,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCbknw9xq8Yqioda',
                      normPartyId: 'NORGtxhUFsZqW2FSJQ',
                      normPartyName: 'MIDLAND HOTEL MANAGEMENT, INC.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 31193,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRChT7CJDhkNUVXiB',
                      normPartyId: 'NORGxz7dYvvASfviH7',
                      normPartyName: 'MIDLAND INVESTMENT MANAGEMENT INC.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 31040,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCEThUZ8qUVqVepW',
                      normPartyId: 'NORGCPfbUKcjZ6crR9',
                      normPartyName: 'CENTRAL PROPERTY AND CASUALTY INSURANCE COMPANY',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 29373,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCNG4WHMEUZCspSE',
                      normPartyId: 'NORGB7J6ctssnQN87k',
                      normPartyName: 'UNIVERSAL PROPERTY AND CASUALTY INSURANCE COMPANY',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 29373,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCh5cFCzCg3jerBa',
                      normPartyId: 'NORGUFkU3v5fKGp44J',
                      normPartyName: 'UNIVERSAL PROPERTY CASUALTY INSURANCE COMPANY',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 29354,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCezKoyqu7t7weJQ',
                      normPartyId: 'NORGrvVwM33eGzmESN',
                      normPartyName: 'SYNCHRONY BANK',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 29237,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCEFriFFSaEvrpoG',
                      normPartyId: 'NORGMBhNnENwkw2Ubs',
                      normPartyName: 'HERITAGE PROPERTY & CASUALTY INSURANCE COMPANY',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 28695,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCjGg29dpS56YZZr',
                      normPartyId: 'NORGYNB3AzmbkUGBen',
                      normPartyName: 'WELLS FARGO BANK, NATIONAL ASSOCIATION',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 26737,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCWqqNcva7WjyQou',
                      normPartyId: 'NORG55cGUj65YzVJGK',
                      normPartyName:
                        'CITIZENS PROPERTY INSURANCE INC.***NOT TO BE CONFUSED WITH WHICH IS THE GOVERNMENT AGENCY THAT PROVIDES PROPERTY INSURANCE.***',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 23697,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCCoMPsBhbznUk4K',
                      normPartyId: 'NORGzSg9ZXixSyfTRL',
                      normPartyName: 'JPMORGAN CHASE & CO.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 20378,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCLtBzCskLtktKay',
                      normPartyId: 'NORGgzFkko9cAAmuX9',
                      normPartyName: 'ONEMAIN FINANCIAL, INC.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 20224,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC2rDGJPyfpKnbEz',
                      normPartyId: 'NORGCVVh3RbErTkH3M',
                      normPartyName: 'PROGRESSIVE AMERICAN INSURANCECOMPANY',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 20196,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCWmtbBDQ5Vrsdmo',
                      normPartyId: 'NORGRjg8GYM396SS3p',
                      normPartyName: 'PROGRESSIVE EXPRESS INSURANCE COMPANY',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 20111,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCcARUTfT4TPT87V',
                      normPartyId: 'NORGVr2RkGP3L6nj6i',
                      normPartyName: 'PROGRESSIVE PROPERTY INSURANCE CORPORATION',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 20057,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC4BZKunj2ikHznJ',
                      normPartyId: 'NORG3PWWVXvi8nQYfE',
                      normPartyName: 'PROGRESSIVE SELECT INSURANCE COMPANY',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 20024,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC3Fzm3vEuoEGeeG',
                      normPartyId: 'NORGW6PzqtTKu5MpoR',
                      normPartyName: 'PROGRESSIVE TITLE INSURANCE CO.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 20024,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRChmywbMqjUoKC6C',
                      normPartyId: 'NORGjsoTLeuWqKqHav',
                      normPartyName: 'PROGRESSIVE CONSUMERS INSURANCE COMPANY',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 20008,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC8bmDB8TNfsKPeU',
                      normPartyId: 'NORGoRmYgaNLAwYDNE',
                      normPartyName: 'PROGRESSIVE BAYSIDE INSURANCE COMPANY',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 19580,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCe5Q3YauYx5fdrX',
                      normPartyId: 'NORGjMFWwq8nRtDeXx',
                      normPartyName: 'UNIFUND CCR, L.L.C.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 18588,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCKhpjgVqVnm7bMe',
                      normPartyId: 'NORG3JkrMoYbJ7EnPC',
                      normPartyName: 'CAVALRY, INC.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 18588,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCdGM7XpCX2hvxZ7',
                      normPartyId: 'NORGbYjeJ8hAAMe7xj',
                      normPartyName: 'CAVALRY SPC 1 LLC',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 18097,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCePgiHZQjXjrmjJ',
                      normPartyId: 'NORGKx3LbSkjyGEMDQ',
                      normPartyName: 'CAVALRY L.L.C.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 18097,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCFqXsNuaZ7yvxAe',
                      normPartyId: 'NORGYkFjU9TcpYRDhn',
                      normPartyName: 'CAVALRY, L.L.C.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 18012,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCN6UFjeYXeutQVu',
                      normPartyId: 'NORGY6WAJdGCjirs7r',
                      normPartyName: 'CAVALRY SPV IV, L.L.C.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 18008,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCoCfLTxvhatFjLS',
                      normPartyId: 'NORGUvmHXJzEg759XQ',
                      normPartyName: 'J.P. MORGAN CHASE NATIONAL CORPORATE SERVICES, INC.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 17695,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCKA2nkrpG2t33GR',
                      normPartyId: 'NORGizjEaW7bgjMDed',
                      normPartyName: 'MIDLAND PROPERTIES & MANAGEMENT COMPANY, INC.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 17690,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCSak3QSa238Apve',
                      normPartyId: 'NORG86wkvsxBS5seGG',
                      normPartyName: 'MIDLAND PROPERTY MANAGEMENT, INC.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 17690,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCRbNEidzwQNg4dJ',
                      normPartyId: 'NORGAtvcGeeRvjQsAd',
                      normPartyName: 'MIDLAND PROPERTY MANAGEMENT INC',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 17690,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCdMqzLySsuNwpgA',
                      normPartyId: 'NORGexLsAWK25JF2Sc',
                      normPartyName: 'MIDLAND MANAGEMENT INC.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 17631,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCTy9ivuCEzEmn2w',
                      normPartyId: 'NORGUrsJEJAnAFiGFJ',
                      normPartyName: 'UNIVERSAL CASUALTY INSURANCE COMPANY',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 17558,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCRJtNarKAaSo5gZ',
                      normPartyId: 'NORGPLJae7pZNQ92VW',
                      normPartyName:
                        'UNIVERSAL PROPERTY AND CASUALTY INSURANCE LEGAL COUNSEL OF FLORIDA, INC.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 17544,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCkzjxz2EBvoi5Ej',
                      normPartyId: 'NORGCvD6k4bkpKSxe3',
                      normPartyName: 'CAVALRY INC.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 17544,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCWZk2cEDsyLr5T2',
                      normPartyId: 'NORGJWPpNLekV7dKTm',
                      normPartyName: 'CAVALRY, L.L.C.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 17423,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCoSs3QhtwTbY46R',
                      normPartyId: 'NORG9eMY7PouXJJ3FP',
                      normPartyName: 'CAVALRY PROPERTIES I, L.P.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 16578,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCMC6aq4AdWEKaEx',
                      normPartyId: 'NORGkKvkz6TrRWeWW2',
                      normPartyName: 'BARCLAY DELAWARE BANK',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 16564,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCFoZLVoZpKyYV94',
                      normPartyId: 'NORGHMQjKHAbW8WZLc',
                      normPartyName: 'BARCLAYS BANK P.L.C.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 16548,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCikCLJeg55eCdKq',
                      normPartyId: 'NORGgc3dQfZmRMXs6w',
                      normPartyName: 'MIDLAND CREDIT CORPORATION',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 16203,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCQFyjZXH8dhrFCZ',
                      normPartyId: 'NORGqDDnEbVBYGmQYr',
                      normPartyName: 'VELOCITY INVESTMENT GROUP, INC.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 15985,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC9bk39uEUvvkgbE',
                      normPartyId: 'NORGTsZQ8yVC4Cgr83',
                      normPartyName: 'ONEMAIN FINANCIAL SERVICES, INC.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 15920,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCR5tcZ5aUDPRFgB',
                      normPartyId: 'NORGHSfScuKDcncQjU',
                      normPartyName: 'ONEMAIN FINANCIAL GROUP, L.L.C.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 15559,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCHdqRd7eXRPxkoP',
                      normPartyId: 'NORGE2iHVA2v8JhTMD',
                      normPartyName: 'JEFFERSON CAPITAL SYSTEMS',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 14712,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCLf5FNb6rQXoUrZ',
                      normPartyId: 'NORGmvQFK3inz9ZFC4',
                      normPartyName: 'JPMORGAN CHASE BANK, NATIONAL ASSOCIATION',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 14687,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCBeHY7UhQABNRpb',
                      normPartyId: 'NORGERs3rgNvCExTTP',
                      normPartyName: 'JPMORGAN CHASE CALIFORNIA CORPORATION',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 14687,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCAFbMv32C6wFyHi',
                      normPartyId: 'NORGFwuD7zFcKPtsMT',
                      normPartyName: 'JPMORGAN CHASE HOLDINGS L.L.C.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 14426,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC8nVPzbeNrwnhTB',
                      normPartyId: 'NORGoTDwGHCSvucFN7',
                      normPartyName: 'CITIBANK, N.A.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 14383,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCmCUcLKdzeLUAFg',
                      normPartyId: 'NORGqjfvxudNnZxQFk',
                      normPartyName: 'THE CITIBANK CLUB',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 14372,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCNYtTKiQBqdDga7',
                      normPartyId: 'NORGWwQGSp9g8dTN5R',
                      normPartyName: 'CITIBANK TEXAS N.A.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 12415,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCD9dmastSoZ438G',
                      normPartyId: 'NORG5fSGoxcpGhtxt7',
                      normPartyName: 'JEFFERSON CAPITAL CORP.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 11980,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC8yyh4QSUm2gMEa',
                      normPartyId: 'NORGCjagGumRZ35Mox',
                      normPartyName: 'VELOCITY INVESTMENT INC',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 11980,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC5tWHZcCeMg9Cpp',
                      normPartyId: 'NORGEhqxTxWMhPTVmK',
                      normPartyName: 'VELOCITY INVESTMENTS, L.L.C.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 11980,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCFS7LM7oQ5oqmVL',
                      normPartyId: 'NORGQqu4H9rmce4fWd',
                      normPartyName: 'VELOCITY INVESTMENTS, INC.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 11980,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCATBTWoRLVbDyuN',
                      normPartyId: 'NORGcFKXL6BWkBJAjz',
                      normPartyName: 'VELOCITY INVESTMENT, L.L.C.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 11967,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCCWbFEKFLRuhNAg',
                      normPartyId: 'NORG2qf53hjbDAwtn7',
                      normPartyName: 'VELOCITY INVESTMENT PROPERTIES L.L.C.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                    {
                      caseCount: 11967,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCndZ4fnjBNTRECw',
                      normPartyId: 'NORGGaxKkm9nkcixLV',
                      normPartyName: 'VELOCITY INVESTMENT PARTNERS, L.L.C.',
                      object: 'CaseCountAnalyticsByNormParty',
                    },
                  ],
                  totalCaseCount: 1604724,
                  totalNormPartyCount: 465586,
                  totalPages: 4656,
                },
              },
            },
            schema: resolver(toStandardSchemaV1(CaseCountAnalyticsByNormPartyResponseSchema)),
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
    summary: 'Case Count Analytics by Party.',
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
