import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { UserSchema, RepositorySchema, PullrequestSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const _20Handler = new Hono()
  .get(
    '/2.0/users/:username',
    describeRoute({
      operationId: 'getUserByName',
      responses: {
        '200': {
          description: 'The User',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          links: { userRepositories: { $ref: '#/components/links/UserRepositories' } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(Type.Array(RepositorySchema))),
            },
          },
          links: { userRepository: { $ref: '#/components/links/UserRepository' } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(RepositorySchema)) },
          },
          links: { repositoryPullRequests: { $ref: '#/components/links/RepositoryPullRequests' } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ username: Type.String(), slug: Type.String() })),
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
              schema: resolver(toStandardSchemaV1(Type.Array(PullrequestSchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ username: Type.String(), slug: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          state: Type.Optional(
            Type.Union([Type.Literal('open'), Type.Literal('merged'), Type.Literal('declined')]),
          ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(PullrequestSchema)) },
          },
          links: { pullRequestMerge: { $ref: '#/components/links/PullRequestMerge' } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ username: Type.String(), slug: Type.String(), pid: Type.String() }),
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
      toStandardSchemaV1(
        Type.Object({ username: Type.String(), slug: Type.String(), pid: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
