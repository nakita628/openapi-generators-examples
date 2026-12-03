import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const UserSchema = Schema.Struct({
  username: Schema.optionalKey(Schema.String),
  uuid: Schema.optionalKey(Schema.String),
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const RepositorySchema = Schema.Struct({
  slug: Schema.optionalKey(Schema.String),
  owner: Schema.optionalKey(UserSchema),
})

export type Repository = Schema.Schema.Type<typeof RepositorySchema>

export const PullrequestSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.optionalKey(Schema.String),
  repository: Schema.optionalKey(RepositorySchema),
  author: Schema.optionalKey(UserSchema),
})

export type Pullrequest = Schema.Schema.Type<typeof PullrequestSchema>

export const UserRepositoriesLink = {
  operationId: 'getRepositoriesByOwner',
  parameters: { username: '$response.body#/username' },
}
export const UserRepositoryLink = {
  operationId: 'getRepository',
  parameters: { username: '$response.body#/owner/username', slug: '$response.body#/slug' },
}
export const RepositoryPullRequestsLink = {
  operationId: 'getPullRequestsByRepository',
  parameters: { username: '$response.body#/owner/username', slug: '$response.body#/slug' },
}
export const PullRequestMergeLink = {
  operationId: 'mergePullRequest',
  parameters: {
    username: '$response.body#/author/username',
    slug: '$response.body#/repository/slug',
    pid: '$response.body#/id',
  },
}

export const get20UsersUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const get20RepositoriesUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(RepositorySchema)),
})

export const get20RepositoriesUsernameSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String, slug: Schema.String })),
  response: Schema.toStandardSchemaV1(RepositorySchema),
})

export const get20RepositoriesUsernameSlugPullrequestsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String, slug: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ state: Schema.optionalKey(Schema.Literals(['open', 'merged', 'declined'])) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PullrequestSchema)),
})

export const get20RepositoriesUsernameSlugPullrequestsPidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String, slug: Schema.String, pid: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(PullrequestSchema),
})

export const post20RepositoriesUsernameSlugPullrequestsPidMergeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String, slug: Schema.String, pid: Schema.String }),
  ),
})
