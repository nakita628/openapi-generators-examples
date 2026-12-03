import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApiKeyParamSchema,
  AutocompleteResponseSchema,
  BadRequestResponseSchema,
  BiasCountryParamSchema,
  BiasIpParamSchema,
  BiasLonLatParamSchema,
  BiasPostcodeAreaParamSchema,
  BiasPostcodeOutwardParamSchema,
  BiasPostcodeParamSchema,
  BiasPostcodeSectorParamSchema,
  BiasPosttownParamSchema,
  BiasThoroughfareParamSchema,
  BoxParamSchema,
  ContextSchema,
  CountryParamSchema,
  ErrorResponseSchema,
  GbrResolveAddressResponseSchema,
  PostTownParamSchema,
  PostcodeAreaParamSchema,
  PostcodeOutwardParamSchema,
  PostcodeParamSchema,
  PostcodeSectorParamSchema,
  PostcodeTypeParamSchema,
  SmallUserParamSchema,
  UsaResolveAddressResponseSchema,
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

export const autocompleteHandler = new Hono()
  .get(
    '/autocomplete/addresses',
    describeRoute({
      description:
        "The address autocomplete API returns a list of address suggestions that match the query ordered by relevance.\n\nThis API can be used to power realtime address finders, also known as address autofill or address autocomplete.\n\nConsider using our Address Autocomplete JavaScript libraries to add address lookup to a form in moments.\n\n## Implementing Address Autocomplete\n\nRapid address autocompletion using our Address Autocomplete API is a 2 step process.\n\n1. Retrieve partial address suggestions via `/autocomplete/addresses`\n2. Retrieve the entire address with the ID provided in the suggestion\n\nStep 2 will decrement your lookup balance.\n\nPlease note, this API is not intended to be a free standalone resource.\n\n## Filters\n\nYou can strictly narrow your result by adding filters to your querystring. For instance, you can restrict to postcode `SW1A 2AA` by appending `postcode=sw1a2aa`.\n\nIf a filter term is invalid, e.g. `postcode=SW1A2AAA`, then an empty result set is returned and no lookup is incurred.\n\nYou can also scope using multiple terms for the same filter with a comma separated list of terms. E.g. Restrict results to E1, E2 and E3 outward codes: `postcode_outward=e1,e2,e3`. Multiple terms are `OR`'ed, i.e. the matching result sets are combined.\n\nAll filters can accept multiple terms unless stated otherwise below.\n\nFilters can also be combined. E.g. Restrict results to small user organisations in the N postcode area: `su_organisation_indicator=Y&postcode_area=n`. Multiple filters are `AND`'ed, i.e. each additional filter narrows the result set.\n\nA maximum of **10** terms are allowed across all filters.\n\n## Biases\n\nYou can boost certain addresses results that match specific address criteria. All bias searches are prefixed with `bias_`.\n\nBiasing (unlike filtering) also allow unmatched addresses to appear with lower precedence.\n\nFor instance, can boost addresses with postcode areas `SW` and `SE` by appending `bias_postcode_area=SW,SE`.\n\nNo bias effect applies to bias terms that are invalid. e.g. `bias_postcode=SW1A2AAA`\n\nYou may scope using multiple terms for the same bias with a comma separated list of terms. E.g. Restrict results to `E1`, `E2` and `E3` outward codes: <code>bias_postcode_outward=e1,e2,e3</code>.\n\nAll biases can accept multiple terms unless stated otherwise below.\n\nA combined maximum of **5** terms are allowed across all biases.\n\n## Suggestion Format\n\nThe suggestion format is prone to change over time. Attempts to parse the suggestion may result in your integration breaking. Instead use the suggestion as-is.\n\n## Rate Limiting\n\nYou can make up to 3000 requests to the autocomplete API within a 5 minute span. The HTTP Header contains information on your current rate limit.\n\n| Header                  | Description                                                                            |\n| ----------------------- | -------------------------------------------------------------------------------------- |\n| `X-RateLimit-Limit`     | The maximum number of requests that can be made in 5 minutes                           |\n| `X-RateLimit-Remaining` | The remaining requests within the current rate limit window                            |\n| `X-RateLimit-Reset`     | The time when the rate limit window resets in Unix Time (seconds) or UTC Epoch seconds |\n\n## Pricing\n\nThis API currently does not affect your balance. However, resolving a suggestion into a full address requires a paid request.\n\nPlease note, this API is not intended as a standalone free resource. Integrations that consistently make autocomplete requests without a paid request to resolve an address may be disrupted via tightened rate limits. Continued misuse will result in account suspension.\n",
      operationId: 'AddressAutocomplete',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AutocompleteResponseSchema)),
            },
          },
          description: 'Success',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The maximum number of requests that can be made in 5 minutes',
              schema: { format: 'int32', type: 'number' },
            },
            'X-RateLimit-Remaining': {
              description: 'The remaining requests within the current rate limit window',
              schema: { format: 'int32', type: 'number' },
            },
            'X-RateLimit-Reset': {
              description:
                'The time when the rate limit window resets in Unix Time (seconds) or UTC Epoch seconds.\n',
              schema: { format: 'int32', type: 'number' },
            },
          },
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestResponseSchema)) },
          },
          description: 'Bad Request',
        },
      },
      summary: 'Find Address',
      tags: ['Address Search'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.Optional(ApiKeyParamSchema),
          query: Type.Optional(Type.String()),
          context: Type.Optional(ContextSchema),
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
          bias_ip: Type.Optional(BiasIpParamSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/autocomplete/addresses/:address/gbr',
    describeRoute({
      description:
        'Resolves an address autocompletion by its address ID.\n\nResolved addresses (including global addresses) are returned in a UK format (up to 3 address lines) using UK nomenclature (like postcode and county).\n',
      operationId: 'Resolve',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GbrResolveAddressResponseSchema)),
            },
          },
          description: 'Success',
          headers: {},
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Resource not found',
        },
      },
      summary: 'Resolve Address (GBR)',
      tags: ['Address Search'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ address: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ api_key: Type.Optional(ApiKeyParamSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/autocomplete/addresses/:address/usa',
    describeRoute({
      description:
        'Resolves an address autocompletion by its address ID.\n\nResolved addresses (including global addresses) are returned in a US format (up to 2 address lines) using US nomenclature (like zipcode, state and city).\n',
      operationId: 'ResolveUsa',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UsaResolveAddressResponseSchema)),
            },
          },
          description: 'Success',
          headers: {},
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Resource not found',
        },
      },
      summary: 'Resolve Address (USA)',
      tags: ['Address Search'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ address: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ api_key: Type.Optional(ApiKeyParamSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
