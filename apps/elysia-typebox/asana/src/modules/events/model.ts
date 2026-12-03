import { t, type UnwrapSchema } from 'elysia'
import { EventResponseSchema } from '../../components/schemas'

export const EventsModel = {
  getEventsQuery: t.Object({
    resource: t.String(),
    sync: t.Optional(t.String()),
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'action',
            'change',
            'change.action',
            'change.added_value',
            'change.field',
            'change.new_value',
            'change.removed_value',
            'created_at',
            'parent',
            'parent.name',
            'resource',
            'resource.name',
            'type',
            'user',
            'user.name',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  getEventsResponse200: t.Object(
    {
      data: t.Optional(t.Array(EventResponseSchema)),
      sync: t.Optional(
        t.String({
          example: 'de4774f6915eae04714ca93bb2f5ee81',
          description: 'A sync token to be used with the next call to the /events endpoint.',
        }),
      ),
      has_more: t.Optional(
        t.Boolean({
          example: true,
          description: 'Indicates whether there are more events to pull.',
        }),
      ),
    },
    {
      description:
        'The full record for all events that have occurred since the sync token was created.',
    },
  ),
  getEventsResponse412: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.ReadonlyOptional(
            t.String({
              example:
                'Sync token invalid or too old. If you are attempting to keep resources in sync, you must fetch the full dataset for this query now and use the new sync token for the next sync.',
              description:
                'Message providing more detail about the error that occurred, if available.',
              readOnly: true,
            }),
          ),
        }),
      ),
    ),
    sync: t.ReadonlyOptional(
      t.String({
        example: 'de4774f6915eae04714ca93bb2f5ee81',
        description: 'A sync token to be used with the next call to the /events endpoint.',
        readOnly: true,
      }),
    ),
  }),
} as const

export type EventsModel = { [k in keyof typeof EventsModel]: UnwrapSchema<(typeof EventsModel)[k]> }
