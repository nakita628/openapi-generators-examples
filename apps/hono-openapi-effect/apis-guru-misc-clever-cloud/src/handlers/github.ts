import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ApplicationSchema, KeySchema, TransactionIdSchema } from '../components'

export const githubHandler = new Hono()
  .get(
    '/github',
    describeRoute({
      operationId: 'getGithub',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransactionIdSchema)),
            },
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ApplicationSchema))),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
          error: Schema.optionalKey(Schema.String),
          error_description: Schema.optionalKey(Schema.String),
          error_uri: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ cookie: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/github/emails',
    describeRoute({
      operationId: 'getGithubEmails',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))) },
          },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(KeySchema))),
            },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transactionId: Schema.optionalKey(Schema.String),
          redirectUrl: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          redirectUrl: Schema.optionalKey(Schema.String),
          fromAuthorize: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.optionalKey(Schema.String),
          'x-github-event': Schema.optionalKey(Schema.String),
          'x-hub-signature': Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          redirectUrl: Schema.optionalKey(Schema.String),
          fromAuthorize: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transactionId: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          otherId: Schema.optionalKey(Schema.String),
          otherEmail: Schema.optionalKey(Schema.String),
          password: Schema.optionalKey(Schema.String),
          autoLink: Schema.optionalKey(Schema.String),
          terms: Schema.optionalKey(Schema.String),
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
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'getGithubUsername',
        },
      },
      tags: ['all', 'github'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
