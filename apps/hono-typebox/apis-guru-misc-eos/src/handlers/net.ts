import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const netHandler = new Hono()
  .post(
    '/net/connect',
    tbValidator(
      'json',
      Type.Object({
        endpoint: Type.String({
          description: 'the endpoint to connect to expressed as either IP address or URL',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/net/connections', tbValidator('json', Type.Object({})), (c) => { throw new Error('Not implemented') })
  .post(
    '/net/disconnect',
    tbValidator(
      'json',
      Type.Object({
        endpoint: Type.String({
          description: 'the endpoint to disconnect from, expressed as either IP address or URL',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/net/status',
    tbValidator(
      'json',
      Type.Object({
        endpoint: Type.String({
          description:
            'the endpoint to get the status for, to expressed as either IP address or URL',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
