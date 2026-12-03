import { t, type UnwrapSchema } from 'elysia'

export const GroupsModel = {
  GetProgrammesPopularQuery: t.Object({
    rights: t.UnionEnum(['mobile', 'tv', 'web'], { default: 'web' }),
    page: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    per_page: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    initial_child_count: t.Integer({ minimum: 1, maximum: 4, default: 4 }),
    sort: t.String(),
    sort_direction: t.UnionEnum(['asc', 'desc'], { default: undefined }),
    availability: t.UnionEnum(['all', 'available'], { default: 'available' }),
    mixin: t.Optional(t.UnionEnum(['live', 'promotions'], { default: undefined })),
  }),
  GetEpisodesByGroupParams: t.Object({
    pid: t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 }),
  }),
  GetEpisodesByGroupQuery: t.Object({
    rights: t.UnionEnum(['mobile', 'tv', 'web'], { default: 'web' }),
    page: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    per_page: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    initial_child_count: t.Integer({ minimum: 1, maximum: 4, default: 4 }),
    sort: t.String(),
    sort_direction: t.UnionEnum(['asc', 'desc'], { default: undefined }),
    availability: t.UnionEnum(['all', 'available'], { default: 'available' }),
    mixin: t.Optional(t.UnionEnum(['live', 'promotions'], { default: undefined })),
  }),
} as const

export type GroupsModel = { [k in keyof typeof GroupsModel]: UnwrapSchema<(typeof GroupsModel)[k]> }
