import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { UpdatePhoneNumberRequestItemSchema } from '../components'

export const phoneNumbersOperationBatchUpdateHandler = new Hono().post(
  '/phone-numbers#operation=batch-update',
  tbValidator('query', Type.Object({ operation: Type.Literal('batch-update') })),
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      UpdatePhoneNumberRequestItems: Type.Array(UpdatePhoneNumberRequestItemSchema, {
        description:
          'The request containing the phone number IDs and product types or calling names to update.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
