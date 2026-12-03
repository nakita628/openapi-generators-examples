import { t, type UnwrapSchema } from 'elysia'
import { RulePriorityPairSchema } from '../../components/schemas'

export const ActionSetruleprioritiesModel = {
  GET_SetRulePrioritiesQuery: t.Object({
    RulePriorities: t.Array(RulePriorityPairSchema),
    Action: t.Literal('SetRulePriorities'),
    Version: t.Literal('2015-12-01'),
  }),
  GET_SetRulePrioritiesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SetRulePrioritiesQuery: t.Object({
    Action: t.Literal('SetRulePriorities'),
    Version: t.Literal('2015-12-01'),
  }),
  POST_SetRulePrioritiesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSetruleprioritiesModel = {
  [k in keyof typeof ActionSetruleprioritiesModel]: UnwrapSchema<
    (typeof ActionSetruleprioritiesModel)[k]
  >
}
