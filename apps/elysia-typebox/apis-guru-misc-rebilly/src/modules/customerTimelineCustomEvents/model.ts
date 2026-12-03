import { t, type UnwrapSchema } from 'elysia'
import { CustomerTimelineCustomEventSchema } from '../../components/schemas'

export const CustomerTimelineCustomEventsModel = {
  GetCustomerTimelineCustomEventTypeCollectionQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 1000 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
  }),
  GetCustomerTimelineCustomEventTypeCollectionHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  GetCustomerTimelineCustomEventTypeCollectionResponse200: t.Array(
    CustomerTimelineCustomEventSchema,
  ),
  PostCustomerTimelineCustomEventTypeHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  GetCustomerTimelineCustomEventTypeParams: t.Object({
    id: t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }),
  }),
  GetCustomerTimelineCustomEventTypeHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
} as const

export type CustomerTimelineCustomEventsModel = {
  [k in keyof typeof CustomerTimelineCustomEventsModel]: UnwrapSchema<
    (typeof CustomerTimelineCustomEventsModel)[k]
  >
}
