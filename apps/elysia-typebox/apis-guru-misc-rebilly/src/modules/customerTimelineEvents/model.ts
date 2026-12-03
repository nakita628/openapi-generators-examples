import { t, type UnwrapSchema } from 'elysia'
import { CustomerTimelineSchema } from '../../components/schemas'

export const CustomerTimelineEventsModel = {
  GetCustomerTimelineEventCollectionQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 1000 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
  }),
  GetCustomerTimelineEventCollectionHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  GetCustomerTimelineEventCollectionResponse200: t.Array(CustomerTimelineSchema),
} as const

export type CustomerTimelineEventsModel = {
  [k in keyof typeof CustomerTimelineEventsModel]: UnwrapSchema<
    (typeof CustomerTimelineEventsModel)[k]
  >
}
