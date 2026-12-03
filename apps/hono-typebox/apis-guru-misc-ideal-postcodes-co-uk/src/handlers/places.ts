import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        api_key: ApiKeyParamSchema,
        query: Type.Optional(Type.String()),
        country_iso: Type.Optional(CountryIsoParamSchema),
        bias_country_iso: Type.Optional(BiasCountryIsoParamSchema),
        bias_lonlat: Type.Optional(BiasLonLatParamSchema),
        bias_ip: Type.Optional(BiasIpParamSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/places/$:place',
    tbValidator('param', Type.Object({ place: Type.String() })),
    tbValidator('query', Type.Object({ api_key: Type.Optional(ApiKeyParamSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
