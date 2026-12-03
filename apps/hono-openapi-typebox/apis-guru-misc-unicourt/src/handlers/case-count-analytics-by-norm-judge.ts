import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CaseCountAnalyticsByNormJudgeResponseSchema, ExceptionSchema } from '../components'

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

export const caseCountAnalyticsByNormJudgeHandler = new Hono().get(
  '/caseCountAnalyticsByNormJudge',
  describeRoute({
    description:
      'Returns Case Analytics by Judge.\n## Terms and Connectors\n| Connector | Schema   | Description  | Example |\n| ------| ------| ------|------|\n| **AND** ||Find analytics containing all connected terms. The word AND does not have to be capitalized.|**courtId:"CORTV4vCEaKrhystBz" AND courtLocationId:"COLO6b82CkRqS846hx"**|\n| **IN()** || Allows you to specify multiple values, for a limit of up to 10.| **courtId IN ("CORTKQiA4LJuv54tEj","CORTV4vCEaKrhystBz")**|\n| **courtId** | Multiple Ids Allowed |Find Analytics for a particular Court Object. | **courtId:"CORTV4vCEaKrhystBz"** |\n| **courtSystemId** | Multiple Ids Allowed |Find Analytics for a particular Court System Object. | **courtSystemId:"COSYACHBdMewtaG5DY"** |\n| **courtTypeId** | Multiple Ids Allowed |Find Analytics for a particular Court Type Object. | **courtTypeId:"COTPm8jjc2PAydpFhq"** |\n| **courtLocationId** | Multiple Ids Allowed |Find Analytics for a particular Court Location Object. | **courtLocationId:"COLO6b82CkRqS846hx"** |\n| **caseTypeId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Object. | **caseTypeId:"CTYPATMYyaJekdgj2c"** |\n| **caseTypeGroupId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Group Object. | **caseTypeGroupId:"CTYG8gZ6hPRKhhYi4Y"** |\n| **areaOfLawId** | Multiple Ids Allowed |Find Analytics for a particular Area Of Law Object. | **areaOfLawId:"AOFL2UxEWfVmTPMyqf"** |\n| **caseClassId** | Multiple Ids Allowed |Find Analytics for a particular Case Class Category Object. | **caseClassId:"CSCLNjbKTN7Yfo2wdb"** |\n| **normAttorneyId** | Multiple Ids Allowed |Find Analytics for a particular norm Attorney Object. | **normAttorneyId:"NATYfwmXwRHS279WPY"** |\n| **normPartyId** | Multiple Ids Allowed  |Find Analytics for a particular Party Object. | **normPartyId:"NORGrPmQyLdx9NGHcT"** |\n| **normLawFirmId** | Multiple Ids Allowed  |Find Analytics for a particular Norm LawFirm Object. | **normLawFirmId:"NORGrPmQyLdx9NGHcT"** |\n| **normJudgeId** | Multiple Ids Allowed  |Find Analytics for a particular Judge Object. | **normJudgeId:"NJUDT7jCZyFNeLGpRq"** |\n| **caseFiledDate** | Single Allowed  |Find Analytics within a particular date range. | **caseFiledDate:[2018-05-08T00:00:00+00:00TO2019-05-08T00:00:00+00:00]** |\n| **JurisdictionGeo** | Multiple filters Allowed |Find Analytics within a particular Jurisdiction Geo. | **(JurisdictionGeo:(state:"California"))** |\n| **confidenceScore** | Single Allowed |Find Analytics for a given ConfidenceScore  | **confidenceScore>=0.5** |\n| **bestMatch** | Single Allowed |True if the normEntity has the highest Confidence Score of all possible normEntities | **bestMatch:true** |\n<br>\n## Example Query\nQuery to get case count grouped by norm judge of all cases with case type id CTYPATMYyaJekdgj2c and filed between Jan 1st, 2017 to Nov 30th,2021<br>\nq=caseTypeId:"CTYPATMYyaJekdgj2c" AND caseFiledDate:[2017-01-01T00:00:00+00:00TO2021-11-30T00:00:00+00:00]\n',
    operationId: 'getCaseCountAnalyticsByNormJudge',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              sampleAnalyticsQuery: {
                value: {
                  nextPageAPI:
                    'https://enterpriseapi.unicourt.com/caseCountAnalyticsByNormJudge?pageNumber=2&q=caseTypeId%3A%22CTYPATMYyaJekdgj2c%22+AND+caseFiledDate%3A%5B2017-01-01T00%3A00%3A00%2B00%3A00TO2021-11-30T00%3A00%3A00%2B00%3A00%5D',
                  object: 'CaseCountAnalyticsByNormJudgeResponse',
                  previousPageAPI: null,
                  results: [
                    {
                      caseCount: 67529,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCMitMZ4iR8gA2fA',
                      normJudgeId: 'NJUDT7jCZyFNeLGpRq',
                      normJudgeName: 'ANN H. PARK',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 51347,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCmVLVVkqSAgj8WW',
                      normJudgeId: 'NJUD3SNsKALeLqwE2z',
                      normJudgeName: 'FREIXES GRACIELA L',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 51347,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC9YZ23JACGfKUZZ',
                      normJudgeId: 'NJUDsFYNsR9gVcHM2y',
                      normJudgeName: 'FREIXES GRACIELA F',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 44967,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCZweWmCsLekPyrU',
                      normJudgeId: 'NJUDk7HwoQsnzsFM6b',
                      normJudgeName: 'RANDY RHODES',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 32052,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCBaLYDEi7vvzC3m',
                      normJudgeId: 'NJUDEoqEtC3kQRbCGk',
                      normJudgeName: 'ROBERT J. SCHUIT',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 28775,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCWFWdgVPo4QmVXg',
                      normJudgeId: 'NJUDbhvsJtLXNLDKGm',
                      normJudgeName: 'LONG THOMAS B',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 28722,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCKpocHYphbCyDy2',
                      normJudgeId: 'NJUDs6tspKwTsH4PEU',
                      normJudgeName: 'LONG THOMAS D',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 19600,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCbSuhDAECTggpsD',
                      normJudgeId: 'NJUD7nKAbDpQX3DbST',
                      normJudgeName: 'JAMES J. DEKLEVA',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 19600,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCEDAZNGPoHzb8Mr',
                      normJudgeId: 'NJUDnmimLsi5CdKyEM',
                      normJudgeName: 'JAMES DEKLEVA',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 17963,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCbC9caKuCovuRvH',
                      normJudgeId: 'NJUDKi8xxZGXJTUrCc',
                      normJudgeName: 'KIM ANDREW K',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 17963,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCNSDSLURcfp7B24',
                      normJudgeId: 'NJUDfqA3MfAhi4fpEN',
                      normJudgeName: 'KIM ANDREW C',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 17883,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCU3HwwyDEPWrFJh',
                      normJudgeId: 'NJUD2D4vroFzHnNjFA',
                      normJudgeName: 'JAY ROBINSON',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 16980,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC9PBF36X8Vc3RPd',
                      normJudgeId: 'NJUDg3KR8ntrzVYrAx',
                      normJudgeName: 'DAVID A. WILLIAMS',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 14121,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCZQjRejkd5YNhik',
                      normJudgeId: 'NJUDXHTMddtGr9zmmj',
                      normJudgeName: 'RALPH D. SWEARINGIN JR.',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 14121,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCMndrLLVChwPmH2',
                      normJudgeId: 'NJUDyKDK4zxCcdKKnn',
                      normJudgeName: 'RALPH SWEARINGIN',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 13448,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCaiGffLcojHBGUC',
                      normJudgeId: 'NJUDHhtwrg7gUaYrza',
                      normJudgeName: 'GEORGE A. BARNSTONE',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 10729,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCFbq8mK2mRPKFwQ',
                      normJudgeId: 'NJUD9JuJUQHXvSauwq',
                      normJudgeName: 'ROBERT RAMIREZ',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 10729,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCmEdF9wt3DMBFx9',
                      normJudgeId: 'NJUDyUNwTtf93RVAEe',
                      normJudgeName: 'RAMIREZ ROBERT',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 10634,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC6CJ6PFV9ufpcKG',
                      normJudgeId: 'NJUD5GSHKxKfkoJqdg',
                      normJudgeName: 'MARK E. CULLERS',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 10430,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCQtkBLLdFLV8ipU',
                      normJudgeId: 'NJUDef6dFCuDCRAwWy',
                      normJudgeName: 'SCOTT HERIN',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 10430,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC2u9GcHo3uPK9fA',
                      normJudgeId: 'NJUDneq3sFudxKqPfv',
                      normJudgeName: 'HERIN SCOTT R',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 10159,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCgK8stLSv6YUuoJ',
                      normJudgeId: 'NJUDXJzeHb6LGcka99',
                      normJudgeName: 'LASHAWN A. WILLIAMS',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 10129,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRChwzLoFrtpbGdh3',
                      normJudgeId: 'NJUD3vEnjHy9BzCQXC',
                      normJudgeName: 'HARMON CHRISTOPHER B',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 10129,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCNGynPyD7ZTCcRh',
                      normJudgeId: 'NJUDkBFzr3y4N7wCjS',
                      normJudgeName: 'CHRISTOPHER HARMON',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 10038,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCGDfMDCtvwXfdEb',
                      normJudgeId: 'NJUDtCo7S7xC5yWqDf',
                      normJudgeName: 'JIM F. KOVACH',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 9922,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC6R6rVQqpHh7gS8',
                      normJudgeId: 'NJUDQxKWBDHXso4KrD',
                      normJudgeName: 'LESLEY BRIONES',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 9768,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCVPpoBDr5hrBbKU',
                      normJudgeId: 'NJUD2cXnuFz3c7o4bi',
                      normJudgeName: 'VALERIE SALKIN',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 8737,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC3XQypCGX3Pf85A',
                      normJudgeId: 'NJUDBc3sFcMP9Wsp9v',
                      normJudgeName: 'CHRISTOPHER GREGORY',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 8737,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCed546c9cvjMFqm',
                      normJudgeId: 'NJUDepQ8XpgTKL4ZwL',
                      normJudgeName: 'GREGORY CHRISTOPHER',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 8665,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCRoGmQXPcqabJaC',
                      normJudgeId: 'NJUDWLGgUDNhnNHTyF',
                      normJudgeName: 'CHUCK RUCKEL',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 8576,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCo3wVwcHbdAeBCH',
                      normJudgeId: 'NJUDGgtcVvLsuCRjJH',
                      normJudgeName: 'PAUL MICHAEL RALEEH',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 8576,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCQjy2CPhfX6E2as',
                      normJudgeId: 'NJUDyqT8eZ8hkB2Skp',
                      normJudgeName: 'PAUL RALEEH',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 8365,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCD6rfdCvsrqggQk',
                      normJudgeId: 'NJUDeJ2zqc6UidMoDN',
                      normJudgeName: 'JASON M. CHARBONNET',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 8365,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC9rDZnYvRTBrDgE',
                      normJudgeId: 'NJUDhzjEV8P6DyHHWg',
                      normJudgeName: 'JASON CHARBONNET',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 7960,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCLRimftBM9hMoiu',
                      normJudgeId: 'NJUDCmkYzR2wJ5qJjQ',
                      normJudgeName: 'KENNETH SANDERS',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 7960,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC2GSJBdwELnsu9T',
                      normJudgeId: 'NJUDHYqK3CpTJ8CDDP',
                      normJudgeName: 'KENNETH D. SANDERS',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 7892,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC6VirTy5qXN9GS7',
                      normJudgeId: 'NJUDbxMLh8FWzKGo86',
                      normJudgeName: 'MARY TOM CURNUTT',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 7892,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCCdJ2ufRJjQGiH8',
                      normJudgeId: 'NJUDn2BL9gxhtBJNFF',
                      normJudgeName: 'CURNUTT MARY TOM',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 7402,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCLTf5faUVpYhdCP',
                      normJudgeId: 'NJUDc849baaSiZ2hiK',
                      normJudgeName: 'EMMET F. FERGUSON III',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 7373,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCTUpmi2FTWnTDwJ',
                      normJudgeId: 'NJUDhDfztue9wqKZLC',
                      normJudgeName: 'JOHN A. MORAN',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 7345,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCTqRZTTtoZ7DSih',
                      normJudgeId: 'NJUDtaeofJCNpcL9sQ',
                      normJudgeName: 'JAMES A. RUTH',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 7342,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCUrnCiKS3AJkf99',
                      normJudgeId: 'NJUDj7fEGCX7RPxpAJ',
                      normJudgeName: 'MOSE FLOYD',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 7334,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCnedHZRw9FsMrh4',
                      normJudgeId: 'NJUDsTRrxVos6HMXzR',
                      normJudgeName: 'DAWN KUHLMEY HUDSON',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 7332,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCW2jmJ6g3GDWGBu',
                      normJudgeId: 'NJUD9aV36vaNdUqThX',
                      normJudgeName: 'SCOTT MITCHELL',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 7320,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC4wSJ8QW9SCn8rs',
                      normJudgeId: 'NJUDMKqcDxNtxp82zb',
                      normJudgeName: 'KOLAKOWSKI VICTORIA',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 7320,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCWiEup98t2xPn2n',
                      normJudgeId: 'NJUDUTxrfv5mtS8LDS',
                      normJudgeName: 'VICTORIA KOLAKOWSKI',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 7301,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCZmFxQPyeTZ4Yaa',
                      normJudgeId: 'NJUDhLkR6AVv4RJNbP',
                      normJudgeName: 'MICHELLE KALIL',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 7225,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCTKH9FmW4u5HfMi',
                      normJudgeId: 'NJUDykJq5cmDsKg3p8',
                      normJudgeName: 'ROBERTO A. ARIAS',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 7197,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCeYByNSCpKeMJmU',
                      normJudgeId: 'NJUDYhs2jPiEShBFSN',
                      normJudgeName: 'RONALD P. HIGBEE',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 7004,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC7A7eeNBh4cxoH4',
                      normJudgeId: 'NJUDZrKfb9AjhJyLFn',
                      normJudgeName: 'GARY P. FLOWER',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 6841,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCPaZs6j6GTK9iJf',
                      normJudgeId: 'NJUDpXeNdTRZkaf6X6',
                      normJudgeName: 'ELENI DERKE',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 6570,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC89uRtgTChudfNP',
                      normJudgeId: 'NJUDGBXamVbBSSgZNy',
                      normJudgeName: 'STEPHEN E. BENSON',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 6570,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCjPqwLAttYa5fR7',
                      normJudgeId: 'NJUDpNgoQk8LTBGMfd',
                      normJudgeName: 'STEPHEN E BENSON',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 6500,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC5uEYWj4wmCe9xr',
                      normJudgeId: 'NJUDsnUHLUMQVJGotC',
                      normJudgeName: 'MARIE WOOD',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 6421,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCmXK9kRDoNF4y7n',
                      normJudgeId: 'NJUDm9vkDMWAVHBMUN',
                      normJudgeName: 'HOLLAND JOE',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 6421,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC6aXFFFAk2eGCyW',
                      normJudgeId: 'NJUDr8zVKAP7UTvrzF',
                      normJudgeName: 'JOE HOLLAND',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 6210,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCfbeFyPfHsURUEG',
                      normJudgeId: 'NJUDYBaGnPbZnopjXq',
                      normJudgeName: 'FREDERIC M. SCHOTT',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 6125,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCEwgMXgxguioMxh',
                      normJudgeId: 'NJUD9iUABvaG8hvAAK',
                      normJudgeName: 'JAMES R. DEPIAZZA',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 6125,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCc8S7bpCy6rNfST',
                      normJudgeId: 'NJUDMccvs2nqjL4fur',
                      normJudgeName: 'DEPIAZZA JAMES R',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 5827,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCSiKTv3qXmTjh2r',
                      normJudgeId: 'NJUDe6BuEBzbzjnZGi',
                      normJudgeName: 'BARBARA A. KRONLUND',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 5827,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCjQBXuvz8cRw2rW',
                      normJudgeId: 'NJUDgiMCiiZupirf8c',
                      normJudgeName: 'BARBARA KRONLUND',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 5694,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCc27SgkYoWCkGXS',
                      normJudgeId: 'NJUDBoHbJUhHTKdWPR',
                      normJudgeName: 'SAMUEL DALESANDRO JR.',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 5424,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC2DGnvnbdMjvNUL',
                      normJudgeId: 'NJUDnrnNM69g23Wkgk',
                      normJudgeName: 'MICHAEL BATEH',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 5418,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCKWdDucRRG4htsQ',
                      normJudgeId: 'NJUD5uajnjJ9ALoAAQ',
                      normJudgeName: 'JERRY G. SHAFFER',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 5418,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCmCTWHd2ogNbyQL',
                      normJudgeId: 'NJUDvZ93sVPLKbkjUd',
                      normJudgeName: 'JERRY SHAFFER',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 5401,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCn6MtaLT9gXJHFz',
                      normJudgeId: 'NJUDPZFLHr6GF4v3Cs',
                      normJudgeName: 'BRAND JEFFREY',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 5401,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCjzoUesY3VxgGNw',
                      normJudgeId: 'NJUDovzyUjhvMQ6wB9',
                      normJudgeName: 'JEFFREY BRAND',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 5367,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCJioyR3UvUefvVT',
                      normJudgeId: 'NJUDN82gPABh4X9vSm',
                      normJudgeName: 'KIMBERLY A. SADLER',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 5263,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCStKKkUxxgvZp75',
                      normJudgeId: 'NJUDgwTocfc9fHo9JW',
                      normJudgeName: 'ROBERT T. PEARSON',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 5263,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCM2mxoKmC3pbwXH',
                      normJudgeId: 'NJUDmTmsdDV5cKMmz6',
                      normJudgeName: 'ROBERT PEARSON',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 5144,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRChbLDzmBRL5F2D7',
                      normJudgeId: 'NJUD27h9eiQYLjrcR4',
                      normJudgeName: 'MOSBARGER TAMARA L',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 5144,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCg8VKcmUwCx2iwV',
                      normJudgeId: 'NJUDBCUNVtEFPfnVq6',
                      normJudgeName: 'TAMARA L. MOSBARGER',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 5134,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCLmGyzo8Mz8HrrS',
                      normJudgeId: 'NJUD26fS5HHwwKk6ps',
                      normJudgeName: 'CARTER P. HOLLY',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 5134,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCJgKMkJaV55mxKz',
                      normJudgeId: 'NJUDegBjHBEXzFXfjp',
                      normJudgeName: 'CARTER HOLLY',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 5079,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCfak4Wja3hVvEEu',
                      normJudgeId: 'NJUDzVxu7HTcYHRiqh',
                      normJudgeName: 'MIKE OGLESBY',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 5075,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC5Jhn8viJejWtsT',
                      normJudgeId: 'NJUDzh3mvYaBK7i3g4',
                      normJudgeName: 'DAVID FOSTER',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 5034,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCZXdoHrjKaqBiFt',
                      normJudgeId: 'NJUDDSnrCKKjCPPiCN',
                      normJudgeName: 'JOHN DEVINE',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 4973,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCFYg79nqrUEWcrt',
                      normJudgeId: 'NJUDavKPwYZwmfgPJJ',
                      normJudgeName: 'LORRAINE KELLY',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 4875,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCeFZD9cULDseHAp',
                      normJudgeId: 'NJUDjwNYKPsxowM69B',
                      normJudgeName: 'DAVID GREGORY',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 4848,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCGMzQMc42eaUMez',
                      normJudgeId: 'NJUDmhA6T7XZT5yaiW',
                      normJudgeName: 'ROGER ROSS',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 4841,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCKUcbRSzt8UpHUu',
                      normJudgeId: 'NJUDajsC8Bt7TNQeYA',
                      normJudgeName: 'KERBOW JAMES',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 4841,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCDRSzua8AbWX4kG',
                      normJudgeId: 'NJUDmufEQkMTzaagMD',
                      normJudgeName: 'JAMES KERBOW',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 4745,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCGf7ZkbRwW4hYxq',
                      normJudgeId: 'NJUDoQQHe6mtAbcrAV',
                      normJudgeName: 'EDWIN JAGGER',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 4458,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCBXpWELENgygZr2',
                      normJudgeId: 'NJUD5AYUFPBxrp5aFw',
                      normJudgeName: 'SUSANNE M. FENSTERMACHER',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 4458,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCFbxd28kz2hmJg3',
                      normJudgeId: 'NJUD8Myw2uTUjRNjDT',
                      normJudgeName: 'SUSANNE FENSTERMACHER',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 4398,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCUChcQGT9r9uiyr',
                      normJudgeId: 'NJUDCJzSMxUzDVRKA4',
                      normJudgeName: 'GEORGE ABDALLAH',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 4398,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCmoLGPhP7LowBwF',
                      normJudgeId: 'NJUDSg8koqSoH5qUZx',
                      normJudgeName: 'GEORGE J. ABDALLAH JR.',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 4366,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCLHjfLiEkFAMJDd',
                      normJudgeId: 'NJUDJ8oSESxiYfhHXk',
                      normJudgeName: 'MIKE MISSILDINE',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 4366,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCS5TMd8aVjPsH8i',
                      normJudgeId: 'NJUDJrifvTWaXKY6Fm',
                      normJudgeName: 'MIKE A. MISSILDINE',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 4169,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCn5oyzvcJYpLAdJ',
                      normJudgeId: 'NJUDKsYdg5Czj25QsR',
                      normJudgeName: 'DEBRA L. KRAUSE',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 4169,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCBGwzjoZe3gFUFc',
                      normJudgeId: 'NJUDMqQZ5ekcNaeEvS',
                      normJudgeName: 'KRAUSE DEBRA',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 4061,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCPebJkzjvRRoeso',
                      normJudgeId: 'NJUDU922xbm8QNNzxm',
                      normJudgeName: 'CHARLES BEN BURCH',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 4006,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCisa37mYkBGsJ4j',
                      normJudgeId: 'NJUDGd8C5UKMAgZnBP',
                      normJudgeName: 'TODD T. WONG',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 4006,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCkfCEGp9TPFtLfc',
                      normJudgeId: 'NJUDmtRfw9Je3KkxPg',
                      normJudgeName: 'TODD WONG',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 3995,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCQ4yvzjcYyBx5nt',
                      normJudgeId: 'NJUD6vrsQSUYg7iqi2',
                      normJudgeName: 'ERIC SHEPPERD',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 3995,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCF5R7Gr5TKiZopu',
                      normJudgeId: 'NJUDbmfRFMDz8HKM4B',
                      normJudgeName: 'ERIC M. SHEPPERD',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 3905,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCZJcfz4Uvh7nN7B',
                      normJudgeId: 'NJUDKvfpVgm3LoW8W2',
                      normJudgeName: 'ERNST A. HALPERIN',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 3871,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCAw6wmLxkeaxhkf',
                      normJudgeId: 'NJUDfvv8DFUD32J3tk',
                      normJudgeName: 'SHERYL MCFARLIN',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 3773,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCiGKMAbaYXoer5m',
                      normJudgeId: 'NJUDCrQjcceSbaqvC7',
                      normJudgeName: 'MYRA SCOTT MCNARY',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                    {
                      caseCount: 3723,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCiLe9oCSadtjfey',
                      normJudgeId: 'NJUDe9h9wRzq5QoyVH',
                      normJudgeName: 'JOHN CARASSAS',
                      object: 'CaseCountAnalyticsByNormJudge',
                    },
                  ],
                  totalCaseCount: 1114218,
                  totalNormJudgeCount: 3133,
                  totalPages: 32,
                },
              },
            },
            schema: resolver(toStandardSchemaV1(CaseCountAnalyticsByNormJudgeResponseSchema)),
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
    summary: 'Case Count Analytics by Judge.',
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
