import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const lookupHandler = new Hono()
  .post(
    '/lookup',
    sValidator(
      'query',
      type({
        type: 'string',
        number: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'json?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lookup/cnam',
    sValidator(
      'query',
      type({
        number: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lookup/format',
    sValidator(
      'query',
      type({
        number: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lookup/hlr',
    sValidator(
      'query',
      type({
        number: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lookup/mnp',
    sValidator(
      'query',
      type({
        number: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'json?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
