import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ComplexBetRequestBodySchema, SingleBetRequestBodySchema } from '../components'

export const betHandler = new Hono()
  .post(
    '/bet/complex',
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'exclude?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator(
      'header',
      type({
        apikey: type('string').and(/^[a-zA-Z0-9]{19,50}$/),
        apisecret: type('string').and(/^[a-zA-Z0-9]{19,50}$/),
        apiticket: type('string').and(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/),
      }),
    ),
    sValidator('json', ComplexBetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bet/single',
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'exclude?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator(
      'header',
      type({
        apikey: type('string').and(/^[a-zA-Z0-9]{19,50}$/),
        apisecret: type('string').and(/^[a-zA-Z0-9]{19,50}$/),
        apiticket: type('string').and(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/),
      }),
    ),
    sValidator('json', SingleBetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
