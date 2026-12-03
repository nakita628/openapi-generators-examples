import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { StringSchema } from '../components'

export const phoneNumbersOperationBatchDeleteHandler = new Hono().post(
  '/phone-numbers#operation=batch-delete',
  tbValidator('query', Type.Object({ operation: Type.Literal('batch-delete') })),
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
      PhoneNumberIds: Type.Array(StringSchema, {
        minItems: 1,
        description: 'List of phone number IDs.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
