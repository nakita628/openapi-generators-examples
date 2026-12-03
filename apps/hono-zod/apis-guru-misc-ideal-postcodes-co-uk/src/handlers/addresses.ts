import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    z.object({
      api_key: ApiKeyParamSchema,
      query: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(10)
        .meta({
          description:
            'Specifies the maximum number of suggestions to retrieve.\n\nBy default the limit is 10, unless a postcode is queried (then all addresses at that postcode will be returned). Limit can be shortened to `l=`\n',
          examples: [5],
        })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(0)
        .meta({
          description:
            '0 indexed indicator of the page of results to receive. Virtually all postcode results are returned on page 0. \n\nA small number of Multiple Residence postcodes may need pagination (i.e. have more than 100 premises).\n',
          examples: [0],
        })
        .exactOptional(),
      filter: FilterParamSchema.exactOptional(),
      lon: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32().min(-90).max(90),
        )
        .meta({
          description:
            'Longitude query for reverse geocoding.\n\nAn accompanying latitude (lat=) query must be submitted for a valid reverse geocode query.\n',
          examples: [-0.12767],
        })
        .exactOptional(),
      lat: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32().min(-90).max(90),
        )
        .meta({
          description:
            'Latitude query for reverse geocoding.\n\nAn accompanying longitude (lon=) query must be submitted for a valid reverse geocode query.\n',
          examples: [51.503541],
        })
        .exactOptional(),
      postcode_outward: PostcodeOutwardParamSchema.exactOptional(),
      postcode: PostcodeParamSchema.exactOptional(),
      postcode_area: PostcodeAreaParamSchema.exactOptional(),
      postcode_sector: PostcodeSectorParamSchema.exactOptional(),
      post_town: PostTownParamSchema.exactOptional(),
      uprn: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
