import { t, type UnwrapSchema } from 'elysia'

export const FeaturesModel = {
  findAllFeaturesQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    search_term: t.Optional(t.String({ example: 'seats' })),
  }),
  findFeatureParams: t.Object({ code: t.String({ example: 'seats' }) }),
  updateFeatureParams: t.Object({ code: t.String({ example: 'seats' }) }),
  destroyFeatureParams: t.Object({ code: t.String({ example: 'seats' }) }),
  deleteFeaturePrivilegeParams: t.Object({
    code: t.String({ example: 'seats' }),
    privilege_code: t.String({ example: 'max_admins' }),
  }),
} as const

export type FeaturesModel = {
  [k in keyof typeof FeaturesModel]: UnwrapSchema<(typeof FeaturesModel)[k]>
}
