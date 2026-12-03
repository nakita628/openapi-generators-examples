import { t, type UnwrapSchema } from 'elysia'

export const SpotsetsModel = {
  getSpotsetsByIdParams: t.Object({ id: t.String() }),
  putSpotsetsByIdParams: t.Object({ id: t.String() }),
} as const

export type SpotsetsModel = {
  [k in keyof typeof SpotsetsModel]: UnwrapSchema<(typeof SpotsetsModel)[k]>
}
