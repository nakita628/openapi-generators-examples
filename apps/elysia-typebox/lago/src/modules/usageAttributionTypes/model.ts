import { t, type UnwrapSchema } from 'elysia'

export const UsageAttributionTypesModel = {
  findAllUsageAttributionTypesQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    role: t.Optional(
      t.UnionEnum(['hierarchical', 'flat'], {
        example: 'hierarchical',
        description:
          'Role of the usage attribution type:\n- `hierarchical`: the type can have a parent and children, and forms a level of the account tree.\n- `flat`: the type stands on its own. It cannot have a parent or children.',
        default: undefined,
      }),
    ),
    search_term: t.Optional(t.String({ example: 'team' })),
  }),
  findUsageAttributionTypeParams: t.Object({ code: t.String({ example: 'team' }) }),
  updateUsageAttributionTypeParams: t.Object({ code: t.String({ example: 'team' }) }),
  destroyUsageAttributionTypeParams: t.Object({ code: t.String({ example: 'team' }) }),
} as const

export type UsageAttributionTypesModel = {
  [k in keyof typeof UsageAttributionTypesModel]: UnwrapSchema<
    (typeof UsageAttributionTypesModel)[k]
  >
}
