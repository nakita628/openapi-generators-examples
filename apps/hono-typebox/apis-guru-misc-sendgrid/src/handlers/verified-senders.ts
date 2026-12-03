import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { VerifiedSenderRequestSchemaSchema } from '../components'

export const verifiedSendersHandler = new Hono()
  .get(
    '/verified_senders',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        lastSeenID: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/verified_senders', tbValidator('json', VerifiedSenderRequestSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/verified_senders/domains', (c) => { throw new Error('Not implemented') })
  .post(
    '/verified_senders/resend/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/verified_senders/steps_completed', (c) => { throw new Error('Not implemented') })
  .get(
    '/verified_senders/verify/:token',
    tbValidator('param', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/verified_senders/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/verified_senders/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', VerifiedSenderRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
