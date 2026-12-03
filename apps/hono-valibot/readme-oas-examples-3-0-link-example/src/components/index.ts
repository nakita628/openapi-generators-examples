import * as v from 'valibot'

export const UserSchema = v.partial(v.object({ username: v.string(), uuid: v.string() }))

export type User = v.InferOutput<typeof UserSchema>

export const RepositorySchema = v.partial(v.object({ slug: v.string(), owner: UserSchema }))

export type Repository = v.InferOutput<typeof RepositorySchema>

export const PullrequestSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    title: v.string(),
    repository: RepositorySchema,
    author: UserSchema,
  }),
)

export type Pullrequest = v.InferOutput<typeof PullrequestSchema>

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
