import { t, type UnwrapSchema } from 'elysia'

export const ActionModifyendpointaccessModel = {
  GET_ModifyEndpointAccessQuery: t.Object({
    EndpointName: t.String({ maxLength: 2147483647 }),
    VpcSecurityGroupIds: t.Optional(t.Array(t.String({ maxLength: 2147483647 }))),
    Action: t.Literal('ModifyEndpointAccess'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_ModifyEndpointAccessHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyEndpointAccessQuery: t.Object({
    Action: t.Literal('ModifyEndpointAccess'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_ModifyEndpointAccessHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyendpointaccessModel = {
  [k in keyof typeof ActionModifyendpointaccessModel]: UnwrapSchema<
    (typeof ActionModifyendpointaccessModel)[k]
  >
}
