import { t, type UnwrapSchema } from 'elysia'

export const ActionCreateendpointaccessModel = {
  GET_CreateEndpointAccessQuery: t.Object({
    ClusterIdentifier: t.Optional(t.String({ maxLength: 2147483647 })),
    ResourceOwner: t.Optional(t.String({ maxLength: 2147483647 })),
    EndpointName: t.String({ maxLength: 2147483647 }),
    SubnetGroupName: t.String({ maxLength: 2147483647 }),
    VpcSecurityGroupIds: t.Optional(t.Array(t.String({ maxLength: 2147483647 }))),
    Action: t.Literal('CreateEndpointAccess'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_CreateEndpointAccessHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateEndpointAccessQuery: t.Object({
    Action: t.Literal('CreateEndpointAccess'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_CreateEndpointAccessHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateendpointaccessModel = {
  [k in keyof typeof ActionCreateendpointaccessModel]: UnwrapSchema<
    (typeof ActionCreateendpointaccessModel)[k]
  >
}
