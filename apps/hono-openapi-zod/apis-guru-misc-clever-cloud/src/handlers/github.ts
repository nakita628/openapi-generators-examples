import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(z.array(ApplicationSchema)) } },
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
      z.object({
        code: z.string().exactOptional(),
        state: z.string().exactOptional(),
        error: z.string().exactOptional(),
        error_description: z.string().exactOptional(),
        error_uri: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ cookie: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/github/emails',
    describeRoute({
      operationId: 'getGithubEmails',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.array(z.string())) } },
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
          content: { 'application/json': { schema: resolver(z.array(KeySchema)) } },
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
      z.object({
        transactionId: z.string().exactOptional(),
        redirectUrl: z.string().exactOptional(),
      }),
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
      z.object({
        redirectUrl: z.string().exactOptional(),
        fromAuthorize: z.string().exactOptional(),
      }),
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
      z.object({
        'user-agent': z.string().exactOptional(),
        'x-github-event': z.string().exactOptional(),
        'x-hub-signature': z.string().exactOptional(),
      }),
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
      z.object({
        redirectUrl: z.string().exactOptional(),
        fromAuthorize: z.string().exactOptional(),
      }),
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
      z.object({
        transactionId: z.string().exactOptional(),
        name: z.string().exactOptional(),
        otherId: z.string().exactOptional(),
        otherEmail: z.string().exactOptional(),
        password: z.string().exactOptional(),
        autoLink: z.string().exactOptional(),
        terms: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/github/username',
    describeRoute({
      operationId: 'getGithubUsername',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.string()) } },
          description: 'getGithubUsername',
        },
      },
      tags: ['all', 'github'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
