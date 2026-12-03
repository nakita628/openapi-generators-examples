import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
  tbValidator(
    'query',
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
  (c) => { throw new Error('Not implemented') },
)
