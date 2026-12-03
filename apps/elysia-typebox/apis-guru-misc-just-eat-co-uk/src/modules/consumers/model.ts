import { t, type UnwrapSchema } from 'elysia'

export const ConsumersModel = {
  getConsumersByTenantParams: t.Object({ tenant: t.String() }),
  getConsumersByTenantQuery: t.Object({
    emailAddress: t.String(),
    accountType: t.Literal('registered', { default: 'registered' }),
    count: t.String(),
  }),
  postConsumersByTenantParams: t.Object({ tenant: t.String() }),
  getConsumersByTenantMeCommunicationPreferencesParams: t.Object({ tenant: t.String() }),
  getConsumersByTenantMeCommunicationPreferencesByTypeParams: t.Object({
    tenant: t.String(),
    type: t.Literal('marketing'),
  }),
  putConsumersByTenantMeCommunicationPreferencesByTypeParams: t.Object({
    tenant: t.String(),
    type: t.Literal('marketing'),
  }),
  postConsumersByTenantMeCommunicationPreferencesByTypeSubscribedChannelsByChannelParams: t.Object({
    tenant: t.String(),
    type: t.Literal('marketing'),
    channel: t.UnionEnum(['email', 'sms', 'push'], { default: undefined }),
  }),
  deleteConsumersByTenantMeCommunicationPreferencesByTypeSubscribedChannelsByChannelParams:
    t.Object({ tenant: t.String(), type: t.Literal('marketing'), channel: t.String() }),
} as const

export type ConsumersModel = {
  [k in keyof typeof ConsumersModel]: UnwrapSchema<(typeof ConsumersModel)[k]>
}
