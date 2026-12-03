import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  ApiKeyParamSchema,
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
  PostTownParamSchema,
  PostcodeAreaParamSchema,
  PostcodeOutwardParamSchema,
  PostcodeParamSchema,
  PostcodeSectorParamSchema,
  PostcodeTypeParamSchema,
  SmallUserParamSchema,
} from '../components'

export const autocompleteHandler = new Hono()
  .get(
    '/autocomplete/addresses',
    sValidator(
      'query',
      v.object({
        api_key: v.optional(ApiKeyParamSchema),
        query: v.optional(v.string()),
        context: v.optional(ContextSchema),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.description(
            'Specifies the maximum number of suggestions to retrieve.\n\nBy default the limit is 10, unless a postcode is queried (then all addresses at that postcode will be returned). Limit can be shortened to `l=`\n',
          ),
          v.metadata({ examples: [5], default: 10 }),
        ),
        postcode_outward: v.optional(PostcodeOutwardParamSchema),
        postcode: v.optional(PostcodeParamSchema),
        postcode_area: v.optional(PostcodeAreaParamSchema),
        postcode_sector: v.optional(PostcodeSectorParamSchema),
        post_town: v.optional(PostTownParamSchema),
        uprn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'Filters by UPRN. Does not accept comma separated terms. Only a single term is permitted',
            ),
            v.metadata({ examples: ['100023336956'] }),
          ),
        ),
        country: v.optional(CountryParamSchema),
        postcode_type: v.optional(PostcodeTypeParamSchema),
        su_organisation_indicator: v.optional(SmallUserParamSchema),
        box: v.optional(BoxParamSchema),
        bias_postcode_outward: v.optional(BiasPostcodeOutwardParamSchema),
        bias_postcode: v.optional(BiasPostcodeParamSchema),
        bias_postcode_area: v.optional(BiasPostcodeAreaParamSchema),
        bias_postcode_sector: v.optional(BiasPostcodeSectorParamSchema),
        bias_post_town: v.optional(BiasPosttownParamSchema),
        bias_thoroughfare: v.optional(BiasThoroughfareParamSchema),
        bias_country: v.optional(BiasCountryParamSchema),
        bias_lonlat: v.optional(BiasLonLatParamSchema),
        bias_ip: v.optional(BiasIpParamSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/autocomplete/addresses/:address/gbr',
    sValidator('param', v.object({ address: v.string() })),
    sValidator('query', v.partial(v.object({ api_key: ApiKeyParamSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/autocomplete/addresses/:address/usa',
    sValidator('param', v.object({ address: v.string() })),
    sValidator('query', v.partial(v.object({ api_key: ApiKeyParamSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
