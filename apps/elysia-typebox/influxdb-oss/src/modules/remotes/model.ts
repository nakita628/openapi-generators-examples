import { t, type UnwrapSchema } from 'elysia'

export const RemotesModel = {
  GetRemoteConnectionsQuery: t.Object({
    orgID: t.String(),
    name: t.Optional(t.String()),
    remoteURL: t.Optional(t.String({ format: 'uri' })),
  }),
  GetRemoteConnectionsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetRemoteConnectionByIDParams: t.Object({ remoteID: t.String() }),
  GetRemoteConnectionByIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteRemoteConnectionByIDParams: t.Object({ remoteID: t.String() }),
  DeleteRemoteConnectionByIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PatchRemoteConnectionByIDParams: t.Object({ remoteID: t.String() }),
  PatchRemoteConnectionByIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
} as const

export type RemotesModel = {
  [k in keyof typeof RemotesModel]: UnwrapSchema<(typeof RemotesModel)[k]>
}
