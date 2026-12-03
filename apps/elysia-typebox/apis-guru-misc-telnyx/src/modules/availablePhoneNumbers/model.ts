import { t, type UnwrapSchema } from 'elysia'
import {
  AvailablePhoneNumberSchema,
  AvailablePhoneNumbersMetadataSchema,
} from '../../components/schemas'

export const AvailablePhoneNumbersModel = {
  listAvailablePhoneNumbersQuery: t.Object({
    'filter[phone_number][starts_with]': t.Optional(t.String()),
    'filter[phone_number][ends_with]': t.Optional(t.String()),
    'filter[phone_number][contains]': t.Optional(t.String()),
    'filter[locality]': t.Optional(t.String()),
    'filter[administrative_area]': t.Optional(t.String({ example: 'IL' })),
    'filter[country_code]': t.Optional(t.String({ example: 'US' })),
    'filter[national_destination_code]': t.Optional(t.String()),
    'filter[rate_center]': t.Optional(t.String({ example: 'CHICAGO HEIGHTS' })),
    'filter[number_type]': t.Optional(
      t.UnionEnum(['toll-free', 'national', 'mobile', 'local'], {
        example: 'local',
        default: undefined,
      }),
    ),
    'filter[features]': t.Optional(
      t.Array(t.UnionEnum(['sms', 'mms', 'voice', 'fax', 'emergency'], { default: undefined }), {
        example: 'voice,sms',
      }),
    ),
    'filter[limit]': t.Optional(t.Integer({ maximum: 9007199254740991, example: 100 })),
    'filter[best_effort]': t.Optional(t.Boolean({ example: false })),
    'filter[quickship]': t.Optional(t.Boolean({ example: true })),
    'filter[reservable]': t.Optional(t.Boolean({ example: true })),
    'filter[exclude_held_numbers]': t.Optional(t.Boolean({ example: false })),
  }),
  listAvailablePhoneNumbersResponse200: t.Object(
    {
      data: t.Optional(t.Array(AvailablePhoneNumberSchema)),
      meta: t.Optional(AvailablePhoneNumbersMetadataSchema),
    },
    { title: 'List Available Phone Numbers Response' },
  ),
} as const

export type AvailablePhoneNumbersModel = {
  [k in keyof typeof AvailablePhoneNumbersModel]: UnwrapSchema<
    (typeof AvailablePhoneNumbersModel)[k]
  >
}
