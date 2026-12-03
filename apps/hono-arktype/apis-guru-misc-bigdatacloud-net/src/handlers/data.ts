import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const dataHandler = new Hono()
  .get(
    '/data/ip-geolocation-full',
    sValidator('query', type({ 'ip?': 'string', 'localityLanguage?': 'string', 'key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data/ip-geolocation-with-confidence',
    sValidator('query', type({ 'ip?': 'string', 'localityLanguage?': 'string', 'key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
