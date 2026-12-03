import { t, type UnwrapSchema } from 'elysia'
import { ComponentTypeRepresentationSchema } from '../../components/schemas'

export const ClientRegistrationPolicyModel = {
  getByRealmClientRegistrationPolicyProvidersParams: t.Object({ realm: t.String() }),
  getByRealmClientRegistrationPolicyProvidersResponse2XX: t.Array(
    ComponentTypeRepresentationSchema,
  ),
} as const

export type ClientRegistrationPolicyModel = {
  [k in keyof typeof ClientRegistrationPolicyModel]: UnwrapSchema<
    (typeof ClientRegistrationPolicyModel)[k]
  >
}
