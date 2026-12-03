import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ApplicationSchema, KeySchema, TransactionIdSchema } from '../components'

export const githubHandler = new Hono()
  .get(
    '/github',
    describeRoute({
      operationId: 'getGithub',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionIdSchema) } },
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
          content: { 'application/json': { schema: resolver(v.array(ApplicationSchema)) } },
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
      v.partial(
        v.object({
          code: v.string(),
          state: v.string(),
          error: v.string(),
          error_description: v.string(),
          error_uri: v.string(),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ cookie: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/github/emails',
    describeRoute({
      operationId: 'getGithubEmails',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(v.array(v.string())) } },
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
          content: { 'application/json': { schema: resolver(v.array(KeySchema)) } },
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
    validator('query', v.partial(v.object({ transactionId: v.string(), redirectUrl: v.string() }))),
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
    validator('query', v.partial(v.object({ redirectUrl: v.string(), fromAuthorize: v.string() }))),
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
      v.partial(
        v.object({
          'user-agent': v.string(),
          'x-github-event': v.string(),
          'x-hub-signature': v.string(),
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
    validator('query', v.partial(v.object({ redirectUrl: v.string(), fromAuthorize: v.string() }))),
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
      v.partial(
        v.object({
          transactionId: v.string(),
          name: v.string(),
          otherId: v.string(),
          otherEmail: v.string(),
          password: v.string(),
          autoLink: v.string(),
          terms: v.string(),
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
          content: { '*/*': { schema: resolver(v.string()) } },
          description: 'getGithubUsername',
        },
      },
      tags: ['all', 'github'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
