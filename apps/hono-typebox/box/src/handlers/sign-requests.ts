import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { SignRequestCancelRequestSchema, SignRequestCreateRequestSchema } from '../components'

export const signRequestsHandler = new Hono()
  .post(
    '/sign_requests/:sign_request_id/cancel',
    tbValidator('param', Type.Object({ sign_request_id: Type.String() })),
    tbValidator('json', SignRequestCancelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sign_requests/:sign_request_id/resend',
    tbValidator('param', Type.Object({ sign_request_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sign_requests/:sign_request_id',
    tbValidator('param', Type.Object({ sign_request_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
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
        senders: Type.Optional(Type.Array(Type.String())),
        shared_requests: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sign_requests', tbValidator('json', SignRequestCreateRequestSchema), (c) => { throw new Error('Not implemented') })
