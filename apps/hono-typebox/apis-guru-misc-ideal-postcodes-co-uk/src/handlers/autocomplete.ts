import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/autocomplete/addresses/:address/gbr',
    tbValidator('param', Type.Object({ address: Type.String() })),
    tbValidator('query', Type.Object({ api_key: Type.Optional(ApiKeyParamSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/autocomplete/addresses/:address/usa',
    tbValidator('param', Type.Object({ address: Type.String() })),
    tbValidator('query', Type.Object({ api_key: Type.Optional(ApiKeyParamSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
