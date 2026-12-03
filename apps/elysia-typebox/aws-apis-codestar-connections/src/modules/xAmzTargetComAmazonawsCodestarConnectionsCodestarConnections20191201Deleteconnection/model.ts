import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201DeleteconnectionModel =
  {
    DeleteConnectionHeaders: t.Object({
      'x-amz-content-sha256': t.Optional(t.String()),
      'x-amz-date': t.Optional(t.String()),
      'x-amz-algorithm': t.Optional(t.String()),
      'x-amz-credential': t.Optional(t.String()),
      'x-amz-security-token': t.Optional(t.String()),
      'x-amz-signature': t.Optional(t.String()),
      'x-amz-signedheaders': t.Optional(t.String()),
      'x-amz-target': t.Literal(
        'com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection',
      ),
    }),
  } as const

export type XAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201DeleteconnectionModel =
  {
    [
      k in keyof typeof XAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201DeleteconnectionModel
    ]: UnwrapSchema<
      (typeof XAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201DeleteconnectionModel)[k]
    >
  }
