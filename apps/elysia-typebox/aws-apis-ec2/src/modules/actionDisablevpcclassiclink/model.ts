import { t, type UnwrapSchema } from 'elysia'

export const ActionDisablevpcclassiclinkModel = {
  GET_DisableVpcClassicLinkQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    VpcId: t.String(),
    Action: t.Literal('DisableVpcClassicLink'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DisableVpcClassicLinkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DisableVpcClassicLinkQuery: t.Object({
    Action: t.Literal('DisableVpcClassicLink'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DisableVpcClassicLinkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDisablevpcclassiclinkModel = {
  [k in keyof typeof ActionDisablevpcclassiclinkModel]: UnwrapSchema<
    (typeof ActionDisablevpcclassiclinkModel)[k]
  >
}
