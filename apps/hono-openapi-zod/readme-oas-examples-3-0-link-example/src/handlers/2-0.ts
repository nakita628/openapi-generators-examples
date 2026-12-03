import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { UserSchema, RepositorySchema, PullrequestSchema } from '../components'

export const _20Handler = new Hono()
  .get(
    '/2.0/users/:username',
    describeRoute({
      operationId: 'getUserByName',
      responses: {
        '200': {
          description: 'The User',
          content: { 'application/json': { schema: resolver(UserSchema) } },
          links: { userRepositories: { $ref: '#/components/links/UserRepositories' } },
        },
      },
    }),
    validator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2.0/repositories/:username',
    describeRoute({
      operationId: 'getRepositoriesByOwner',
      responses: {
        '200': {
          description: 'repositories owned by the supplied user',
          content: { 'application/json': { schema: resolver(z.array(RepositorySchema)) } },
          links: { userRepository: { $ref: '#/components/links/UserRepository' } },
        },
      },
    }),
    validator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2.0/repositories/:username/:slug',
    describeRoute({
      operationId: 'getRepository',
      responses: {
        '200': {
          description: 'The repository',
          content: { 'application/json': { schema: resolver(RepositorySchema) } },
          links: { repositoryPullRequests: { $ref: '#/components/links/RepositoryPullRequests' } },
        },
      },
    }),
    validator('param', z.object({ username: z.string(), slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2.0/repositories/:username/:slug/pullrequests',
    describeRoute({
      operationId: 'getPullRequestsByRepository',
      responses: {
        '200': {
          description: 'an array of pull request objects',
          content: { 'application/json': { schema: resolver(z.array(PullrequestSchema)) } },
        },
      },
    }),
    validator('param', z.object({ username: z.string(), slug: z.string() })),
    validator('query', z.object({ state: z.enum(['open', 'merged', 'declined']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2.0/repositories/:username/:slug/pullrequests/:pid',
    describeRoute({
      operationId: 'getPullRequestsById',
      responses: {
        '200': {
          description: 'a pull request object',
          content: { 'application/json': { schema: resolver(PullrequestSchema) } },
          links: { pullRequestMerge: { $ref: '#/components/links/PullRequestMerge' } },
        },
      },
    }),
    validator('param', z.object({ username: z.string(), slug: z.string(), pid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2.0/repositories/:username/:slug/pullrequests/:pid/merge',
    describeRoute({
      operationId: 'mergePullRequest',
      responses: { '204': { description: 'the PR was successfully merged' } },
    }),
    validator('param', z.object({ username: z.string(), slug: z.string(), pid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
