import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    v.object({
      api_key: ApiKeyParamSchema,
      query: v.optional(v.string()),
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
      page: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          '0',
        ),
        v.description(
          '0 indexed indicator of the page of results to receive. Virtually all postcode results are returned on page 0. \n\nA small number of Multiple Residence postcodes may need pagination (i.e. have more than 100 premises).\n',
        ),
        v.metadata({ examples: [0], default: 0 }),
      ),
      filter: v.optional(FilterParamSchema),
      lon: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -90, maximum: 90 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(-90),
            v.maxValue(90),
          ),
          v.description(
            'Longitude query for reverse geocoding.\n\nAn accompanying latitude (lat=) query must be submitted for a valid reverse geocode query.\n',
          ),
          v.metadata({ examples: [-0.12767] }),
        ),
      ),
      lat: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -90, maximum: 90 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(-90),
            v.maxValue(90),
          ),
          v.description(
            'Latitude query for reverse geocoding.\n\nAn accompanying longitude (lon=) query must be submitted for a valid reverse geocode query.\n',
          ),
          v.metadata({ examples: [51.503541] }),
        ),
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
