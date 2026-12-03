import { t, type UnwrapSchema } from 'elysia'

export const AudiencesModel = {
  audiencesGetParams: t.Object({ id: t.String() }),
  audiencesRemoveParams: t.Object({ id: t.String() }),
} as const

export type AudiencesModel = {
  [k in keyof typeof AudiencesModel]: UnwrapSchema<(typeof AudiencesModel)[k]>
}
