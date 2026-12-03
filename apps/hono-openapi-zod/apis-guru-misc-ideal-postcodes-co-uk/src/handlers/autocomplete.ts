import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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

export const autocompleteHandler = new Hono()
  .get(
    '/autocomplete/addresses',
    describeRoute({
      description:
        "The address autocomplete API returns a list of address suggestions that match the query ordered by relevance.\n\nThis API can be used to power realtime address finders, also known as address autofill or address autocomplete.\n\nConsider using our Address Autocomplete JavaScript libraries to add address lookup to a form in moments.\n\n## Implementing Address Autocomplete\n\nRapid address autocompletion using our Address Autocomplete API is a 2 step process.\n\n1. Retrieve partial address suggestions via `/autocomplete/addresses`\n2. Retrieve the entire address with the ID provided in the suggestion\n\nStep 2 will decrement your lookup balance.\n\nPlease note, this API is not intended to be a free standalone resource.\n\n## Filters\n\nYou can strictly narrow your result by adding filters to your querystring. For instance, you can restrict to postcode `SW1A 2AA` by appending `postcode=sw1a2aa`.\n\nIf a filter term is invalid, e.g. `postcode=SW1A2AAA`, then an empty result set is returned and no lookup is incurred.\n\nYou can also scope using multiple terms for the same filter with a comma separated list of terms. E.g. Restrict results to E1, E2 and E3 outward codes: `postcode_outward=e1,e2,e3`. Multiple terms are `OR`'ed, i.e. the matching result sets are combined.\n\nAll filters can accept multiple terms unless stated otherwise below.\n\nFilters can also be combined. E.g. Restrict results to small user organisations in the N postcode area: `su_organisation_indicator=Y&postcode_area=n`. Multiple filters are `AND`'ed, i.e. each additional filter narrows the result set.\n\nA maximum of **10** terms are allowed across all filters.\n\n## Biases\n\nYou can boost certain addresses results that match specific address criteria. All bias searches are prefixed with `bias_`.\n\nBiasing (unlike filtering) also allow unmatched addresses to appear with lower precedence.\n\nFor instance, can boost addresses with postcode areas `SW` and `SE` by appending `bias_postcode_area=SW,SE`.\n\nNo bias effect applies to bias terms that are invalid. e.g. `bias_postcode=SW1A2AAA`\n\nYou may scope using multiple terms for the same bias with a comma separated list of terms. E.g. Restrict results to `E1`, `E2` and `E3` outward codes: <code>bias_postcode_outward=e1,e2,e3</code>.\n\nAll biases can accept multiple terms unless stated otherwise below.\n\nA combined maximum of **5** terms are allowed across all biases.\n\n## Suggestion Format\n\nThe suggestion format is prone to change over time. Attempts to parse the suggestion may result in your integration breaking. Instead use the suggestion as-is.\n\n## Rate Limiting\n\nYou can make up to 3000 requests to the autocomplete API within a 5 minute span. The HTTP Header contains information on your current rate limit.\n\n| Header                  | Description                                                                            |\n| ----------------------- | -------------------------------------------------------------------------------------- |\n| `X-RateLimit-Limit`     | The maximum number of requests that can be made in 5 minutes                           |\n| `X-RateLimit-Remaining` | The remaining requests within the current rate limit window                            |\n| `X-RateLimit-Reset`     | The time when the rate limit window resets in Unix Time (seconds) or UTC Epoch seconds |\n\n## Pricing\n\nThis API currently does not affect your balance. However, resolving a suggestion into a full address requires a paid request.\n\nPlease note, this API is not intended as a standalone free resource. Integrations that consistently make autocomplete requests without a paid request to resolve an address may be disrupted via tightened rate limits. Continued misuse will result in account suspension.\n",
      operationId: 'AddressAutocomplete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AutocompleteResponseSchema) } },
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
          content: { 'application/json': { schema: resolver(BadRequestResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Find Address',
      tags: ['Address Search'],
    }),
    validator(
      'query',
      z.object({
        api_key: ApiKeyParamSchema.exactOptional(),
        query: z.string().exactOptional(),
        context: ContextSchema.exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(10)
          .meta({
            description:
              'Specifies the maximum number of suggestions to retrieve.\n\nBy default the limit is 10, unless a postcode is queried (then all addresses at that postcode will be returned). Limit can be shortened to `l=`\n',
            examples: [5],
          })
          .exactOptional(),
        postcode_outward: PostcodeOutwardParamSchema.exactOptional(),
        postcode: PostcodeParamSchema.exactOptional(),
        postcode_area: PostcodeAreaParamSchema.exactOptional(),
        postcode_sector: PostcodeSectorParamSchema.exactOptional(),
        post_town: PostTownParamSchema.exactOptional(),
        uprn: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'Filters by UPRN. Does not accept comma separated terms. Only a single term is permitted',
            examples: ['100023336956'],
          })
          .exactOptional(),
        country: CountryParamSchema.exactOptional(),
        postcode_type: PostcodeTypeParamSchema.exactOptional(),
        su_organisation_indicator: SmallUserParamSchema.exactOptional(),
        box: BoxParamSchema.exactOptional(),
        bias_postcode_outward: BiasPostcodeOutwardParamSchema.exactOptional(),
        bias_postcode: BiasPostcodeParamSchema.exactOptional(),
        bias_postcode_area: BiasPostcodeAreaParamSchema.exactOptional(),
        bias_postcode_sector: BiasPostcodeSectorParamSchema.exactOptional(),
        bias_post_town: BiasPosttownParamSchema.exactOptional(),
        bias_thoroughfare: BiasThoroughfareParamSchema.exactOptional(),
        bias_country: BiasCountryParamSchema.exactOptional(),
        bias_lonlat: BiasLonLatParamSchema.exactOptional(),
        bias_ip: BiasIpParamSchema.exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(GbrResolveAddressResponseSchema) } },
          description: 'Success',
          headers: {},
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Resource not found',
        },
      },
      summary: 'Resolve Address (GBR)',
      tags: ['Address Search'],
    }),
    validator('param', z.object({ address: z.string() })),
    validator('query', z.object({ api_key: ApiKeyParamSchema.exactOptional() })),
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
          content: { 'application/json': { schema: resolver(UsaResolveAddressResponseSchema) } },
          description: 'Success',
          headers: {},
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Resource not found',
        },
      },
      summary: 'Resolve Address (USA)',
      tags: ['Address Search'],
    }),
    validator('param', z.object({ address: z.string() })),
    validator('query', z.object({ api_key: ApiKeyParamSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
