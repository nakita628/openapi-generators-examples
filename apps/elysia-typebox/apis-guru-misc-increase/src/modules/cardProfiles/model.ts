import { t, type UnwrapSchema } from 'elysia'

export const CardProfilesModel = {
  list_card_profilesQuery: t.Object({
    cursor: t.Optional(t.String({ description: 'Return the page of entries after this one.' })),
    limit: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      }),
    ),
    'status.in': t.Optional(
      t.Array(t.UnionEnum(['pending', 'rejected', 'active', 'archived'], { default: undefined }), {
        description:
          'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
      }),
    ),
  }),
  retrieve_a_card_profileParams: t.Object({
    card_profile_id: t.String({ description: 'The identifier of the Card Profile.' }),
  }),
} as const

export type CardProfilesModel = {
  [k in keyof typeof CardProfilesModel]: UnwrapSchema<(typeof CardProfilesModel)[k]>
}
