import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  ApiKeyParamSchema,
  BiasCountryIsoParamSchema,
  BiasIpParamSchema,
  BiasLonLatParamSchema,
  CountryIsoParamSchema,
} from '../components'

export const placesHandler = new Hono()
  .get(
    '/places',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: ApiKeyParamSchema,
          query: Schema.optionalKey(Schema.String),
          country_iso: Schema.optionalKey(CountryIsoParamSchema),
          bias_country_iso: Schema.optionalKey(BiasCountryIsoParamSchema),
          bias_lonlat: Schema.optionalKey(BiasLonLatParamSchema),
          bias_ip: Schema.optionalKey(BiasIpParamSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/places/$:place',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ place: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.optionalKey(ApiKeyParamSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
