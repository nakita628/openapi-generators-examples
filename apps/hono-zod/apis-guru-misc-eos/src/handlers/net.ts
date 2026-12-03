import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const netHandler = new Hono()
  .post(
    '/net/connect',
    sValidator(
      'json',
      z.object({
        endpoint: z
          .string()
          .meta({
            description: 'the endpoint to connect to expressed as either IP address or URL',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/net/connections', sValidator('json', z.object({})), (c) => { throw new Error('Not implemented') })
  .post(
    '/net/disconnect',
    sValidator(
      'json',
      z.object({
        endpoint: z
          .string()
          .meta({
            description: 'the endpoint to disconnect from, expressed as either IP address or URL',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/net/status',
    sValidator(
      'json',
      z.object({
        endpoint: z
          .string()
          .meta({
            description:
              'the endpoint to get the status for, to expressed as either IP address or URL',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
