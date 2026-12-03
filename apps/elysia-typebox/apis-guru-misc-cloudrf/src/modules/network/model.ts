import { t, type UnwrapSchema } from 'elysia'

export const NetworkModel = {
  networkQuery: t.Object({
    net: t.String(),
    nam: t.String(),
    lat: t.Number({ format: 'float' }),
    lon: t.Number({ format: 'float' }),
    alt: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    rxg: t.Optional(t.Number({ format: 'float' })),
  }),
} as const

export type NetworkModel = {
  [k in keyof typeof NetworkModel]: UnwrapSchema<(typeof NetworkModel)[k]>
}
