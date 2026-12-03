import { t, type UnwrapSchema } from 'elysia'
import { PublicFederatedServerSchema } from '../../components/schemas'

export const FederationModel = {
  GetFederatedServersResponse200: t.Object({
    servers: t.Optional(t.Array(PublicFederatedServerSchema)),
  }),
} as const

export type FederationModel = {
  [k in keyof typeof FederationModel]: UnwrapSchema<(typeof FederationModel)[k]>
}
