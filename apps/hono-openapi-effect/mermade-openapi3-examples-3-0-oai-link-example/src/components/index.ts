import { Schema } from 'effect'

export const UserSchema = Schema.Struct({
  username: Schema.optionalKey(Schema.String),
  uuid: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'user' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const RepositorySchema = Schema.Struct({
  slug: Schema.optionalKey(Schema.String),
  owner: Schema.optionalKey(UserSchema),
}).annotate({ identifier: 'repository' })

export type Repository = Schema.Schema.Type<typeof RepositorySchema>

export const PullrequestSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.optionalKey(Schema.String),
  repository: Schema.optionalKey(RepositorySchema),
  author: Schema.optionalKey(UserSchema),
}).annotate({ identifier: 'pullrequest' })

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
