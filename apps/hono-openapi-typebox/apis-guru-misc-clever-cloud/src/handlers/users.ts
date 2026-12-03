import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ApplicationSchema, UserSchema, WannabeUserSchema } from '../components'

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

export const usersHandler = new Hono()
  .post(
    '/users',
    describeRoute({
      operationId: 'postUsers',
      responses: { '200': { description: 'createUser\ncreateUserFromForm' } },
      tags: ['all', 'users'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          invitationKey: Type.Optional(Type.String()),
          addonBetaInvitationKey: Type.Optional(Type.String()),
          email: Type.Optional(Type.String()),
          pass: Type.Optional(Type.String()),
          url_next: Type.Optional(Type.String()),
          terms: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(WannabeUserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id',
    describeRoute({
      operationId: 'getUsersId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: 'getUser',
        },
      },
      tags: ['all', 'users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/applications',
    describeRoute({
      operationId: 'getUsersIdApplications',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ApplicationSchema))),
            },
          },
          description: 'getApplications',
        },
      },
      tags: ['all', 'applications', 'users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/git-info',
    describeRoute({
      operationId: 'getUsersUserIdGitInfo',
      responses: { '200': { description: 'getGitInfo' } },
      tags: ['all', 'users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
