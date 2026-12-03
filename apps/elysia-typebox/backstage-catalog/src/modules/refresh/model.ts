import { t, type UnwrapSchema } from 'elysia'

export const RefreshModel = {
  RefreshEntityBody: t.Object(
    {
      authorizationToken: t.Optional(t.String()),
      entityRef: t.String({
        description: 'The reference to a single entity that should be refreshed',
      }),
    },
    {
      additionalProperties: false,
      description: 'Options for requesting a refresh of entities in the catalog.',
    },
  ),
} as const

export type RefreshModel = {
  [k in keyof typeof RefreshModel]: UnwrapSchema<(typeof RefreshModel)[k]>
}
