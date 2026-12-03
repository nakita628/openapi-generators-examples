import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { UserSchema, RepositorySchema, PullrequestSchema } from '../components'

export const _20Handler = new Hono()
  .get(
    '/2.0/users/:username',
    describeRoute({
      operationId: 'getUserByName',
      responses: {
        '200': {
          description: 'The User',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
          links: { userRepositories: { $ref: '#/components/links/UserRepositories' } },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2.0/repositories/:username',
    describeRoute({
      operationId: 'getRepositoriesByOwner',
      responses: {
        '200': {
          description: 'repositories owned by the supplied user',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(RepositorySchema))),
            },
          },
          links: { userRepository: { $ref: '#/components/links/UserRepository' } },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2.0/repositories/:username/:slug',
    describeRoute({
      operationId: 'getRepository',
      responses: {
        '200': {
          description: 'The repository',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RepositorySchema)) },
          },
          links: { repositoryPullRequests: { $ref: '#/components/links/RepositoryPullRequests' } },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String, slug: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2.0/repositories/:username/:slug/pullrequests',
    describeRoute({
      operationId: 'getPullRequestsByRepository',
      responses: {
        '200': {
          description: 'an array of pull request objects',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PullrequestSchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String, slug: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.optionalKey(Schema.Literals(['open', 'merged', 'declined'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2.0/repositories/:username/:slug/pullrequests/:pid',
    describeRoute({
      operationId: 'getPullRequestsById',
      responses: {
        '200': {
          description: 'a pull request object',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PullrequestSchema)) },
          },
          links: { pullRequestMerge: { $ref: '#/components/links/PullRequestMerge' } },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String, slug: Schema.String, pid: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2.0/repositories/:username/:slug/pullrequests/:pid/merge',
    describeRoute({
      operationId: 'mergePullRequest',
      responses: { '204': { description: 'the PR was successfully merged' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String, slug: Schema.String, pid: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
