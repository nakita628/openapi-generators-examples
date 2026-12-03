import { t } from 'elysia'

export const UserSchema = t.Object({
  username: t.Optional(t.String()),
  uuid: t.Optional(t.String()),
})

export const RepositorySchema = t.Object({
  slug: t.Optional(t.String()),
  owner: t.Optional(UserSchema),
})

export const PullrequestSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.Optional(t.String()),
  repository: t.Optional(RepositorySchema),
  author: t.Optional(UserSchema),
})
