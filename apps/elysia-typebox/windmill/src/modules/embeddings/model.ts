import { t, type UnwrapSchema } from 'elysia'
import { HubScriptKindSchema } from '../../components/schemas'

export const EmbeddingsModel = {
  queryHubScriptsQuery: t.Object({
    text: t.String(),
    kind: t.Optional(t.String()),
    limit: t.Optional(t.Number()),
    app: t.Optional(t.String()),
  }),
  queryHubScriptsResponse200: t.Array(
    t.Object({
      ask_id: t.Number(),
      id: t.Number(),
      version_id: t.Number(),
      summary: t.String(),
      description: t.Optional(t.String()),
      app: t.String(),
      kind: HubScriptKindSchema,
      score: t.Number(),
    }),
  ),
} as const

export type EmbeddingsModel = {
  [k in keyof typeof EmbeddingsModel]: UnwrapSchema<(typeof EmbeddingsModel)[k]>
}
