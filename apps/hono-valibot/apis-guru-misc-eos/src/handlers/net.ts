import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const netHandler = new Hono()
  .post(
    '/net/connect',
    sValidator(
      'json',
      v.object({
        endpoint: v.pipe(
          v.string(),
          v.description('the endpoint to connect to expressed as either IP address or URL'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/net/connections', sValidator('json', v.partial(v.object({}))), (c) => { throw new Error('Not implemented') })
  .post(
    '/net/disconnect',
    sValidator(
      'json',
      v.object({
        endpoint: v.pipe(
          v.string(),
          v.description('the endpoint to disconnect from, expressed as either IP address or URL'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/net/status',
    sValidator(
      'json',
      v.object({
        endpoint: v.pipe(
          v.string(),
          v.description(
            'the endpoint to get the status for, to expressed as either IP address or URL',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
