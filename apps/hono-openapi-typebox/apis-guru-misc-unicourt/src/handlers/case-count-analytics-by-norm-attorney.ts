import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CaseCountAnalyticsByNormAttorneyResponseSchema, ExceptionSchema } from '../components'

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

export const caseCountAnalyticsByNormAttorneyHandler = new Hono().get(
  '/caseCountAnalyticsByNormAttorney',
  describeRoute({
    description:
      'Returns Case Analytics by Attorney.\n## Terms and Connectors\n| Connector | Schema   | Description  | Example |\n| ------| ------| ------|------|\n| **AND** ||Find analytics containing all connected terms. The word AND does not have to be capitalized.|**courtId:"CORTV4vCEaKrhystBz" AND courtLocationId:"COLO6b82CkRqS846hx"**|\n| **IN()** || Allows you to specify multiple values, for a limit of up to 10.| **courtId IN ("CORTKQiA4LJuv54tEj","CORTV4vCEaKrhystBz")**|\n| **courtId** | Multiple Ids Allowed |Find Analytics for a particular Court Object. | **courtId:"CORTV4vCEaKrhystBz"** |\n| **courtSystemId** | Multiple Ids Allowed |Find Analytics for a particular Court System Object. | **courtSystemId:"COSYACHBdMewtaG5DY"** |\n| **courtTypeId** | Multiple Ids Allowed |Find Analytics for a particular Court Type Object. | **courtTypeId:"COTPm8jjc2PAydpFhq"** |\n| **courtLocationId** | Multiple Ids Allowed |Find Analytics for a particular Court Location Object. | **courtLocationId:"COLO6b82CkRqS846hx"** |\n| **caseTypeId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Object. | **caseTypeId:"CTYPATMYyaJekdgj2c"** |\n| **caseTypeGroupId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Group Object. | **caseTypeGroupId:"CTYG8gZ6hPRKhhYi4Y"** |\n| **areaOfLawId** | Multiple Ids Allowed |Find Analytics for a particular Area Of Law Object. | **areaOfLawId:"AOFL2UxEWfVmTPMyqf"** |\n| **caseClassId** | Multiple Ids Allowed |Find Analytics for a particular Case Class Category Object. | **caseClassId:"CSCLNjbKTN7Yfo2wdb"** |\n| **partyRoleId** | Multiple Ids Allowed |Find Analytics for a particular Party Type Object. | **partyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **partyRoleGroupId** | Multiple Ids Allowed |Find Analytics for a particular Party Type Group Object. | **partyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **attorneyPartyRoleId** | Multiple Ids Allowed |Find Analytics for a particular Attorney Party Type Object. | **attorneyPartyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **attorneyPartyRoleGroupId** | Multiple Ids Allowed |Find Analytics for a particular Attorney Party Type Group Object. | **attorneyPartyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **normAttorneyId** | Multiple Ids Allowed  |Find Analytics for a particular norm Attorney Object. | **normAttorneyId:"NATYfwmXwRHS279WPY"** |\n| **normPartyId** | Multiple Ids Allowed  |Find Analytics for a particular Party Object. | **normPartyId:"NORGrPmQyLdx9NGHcT"** |\n| **normLawFirmId** | Multiple Ids Allowed |Find Analytics for a particular Norm LawFirm Object. | **normLawFirmId:"NORGrPmQyLdx9NGHcT"** |\n| **normJudgeId** | Multiple Ids Allowed |Find Analytics for a particular Judge Object. | **normJudgeId:"NJUDT7jCZyFNeLGpRq"** |\n| **caseFiledDate** | Single Allowed |Find Analytics within a particular date range. | **caseFiledDate:[2018-05-08T00:00:00+00:00TO2019-05-08T00:00:00+00:00]** |\n| **JurisdictionGeo** | Multiple filters Allowed |Find Analytics within a particular Jurisdiction Geo. | **(JurisdictionGeo:(state:"California"))** |\n| **confidenceScore** | Single Allowed |Find Analytics for a given ConfidenceScore  | **confidenceScore>=0.5** |\n| **bestMatch** | Single Allowed |True if the normEntity has the highest Confidence Score of all possible normEntities | **bestMatch:true** |\n<br>\n## Example Query\nQuery to get case count grouped by norm attorney of all cases with case type id CTYPATMYyaJekdgj2c and filed between Jan 1st, 2017 to Nov 30th,2021<br>\nq=caseTypeId:"CTYPATMYyaJekdgj2c" AND caseFiledDate:[2017-01-01T00:00:00+00:00TO2021-11-30T00:00:00+00:00]\n',
    operationId: 'getCaseCountAnalyticsByNormAttorney',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              sampleAnalyticsQuery: {
                value: {
                  nextPageAPI:
                    'https://enterpriseapi.unicourt.com/caseCountAnalyticsByNormAttorney?pageNumber=2&q=caseTypeId%3A%22CTYPATMYyaJekdgj2c%22+AND+caseFiledDate%3A%5B2017-01-01T00%3A00%3A00%2B00%3A00TO2021-11-30T00%3A00%3A00%2B00%3A00%5D',
                  object: 'CaseCountAnalyticsByNormAttorneyResponse',
                  previousPageAPI: null,
                  results: [
                    {
                      caseCount: 49974,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCUovmCQL2xCeGW9',
                      normAttorneyId: 'NATYKybGaVf6gD8D3t',
                      normAttorneyName: 'MATTHEW WAYNE COOPER',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 49810,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCfzGQKpQRaFD7xj',
                      normAttorneyId: 'NATYyV7EFzUZkXuTgV',
                      normAttorneyName: 'MATTHEW WALTER COOPER',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 32238,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCZ38Y8Gqj2baMyF',
                      normAttorneyId: 'NATYeuDMqQWYVXZ4JT',
                      normAttorneyName: 'ROBERT SCOTT KENNARD',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 25157,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCGURiKsDYp3ggAL',
                      normAttorneyId: 'NATYTSDd96qySkiWTe',
                      normAttorneyName: 'MITCHELL GARY SLAMOWITZ',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 24257,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC2t3cQRBzZR6dcJ',
                      normAttorneyId: 'NATYdix2bE7vsqUmCc',
                      normAttorneyName: 'MR. MICHAEL ALLEN MOSS',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 24257,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCddKs8fu5kMttnH',
                      normAttorneyId: 'NATYvmpAc9JefToC2i',
                      normAttorneyName: 'MOSS MICHAEL ALLEN',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 23744,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCRGEEQ4LaegeUXT',
                      normAttorneyId: 'NATYAqc5AUa2bin7UW',
                      normAttorneyName: 'KEITH HARVEY ROTHMAN',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 22188,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCVy7qeFWh4en85p',
                      normAttorneyId: 'NATYK4finuJQxnzzRg',
                      normAttorneyName: 'ADAM B SABEN',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 21689,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC56mPfvp6VwyW3d',
                      normAttorneyId: 'NATYEEwmQRn2zfoy96',
                      normAttorneyName: 'KERI L. SALET',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 20200,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCBroxScz9QmobH7',
                      normAttorneyId: 'NATYJHVuwBcN62KD7H',
                      normAttorneyName: 'STEPHEN EINSTEIN',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 19693,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCTGrjoQjwAcXvPe',
                      normAttorneyId: 'NATYMNJEqXAeodxv6w',
                      normAttorneyName: 'MR. MICHAEL ANTHONY MOSS',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 19085,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCJEoB4X2buY32W2',
                      normAttorneyId: 'NATYDbHHeeZVamkdRi',
                      normAttorneyName: 'GREGORY EDWARD GUDIN',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 16731,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCTsjJhZTdTkFQcT',
                      normAttorneyId: 'NATYszbut5by4KFqjn',
                      normAttorneyName: 'FLINT COREY ZIDE',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 16470,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCeL82ekNjf3baCQ',
                      normAttorneyId: 'NATYdNjhDTSNfqokQU',
                      normAttorneyName: 'BRANDI MARIE ADDISON',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 16433,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCbQ6sxJJcHfmi3Q',
                      normAttorneyId: 'NATYxBxhpjtZGGWq4G',
                      normAttorneyName: 'JACK H. POGOSIAN',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 16254,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC2jgXxbZQExpzG5',
                      normAttorneyId: 'NATYfz88zhmPxrSang',
                      normAttorneyName: 'MS. KATHARINE BANKS ALLEN',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 16036,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC3i8Y8t7QeeuWfb',
                      normAttorneyId: 'NATYWva73YWUYvRmWZ',
                      normAttorneyName: 'JASON SCOTT DRAGUTSKY',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 15533,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCJ4qawQQcmpLTDV',
                      normAttorneyId: 'NATYJdmwtgzr2jTkUm',
                      normAttorneyName: 'ZORAN DAVID JOVANOVICH',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 15350,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCSWShJ2QviTCugw',
                      normAttorneyId: 'NATYbexVjZgVxR7kjw',
                      normAttorneyName: 'MARK ALAN GARBUS',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 15115,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCmyWrFSTdhHoPFA',
                      normAttorneyId: 'NATY3AEiYxd2PCV483',
                      normAttorneyName: 'DAVID MICHAEL KAMINSKI',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 15106,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCS47tunrg9nxZe9',
                      normAttorneyId: 'NATYHq3mtwscX7FbZM',
                      normAttorneyName: 'LAVRAR FLYNN',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 14997,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCi4mpBThcKi4tvV',
                      normAttorneyId: 'NATYvaVnCmFSRAuSbL',
                      normAttorneyName: 'JOHN PAUL KENOSIAN',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 14653,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC3KSiuebdTg654h',
                      normAttorneyId: 'NATYs5YeMwuWZcV9LH',
                      normAttorneyName: 'JESSICA KIM OLSEN-ZHANG',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 13267,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC9EbXHUmW3Rur6V',
                      normAttorneyId: 'NATYp7kmEQtt8jQ3eQ',
                      normAttorneyName: 'JORDAN DAVID COOK',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 12427,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCYEU4jUkFMCmH3c',
                      normAttorneyId: 'NATY9Rjy5t75asuFNS',
                      normAttorneyName: 'MOLLY KATHLEEN FITZPATRICK',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 12367,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCBfgY3nMU2KSTxQ',
                      normAttorneyId: 'NATY2r4VdnvZzB3qeD',
                      normAttorneyName: 'ANTHONY J DIPIERO',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 12152,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCQKd4CgtLfbuRLv',
                      normAttorneyId: 'NATYwaE6TJ4G39BUqh',
                      normAttorneyName: 'CHRISTOPHER D MANDARICH',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 11854,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC8AZ8mGjVK7V6jS',
                      normAttorneyId: 'NATYHk4zgDtiJmrCfq',
                      normAttorneyName: 'DEVIN B. JACOBSEN',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 11847,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCZfz4ebkxXHLzLz',
                      normAttorneyId: 'NATYoBRRsvPR84FiSW',
                      normAttorneyName: 'THOMAS J SEBOURN',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 11767,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC5Em9vcHptHNsqu',
                      normAttorneyId: 'NATY7e9KXagEDjRStT',
                      normAttorneyName: 'SARAH CATHERINE DALEY',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 11740,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCkCCG655SFvNCCn',
                      normAttorneyId: 'NATYQDUSyyww7UBfpJ',
                      normAttorneyName: 'MEGAN KATHLEEN HALE',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 11242,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCo7CrTzEcFcMtsE',
                      normAttorneyId: 'NATYJsbtx5UmAsF4QQ',
                      normAttorneyName: 'MICHAEL GEORGE VLACHOS',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 10731,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC4fDZaML7Hv8kZ3',
                      normAttorneyId: 'NATYecUfBdHDg7Gbxa',
                      normAttorneyName: 'ROBERTO JESUS JARAMILLO',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 10683,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCPwvbX5gEsvRDYu',
                      normAttorneyId: 'NATYZjSbHbZuLqVG42',
                      normAttorneyName: 'SCOTT ERIC MODLIN',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 10679,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRChFQbLHLBNj9SbL',
                      normAttorneyId: 'NATY7jaaCypxNDGHPk',
                      normAttorneyName: 'MR. MICHAEL WAYNE WESTON',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 10407,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCm6H73Q2XFTWCDa',
                      normAttorneyId: 'NATYG87cVd75Ucf3NH',
                      normAttorneyName: 'TODD CHRISTOPHER SIMONSON',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 10313,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCZw8WAqb5jmxPUH',
                      normAttorneyId: 'NATYPmgnWrrXjUeCX5',
                      normAttorneyName: 'LINA M MICHAEL',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 10258,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCPiwSZfTfYe7owx',
                      normAttorneyId: 'NATYuh39PSixWDjBrq',
                      normAttorneyName: 'CHRISTINA SHAUNTE WILSON',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 10243,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCnkf8CnCQ9M4nZL',
                      normAttorneyId: 'NATY2DerghwKgpeXXn',
                      normAttorneyName: 'MELINE GRIGORYAN',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 10203,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC3iKJCJQYadoTbP',
                      normAttorneyId: 'NATYkBnPCGCF9BEBey',
                      normAttorneyName: 'CHRISTINA MONTEIRO ARNOLD',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 9974,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCNaiCsbUapZiKtS',
                      normAttorneyId: 'NATYPpKV2ixjYLjhsm',
                      normAttorneyName: 'MR. DAN G. YOUNG',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 9965,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCXkUNnjEMFYr8Y6',
                      normAttorneyId: 'NATYXdFUGyTEUC4Jad',
                      normAttorneyName: 'ROSEN JOSEPH J',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 9962,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCZb9XPr7MemH9fY',
                      normAttorneyId: 'NATYj2NQJkAyRxSCZu',
                      normAttorneyName: 'JOSEPH F ROSEN',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 9825,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCHEJuiKwk5KXZU5',
                      normAttorneyId: 'NATYHvD82kLpEx2vZW',
                      normAttorneyName: 'EMILY ANNE BLAKE',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 9790,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCm7eESzBjzFrQ8P',
                      normAttorneyId: 'NATYH6in6PmbyWM6Mm',
                      normAttorneyName: 'CARINA MARIE JORDAN',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 9581,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC3VNi4ZDdfQS9QD',
                      normAttorneyId: 'NATYgPuhdVUDsAwr8L',
                      normAttorneyName: 'BRITTANY N. ALLEN-BRANTLEY',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 9302,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCJ2cgaJnsDLFJJa',
                      normAttorneyId: 'NATYfwmXwRHS279WPY',
                      normAttorneyName: 'MICHAEL SCOTT HUNT',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 9271,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCEMyvApYuMuDoqo',
                      normAttorneyId: 'NATYhnBQJ2xocfEohA',
                      normAttorneyName: 'TODD CHARLES SIMONSON',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 9252,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC9fSjbb3VnNpUVC',
                      normAttorneyId: 'NATYa3gErWRGpabntk',
                      normAttorneyName: 'KRISTINA BIANCA MOEHLE',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 9239,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCTJnFa6PxCYdh66',
                      normAttorneyId: 'NATYRPufYgXAdnY57K',
                      normAttorneyName: 'PETER S. NEWMAN',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 9109,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCGqKV58AJMvGxHL',
                      normAttorneyId: 'NATYYnEwvL8Woqpmbe',
                      normAttorneyName: 'MICHAEL JOSEPH GARZA',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 9074,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCnLahhvQdtQuVv3',
                      normAttorneyId: 'NATYWerZBvjjdTwmSJ',
                      normAttorneyName: 'MR. MICHAEL JAMES GARZA',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 9041,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCUwxSn56nhuaBQL',
                      normAttorneyId: 'NATYx3ojtSZJ88JdPD',
                      normAttorneyName: 'BRYANT MICHAEL BURNSTAD',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 8975,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCUwbtwGK2UfgdPd',
                      normAttorneyId: 'NATYixJremzZpbsgGQ',
                      normAttorneyName: 'KEVIN JOHN SPINOZZA',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 8739,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCoRBnd6xUWDrXDz',
                      normAttorneyId: 'NATY2GDX7EkpH8aTUX',
                      normAttorneyName: 'NATHAN ELLIOT COLLINS',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 8719,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCbojtsxqLN2itQR',
                      normAttorneyId: 'NATY56Erevi6wbZ2GY',
                      normAttorneyName: 'CHRISTOPHER PAUL LANGLOIS',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 8680,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCCoHiMUcGY9B7yd',
                      normAttorneyId: 'NATYtgivHczcMABeQq',
                      normAttorneyName: 'VALERIE ELIZABETH WATTS',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 8675,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCHQrcUURvSdbJmp',
                      normAttorneyId: 'NATYMZuAhGnp2Q7zhi',
                      normAttorneyName: 'DONALD RAY OWENS III',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 8610,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCNVdXnTCcCnhPSa',
                      normAttorneyId: 'NATY7LhbBYCAnWNkFM',
                      normAttorneyName: 'MR. DONALD D. DEGRASSE',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 8513,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCPbNMPkkNYcJk77',
                      normAttorneyId: 'NATYoy7T73GVhHRNh3',
                      normAttorneyName: 'JASON W. TANG',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 8475,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCh3vAZ9RCddsCgh',
                      normAttorneyId: 'NATY8kZkyRqkpMWLT7',
                      normAttorneyName: 'JOHN JOSEPH SHEERIN',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 8429,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCEHd9pUoE2aKtR5',
                      normAttorneyId: 'NATYqYQ5ASspWUdrZN',
                      normAttorneyName: 'ADAM MICHAEL HUGHES',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 8232,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCaB25dbroHiEt6k',
                      normAttorneyId: 'NATYUnW9nHqi2K3hHU',
                      normAttorneyName: 'ELIZABETH ANN BLEIER',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 8202,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCWVnXPTfZ4GZTju',
                      normAttorneyId: 'NATY4hMbhwDGkHGx5j',
                      normAttorneyName: 'HAROLD EARL SCHERR',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 8121,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCoJsm5ixWSz7osb',
                      normAttorneyId: 'NATYmV4xMQGnE4dVeA',
                      normAttorneyName: 'JACOB MICHAEL FIGELMAN',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 8041,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCmy2BLRr6N4WoU2',
                      normAttorneyId: 'NATYLEtDuXMCRVyJUs',
                      normAttorneyName: 'JORGE LUIS PALMA',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 8001,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCZXmvhYMsKF9yxg',
                      normAttorneyId: 'NATYxHctMR38jPToxt',
                      normAttorneyName: 'CHASE PIERICK HAGUE',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 7995,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCFX5yBJQGgojEg7',
                      normAttorneyId: 'NATYYtiAeBcyg5weYL',
                      normAttorneyName: 'ADAM LEIGH KIDD',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 7778,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCXdJ8NJBEwnYTsc',
                      normAttorneyId: 'NATYf8xb8JRErB3EJn',
                      normAttorneyName: 'SARKIS SERGO KARAYAN',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 7760,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCBKcy7P4YgCy7kr',
                      normAttorneyId: 'NATYhSRux5PuemQNoi',
                      normAttorneyName: 'STEPHANIE JO BOONE',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 7752,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC4LAgxPibk6Gbrc',
                      normAttorneyId: 'NATY2vKajdDwtEWk92',
                      normAttorneyName: 'JOHN EDWARD KETTLER',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 7655,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCaTzcw3UpDnNzuN',
                      normAttorneyId: 'NATYQ2t5CQTm8ohNqu',
                      normAttorneyName: 'RANJEET KAUR BRAR',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 7604,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCCGZsu72wAU3nZy',
                      normAttorneyId: 'NATYtRqoeWfiMruLZ8',
                      normAttorneyName: 'KRISTEN LEIGH BRINKERHOFF',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 7554,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCK9Jd24xQgH7WxD',
                      normAttorneyId: 'NATYfekGEc4PWKEzx8',
                      normAttorneyName: 'MICHAEL DOUGLAS KAHN',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 7402,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCMqnFNed8wyqPNF',
                      normAttorneyId: 'NATYgbdSEphhxdiYCy',
                      normAttorneyName: 'TAYLOR RACHELLE THOMAS',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 7397,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCkitPcwemWTnNAk',
                      normAttorneyId: 'NATYW9FX2KMdvkFfGS',
                      normAttorneyName: 'MR. JESSE DOW LOCKHART',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 7153,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCPMWSRhUd7xsHUy',
                      normAttorneyId: 'NATY2TAXLgjjou8gQA',
                      normAttorneyName: 'MICHAEL THIEL DEBSKI',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 6949,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCMZRCY2pXWm638n',
                      normAttorneyId: 'NATYbpfT97upBenSvg',
                      normAttorneyName: 'SIDUGUEN CHRISTINE S',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 6898,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCJAUpkB3GLTJbFN',
                      normAttorneyId: 'NATYCwLgJF68Z4QzZp',
                      normAttorneyName: 'PAMELA GOLDFADEN SCHWARCZ',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 6807,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCE7Y8XC2LXRrZV9',
                      normAttorneyId: 'NATYnT67EVjqZA6b5U',
                      normAttorneyName: 'COLIN PATRICK BROGAN',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 6603,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCgnjd4NuNrXT9aV',
                      normAttorneyId: 'NATYd63CyvSyTnXKw6',
                      normAttorneyName: 'CAMRYN P. BERK',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 6598,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCbLAM6HNHFh7D7r',
                      normAttorneyId: 'NATYn5eVZcFCCMWuhW',
                      normAttorneyName: 'SHUR JOSEPH M',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 6586,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCUNySymkNL4KrgZ',
                      normAttorneyId: 'NATYySgsw4fFnAnoUX',
                      normAttorneyName: 'TIFFANY ANNE PACK',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 6517,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC4VVkB5P4PdWowz',
                      normAttorneyId: 'NATYb6yincwcsaxaN6',
                      normAttorneyName: 'COLLEEN E. LEHMANN',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 6498,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCH4zEeajS8aVxJi',
                      normAttorneyId: 'NATYtqrGnhcyprYBAY',
                      normAttorneyName: 'MADELEINE HAYES',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 6320,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCJpNborSgVZb3Xr',
                      normAttorneyId: 'NATYkyzLXy5Wehuj3g',
                      normAttorneyName: 'TARAH EVE JORDAN',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 6299,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCGktFW6Qo3MMHzd',
                      normAttorneyId: 'NATYxPSLTmwjGeuAGZ',
                      normAttorneyName: 'BRIAN NEVINS WINN',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 6270,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCDPWcwQpFCssXi5',
                      normAttorneyId: 'NATYtMUk8YnQLQQDDZ',
                      normAttorneyName: 'NICHOLAS JOHN BABILIS',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 6263,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCf74dJ84debeeum',
                      normAttorneyId: 'NATYSzNS3qiRT49iXJ',
                      normAttorneyName: 'KRISTEN PATRICIA DEAN',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 6258,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCG2ftbyp7eP5Qcs',
                      normAttorneyId: 'NATYpP5gnspbT4gEsr',
                      normAttorneyName: 'EMILY DEHAAS PIERCE',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 6229,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCKpWT7QCfgzDHJA',
                      normAttorneyId: 'NATY9CnmH8Etk5M68U',
                      normAttorneyName: 'KYLA NICOLE BAXTER',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 6206,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCKuSymomm9J4d5z',
                      normAttorneyId: 'NATYG3NkRxxBsvhoke',
                      normAttorneyName: 'EMILY CHANDLER COLLINS',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 6088,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCcxh2Z3nCV2utJU',
                      normAttorneyId: 'NATYhMB9vUQXPkNYw7',
                      normAttorneyName: 'MR. MICHAEL B. VOLK',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 6016,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCi4ASJcNZDcMrPZ',
                      normAttorneyId: 'NATYSjTmK43wXrmXyw',
                      normAttorneyName: 'JAMES PAUL SCULLY',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 5900,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCNWAtKiUDXFAm9w',
                      normAttorneyId: 'NATY33SMYarGivccsJ',
                      normAttorneyName: 'SARA JUNE MCKINNEY',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 5895,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCWAzLm7ZxKoxNLL',
                      normAttorneyId: 'NATYq45Xuk5CVpA7oX',
                      normAttorneyName: 'ROBERT WILLIAM WRIGHT',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 5806,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCeV2pBMX6MLCs7u',
                      normAttorneyId: 'NATYoiVL3AMsc5Rd68',
                      normAttorneyName: 'RALPH SAM MARCADIS',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 5756,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCmczvRfMV599fLa',
                      normAttorneyId: 'NATYWrjEe3XSAse6cg',
                      normAttorneyName: 'MR. JASON MICHAEL BURROWS',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 5755,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCfRARKddpYsdiK7',
                      normAttorneyId: 'NATYhWus6xE6VnLW4x',
                      normAttorneyName: 'JASON MCEWING BURROWS',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                    {
                      caseCount: 5739,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCSUYUDaHoMyvVAC',
                      normAttorneyId: 'NATYd9r2XMLXo8f9RL',
                      normAttorneyName: 'MS. TALISA KARENE LOWERY',
                      object: 'CaseCountAnalyticsByNormAttorney',
                    },
                  ],
                  totalCaseCount: 2136184,
                  totalNormAttorneyCount: 54615,
                  totalPages: 547,
                },
              },
            },
            schema: resolver(toStandardSchemaV1(CaseCountAnalyticsByNormAttorneyResponseSchema)),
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
    summary: 'Case Count Analytics by Attorney.',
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
