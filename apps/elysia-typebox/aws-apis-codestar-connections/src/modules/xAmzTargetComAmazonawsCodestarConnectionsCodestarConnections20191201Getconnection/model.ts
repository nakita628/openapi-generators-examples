import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201GetconnectionModel =
  {
    GetConnectionHeaders: t.Object({
      'x-amz-content-sha256': t.Optional(t.String()),
      'x-amz-date': t.Optional(t.String()),
      'x-amz-algorithm': t.Optional(t.String()),
      'x-amz-credential': t.Optional(t.String()),
      'x-amz-security-token': t.Optional(t.String()),
      'x-amz-signature': t.Optional(t.String()),
      'x-amz-signedheaders': t.Optional(t.String()),
      'x-amz-target': t.Literal(
        'com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetConnection',
      ),
    }),
  } as const

export type XAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201GetconnectionModel =
  {
    [
      k in keyof typeof XAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201GetconnectionModel
    ]: UnwrapSchema<
      (typeof XAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201GetconnectionModel)[k]
    >
  }
