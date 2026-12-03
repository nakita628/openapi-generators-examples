import { t, type UnwrapSchema } from 'elysia'
import { EventSchema } from '../../components/schemas'

export const ScenariosModel = {
  getScenariosByIdEventsParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getScenariosByIdEventsQuery: t.Object({ start_date: t.String(), end_date: t.String() }),
  getScenariosByIdEventsResponse200: t.Array(EventSchema),
  postScenariosByIdEventsParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  postScenariosByIdEventsBody: t.Object({
    amount: t.Number({
      example: 11.5,
      description:
        'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
    }),
    category_id: t.Integer({
      maximum: 9007199254740991,
      example: 42,
      description: 'The unique identifier of the category for the event.',
    }),
    date: t.String({ example: '2020-10-27', description: 'The starting date of the event.' }),
    note: t.Optional(
      t.String({
        example: 'New beers for sampling over the weekends.',
        description: 'A note for the event.',
      }),
    ),
    repeat_interval: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'The repeat interval of the event.',
        default: 1,
      }),
    ),
    repeat_type: t.UnionEnum(
      ['once', 'daily', 'weekly', 'fortnightly', 'monthly', 'yearly', 'each weekday'],
      { example: 'weekly', description: 'The repeat type of the event.', default: undefined },
    ),
  }),
} as const

export type ScenariosModel = {
  [k in keyof typeof ScenariosModel]: UnwrapSchema<(typeof ScenariosModel)[k]>
}
