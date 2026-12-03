import { t, type UnwrapSchema } from 'elysia'

export const TopmodelsModel = {
  getTopModels_topModels_getQuery: t.Object({
    jwt: t.String({ title: 'Jwt' }),
    regionName: t.Optional(t.String({ title: 'Regionname', default: 'REGION_STATE_CA' })),
  }),
} as const

export type TopmodelsModel = {
  [k in keyof typeof TopmodelsModel]: UnwrapSchema<(typeof TopmodelsModel)[k]>
}
