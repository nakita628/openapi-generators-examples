import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'application/json': { schema: resolver(type(ApplicationSchema).array()) } },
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
      type({
        'code?': 'string',
        'state?': 'string',
        'error?': 'string',
        'error_description?': 'string',
        'error_uri?': 'string',
      }),
    ),
    validator('header', type({ 'cookie?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/github/emails',
    describeRoute({
      operationId: 'getGithubEmails',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type('string[]')) } },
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
          content: { 'application/json': { schema: resolver(type(KeySchema).array()) } },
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
    validator('query', type({ 'transactionId?': 'string', 'redirectUrl?': 'string' })),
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
    validator('query', type({ 'redirectUrl?': 'string', 'fromAuthorize?': 'string' })),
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
      type({ 'user-agent?': 'string', 'x-github-event?': 'string', 'x-hub-signature?': 'string' }),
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
    validator('query', type({ 'redirectUrl?': 'string', 'fromAuthorize?': 'string' })),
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
      type({
        'transactionId?': 'string',
        'name?': 'string',
        'otherId?': 'string',
        'otherEmail?': 'string',
        'password?': 'string',
        'autoLink?': 'string',
        'terms?': 'string',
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
          content: { '*/*': { schema: resolver(type('string')) } },
          description: 'getGithubUsername',
        },
      },
      tags: ['all', 'github'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
