import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const sessionsHandler = new Hono().post(
  '/sessions/',
  sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
  sValidator(
    'json',
    type({
      public: type({
        customSessionKeys: type({
          value: type('string').describe('Order Configuration criteria'),
        }).describe('Contains every schema criteria. This is a serialized JSON object'),
      }).describe('Object to register session criteria'),
    }).describe(''),
  ),
  (c) => { throw new Error('Not implemented') },
)
