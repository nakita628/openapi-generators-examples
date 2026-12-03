import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  getV1Query: t.Object({
    api_key: t.String(),
    ip_address: t.Optional(t.String({ example: '195.154.25.40' })),
    fields: t.Optional(t.String({ example: 'country,city,timezone' })),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
