import { t, type UnwrapSchema } from 'elysia'
import {
  AvailablePhoneNumberBlockSchema,
  AvailablePhoneNumbersMetadataSchema,
} from '../../components/schemas'

export const AvailablePhoneNumberBlocksModel = {
  listAvailablePhoneNumberBlocksQuery: t.Object({
    'filter[phone_number][starts_with]': t.Optional(t.String({ example: '201' })),
    'filter[phone_number][ends_with]': t.Optional(t.String({ example: '8000' })),
    'filter[phone_number][contains]': t.Optional(t.String({ example: '456' })),
    'filter[locality]': t.Optional(t.String()),
    'filter[administrative_area]': t.Optional(t.String({ example: 'IL' })),
    'filter[country_code]': t.Optional(t.String({ example: 'US' })),
    'filter[national_destination_code]': t.Optional(t.String()),
    'filter[rate_center]': t.Optional(t.String({ example: 'CHICAGO HEIGHTS' })),
    'filter[number_type]': t.Optional(t.Literal('toll-free', { example: 'toll-free' })),
    'filter[features]': t.Optional(
      t.Array(t.UnionEnum(['sms', 'mms', 'voice', 'fax', 'emergency'], { default: undefined }), {
        example: 'voice,sms',
      }),
    ),
    'filter[minimum_block_size]': t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 100 }),
    ),
    'filter[limit]': t.Optional(t.Integer({ maximum: 9007199254740991, example: 100 })),
  }),
  listAvailablePhoneNumberBlocksResponse200: t.Object(
    {
      data: t.Optional(t.Array(AvailablePhoneNumberBlockSchema)),
      meta: t.Optional(AvailablePhoneNumbersMetadataSchema),
    },
    { title: 'List Available Phone Numbers Blocks Response' },
  ),
} as const

export type AvailablePhoneNumberBlocksModel = {
  [k in keyof typeof AvailablePhoneNumberBlocksModel]: UnwrapSchema<
    (typeof AvailablePhoneNumberBlocksModel)[k]
  >
}
