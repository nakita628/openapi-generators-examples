import { t, type UnwrapSchema } from 'elysia'

export const StopFlowModel = {
  StopFlowHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StopFlowBody: t.Object({
    flowName: t.String({
      pattern: '[a-zA-Z0-9][\\w!@#.-]+',
      maxLength: 256,
      description:
        ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
    }),
  }),
} as const

export type StopFlowModel = {
  [k in keyof typeof StopFlowModel]: UnwrapSchema<(typeof StopFlowModel)[k]>
}
