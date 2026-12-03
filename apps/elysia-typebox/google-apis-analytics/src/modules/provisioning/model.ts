import { t, type UnwrapSchema } from 'elysia'

export const ProvisioningModel = {
  analyticsProvisioningCreateAccountTicketQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
  analyticsProvisioningCreateAccountTreeQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
} as const

export type ProvisioningModel = {
  [k in keyof typeof ProvisioningModel]: UnwrapSchema<(typeof ProvisioningModel)[k]>
}
