import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        api_key: ApiKeyParamSchema,
        query: z.string().exactOptional(),
        country_iso: CountryIsoParamSchema.exactOptional(),
        bias_country_iso: BiasCountryIsoParamSchema.exactOptional(),
        bias_lonlat: BiasLonLatParamSchema.exactOptional(),
        bias_ip: BiasIpParamSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/places/$:place',
    sValidator('param', z.object({ place: z.string() })),
    sValidator('query', z.object({ api_key: ApiKeyParamSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
