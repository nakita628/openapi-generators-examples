import { t, type UnwrapSchema } from 'elysia'

export const InternalModel = {
  getInternalFolderPathsResponse200: t.Record(t.String(), t.Array(t.Array(t.String())), {
    description: 'Map of folder type name to list of path entries',
  }),
  getInternalLogsRawResponse200: t.Object({
    entries: t.Optional(
      t.Array(
        t.Object({
          m: t.Optional(t.String({ description: 'Message' })),
          t: t.Optional(t.Number({ description: 'Timestamp' })),
        }),
      ),
    ),
    size: t.Optional(
      t.Object({
        cols: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        rows: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
  }),
  subscribeToLogsBody: t.Object({
    clientId: t.String({ description: 'WebSocket client ID' }),
    enabled: t.Boolean({ description: 'Enable or disable log streaming for this client' }),
  }),
} as const

export type InternalModel = {
  [k in keyof typeof InternalModel]: UnwrapSchema<(typeof InternalModel)[k]>
}
