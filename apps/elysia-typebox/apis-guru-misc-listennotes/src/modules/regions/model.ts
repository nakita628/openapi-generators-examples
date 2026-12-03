import { t, type UnwrapSchema } from 'elysia'

export const RegionsModel = {
  getRegionsHeaders: t.Object({ 'x-listenapi-key': t.String() }),
} as const

export type RegionsModel = {
  [k in keyof typeof RegionsModel]: UnwrapSchema<(typeof RegionsModel)[k]>
}
