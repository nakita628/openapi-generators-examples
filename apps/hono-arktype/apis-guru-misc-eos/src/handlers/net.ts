import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const netHandler = new Hono()
  .post(
    '/net/connect',
    sValidator(
      'json',
      type({
        endpoint: type('string').describe(
          'the endpoint to connect to expressed as either IP address or URL',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/net/connections', sValidator('json', type({})), (c) => { throw new Error('Not implemented') })
  .post(
    '/net/disconnect',
    sValidator(
      'json',
      type({
        endpoint: type('string').describe(
          'the endpoint to disconnect from, expressed as either IP address or URL',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/net/status',
    sValidator(
      'json',
      type({
        endpoint: type('string').describe(
          'the endpoint to get the status for, to expressed as either IP address or URL',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
