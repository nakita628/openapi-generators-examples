import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const UserSchema = type({ 'username?': 'string', 'uuid?': 'string' }).configure({
  ref: 'user',
})

export type User = typeof UserSchema.infer

export const RepositorySchema = type({ 'slug?': 'string', 'owner?': UserSchema }).configure({
  ref: 'repository',
})

export type Repository = typeof RepositorySchema.infer

export const PullrequestSchema = type({
  'id?': 'number.integer',
  'title?': 'string',
  'repository?': RepositorySchema,
  'author?': UserSchema,
}).configure({ ref: 'pullrequest' })

export type Pullrequest = typeof PullrequestSchema.infer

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
