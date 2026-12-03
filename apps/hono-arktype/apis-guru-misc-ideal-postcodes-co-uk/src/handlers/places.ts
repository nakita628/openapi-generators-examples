import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        api_key: ApiKeyParamSchema,
        'query?': 'string',
        'country_iso?': CountryIsoParamSchema,
        'bias_country_iso?': BiasCountryIsoParamSchema,
        'bias_lonlat?': BiasLonLatParamSchema,
        'bias_ip?': BiasIpParamSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/places/$:place',
    sValidator('param', type({ place: 'string' })),
    sValidator('query', type({ 'api_key?': ApiKeyParamSchema })),
    (c) => { throw new Error('Not implemented') },
  )
