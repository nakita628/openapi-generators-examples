import { t, type UnwrapSchema } from 'elysia'

export const EventsModel = {
  getEventsByIdParams: t.Object({ id: t.String() }),
  putEventsByIdParams: t.Object({ id: t.String() }),
  putEventsByIdBody: t.Object({
    amount: t.Optional(
      t.Number({
        example: 11.5,
        description:
          'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
      }),
    ),
    behaviour: t.UnionEnum(['one', 'forward', 'all'], {
      example: 'all',
      description:
        'Whether the update applies only to this event, to all events within the series from this event or to all events within the series.',
      default: undefined,
    }),
    note: t.Optional(
      t.String({ example: 'Need more beer.', description: 'A note for the event.' }),
    ),
    repeat_interval: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'The repeat interval of the event.',
      }),
    ),
    repeat_type: t.Optional(
      t.UnionEnum(['once', 'daily', 'weekly', 'fortnightly', 'monthly', 'yearly', 'each weekday'], {
        example: 'weekly',
        description: 'The repeat type of the event.',
        default: undefined,
      }),
    ),
  }),
  deleteEventsByIdParams: t.Object({ id: t.String() }),
  deleteEventsByIdQuery: t.Object({
    behaviour: t.UnionEnum(['one', 'forward', 'all'], { default: undefined }),
  }),
} as const

export type EventsModel = { [k in keyof typeof EventsModel]: UnwrapSchema<(typeof EventsModel)[k]> }
