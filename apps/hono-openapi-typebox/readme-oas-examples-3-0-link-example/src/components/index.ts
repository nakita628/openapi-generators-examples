import { Type, type Static } from 'typebox'

export const UserSchema = Type.Object(
  { username: Type.Optional(Type.String()), uuid: Type.Optional(Type.String()) },
  { ref: 'user' },
)

export type User = Static<typeof UserSchema>

export const RepositorySchema = Type.Object(
  { slug: Type.Optional(Type.String()), owner: Type.Optional(UserSchema) },
  { ref: 'repository' },
)

export type Repository = Static<typeof RepositorySchema>

export const PullrequestSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.String()),
    repository: Type.Optional(RepositorySchema),
    author: Type.Optional(UserSchema),
  },
  { ref: 'pullrequest' },
)

export type Pullrequest = Static<typeof PullrequestSchema>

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
