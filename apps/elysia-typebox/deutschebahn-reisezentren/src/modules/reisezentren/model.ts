import { t, type UnwrapSchema } from 'elysia'

export const ReisezentrenModel = {
  getReisezentrenQuery: t.Object({ name: t.Optional(t.String()) }),
  getReisezentrenLocByLatByLonParams: t.Object({
    lat: t.Number({ format: 'float' }),
    lon: t.Number({ format: 'float' }),
  }),
  getReisezentrenLocByLatByLonByDistParams: t.Object({
    lat: t.Number({ format: 'float' }),
    lon: t.Number({ format: 'float' }),
    dist: t.Number({ format: 'float' }),
  }),
  getReisezentrenByIdParams: t.Object({ id: t.String() }),
} as const

export type ReisezentrenModel = {
  [k in keyof typeof ReisezentrenModel]: UnwrapSchema<(typeof ReisezentrenModel)[k]>
}
