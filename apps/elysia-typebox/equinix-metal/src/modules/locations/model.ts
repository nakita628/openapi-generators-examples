import { t, type UnwrapSchema } from 'elysia'

export const LocationsModel = {
  getMetroParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type LocationsModel = {
  [k in keyof typeof LocationsModel]: UnwrapSchema<(typeof LocationsModel)[k]>
}
