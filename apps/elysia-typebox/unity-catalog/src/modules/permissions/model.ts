import { t, type UnwrapSchema } from 'elysia'

export const PermissionsModel = {
  getParams: t.Object({
    securable_type: t.UnionEnum(
      [
        'metastore',
        'catalog',
        'schema',
        'table',
        'function',
        'volume',
        'registered_model',
        'external_location',
        'credential',
      ],
      { description: 'The type of the resource.', default: undefined },
    ),
    full_name: t.String(),
  }),
  getQuery: t.Object({ principal: t.Optional(t.String()) }),
  updateParams: t.Object({
    securable_type: t.UnionEnum(
      [
        'metastore',
        'catalog',
        'schema',
        'table',
        'function',
        'volume',
        'registered_model',
        'external_location',
        'credential',
      ],
      { description: 'The type of the resource.', default: undefined },
    ),
    full_name: t.String(),
  }),
} as const

export type PermissionsModel = {
  [k in keyof typeof PermissionsModel]: UnwrapSchema<(typeof PermissionsModel)[k]>
}
