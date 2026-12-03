import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { SignRequestCreateRequestSchema } from '../components'

export const signRequestsHandler = new Hono()
  .get(
    '/sign_requests',
    tbValidator(
      'query',
      Type.Object({
        marker: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sign_requests', tbValidator('json', SignRequestCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/sign_requests/:sign_request_id',
    tbValidator('param', Type.Object({ sign_request_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sign_requests/:sign_request_id/cancel',
    tbValidator('param', Type.Object({ sign_request_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sign_requests/:sign_request_id/resend',
    tbValidator('param', Type.Object({ sign_request_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
