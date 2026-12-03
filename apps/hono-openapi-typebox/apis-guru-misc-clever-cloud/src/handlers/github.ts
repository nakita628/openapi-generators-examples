import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ApplicationSchema, KeySchema, TransactionIdSchema } from '../components'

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

export const githubHandler = new Hono()
  .get(
    '/github',
    describeRoute({
      operationId: 'getGithub',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TransactionIdSchema)) },
          },
          description: 'startGithub',
        },
      },
      tags: ['all', 'github'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/github/applications',
    describeRoute({
      operationId: 'getGithubApplications',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ApplicationSchema))),
            },
          },
          description: 'getGithubApplications',
        },
      },
      tags: ['all', 'applications', 'github'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/github/callback',
    describeRoute({
      operationId: 'getGithubCallback',
      responses: { '200': { description: 'githubCallback' } },
      tags: ['all', 'github'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          code: Type.Optional(Type.String()),
          state: Type.Optional(Type.String()),
          error: Type.Optional(Type.String()),
          error_description: Type.Optional(Type.String()),
          error_uri: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ cookie: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/github/emails',
    describeRoute({
      operationId: 'getGithubEmails',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) } },
          description: 'getGithubEmails',
        },
      },
      tags: ['all', 'github'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/github/keys',
    describeRoute({
      operationId: 'getGithubKeys',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(KeySchema))) },
          },
          description: 'getGithubKeys',
        },
      },
      tags: ['all', 'github'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/github/link',
    describeRoute({
      operationId: 'getGithubLink',
      responses: { '200': { description: 'linkGithub' } },
      tags: ['all', 'github'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          transactionId: Type.Optional(Type.String()),
          redirectUrl: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/github/link',
    describeRoute({
      operationId: 'deleteGithubLink',
      responses: { '200': { description: 'unlinkGithub' } },
      tags: ['all', 'github'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/github/login',
    describeRoute({
      operationId: 'getGithubLogin',
      responses: { '200': { description: 'githubLogin' } },
      tags: ['all', 'github'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          redirectUrl: Type.Optional(Type.String()),
          fromAuthorize: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/github/redeploy',
    describeRoute({
      operationId: 'postGithubRedeploy',
      responses: { '200': { description: 'redeployApp' } },
      tags: ['all', 'github'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'user-agent': Type.Optional(Type.String()),
          'x-github-event': Type.Optional(Type.String()),
          'x-hub-signature': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/github/signup',
    describeRoute({
      operationId: 'getGithubSignup',
      responses: { '200': { description: 'githubSignup' } },
      tags: ['all', 'github'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          redirectUrl: Type.Optional(Type.String()),
          fromAuthorize: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/github/signup',
    describeRoute({
      operationId: 'postGithubSignup',
      responses: { '200': { description: 'finsihGithubSignup' } },
      tags: ['all', 'github'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          transactionId: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          otherId: Type.Optional(Type.String()),
          otherEmail: Type.Optional(Type.String()),
          password: Type.Optional(Type.String()),
          autoLink: Type.Optional(Type.String()),
          terms: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/github/username',
    describeRoute({
      operationId: 'getGithubUsername',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'getGithubUsername',
        },
      },
      tags: ['all', 'github'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
