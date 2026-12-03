import { t, type UnwrapSchema } from 'elysia'

export const OauthConnectionsModel = {
  list_oauth_connectionsQuery: t.Object({
    cursor: t.Optional(t.String({ description: 'Return the page of entries after this one.' })),
    limit: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      }),
    ),
  }),
  retrieve_an_oauth_connectionParams: t.Object({
    oauth_connection_id: t.String({ description: 'The identifier of the OAuth Connection.' }),
  }),
} as const

export type OauthConnectionsModel = {
  [k in keyof typeof OauthConnectionsModel]: UnwrapSchema<(typeof OauthConnectionsModel)[k]>
}
