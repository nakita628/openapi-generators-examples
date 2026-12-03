import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const recipientsHandler = new Hono().post(
  '/recipients/shares/invites/:shareId',
  tbValidator(
    'param',
    Type.Object({
      shareId: Codec(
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
  tbValidator(
    'header',
    Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
  ),
  tbValidator(
    'json',
    Type.Object({
      recipientId: Type.Optional(
        Type.Integer({ description: 'ID number of recipient to send a new invitation to.' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
