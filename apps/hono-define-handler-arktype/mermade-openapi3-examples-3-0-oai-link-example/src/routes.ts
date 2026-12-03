import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const UserSchema = type({ 'username?': 'string', 'uuid?': 'string' })

export type User = typeof UserSchema.infer

export const RepositorySchema = type({ 'slug?': 'string', 'owner?': UserSchema })

export type Repository = typeof RepositorySchema.infer

export const PullrequestSchema = type({
  'id?': 'number.integer',
  'title?': 'string',
  'repository?': RepositorySchema,
  'author?': UserSchema,
})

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

export const get20UsersUsernameHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const get20RepositoriesUsernameHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  response: { '~standard': type(RepositorySchema).array()['~standard'] },
})

export const get20RepositoriesUsernameSlugHandler = defineHandler({
  param: { '~standard': type({ username: 'string', slug: 'string' })['~standard'] },
  response: { '~standard': RepositorySchema['~standard'] },
})

export const get20RepositoriesUsernameSlugPullrequestsHandler = defineHandler({
  param: { '~standard': type({ username: 'string', slug: 'string' })['~standard'] },
  query: { '~standard': type({ 'state?': "'open' | 'merged' | 'declined'" })['~standard'] },
  response: { '~standard': type(PullrequestSchema).array()['~standard'] },
})

export const get20RepositoriesUsernameSlugPullrequestsPidHandler = defineHandler({
  param: { '~standard': type({ username: 'string', slug: 'string', pid: 'string' })['~standard'] },
  response: { '~standard': PullrequestSchema['~standard'] },
})

export const post20RepositoriesUsernameSlugPullrequestsPidMergeHandler = defineHandler({
  param: { '~standard': type({ username: 'string', slug: 'string', pid: 'string' })['~standard'] },
})
