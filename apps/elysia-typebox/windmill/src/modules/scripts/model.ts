import { t, type UnwrapSchema } from 'elysia'
import { HubScriptKindSchema } from '../../components/schemas'

export const ScriptsModel = {
  getHubScriptContentByPathParams: t.Object({ path: t.String() }),
  getHubScriptByPathParams: t.Object({ path: t.String() }),
  getHubScriptByPathResponse200: t.Object({
    content: t.String(),
    lockfile: t.Optional(t.String()),
    schema: t.Optional(t.Unknown()),
    language: t.String(),
    summary: t.Optional(t.String()),
  }),
  pickHubScriptByPathParams: t.Object({ path: t.String() }),
  pickHubScriptByPathResponse200: t.Object({ success: t.Boolean() }),
  getTopHubScriptsQuery: t.Object({
    limit: t.Optional(t.Number()),
    app: t.Optional(t.String()),
    kind: t.Optional(t.String()),
  }),
  getTopHubScriptsResponse200: t.Object({
    asks: t.Optional(
      t.Array(
        t.Object({
          id: t.Number(),
          ask_id: t.Number(),
          summary: t.String(),
          description: t.Optional(t.Union([t.String(), t.Null()])),
          app: t.String(),
          version_id: t.Number(),
          kind: HubScriptKindSchema,
          votes: t.Number(),
          views: t.Number(),
        }),
      ),
    ),
  }),
} as const

export type ScriptsModel = {
  [k in keyof typeof ScriptsModel]: UnwrapSchema<(typeof ScriptsModel)[k]>
}
