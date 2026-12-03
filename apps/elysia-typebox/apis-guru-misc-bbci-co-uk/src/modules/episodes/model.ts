import { t, type UnwrapSchema } from 'elysia'

export const EpisodesModel = {
  GetProgrammeByPIDParams: t.Object({
    pid: t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 }),
  }),
  GetProgrammeByPIDQuery: t.Object({
    rights: t.UnionEnum(['mobile', 'tv', 'web'], { default: 'web' }),
    availability: t.UnionEnum(['all', 'available'], { default: 'available' }),
    mixin: t.Optional(t.UnionEnum(['live', 'promotions'], { default: undefined })),
  }),
  Get_Onward_JourneyParams: t.Object({
    pid: t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 }),
  }),
  Get_Onward_JourneyQuery: t.Object({
    rights: t.UnionEnum(['mobile', 'tv', 'web'], { default: 'web' }),
    availability: t.UnionEnum(['all', 'available'], { default: 'available' }),
  }),
  getPostRollsParams: t.Object({
    pid: t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 }),
  }),
  getPostRollsQuery: t.Object({
    rights: t.UnionEnum(['mobile', 'tv', 'web'], { default: 'web' }),
    availability: t.UnionEnum(['all', 'available'], { default: 'available' }),
  }),
  GetTrailersPreRollsParams: t.Object({
    pid: t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 }),
  }),
  GetTrailersPreRollsQuery: t.Object({
    rights: t.UnionEnum(['mobile', 'tv', 'web'], { default: 'web' }),
    availability: t.UnionEnum(['all', 'available'], { default: 'available' }),
  }),
  GetProgrammeRecommendationsParams: t.Object({
    pid: t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 }),
  }),
  GetProgrammeRecommendationsQuery: t.Object({
    rights: t.UnionEnum(['mobile', 'tv', 'web'], { default: 'web' }),
    availability: t.UnionEnum(['all', 'available'], { default: 'available' }),
    page: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    per_page: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type EpisodesModel = {
  [k in keyof typeof EpisodesModel]: UnwrapSchema<(typeof EpisodesModel)[k]>
}
