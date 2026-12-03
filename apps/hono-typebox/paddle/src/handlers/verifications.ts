import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { VerificationTypeSchema, VerificationIdSchema } from '../components'

export const verificationsHandler = new Hono()
  .get(
    '/verifications',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.Array(Type.String())),
        after: Type.Optional(Type.String()),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        verification_type: Type.Optional(VerificationTypeSchema),
        order_by: Type.Optional(Type.String({ default: 'id[DESC]' })),
      }),
    ),
    tbValidator('header', Type.Object({ 'skip-count': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/verifications/:verification_id',
    tbValidator('param', Type.Object({ verification_id: VerificationIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
