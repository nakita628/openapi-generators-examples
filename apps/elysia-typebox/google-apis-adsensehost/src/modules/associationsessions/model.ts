import { t, type UnwrapSchema } from 'elysia'

export const AssociationsessionsModel = {
  adsensehostAssociationsessionsStartQuery: t.Object({
    alt: t.Optional(t.UnionEnum(['csv', 'json'], { default: undefined })),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
    productCode: t.Array(t.UnionEnum(['AFC', 'AFG', 'AFMC', 'AFS', 'AFV'], { default: undefined })),
    websiteUrl: t.String(),
    callbackUrl: t.Optional(t.String()),
    userLocale: t.Optional(t.String()),
    websiteLocale: t.Optional(t.String()),
  }),
  adsensehostAssociationsessionsVerifyQuery: t.Object({
    alt: t.Optional(t.UnionEnum(['csv', 'json'], { default: undefined })),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
    token: t.String(),
  }),
} as const

export type AssociationsessionsModel = {
  [k in keyof typeof AssociationsessionsModel]: UnwrapSchema<(typeof AssociationsessionsModel)[k]>
}
