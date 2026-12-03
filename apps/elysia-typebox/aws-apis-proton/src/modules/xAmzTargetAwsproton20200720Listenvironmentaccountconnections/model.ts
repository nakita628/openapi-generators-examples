import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsproton20200720ListenvironmentaccountconnectionsModel = {
  ListEnvironmentAccountConnectionsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListEnvironmentAccountConnectionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AwsProton20200720.ListEnvironmentAccountConnections'),
  }),
} as const

export type XAmzTargetAwsproton20200720ListenvironmentaccountconnectionsModel = {
  [
    k in keyof typeof XAmzTargetAwsproton20200720ListenvironmentaccountconnectionsModel
  ]: UnwrapSchema<(typeof XAmzTargetAwsproton20200720ListenvironmentaccountconnectionsModel)[k]>
}
