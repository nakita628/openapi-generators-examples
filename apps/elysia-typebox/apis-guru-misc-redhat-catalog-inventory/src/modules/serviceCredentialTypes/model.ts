import { t, type UnwrapSchema } from 'elysia'

export const ServiceCredentialTypesModel = {
  listServiceCredentialTypesQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    filter: t.Optional(t.ObjectString({})),
    sort_by: t.Optional(t.ObjectString({})),
  }),
  showServiceCredentialTypeParams: t.Object({ id: t.String({ pattern: '^\\d+$' }) }),
} as const

export type ServiceCredentialTypesModel = {
  [k in keyof typeof ServiceCredentialTypesModel]: UnwrapSchema<
    (typeof ServiceCredentialTypesModel)[k]
  >
}
