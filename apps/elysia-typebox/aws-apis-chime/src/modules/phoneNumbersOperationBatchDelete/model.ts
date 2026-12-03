import { t, type UnwrapSchema } from 'elysia'
import { StringSchema } from '../../components/schemas'

export const PhoneNumbersOperationBatchDeleteModel = {
  BatchDeletePhoneNumberQuery: t.Object({ operation: t.Literal('batch-delete') }),
  BatchDeletePhoneNumberHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchDeletePhoneNumberBody: t.Object({
    PhoneNumberIds: t.Array(StringSchema, {
      minItems: 1,
      description: 'List of phone number IDs.',
    }),
  }),
} as const

export type PhoneNumbersOperationBatchDeleteModel = {
  [k in keyof typeof PhoneNumbersOperationBatchDeleteModel]: UnwrapSchema<
    (typeof PhoneNumbersOperationBatchDeleteModel)[k]
  >
}
