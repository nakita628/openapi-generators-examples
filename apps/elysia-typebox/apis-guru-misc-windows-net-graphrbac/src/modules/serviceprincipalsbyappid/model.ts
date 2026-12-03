import { t, type UnwrapSchema } from 'elysia'

export const ServiceprincipalsbyappidModel = {
  Applications_GetServicePrincipalsIdByAppIdParams: t.Object({
    tenantID: t.String(),
    applicationID: t.String(),
  }),
  Applications_GetServicePrincipalsIdByAppIdQuery: t.Object({ 'api-version': t.String() }),
} as const

export type ServiceprincipalsbyappidModel = {
  [k in keyof typeof ServiceprincipalsbyappidModel]: UnwrapSchema<
    (typeof ServiceprincipalsbyappidModel)[k]
  >
}
