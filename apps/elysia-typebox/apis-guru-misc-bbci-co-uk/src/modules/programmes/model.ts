import { t, type UnwrapSchema } from 'elysia'

export const ProgrammesModel = {
  GetProgrammesByParentPIDParams: t.Object({
    pid: t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 }),
  }),
  GetProgrammesByParentPIDQuery: t.Object({
    rights: t.UnionEnum(['mobile', 'tv', 'web'], { default: 'web' }),
    availability: t.UnionEnum(['all', 'available'], { default: 'available' }),
    initial_child_count: t.Integer({ minimum: 1, maximum: 4, default: 4 }),
  }),
  GetEpisodesByParentPIDParams: t.Object({
    pid: t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 }),
  }),
  GetEpisodesByParentPIDQuery: t.Object({
    rights: t.UnionEnum(['mobile', 'tv', 'web'], { default: 'web' }),
    availability: t.UnionEnum(['all', 'available'], { default: 'available' }),
    initial_child_count: t.Integer({ minimum: 1, maximum: 4, default: 4 }),
  }),
} as const

export type ProgrammesModel = {
  [k in keyof typeof ProgrammesModel]: UnwrapSchema<(typeof ProgrammesModel)[k]>
}
