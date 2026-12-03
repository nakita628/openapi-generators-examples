import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const geoIpHandler = new Hono().get(
  '/GeoIP',
  sValidator(
    'query',
    type({ key: 'string', 'params?': 'string', 'lang?': 'string', 'format?': 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
