import { t, type UnwrapSchema } from 'elysia'
import { SubscriptionReactivationSchema } from '../../components/schemas'

export const SubscriptionReactivationsModel = {
  GetSubscriptionReactivationCollectionQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 1000 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
    sort: t.Optional(t.Array(t.String())),
  }),
  GetSubscriptionReactivationCollectionHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  GetSubscriptionReactivationCollectionResponse200: t.Array(SubscriptionReactivationSchema),
  PostSubscriptionReactivationHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  GetSubscriptionReactivationParams: t.Object({
    id: t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }),
  }),
  GetSubscriptionReactivationHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
} as const

export type SubscriptionReactivationsModel = {
  [k in keyof typeof SubscriptionReactivationsModel]: UnwrapSchema<
    (typeof SubscriptionReactivationsModel)[k]
  >
}
