import { t, type UnwrapSchema } from 'elysia'
import {
  MessagingProfileHighLevelMetricsSchema,
  PaginationMetaSchema,
} from '../../components/schemas'

export const MessagingProfileMetricsModel = {
  listMessagingProfileMetricsQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
    id: t.Optional(t.String({ format: 'uuid' })),
    time_frame: t.Optional(t.UnionEnum(['1h', '3h', '24h', '3d', '7d', '30d'], { default: '24h' })),
  }),
  listMessagingProfileMetricsResponse200: t.Object(
    {
      data: t.Optional(t.Array(MessagingProfileHighLevelMetricsSchema)),
      meta: t.Optional(PaginationMetaSchema),
    },
    { title: 'List Messaging Profile Metrics Response' },
  ),
} as const

export type MessagingProfileMetricsModel = {
  [k in keyof typeof MessagingProfileMetricsModel]: UnwrapSchema<
    (typeof MessagingProfileMetricsModel)[k]
  >
}
