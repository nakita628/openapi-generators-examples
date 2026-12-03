import { t, type UnwrapSchema } from 'elysia'
import { UserAuthConfigSchema } from '../../components/schemas'

export const ActionModifydbproxyModel = {
  GET_ModifyDBProxyQuery: t.Object({
    DBProxyName: t.String(),
    NewDBProxyName: t.Optional(t.String()),
    Auth: t.Optional(t.Array(UserAuthConfigSchema)),
    RequireTLS: t.Optional(t.Boolean()),
    IdleClientTimeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    DebugLogging: t.Optional(t.Boolean()),
    RoleArn: t.Optional(t.String()),
    SecurityGroups: t.Optional(t.Array(t.String())),
    Action: t.Literal('ModifyDBProxy'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_ModifyDBProxyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyDBProxyQuery: t.Object({
    Action: t.Literal('ModifyDBProxy'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_ModifyDBProxyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifydbproxyModel = {
  [k in keyof typeof ActionModifydbproxyModel]: UnwrapSchema<(typeof ActionModifydbproxyModel)[k]>
}
