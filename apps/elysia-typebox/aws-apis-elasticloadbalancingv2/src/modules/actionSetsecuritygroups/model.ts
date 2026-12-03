import { t, type UnwrapSchema } from 'elysia'

export const ActionSetsecuritygroupsModel = {
  GET_SetSecurityGroupsQuery: t.Object({
    LoadBalancerArn: t.String(),
    SecurityGroups: t.Array(t.String()),
    Action: t.Literal('SetSecurityGroups'),
    Version: t.Literal('2015-12-01'),
  }),
  GET_SetSecurityGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SetSecurityGroupsQuery: t.Object({
    Action: t.Literal('SetSecurityGroups'),
    Version: t.Literal('2015-12-01'),
  }),
  POST_SetSecurityGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSetsecuritygroupsModel = {
  [k in keyof typeof ActionSetsecuritygroupsModel]: UnwrapSchema<
    (typeof ActionSetsecuritygroupsModel)[k]
  >
}
