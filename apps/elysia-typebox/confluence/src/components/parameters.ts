import { t } from 'elysia'

export const ContentExpandParamsSchema = t.Array(t.String())

export const BodyConversionExpandParamsSchema = t.Array(t.String())

export const ContentExpandWithSubExpandLimitParamsSchema = t.Array(t.String())

export const TemplateExpandParamsSchema = t.Array(
  t.UnionEnum(['body', 'body.storage'], { default: undefined }),
)

export const SpaceExpandParamsSchema = t.Array(
  t.UnionEnum(
    [
      'settings',
      'metadata',
      'metadata.labels',
      'operations',
      'lookAndFeel',
      'permissions',
      'icon',
      'description',
      'description.plain',
      'description.view',
      'theme',
      'homepage',
      'history',
    ],
    { default: undefined },
  ),
)

export const UserLookupKeyParamsSchema = t.String()

export const UserLookupUsernameParamsSchema = t.String()

export const UserLookupAccountIdParamsSchema = t.String()
