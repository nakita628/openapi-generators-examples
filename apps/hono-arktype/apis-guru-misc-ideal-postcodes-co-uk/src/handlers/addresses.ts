import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  ApiKeyParamSchema,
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
  PostcodeOutwardParamSchema,
  PostcodeParamSchema,
  PostcodeSectorParamSchema,
  PostcodeTypeParamSchema,
  SmallUserParamSchema,
} from '../components'

export const addressesHandler = new Hono().get(
  '/addresses',
  sValidator(
    'query',
    type({
      api_key: ApiKeyParamSchema,
      'query?': 'string',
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
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0')
        .describe(
          '0 indexed indicator of the page of results to receive. Virtually all postcode results are returned on page 0. \n\nA small number of Multiple Residence postcodes may need pagination (i.e. have more than 100 premises).\n',
        ),
      'filter?': FilterParamSchema,
      'lon?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(
          type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .atLeast(-90)
            .atMost(90),
        )
        .describe(
          'Longitude query for reverse geocoding.\n\nAn accompanying latitude (lat=) query must be submitted for a valid reverse geocode query.\n',
        ),
      'lat?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(
          type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .atLeast(-90)
            .atMost(90),
        )
        .describe(
          'Latitude query for reverse geocoding.\n\nAn accompanying longitude (lon=) query must be submitted for a valid reverse geocode query.\n',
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
