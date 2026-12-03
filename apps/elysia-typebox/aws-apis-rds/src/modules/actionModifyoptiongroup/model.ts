import { t, type UnwrapSchema } from 'elysia'
import { OptionConfigurationSchema } from '../../components/schemas'

export const ActionModifyoptiongroupModel = {
  GET_ModifyOptionGroupQuery: t.Object({
    OptionGroupName: t.String(),
    OptionsToInclude: t.Optional(t.Array(t.Intersect([OptionConfigurationSchema, t.Unknown()]))),
    OptionsToRemove: t.Optional(t.Array(t.String())),
    ApplyImmediately: t.Optional(t.Boolean()),
    Action: t.Literal('ModifyOptionGroup'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_ModifyOptionGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyOptionGroupQuery: t.Object({
    Action: t.Literal('ModifyOptionGroup'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_ModifyOptionGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyoptiongroupModel = {
  [k in keyof typeof ActionModifyoptiongroupModel]: UnwrapSchema<
    (typeof ActionModifyoptiongroupModel)[k]
  >
}
