import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const reportsHandler = new Hono().post(
  '/reports',
  sValidator(
    'query',
    type({
      client: 'string',
      'option?':
        "'ValidatePayload' | 'CheckConnections' | 'SendImmediately' | 'SkipSend' | 'SkipInvalidItems'",
      'default?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'routeTo?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
