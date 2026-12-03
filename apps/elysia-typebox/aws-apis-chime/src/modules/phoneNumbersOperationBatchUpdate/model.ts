import { t, type UnwrapSchema } from 'elysia'
import { UpdatePhoneNumberRequestItemSchema } from '../../components/schemas'

export const PhoneNumbersOperationBatchUpdateModel = {
  BatchUpdatePhoneNumberQuery: t.Object({ operation: t.Literal('batch-update') }),
  BatchUpdatePhoneNumberHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchUpdatePhoneNumberBody: t.Object({
    UpdatePhoneNumberRequestItems: t.Array(UpdatePhoneNumberRequestItemSchema, {
      description:
        'The request containing the phone number IDs and product types or calling names to update.',
    }),
  }),
} as const

export type PhoneNumbersOperationBatchUpdateModel = {
  [k in keyof typeof PhoneNumbersOperationBatchUpdateModel]: UnwrapSchema<
    (typeof PhoneNumbersOperationBatchUpdateModel)[k]
  >
}
