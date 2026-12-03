import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const UserSchema = z.object({
  username: z.string().exactOptional(),
  uuid: z.string().exactOptional(),
})

export type User = z.infer<typeof UserSchema>

export const RepositorySchema = z.object({
  slug: z.string().exactOptional(),
  owner: UserSchema.exactOptional(),
})

export type Repository = z.infer<typeof RepositorySchema>

export const PullrequestSchema = z.object({
  id: z.int().exactOptional(),
  title: z.string().exactOptional(),
  repository: RepositorySchema.exactOptional(),
  author: UserSchema.exactOptional(),
})

export type Pullrequest = z.infer<typeof PullrequestSchema>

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
  param: z.object({ username: z.string() }),
  response: UserSchema,
})

export const get20RepositoriesUsernameHandler = defineHandler({
  param: z.object({ username: z.string() }),
  response: z.array(RepositorySchema),
})

export const get20RepositoriesUsernameSlugHandler = defineHandler({
  param: z.object({ username: z.string(), slug: z.string() }),
  response: RepositorySchema,
})

export const get20RepositoriesUsernameSlugPullrequestsHandler = defineHandler({
  param: z.object({ username: z.string(), slug: z.string() }),
  query: z.object({ state: z.enum(['open', 'merged', 'declined']).exactOptional() }),
  response: z.array(PullrequestSchema),
})

export const get20RepositoriesUsernameSlugPullrequestsPidHandler = defineHandler({
  param: z.object({ username: z.string(), slug: z.string(), pid: z.string() }),
  response: PullrequestSchema,
})

export const post20RepositoriesUsernameSlugPullrequestsPidMergeHandler = defineHandler({
  param: z.object({ username: z.string(), slug: z.string(), pid: z.string() }),
})
