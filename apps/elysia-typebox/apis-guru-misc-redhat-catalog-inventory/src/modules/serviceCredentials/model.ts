import { t, type UnwrapSchema } from 'elysia'

export const ServiceCredentialsModel = {
  listServiceCredentialsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    filter: t.Optional(t.ObjectString({})),
    sort_by: t.Optional(t.ObjectString({})),
  }),
  showServiceCredentialParams: t.Object({ id: t.String({ pattern: '^\\d+$' }) }),
} as const

export type ServiceCredentialsModel = {
  [k in keyof typeof ServiceCredentialsModel]: UnwrapSchema<(typeof ServiceCredentialsModel)[k]>
}
