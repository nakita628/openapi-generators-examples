import { t, type UnwrapSchema } from 'elysia'

export const ActionListallowednodetypemodificationsModel = {
  GET_ListAllowedNodeTypeModificationsQuery: t.Object({
    CacheClusterId: t.Optional(t.String()),
    ReplicationGroupId: t.Optional(t.String()),
    Action: t.Literal('ListAllowedNodeTypeModifications'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_ListAllowedNodeTypeModificationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListAllowedNodeTypeModificationsQuery: t.Object({
    Action: t.Literal('ListAllowedNodeTypeModifications'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_ListAllowedNodeTypeModificationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListallowednodetypemodificationsModel = {
  [k in keyof typeof ActionListallowednodetypemodificationsModel]: UnwrapSchema<
    (typeof ActionListallowednodetypemodificationsModel)[k]
  >
}
