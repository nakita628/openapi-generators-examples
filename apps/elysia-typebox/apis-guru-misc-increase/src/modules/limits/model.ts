import { t, type UnwrapSchema } from 'elysia'

export const LimitsModel = {
  list_limitsQuery: t.Object({
    cursor: t.Optional(t.String({ description: 'Return the page of entries after this one.' })),
    limit: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      }),
    ),
    model_id: t.Optional(
      t.String({ minLength: 1, maxLength: 200, description: 'The model to retrieve limits for.' }),
    ),
    status: t.Optional(
      t.String({ minLength: 1, maxLength: 200, description: 'The status to retrieve limits for.' }),
    ),
  }),
  retrieve_a_limitParams: t.Object({
    limit_id: t.String({ description: 'The identifier of the Limit to retrieve.' }),
  }),
  update_a_limitParams: t.Object({ limit_id: t.String({ description: 'The limit to update.' }) }),
} as const

export type LimitsModel = { [k in keyof typeof LimitsModel]: UnwrapSchema<(typeof LimitsModel)[k]> }
