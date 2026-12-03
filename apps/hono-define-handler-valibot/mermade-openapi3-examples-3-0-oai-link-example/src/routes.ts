import { defineHandler } from 'hono/factory'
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

export const get20UsersUsernameHandler = defineHandler({
  param: v.object({ username: v.string() }),
  response: UserSchema,
})

export const get20RepositoriesUsernameHandler = defineHandler({
  param: v.object({ username: v.string() }),
  response: v.array(RepositorySchema),
})

export const get20RepositoriesUsernameSlugHandler = defineHandler({
  param: v.object({ username: v.string(), slug: v.string() }),
  response: RepositorySchema,
})

export const get20RepositoriesUsernameSlugPullrequestsHandler = defineHandler({
  param: v.object({ username: v.string(), slug: v.string() }),
  query: v.partial(v.object({ state: v.picklist(['open', 'merged', 'declined']) })),
  response: v.array(PullrequestSchema),
})

export const get20RepositoriesUsernameSlugPullrequestsPidHandler = defineHandler({
  param: v.object({ username: v.string(), slug: v.string(), pid: v.string() }),
  response: PullrequestSchema,
})

export const post20RepositoriesUsernameSlugPullrequestsPidMergeHandler = defineHandler({
  param: v.object({ username: v.string(), slug: v.string(), pid: v.string() }),
})
