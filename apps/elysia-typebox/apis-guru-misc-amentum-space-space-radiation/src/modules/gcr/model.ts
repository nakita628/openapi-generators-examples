import { t, type UnwrapSchema } from 'elysia'

export const GcrModel = {
  appApiEndpointsGCRCalculateDlrFluxQuery: t.Object({
    year: t.Integer({ maximum: 9007199254740991, example: 2017 }),
    month: t.Integer({ maximum: 9007199254740991, example: 1 }),
    day: t.Integer({ maximum: 9007199254740991, example: 1 }),
    z: t.Number({ example: 6 }),
    energy: t.Number({ example: 100 }),
  }),
} as const

export type GcrModel = { [k in keyof typeof GcrModel]: UnwrapSchema<(typeof GcrModel)[k]> }
