import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ address: z.string() })),
    sValidator('query', z.object({ api_key: ApiKeyParamSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/autocomplete/addresses/:address/usa',
    sValidator('param', z.object({ address: z.string() })),
    sValidator('query', z.object({ api_key: ApiKeyParamSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
