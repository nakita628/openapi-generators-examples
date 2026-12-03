import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AddressResponseSchema,
  ApiKeyParamSchema,
  BadRequestResponseSchema,
  BiasCountryParamSchema,
  BiasLonLatParamSchema,
  BiasPostcodeAreaParamSchema,
  BiasPostcodeOutwardParamSchema,
  BiasPostcodeParamSchema,
  BiasPostcodeSectorParamSchema,
  BiasPosttownParamSchema,
  BiasThoroughfareParamSchema,
  BoxParamSchema,
  CountryParamSchema,
  FilterParamSchema,
  PostTownParamSchema,
  PostcodeAreaParamSchema,
  PostcodeNotFoundResponseSchema,
  PostcodeOutwardParamSchema,
  PostcodeParamSchema,
  PostcodeSectorParamSchema,
  PostcodeTypeParamSchema,
  SmallUserParamSchema,
} from '../components'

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

export const addressesHandler = new Hono().get(
  '/addresses',
  describeRoute({
    description:
      'Extract a list of complete addresses that match the query ordered by relevance score. This query accepts an optional limit and page query (defaults to 10 and 0 respectively).\n\nIf a valid postcode is passed as the query string, the entire address list for that postcode is passed as a result. Note, in these cases, limit and page parameters are ignored.\n\nThis API is designed as a multi-purpose tool for generating address lists, cleansing and wholesale data extraction according to specific parameters.\n\nFor address autocomplete, see our address finder API - which is designed for speed and address completion.\n\n## Reverse Geocoding\n\nReturn a list of addresses around a point using the lon= and lat= querystring arguments. Addresses will be sorted in order of distance to the point. The search radius is 100m.\n\n## Filters\n\nYou can strictly narrow your result by adding filters to your query string which correspond with an address attribute.\n\nFor instance, you can restrict to postcode `SW1A 2AA` by appending `postcode=sw1a2aa`.\n\nIf a filter term is invalid, e.g. `postcode=SW1A2AAA`, then an empty result set is returned and no lookup is incurred.\n\nYou can also scope using multiple terms for the same filter with a comma separated list of terms. E.g. Restrict results to E1, E2 and E3 outward codes: `postcode_outward=e1,e2,e3`. Multiple terms are `OR`\'ed, i.e. the matching result sets are combined.\n\nAll filters can accept multiple terms unless stated otherwise below.\n\nMultiple filters can also be combined. E.g. Restrict results to small user organisations in the N postcode area: `su_organisation_indicator=Y&postcode_area=n`. Multiple filters are `AND`\'ed, i.e. each additional filter narrows the result set.\n\nA combined maximum of 5 terms are allowed across all filters.\n\n## Biases\n\nYou can boost certain addresses results that correspond with a certain address attribute. All bias searches are prefixed with `bias_`.\n\nBiased searches, unlike filtered searches, also allow unmatched addresses to appear . These will rank lower.\n\nFor instance, you can boost addresses with postcode areas `SW` and `SE` by appending `bias_postcode_area=SW,SE`.\n\nIf a bias term is invalid, e.g. `bias_postcode=SW1A2AAA` no bias effect is applied.\n\nYou may scope using multiple terms for the same bias with a comma separated list of terms. E.g. Restrict results to `E1`, `E2` and `E3` outward codes: `bias_postcode_outward=e1,e2,e3`.\n\nAll biases can accept multiple terms unless stated otherwise below.\n\nA combined maximum of 5 terms are allowed across all biases.\n\n## Search by Postcode and Building Name or Number\n\nSearch by postcode and building attribute with the postcode filter and query argument. E.g. For "SW1A 2AA Prime Minister" `/v1/addresses?postcode=sw1a2aa&q=prime minister`.\n\nThe advantage of using filters is a postcode mismatch does not result in a lookup as no results are returned.\n\n#### Search By UPRN\n\nSearch by UPRN using the `uprn` filter and excluding the query argument. E.g. `/v1/addresses?uprn=100`.\n\n## Testing\n\n- **ID1 1QD** Returns a successful query response `2000`\n- **ID1 KFA** Returns an empty query response `2000`\n- **ID1 CLIP** Returns "no lookups remaining" error `4020`\n- **ID1 CHOP** Returns "daily (or individual) lookup limit breached" error `4021`\n\nTest request undergo the usual authentication and restriction rules. This is to help surface any issues that occur during implementation and does not cost you a lookup.\n',
    operationId: 'Addresses',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AddressResponseSchema)) },
        },
        description: 'Success',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(BadRequestResponseSchema)) },
        },
        description: 'Bad Request',
      },
      '404': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PostcodeNotFoundResponseSchema)),
          },
        },
        description: 'Postcode Not Found',
      },
    },
    summary: 'Extract Addresses',
    tags: ['UK'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        api_key: ApiKeyParamSchema,
        query: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        filter: Type.Optional(FilterParamSchema),
        lon: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= -90,
                () => 'must be >= -90',
              ),
              (value) => Number(value) <= 90,
              () => 'must be <= 90',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        lat: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= -90,
                () => 'must be >= -90',
              ),
              (value) => Number(value) <= 90,
              () => 'must be <= 90',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        postcode_outward: Type.Optional(PostcodeOutwardParamSchema),
        postcode: Type.Optional(PostcodeParamSchema),
        postcode_area: Type.Optional(PostcodeAreaParamSchema),
        postcode_sector: Type.Optional(PostcodeSectorParamSchema),
        post_town: Type.Optional(PostTownParamSchema),
        uprn: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        country: Type.Optional(CountryParamSchema),
        postcode_type: Type.Optional(PostcodeTypeParamSchema),
        su_organisation_indicator: Type.Optional(SmallUserParamSchema),
        box: Type.Optional(BoxParamSchema),
        bias_postcode_outward: Type.Optional(BiasPostcodeOutwardParamSchema),
        bias_postcode: Type.Optional(BiasPostcodeParamSchema),
        bias_postcode_area: Type.Optional(BiasPostcodeAreaParamSchema),
        bias_postcode_sector: Type.Optional(BiasPostcodeSectorParamSchema),
        bias_post_town: Type.Optional(BiasPosttownParamSchema),
        bias_thoroughfare: Type.Optional(BiasThoroughfareParamSchema),
        bias_country: Type.Optional(BiasCountryParamSchema),
        bias_lonlat: Type.Optional(BiasLonLatParamSchema),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
