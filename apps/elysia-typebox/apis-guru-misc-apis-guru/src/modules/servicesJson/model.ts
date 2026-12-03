import { t, type UnwrapSchema } from 'elysia'

export const ServicesJsonModel = {
  getServicesParams: t.Object({
    provider: t.String({ minLength: 1, maxLength: 255, example: 'apis.guru' }),
  }),
  getServicesResponse200: t.Object({
    data: t.Optional(t.Array(t.String({ minLength: 0 }), { minItems: 1 })),
  }),
} as const

export type ServicesJsonModel = {
  [k in keyof typeof ServicesJsonModel]: UnwrapSchema<(typeof ServicesJsonModel)[k]>
}
