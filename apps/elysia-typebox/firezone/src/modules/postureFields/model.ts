import { t, type UnwrapSchema } from 'elysia'

export const PostureFieldsModel = {
  PortalAPIPostureFieldControllerIndexQuery: t.Object({
    provider: t.Optional(
      t.UnionEnum(['firezone', 'intune', 'iru', 'defender', 'santa', 'sentinelone', 'sophos'], {
        default: undefined,
      }),
    ),
  }),
} as const

export type PostureFieldsModel = {
  [k in keyof typeof PostureFieldsModel]: UnwrapSchema<(typeof PostureFieldsModel)[k]>
}
