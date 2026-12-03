import { t, type UnwrapSchema } from 'elysia'

export const IntegrationsModel = {
  SendSystemMessageToConnectedClientParams: t.Object({
    clientId: t.Integer({ maximum: 9007199254740991 }),
  }),
  SendSystemMessageToConnectedClientOptionsParams: t.Object({
    clientId: t.Integer({ maximum: 9007199254740991 }),
  }),
  ExternalGetUserDetailsParams: t.Object({ userId: t.String() }),
} as const

export type IntegrationsModel = {
  [k in keyof typeof IntegrationsModel]: UnwrapSchema<(typeof IntegrationsModel)[k]>
}
