import { t, type UnwrapSchema } from 'elysia'
import { NumberOrderPhoneNumberSchema, PaginationMetaSchema } from '../../components/schemas'

export const NumberOrderPhoneNumbersModel = {
  retrieveNumberOrderPhoneNumbersResponse200: t.Object(
    {
      data: t.Optional(t.Array(NumberOrderPhoneNumberSchema)),
      meta: t.Optional(PaginationMetaSchema),
    },
    { title: 'List Number Order Phone Numbers Response' },
  ),
  retrieveNumberOrderPhoneNumberParams: t.Object({ number_order_phone_number_id: t.String() }),
  retrieveNumberOrderPhoneNumberResponse200: t.Object(
    { data: t.Optional(NumberOrderPhoneNumberSchema) },
    { title: 'Number Order Phone Number Response' },
  ),
  updateNumberOrderPhoneNumberParams: t.Object({ number_order_phone_number_id: t.String() }),
  updateNumberOrderPhoneNumberResponse200: t.Object(
    { data: t.Optional(NumberOrderPhoneNumberSchema) },
    { title: 'Number Order Phone Number Response' },
  ),
} as const

export type NumberOrderPhoneNumbersModel = {
  [k in keyof typeof NumberOrderPhoneNumbersModel]: UnwrapSchema<
    (typeof NumberOrderPhoneNumbersModel)[k]
  >
}
