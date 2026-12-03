import { t, type UnwrapSchema } from 'elysia'
import { PaginationMetaSchema, PhoneNumberSchema } from '../../components/schemas'

export const PortingPhoneNumbersModel = {
  getPorting_phone_numbersQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
    'filter[porting_order_id]': t.Optional(t.String({ format: 'uuid' })),
    'filter[phone_number]': t.Optional(t.String()),
    'filter[activation_status]': t.Optional(
      t.UnionEnum(
        [
          'New',
          'Pending',
          'Conflict',
          'Cancel Pending',
          'Failed',
          'Concurred',
          'Activate RDY',
          'Disconnect Pending',
          'Concurrence Sent',
          'Old',
          'Sending',
          'Active',
          'Canceled',
        ],
        { example: 'Active', description: 'Activation status', default: undefined },
      ),
    ),
    'filter[portability_status]': t.Optional(
      t.UnionEnum(['pending', 'confirmed', 'provisional'], {
        example: 'confirmed',
        description:
          'Specifies whether Telnyx is able to confirm portability this number in the United States & Canada. International phone numbers are provisional by default.',
        default: undefined,
      }),
    ),
  }),
  getPorting_phone_numbersResponse200: t.Object({
    data: t.Optional(t.Array(PhoneNumberSchema)),
    meta: t.Optional(PaginationMetaSchema),
  }),
} as const

export type PortingPhoneNumbersModel = {
  [k in keyof typeof PortingPhoneNumbersModel]: UnwrapSchema<(typeof PortingPhoneNumbersModel)[k]>
}
