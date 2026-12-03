import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'api_key?': ApiKeyParamSchema,
        'query?': 'string',
        'context?': ContextSchema,
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          )
          .describe(
            'Specifies the maximum number of suggestions to retrieve.\n\nBy default the limit is 10, unless a postcode is queried (then all addresses at that postcode will be returned). Limit can be shortened to `l=`\n',
          ),
        'postcode_outward?': PostcodeOutwardParamSchema,
        'postcode?': PostcodeParamSchema,
        'postcode_area?': PostcodeAreaParamSchema,
        'postcode_sector?': PostcodeSectorParamSchema,
        'post_town?': PostTownParamSchema,
        'uprn?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Filters by UPRN. Does not accept comma separated terms. Only a single term is permitted',
          ),
        'country?': CountryParamSchema,
        'postcode_type?': PostcodeTypeParamSchema,
        'su_organisation_indicator?': SmallUserParamSchema,
        'box?': BoxParamSchema,
        'bias_postcode_outward?': BiasPostcodeOutwardParamSchema,
        'bias_postcode?': BiasPostcodeParamSchema,
        'bias_postcode_area?': BiasPostcodeAreaParamSchema,
        'bias_postcode_sector?': BiasPostcodeSectorParamSchema,
        'bias_post_town?': BiasPosttownParamSchema,
        'bias_thoroughfare?': BiasThoroughfareParamSchema,
        'bias_country?': BiasCountryParamSchema,
        'bias_lonlat?': BiasLonLatParamSchema,
        'bias_ip?': BiasIpParamSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/autocomplete/addresses/:address/gbr',
    sValidator('param', type({ address: 'string' })),
    sValidator('query', type({ 'api_key?': ApiKeyParamSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/autocomplete/addresses/:address/usa',
    sValidator('param', type({ address: 'string' })),
    sValidator('query', type({ 'api_key?': ApiKeyParamSchema })),
    (c) => { throw new Error('Not implemented') },
  )
