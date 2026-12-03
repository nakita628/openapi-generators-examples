import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const geocodeReverseHandler = new Hono().get(
  '/geocode-reverse',
  sValidator(
    'query',
    type({
      latitude: 'string',
      longitude: 'string',
      'language-code?': 'string',
      'zoom?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
