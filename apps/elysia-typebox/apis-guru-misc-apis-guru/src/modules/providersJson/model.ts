import { t, type UnwrapSchema } from 'elysia'

export const ProvidersJsonModel = {
  getProvidersResponse200: t.Object({
    data: t.Optional(t.Array(t.String({ minLength: 1 }), { minItems: 1 })),
  }),
} as const

export type ProvidersJsonModel = {
  [k in keyof typeof ProvidersJsonModel]: UnwrapSchema<(typeof ProvidersJsonModel)[k]>
}
