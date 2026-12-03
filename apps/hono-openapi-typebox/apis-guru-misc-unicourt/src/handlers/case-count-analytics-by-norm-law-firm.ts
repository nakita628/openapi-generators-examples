import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CaseCountAnalyticsByNormLawFirmResponseSchema, ExceptionSchema } from '../components'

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

export const caseCountAnalyticsByNormLawFirmHandler = new Hono().get(
  '/caseCountAnalyticsByNormLawFirm',
  describeRoute({
    description:
      'Returns Case Analytics by Norm Law Firm.\n## Terms and Connectors\n| Connector | Schema   | Description  | Example |\n| ------| ------| ------|------|\n| **AND** ||Find analytics containing all connected terms. The word AND does not have to be capitalized.|**courtId:"CORTV4vCEaKrhystBz" AND courtLocationId:"COLO6b82CkRqS846hx"**|\n| **IN()** || Allows you to specify multiple values, for a limit of up to 10.| **courtId IN ("CORTKQiA4LJuv54tEj","CORTV4vCEaKrhystBz")**|\n| **courtId** | Multiple Ids Allowed |Find Analytics for a particular Court Object. | **courtId:"CORTV4vCEaKrhystBz"** |\n| **courtSystemId** | Multiple Ids Allowed |Find Analytics for a particular Court System Object. | **courtSystemId:"COSYACHBdMewtaG5DY"** |\n| **courtTypeId** | Multiple Ids Allowed |Find Analytics for a particular Court Type Object. | **courtTypeId:"COTPm8jjc2PAydpFhq"** |\n| **courtLocationId** | Multiple Ids Allowed |Find Analytics for a particular Court Location Object. | **courtLocationId:"COLO6b82CkRqS846hx"** |\n| **caseTypeId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Object. | **caseTypeId:"CTYPATMYyaJekdgj2c"** |\n| **caseTypeGroupId** | Multiple Ids Allowed |Find Analytics for a particular Case Type Group Object. | **caseTypeGroupId:"CTYG8gZ6hPRKhhYi4Y"** |\n| **areaOfLawId** | Multiple Ids Allowed |Find Analytics for a particular Area Of Law Object. | **areaOfLawId:"AOFL2UxEWfVmTPMyqf"** |\n| **caseClassId** | Multiple Ids Allowed |Find Analytics for a particular Case Class Category Object. | **caseClassId:"CSCLNjbKTN7Yfo2wdb"** |\n| **partyRoleId** | Multiple Ids Allowed |Find Analytics for a particular Party Type Object. | **partyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **partyRoleGroupId** | Multiple Ids Allowed |Find Analytics for a particular Party Type Group Object. | **partyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **attorneyPartyRoleId** | Multiple Ids Allowed |Find Analytics for a particular Attorney Party Type Object. | **attorneyPartyRoleId:"PTYRiP8nMgPxBsPc5i"** |\n| **attorneyPartyRoleGroupId** | Multiple Ids Allowed |Find Analytics for a particular Attorney Party Type Group Object. | **attorneyPartyRoleGroupId:"PTYGBnjxbx6tKNfVEP"** |\n| **normAttorneyId** | Multiple Ids Allowed  |Find Analytics for a particular norm Attorney Object. | **normAttorneyId:"NATYfwmXwRHS279WPY"** |\n| **normLawFirmId** | Multiple Ids Allowed  |Find Analytics for a particular Norm LawFirm Object. | **normLawFirmId:"NORGrPmQyLdx9NGHcT"** |\n| **normPartyId** | Multiple Ids Allowed |Find Analytics for a particular Party Object. | **normPartyId:"NORGrPmQyLdx9NGHcT"** |\n| **normJudgeId** | Multiple Ids Allowed  |Find Analytics for a particular Judge Object. | **normJudgeId:"NJUDT7jCZyFNeLGpRq"** |\n| **caseFiledDate** | Single Allowed  |Find Analytics within a particular date range. | **caseFiledDate:[2018-05-08T00:00:00+00:00TO2019-05-08T00:00:00+00:00]** |\n| **JurisdictionGeo** | Multiple filters Allowed |Find Analytics within a particular Jurisdiction Geo. | **(JurisdictionGeo:(state:"California"))** |\n| **confidenceScore** | Single Allowed |Find Analytics for a given ConfidenceScore  | **confidenceScore>=0.5** |\n| **bestMatch** | Single Allowed |True if the normEntity has the highest Confidence Score of all possible normEntities | **bestMatch:true** |\n<br>\n## Example Query\nQuery to get case count grouped by norm lawfirm  of all cases with case type id CTYPATMYyaJekdgj2c and filed between Jan 1st, 2017 to Nov 30th,2021<br>\nq=caseTypeId:"CTYPATMYyaJekdgj2c" AND caseFiledDate:[2017-01-01T00:00:00+00:00TO2021-11-30T00:00:00+00:00]\n',
    operationId: 'getCaseCountAnalyticsByNormLawFirm',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              sampleAnalyticsQuery: {
                value: {
                  nextPageAPI:
                    'https://enterpriseapi.unicourt.com/caseCountAnalyticsByNormLawFirm?pageNumber=2&q=caseTypeId%3A%22CTYPATMYyaJekdgj2c%22+AND+caseFiledDate%3A%5B2017-01-01T00%3A00%3A00%2B00%3A00TO2021-11-30T00%3A00%3A00%2B00%3A00%5D',
                  object: 'CaseCountAnalyticsByNormLawFirmResponse',
                  previousPageAPI: null,
                  results: [
                    {
                      caseCount: 162106,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCe4bWBKbTz5KKxZ',
                      normLawFirmId: 'NORGYevnGAWWENhEQ9',
                      normLawFirmName: 'HUNT & HENRIQUES, INC.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 161097,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC2KsHLV3iwWeCLD',
                      normLawFirmId: 'NORGUp2Fhb2ZzX7Bqj',
                      normLawFirmName: 'SCOTT & ASSOCIATES, P.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 160475,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCQeqNHpaJ92wcZW',
                      normLawFirmId: 'NORG5QHzbdYXGTsdJM',
                      normLawFirmName: 'SCOTT ASSOCIATES, INC.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 160475,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCDGt6h3ULmQbzWV',
                      normLawFirmId: 'NORG6zBBcMDDFzNkPS',
                      normLawFirmName: 'SCOTT & ASSOCIATES, INC.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 160475,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRChaMnuZrwcgtWUb',
                      normLawFirmId: 'NORGJ84uQGxAUnCoXg',
                      normLawFirmName: 'SCOTT AND ASSOCIATES OF TEXAS, INC.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 160475,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC2FdANUH667iELN',
                      normLawFirmId: 'NORGSaGR8XvZqudzDZ',
                      normLawFirmName: 'SCOTT ASSOCIATES, LTD.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 160475,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCPBvnou5aj975Lo',
                      normLawFirmId: 'NORGTLa25YQgC6uemS',
                      normLawFirmName: 'PASADENA - SCOTT & ASSOCIATES, INC.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 160475,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCFEHnXWzTGNgrMp',
                      normLawFirmId: 'NORGTXvUmRQWVTxLKB',
                      normLawFirmName: 'SCOTT & ASSOCIATES, L.L.P.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 160475,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCJM5PFCrqggRLsc',
                      normLawFirmId: 'NORGrim9vN4JivwZ2J',
                      normLawFirmName: 'THE LAW OFFICE OF LAUREL SCOTT, P.L.L.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 79312,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC37g3yscSYRaKX4',
                      normLawFirmId: 'NORGTDJbwMuJaoP6GB',
                      normLawFirmName: 'MANDARICH LAW GROUP, L.L.P.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 68441,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCepuELv8vk87DKA',
                      normLawFirmId: 'NORGPbFSUh28SDT2ED',
                      normLawFirmName: 'SUTTELL & HAMMER, A.P.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 60157,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCPPGwUPeKsDtwes',
                      normLawFirmId: 'NORG2Ktg6cZtAdz4Vw',
                      normLawFirmName: 'RAUSCH, STURM, ISRAEL, ENERSON & HORNIK L.L.P.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 55938,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC27VDBiDj2aMaXL',
                      normLawFirmId: 'NORGDiJQPjeed2mtvx',
                      normLawFirmName: 'MIDLAND FUNDING L.L.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 53829,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCK5eVfa5V7rzJms',
                      normLawFirmId: 'NORGQFjdNb32YcU547',
                      normLawFirmName: 'MIDLAND FUNDING L.L.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 44821,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCNx3WJhMa9N4Aqt',
                      normLawFirmId: 'NORGUW32HoZaExRkGZ',
                      normLawFirmName: 'POLLACK AND ROSEN, P.A.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 39530,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCoERNDwQbtzqKhF',
                      normLawFirmId: 'NORGVZZJWPJpfCAr6p',
                      normLawFirmName: 'LAW OFFICE OF HARRIS & ZIDE, L.L.P.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 38945,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC5TvYL86gatu2oF',
                      normLawFirmId: 'NORGvg8zvoym28D3D6',
                      normLawFirmName: 'QUALL CARDOT L.L.P.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 38013,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCFvGkQr9MEnpgAj',
                      normLawFirmId: 'NORGcBsSQNBiiLxqsV',
                      normLawFirmName: 'PORTFOLIO REALTY ASSOCIATES, L.P.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 36839,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCFhAiiwyaZHxrZ6',
                      normLawFirmId: 'NORGmyvE5otKmJbj5B',
                      normLawFirmName: 'ANDREU, PALMA, LAVIN & SOLIS, P.L.L.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 34408,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCcVz4xRVGz2TVLp',
                      normLawFirmId: 'NORGJZWceBM2famVx9',
                      normLawFirmName: 'SHASTA PORTFOLIO ASSOCIATES L.L.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 34408,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC3fbtfu3XmboYYK',
                      normLawFirmId: 'NORGKu9PCVPDXKdXbu',
                      normLawFirmName: 'ENERGY PORTFOLIO ASSOCIATES L.L.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 34408,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCKuHZe6SsnzBGNr',
                      normLawFirmId: 'NORGWtwZKxBkfmJ9u4',
                      normLawFirmName: 'PARAMETRIC PORTFOLIO ASSOCIATES L.L.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 34408,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCbeLqKRMUf9efGR',
                      normLawFirmId: 'NORGpUnpSZ8AzStNXq',
                      normLawFirmName: 'CARIBFORNIA PORTFOLIO ASSOCIATES L.L.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 34408,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCJ9g6KhesvuUFpK',
                      normLawFirmId: 'NORGrPmQyLdx9NGHcT',
                      normLawFirmName: 'PORTFOLIO RECOVERY ASSOCIATES, L.L.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 34408,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCSpTmGXqPwviZvu',
                      normLawFirmId: 'NORGvqEg3wWMbvMnzg',
                      normLawFirmName: 'CONSERVATIVE PORTFOLIO ASSOCIATES',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 34408,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCSiCBBniB7vsDhB',
                      normLawFirmId: 'NORGwJXq4yuDfoGFNw',
                      normLawFirmName: 'PARAMETRIC PORTFOLIO ASSOCIATES, INC.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 28980,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCaoHAgD56rtWSLJ',
                      normLawFirmId: 'NORGexLsAWK25JF2Sc',
                      normLawFirmName: 'MIDLAND MANAGEMENT INC.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 28924,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC8gTHdXxpmA32qt',
                      normLawFirmId: 'NORG86wkvsxBS5seGG',
                      normLawFirmName: 'MIDLAND PROPERTY MANAGEMENT, INC.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 28924,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCY5efjzVnvDnLN2',
                      normLawFirmId: 'NORGAtvcGeeRvjQsAd',
                      normLawFirmName: 'MIDLAND PROPERTY MANAGEMENT INC',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 28924,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCDiFU2WSwyHsEtt',
                      normLawFirmId: 'NORGizjEaW7bgjMDed',
                      normLawFirmName: 'MIDLAND PROPERTIES & MANAGEMENT COMPANY, INC.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 28924,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC9xeNTBd4ajeYpD',
                      normLawFirmId: 'NORGxD4eiteT4aTmSw',
                      normLawFirmName: 'MIDLAND MANAGEMENT SOUTH, INC.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 25157,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC9ohQDbattQRYHh',
                      normLawFirmId: 'NORGUiD8DhqxzAUZco',
                      normLawFirmName: 'MITCHELL G. SLAMOWITZ, P.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 22585,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCaA2TX9vJHfK78r',
                      normLawFirmId: 'NORGseHUpfde9nyJ3Y',
                      normLawFirmName: 'SHUSTER & SABEN, L.L.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 22217,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCibUipjEpGMRjrf',
                      normLawFirmId: 'NORGASag797jMKFjW6',
                      normLawFirmName: 'LANDAU ASSOCIATES L.L.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 22217,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCHA4AHKPAADZGcQ',
                      normLawFirmId: 'NORGR6LfqWUeT9qwDB',
                      normLawFirmName: 'LANDAU & ASSOCIATES, P.A.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 20920,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC8BbP3ZaQgcYy4A',
                      normLawFirmId: 'NORGmUu5Q9MVzyUzQx',
                      normLawFirmName: 'HAYT, HAYT & LANDAU, P.L.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 19211,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCMQFXgpgg4C47Np',
                      normLawFirmId: 'NORGNfy5Ca84arywvw',
                      normLawFirmName: 'KENOSIAN & MIELE, L.L.P.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 18073,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCSzXqaaDpVXZqh7',
                      normLawFirmId: 'NORGgc3dQfZmRMXs6w',
                      normLawFirmName: 'MIDLAND CREDIT CORPORATION',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 17420,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC5SCH4JeUfxgHHE',
                      normLawFirmId: 'NORGJaRfXZeQLPnmGz',
                      normLawFirmName: 'GREGORY E. GUDIN P.A.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 16930,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCSRJg7hZcoKf4sk',
                      normLawFirmId: 'NORGZc3dKzKtGzwCXV',
                      normLawFirmName: 'RAS LAVRAR, L.L.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 14268,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCkubjh2k5E2uB8N',
                      normLawFirmId: 'NORGpQudX5T2ed223u',
                      normLawFirmName: 'LAW OFFICES OF HARRIS & DORN, L.L.P.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 14265,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCkDTrWHjfCMG5sq',
                      normLawFirmId: 'NORGrKhRqTonmLNkex',
                      normLawFirmName:
                        'LAW OFFICES OF JOEL A. HARRIS, A CALIFORNIA PROFESSIONAL CORPORATION',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 14263,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC8t4RjXTRGK4wJM',
                      normLawFirmId: 'NORG9nyK4uaxBfN7sA',
                      normLawFirmName:
                        'LAW OFFICES OF STEPHEN M. HARRIS, A PROFESSIONAL CORPORATION',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 14263,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC2UtnF59osv4gBn',
                      normLawFirmId: 'NORGQxyTsnuM7GVzyu',
                      normLawFirmName: 'LAW OFFICES OF PAT HARRIS A.P.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 14263,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCZPZRmf5cdz8eYZ',
                      normLawFirmId: 'NORGbWy2MKmaUCHwDU',
                      normLawFirmName: 'LAW OFFICES OF ANDREW A. HARRIS, A.P.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 14263,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCmNfXxQCmkG2bXv',
                      normLawFirmId: 'NORGkyK32n92fMnFE8',
                      normLawFirmName:
                        'LAW OFFICES OF SCOTT S. HARRIS, A PROFESSIONAL LAW CORPORATION',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 14263,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCJUa2KUmr3RfrX6',
                      normLawFirmId: 'NORGp5Cck7YxmoPftE',
                      normLawFirmName: 'LAW OFFICES OF ADAM P. HARRIS, L.L.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 13953,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCEbmNcJA6fzen9o',
                      normLawFirmId: 'NORGpXMyzHLNweBd7h',
                      normLawFirmName: 'ZWICKER & ASSOCIATES, P.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 13523,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCLWbTvd7JmpRAUd',
                      normLawFirmId: 'NORGEUHootZBohzPZB',
                      normLawFirmName: 'WINDHAVEN INSURANCE COMPANY',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 12594,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCQQYyDaP3DCAqhp',
                      normLawFirmId: 'NORGgevuMK9QCEBrPK',
                      normLawFirmName: 'COLLECTION AT LAW, INC.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 12531,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCi6fHrRcZdTcH6v',
                      normLawFirmId: 'NORG5F9ZLQqoaMpkiW',
                      normLawFirmName: 'JENKINS, WAGNON & YOUNG, P.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 11143,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCMZEUnem2BzTidF',
                      normLawFirmId: 'NORGoiPkeCL2tDaEPq',
                      normLawFirmName: 'GREENBAUM LAW GROUP L.L.P.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 10720,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCEC9FWvPZVXrQPv',
                      normLawFirmId: 'NORG8nNrWRWsvWBY72',
                      normLawFirmName: 'WESTON LEGAL PLLC',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 10630,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCboNFVqAMpcPKTr',
                      normLawFirmId: 'NORGhHNEPncdCcc8wr',
                      normLawFirmName: 'MODLIN SLINSKY, P.A.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 10578,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCPGUCHU3hdbsPA4',
                      normLawFirmId: 'NORGket3jFADuimKvw',
                      normLawFirmName: 'PENA LEGAL, P.L.L.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 10577,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCTKbycxMX4mq5re',
                      normLawFirmId: 'NORGqJia3XUotojdmL',
                      normLawFirmName: 'THORSEN LEGAL, P.L.L.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 10576,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCC3qbtK97suDUcG',
                      normLawFirmId: 'NORG9rZbriEqHFuB7x',
                      normLawFirmName: 'AUSTIN LEGAL, P.L.L.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 10575,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCEoNxYAXWxYTzeV',
                      normLawFirmId: 'NORGHLtudxtAbv4Tt9',
                      normLawFirmName: 'TRUSTEN LEGAL, P.L.L.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 10575,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC9egDxZX6daAox5',
                      normLawFirmId: 'NORGeWGbLJKjs4SPxK',
                      normLawFirmName: 'STORM LEGAL, P.L.L.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 10574,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCVngkN9NXS3ty55',
                      normLawFirmId: 'NORGMCsx2v6FokMNE9',
                      normLawFirmName: 'HORN LEGAL P.L.L.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 10574,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCRKvHMD7EAp3JKT',
                      normLawFirmId: 'NORGMcj4JvZSQfhYTg',
                      normLawFirmName: 'SIMMONS LEGAL P.L.L.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 10574,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCD6KwR4CvE2uGQy',
                      normLawFirmId: 'NORGZP3at6Ha4tUFNw',
                      normLawFirmName: 'JEFFERSON LEGAL, P.L.L.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 10574,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC35wrCFXnoiKiEy',
                      normLawFirmId: 'NORGZtDffS7rEgbhGt',
                      normLawFirmName: 'NELSON LEGAL, P.L.L.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 10574,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCHbas8HiQu6arty',
                      normLawFirmId: 'NORGhNaYcEm7TePaCP',
                      normLawFirmName: 'ARMSTRONG LEGAL P.L.L.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 10574,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRChAEp7ZqGq4uruG',
                      normLawFirmId: 'NORGiQRgYr66tmtSnw',
                      normLawFirmName: 'CARLSON LEGAL, P.L.L.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 10574,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC55EYATQygzuw5m',
                      normLawFirmId: 'NORGp9RjENQEbdYyu4',
                      normLawFirmName: 'PIERSON LEGAL, P.L.L.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 10574,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCHNSYPNBcebVUPJ',
                      normLawFirmId: 'NORGqfxNCdPYz7dZkE',
                      normLawFirmName: 'BRONSTON LEGAL P.L.L.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 10466,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCBWnPg6pNNA3yTB',
                      normLawFirmId: 'NORGgKJi7USqJYHN8Y',
                      normLawFirmName: 'COLE, SCOTT & KISSANE, P.A.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 10251,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCN3zmJ4KgtysbiM',
                      normLawFirmId: 'NORGSjQVR8s7iYLdCQ',
                      normLawFirmName: 'KELLEY KRONENBERG, P.A.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 9516,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC8jBZRcMJ3j4Vdi',
                      normLawFirmId: 'NORGzGA2asAv9gdny3',
                      normLawFirmName: 'FARMAR LAW GROUP, P.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 9425,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCKH4n9QQVoUvBsV',
                      normLawFirmId: 'NORGX7i5qAiLNeZXtH',
                      normLawFirmName: 'MARCADIS SINGER P.A.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 9184,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCmhZZKhCh2n6Vsx',
                      normLawFirmId: 'NORGVqYzLjNPr9bY2p',
                      normLawFirmName: 'JENKINS & YOUNG INC.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 8818,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCF4tPNHTL77HLb2',
                      normLawFirmId: 'NORGnhivtXdCRkDfcC',
                      normLawFirmName: 'MARIN, ELJAIEK, LOPEZ & MARTINEZ, P.L.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 8755,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCcWvH6K3TSjzo6H',
                      normLawFirmId: 'NORGFbPRfzgncG7nFp',
                      normLawFirmName: 'LOBEL FINANCIAL CORPORATION',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 8675,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCN5Etp4LsBWji8t',
                      normLawFirmId: 'NORGj6b8FmpBPzvvhQ',
                      normLawFirmName: 'PIP GUIDE LEGAL L.L.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 8642,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCP2FJSHQufNv68B',
                      normLawFirmId: 'NORGpwPt32HTknfp4w',
                      normLawFirmName: 'LOBEL INVESTMENT CORPORATION',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 8589,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCdrBz9DahZDjKeH',
                      normLawFirmId: 'NORGcvch3mbdQa85Um',
                      normLawFirmName: 'THE DEGRASSE LAW FIRM, P.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 8491,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCXc9vQEytwcfTC9',
                      normLawFirmId: 'NORGLEbaeNnHEFqnKJ',
                      normLawFirmName: 'DEBSKI & ASSOCIATES, P.A.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 8402,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCfXmEW38DPxNDMq',
                      normLawFirmId: 'NORG9bMSbam4kYDZWi',
                      normLawFirmName: 'THE REESE GROUP',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 8265,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCe7WoToT2NhexAA',
                      normLawFirmId: 'NORGB7J6ctssnQN87k',
                      normLawFirmName: 'UNIVERSAL PROPERTY AND CASUALTY INSURANCE COMPANY',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 8265,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCFoqnAwidzuoZcq',
                      normLawFirmId: 'NORGUFkU3v5fKGp44J',
                      normLawFirmName: 'UNIVERSAL PROPERTY & CASUALTY INSURANCE COMPANY',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 8252,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCDjiYMruJrNDvJe',
                      normLawFirmId: 'NORGhpud9kM4pCc6sJ',
                      normLawFirmName: 'MALEN & ASSOCIATES, P.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 8135,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCNYPP6vAAa8HAGZ',
                      normLawFirmId: 'NORGE3WXkwfpniE7df',
                      normLawFirmName: 'MIDLAND PROPERTY MANAGEMENT, INC.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 8135,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCggkZJjKbTimor6',
                      normLawFirmId: 'NORGFQaPexpP3dzRTR',
                      normLawFirmName: 'MIDLAND I-20 MANAGEMENT, INC.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 8135,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCoT7LJFohKh2Yyy',
                      normLawFirmId: 'NORGKH7HuSNuvyStu8',
                      normLawFirmName: 'MIDLAND PLATINUM MANAGEMENT, INC.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 8135,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCbjwMNj7nk27zKR',
                      normLawFirmId: 'NORGKVnVGbepDGKc79',
                      normLawFirmName: 'MIDLAND TPS MANAGEMENT, INC.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 8135,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCRyVqZYUGu9nkzy',
                      normLawFirmId: 'NORGWKAazzK4BS3SM7',
                      normLawFirmName: 'MIDLAND POOL MANAGEMENT, INC.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 8135,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCXnLbhgo9RBAbCD',
                      normLawFirmId: 'NORGtxhUFsZqW2FSJQ',
                      normLawFirmName: 'MIDLAND HOTEL MANAGEMENT, INC.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 8135,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCUHKSc7EjCBS65Z',
                      normLawFirmId: 'NORGxz7dYvvASfviH7',
                      normLawFirmName: 'MIDLAND INVESTMENT MANAGEMENT INC.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 7924,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC5FRXx9EMuFm7RD',
                      normLawFirmId: 'NORGXRj94BuQRJ9FqP',
                      normLawFirmName: 'LAW OFFICES OF ROBERT S. GITMEID, P.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 7804,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCKFRJuDLvYqrdJC',
                      normLawFirmId: 'NORGRZYpSaKkQodJFg',
                      normLawFirmName: 'AT COLLECTION, INC.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 7791,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRC5ideDhBr2ETDWY',
                      normLawFirmId: 'NORG5Q9D37Bm9ktvc2',
                      normLawFirmName: 'IF COLLECTION INC.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 7791,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCCB88NNSBACUqbP',
                      normLawFirmId: 'NORGGhj2tnmzff7v7D',
                      normLawFirmName: 'OPTIQUE AT THE RODEO COLLECTION, INC.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 7791,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCLYaxyE6JvAWjcM',
                      normLawFirmId: 'NORGpGGiicNGAvaBBy',
                      normLawFirmName: 'JR COLLECTION, INC.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 7791,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCVXRsp8FQeHJwe2',
                      normLawFirmId: 'NORGxSGAysPZftM85m',
                      normLawFirmName: 'CALIFORNIA COLLECTION AGENCY OF SAN FRANCISCO, INC.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 7655,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCCXCUkD7L9z3nL8',
                      normLawFirmId: 'NORGZfEzC6q48vu2Ae',
                      normLawFirmName: 'BLEIER & COX, L.L.P.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 7331,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCFZA8CPWbah65GG',
                      normLawFirmId: 'NORGHDsq3ERU43rAah',
                      normLawFirmName: 'MCDOWELL ASSOCIATES, L.L.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 7331,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCbzFgQ9ehphREDi',
                      normLawFirmId: 'NORGNkaPHYvtN64CW7',
                      normLawFirmName: 'MCDOWELL ASSOCIATES, INC.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 7331,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCSsHnz7opBfSTec',
                      normLawFirmId: 'NORGr6PBN2vKdKubSo',
                      normLawFirmName: 'INDUSTRIAL AND COMMERCIAL MARKETING, INC.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                    {
                      caseCount: 7300,
                      caseSearchAPI:
                        'https://enterpriseapi.unicourt.com/caseSearch/CSRCZzChx9aEdGnukE',
                      normLawFirmId: 'NORGUDLPNUy82Mv2fC',
                      normLawFirmName: 'MORGAN & MORGAN DESIGNS, L.C.',
                      object: 'CaseCountAnalyticsByNormLawFirm',
                    },
                  ],
                  totalCaseCount: 1608649,
                  totalNormLawFirmCount: 26815,
                  totalPages: 269,
                },
              },
            },
            schema: resolver(toStandardSchemaV1(CaseCountAnalyticsByNormLawFirmResponseSchema)),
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
    summary: 'Case Count Analytics by Norm Law Firm.',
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
