import { t, type UnwrapSchema } from 'elysia'

export const ProvidersModel = {
  getAllProvidersQuery: t.Object({
    capability: t.Optional(t.String()),
    dataset$filter: t.Optional(t.String()),
    fullAccountNumberFields: t.Optional(t.String()),
    institutionId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    name: t.Optional(t.String()),
    priority: t.Optional(t.String()),
    providerId: t.Optional(t.String()),
    skip: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    top: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getProvidersCountQuery: t.Object({
    capability: t.Optional(t.String()),
    dataset$filter: t.Optional(t.String()),
    fullAccountNumberFields: t.Optional(t.String()),
    name: t.Optional(t.String()),
    priority: t.Optional(t.String()),
  }),
  getProviderParams: t.Object({
    providerId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type ProvidersModel = {
  [k in keyof typeof ProvidersModel]: UnwrapSchema<(typeof ProvidersModel)[k]>
}
