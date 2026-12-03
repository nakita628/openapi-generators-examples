import { t, type UnwrapSchema } from 'elysia'
import { TargetDescriptionSchema } from '../../components/schemas'

export const ActionRegistertargetsModel = {
  GET_RegisterTargetsQuery: t.Object({
    TargetGroupArn: t.String(),
    Targets: t.Array(TargetDescriptionSchema),
    Action: t.Literal('RegisterTargets'),
    Version: t.Literal('2015-12-01'),
  }),
  GET_RegisterTargetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RegisterTargetsQuery: t.Object({
    Action: t.Literal('RegisterTargets'),
    Version: t.Literal('2015-12-01'),
  }),
  POST_RegisterTargetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRegistertargetsModel = {
  [k in keyof typeof ActionRegistertargetsModel]: UnwrapSchema<
    (typeof ActionRegistertargetsModel)[k]
  >
}
