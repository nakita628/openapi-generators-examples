import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        api_key: ApiKeyParamSchema,
        query: v.optional(v.string()),
        country_iso: v.optional(CountryIsoParamSchema),
        bias_country_iso: v.optional(BiasCountryIsoParamSchema),
        bias_lonlat: v.optional(BiasLonLatParamSchema),
        bias_ip: v.optional(BiasIpParamSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/places/$:place',
    sValidator('param', v.object({ place: v.string() })),
    sValidator('query', v.partial(v.object({ api_key: ApiKeyParamSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
