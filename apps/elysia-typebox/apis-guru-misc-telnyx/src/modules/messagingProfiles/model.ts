import { t, type UnwrapSchema } from 'elysia'
import {
  MessagingProfileSchema,
  MessagingProfileDetailedMetricsSchema,
  PaginationMetaSchema,
  PhoneNumberWithMessagingSettingsSchema,
  ShortCodeSchema,
} from '../../components/schemas'

export const MessagingProfilesModel = {
  listMessagingProfilesQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
  }),
  listMessagingProfilesResponse200: t.Object(
    { data: t.Optional(t.Array(MessagingProfileSchema)), meta: t.Optional(PaginationMetaSchema) },
    { title: 'List Messaging Profiles Response' },
  ),
  createMessagingProfileResponse200: t.Object(
    { data: t.Optional(MessagingProfileSchema) },
    { title: 'Messaging Profile Response' },
  ),
  retrieveMessagingProfileParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  retrieveMessagingProfileResponse200: t.Object(
    { data: t.Optional(MessagingProfileSchema) },
    { title: 'Messaging Profile Response' },
  ),
  deleteMessagingProfileParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  deleteMessagingProfileResponse200: t.Object(
    { data: t.Optional(MessagingProfileSchema) },
    { title: 'Messaging Profile Response' },
  ),
  updateMessagingProfileParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateMessagingProfileResponse200: t.Object(
    { data: t.Optional(MessagingProfileSchema) },
    { title: 'Messaging Profile Response' },
  ),
  retrieveMessagingProfileDetailedMetricsParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  retrieveMessagingProfileDetailedMetricsQuery: t.Object({
    time_frame: t.Optional(t.UnionEnum(['1h', '3h', '24h', '3d', '7d', '30d'], { default: '24h' })),
  }),
  retrieveMessagingProfileDetailedMetricsResponse200: t.Object(
    { data: t.Optional(MessagingProfileDetailedMetricsSchema) },
    { title: 'Retrieve Messaging Profile Metrics Response' },
  ),
  listMessagingProfilePhoneNumbersParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  listMessagingProfilePhoneNumbersQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
  }),
  listMessagingProfilePhoneNumbersResponse200: t.Object(
    {
      data: t.Optional(t.Array(PhoneNumberWithMessagingSettingsSchema)),
      meta: t.Optional(PaginationMetaSchema),
    },
    { title: 'List Messaging Profile Phone Numbers Response' },
  ),
  listMessagingProfileShortCodesParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  listMessagingProfileShortCodesQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
  }),
  listMessagingProfileShortCodesResponse200: t.Object(
    { data: t.Optional(t.Array(ShortCodeSchema)), meta: t.Optional(PaginationMetaSchema) },
    { title: 'List Messaging Profile Short Codes Response' },
  ),
} as const

export type MessagingProfilesModel = {
  [k in keyof typeof MessagingProfilesModel]: UnwrapSchema<(typeof MessagingProfilesModel)[k]>
}
