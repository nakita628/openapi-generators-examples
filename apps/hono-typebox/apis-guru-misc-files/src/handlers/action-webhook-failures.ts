import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const actionWebhookFailuresHandler = new Hono().post(
  '/action_webhook_failures/:id/retry',
  tbValidator(
    'param',
    Type.Object({
      id: Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
