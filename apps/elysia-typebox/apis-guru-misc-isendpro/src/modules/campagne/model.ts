import { t, type UnwrapSchema } from 'elysia'

export const CampagneModel = {
  getCampagneQuery: t.Object({
    keyid: t.String(),
    rapportCampagne: t.Literal('1'),
    date_deb: t.String(),
    date_fin: t.String(),
  }),
  getCampagneResponse200: t.File(),
} as const

export type CampagneModel = {
  [k in keyof typeof CampagneModel]: UnwrapSchema<(typeof CampagneModel)[k]>
}
