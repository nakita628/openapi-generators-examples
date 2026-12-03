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
