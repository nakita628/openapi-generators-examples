import { t, type UnwrapSchema } from 'elysia'
import { EventSchema, ResponseEnvelopeSchema, SubscriptionSchema } from '../../components/schemas'

export const SubscriptionsModel = {
  getSubscriptionsQuery: t.Object({
    after: t.Optional(t.Date()),
    after_id: t.Optional(t.String()),
    before: t.Optional(t.String()),
    before_id: t.Optional(t.String()),
    from: t.Optional(t.String()),
    from_id: t.Optional(t.String()),
    id_only: t.Optional(t.Boolean({ default: false })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
    populate: t.Optional(t.String()),
    results_only: t.Optional(t.Boolean({ default: false })),
    select: t.Optional(t.String()),
    sort: t.Optional(t.String({ default: '-id' })),
    until: t.Optional(t.String()),
    until_id: t.Optional(t.String()),
    timeout_s: t.Optional(t.Number()),
    id: t.ReadonlyOptional(
      t.String({
        example: '5b7d6cbd7503c445552a1664',
        description: 'Unique identifier for resource.',
        readOnly: true,
      }),
    ),
    time_created: t.ReadonlyOptional(
      t.String({
        example: '2018-08-30T09:51:59.737Z',
        description:
          '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource was created.',
        readOnly: true,
      }),
    ),
    time_updated: t.ReadonlyOptional(
      t.String({
        example: '2018-08-30T09:51:59.737Z',
        description:
          '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource was updated.',
        readOnly: true,
      }),
    ),
    topic_filter: t.Optional(t.String()),
    description: t.Optional(t.String()),
    database_hold_time_h: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    populate_events: t.Optional(t.Boolean()),
    verify_target_certificate: t.Optional(t.Boolean()),
  }),
  getSubscriptionsResponse200: t.Intersect([
    ResponseEnvelopeSchema,
    t.Object({ results: t.Optional(t.Array(SubscriptionSchema)) }),
  ]),
  getSubscriptionByIdParams: t.Object({ id: t.String() }),
  updateSubscriptionParams: t.Object({ id: t.String() }),
  deleteSubscriptionParams: t.Object({ id: t.String() }),
  getEventsForSubscriptionByIdParams: t.Object({ id: t.String() }),
  getEventsForSubscriptionByIdQuery: t.Object({
    after: t.Optional(t.Date()),
    after_id: t.Optional(t.String()),
    before: t.Optional(t.String()),
    before_id: t.Optional(t.String()),
    from: t.Optional(t.String()),
    from_id: t.Optional(t.String()),
    id_only: t.Optional(t.Boolean({ default: false })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
    populate: t.Optional(t.String()),
    results_only: t.Optional(t.Boolean({ default: false })),
    select: t.Optional(t.String()),
    sort: t.Optional(t.String({ default: '-id' })),
    until: t.Optional(t.String()),
    until_id: t.Optional(t.String()),
    timeout_s: t.Optional(t.Number()),
    id: t.ReadonlyOptional(
      t.String({
        example: '5b7d6cbd7503c445552a1664',
        description: 'Unique identifier for resource.',
        readOnly: true,
      }),
    ),
    time_created: t.ReadonlyOptional(
      t.String({
        example: '2018-08-30T09:51:59.737Z',
        description:
          '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource was created.',
        readOnly: true,
      }),
    ),
    'topic.resource_type': t.Optional(
      t.UnionEnum(
        [
          'blobs',
          'items',
          'keys',
          'kvpairs',
          'locations',
          'presences',
          'services',
          'spots',
          'subscriptions',
          'users',
        ],
        {
          example: 'items',
          description:
            'The The available event topic resources types on the API. Is written in its plural form.',
          default: undefined,
        },
      ),
    ),
    'topic.action': t.Optional(
      t.UnionEnum(['created', 'updated', 'deleted', 'disappeared', 'connection-rssi-changed'], {
        example: 'created',
        description:
          "Indicates the kind of event that was executed. In most cases it's a verb. I.e. 'connected', 'created' etc...",
        default: undefined,
      }),
    ),
    'topic.resource': t.ReadonlyOptional(
      t.String({
        example: '5b7d6cbd7503c445552a1664',
        description: 'Unique identifier for resource.',
        readOnly: true,
      }),
    ),
    time_event: t.ReadonlyOptional(
      t.String({
        example: '2018-08-30T09:51:59.737Z',
        description:
          '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource is going to be deleted.',
        readOnly: true,
      }),
    ),
    time_expire: t.ReadonlyOptional(
      t.String({
        example: '2018-08-30T09:51:59.737Z',
        description:
          '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource is going to be deleted.',
        readOnly: true,
      }),
    ),
  }),
  getEventsForSubscriptionByIdResponse200: t.Intersect([
    ResponseEnvelopeSchema,
    t.Object({ results: t.Optional(t.Array(EventSchema)) }),
  ]),
} as const

export type SubscriptionsModel = {
  [k in keyof typeof SubscriptionsModel]: UnwrapSchema<(typeof SubscriptionsModel)[k]>
}
