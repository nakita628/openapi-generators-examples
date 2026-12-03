import { t, type UnwrapSchema } from 'elysia'

export const ActionDisablevpcclassiclinkdnssupportModel = {
  GET_DisableVpcClassicLinkDnsSupportQuery: t.Object({
    VpcId: t.Optional(t.String()),
    Action: t.Literal('DisableVpcClassicLinkDnsSupport'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DisableVpcClassicLinkDnsSupportHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DisableVpcClassicLinkDnsSupportQuery: t.Object({
    Action: t.Literal('DisableVpcClassicLinkDnsSupport'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DisableVpcClassicLinkDnsSupportHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDisablevpcclassiclinkdnssupportModel = {
  [k in keyof typeof ActionDisablevpcclassiclinkdnssupportModel]: UnwrapSchema<
    (typeof ActionDisablevpcclassiclinkdnssupportModel)[k]
  >
}
