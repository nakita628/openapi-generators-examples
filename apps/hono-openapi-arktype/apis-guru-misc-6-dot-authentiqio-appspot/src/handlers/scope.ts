import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorSchema, ErrorResponseResponse } from '../components'

export const scopeHandler = new Hono()
  .post(
    '/scope',
    describeRoute({
      description:
        'scope verification request\nSee: https://github.com/skion/authentiq/wiki/JWT-Examples\n',
      operationId: 'sign_request',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'job?': type('string').describe('20-character ID'),
                  'status?': type('string').describe('waiting'),
                }),
              ),
            },
          },
          description: 'Successful response',
        },
        '429': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Too Many Requests on same address / number `rate-limit`',
        },
        default: ErrorResponseResponse,
      },
      tags: ['scope', 'post'],
    }),
    validator(
      'query',
      type({
        'test?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scope/:job',
    describeRoute({
      description: 'get the status / current content of a verification job',
      operationId: 'sign_retrieve',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'exp?': 'number.integer',
                  'field?': 'string',
                  'sub?': type('string').describe('base64safe encoded public signing key'),
                }),
              ),
            },
            'application/jwt': {
              schema: resolver(
                type({
                  'exp?': 'number.integer',
                  'field?': 'string',
                  'sub?': type('string').describe('base64safe encoded public signing key'),
                }),
              ),
            },
          },
          description: 'Successful response (JWT)',
        },
        '204': { description: 'Confirmed, waiting for signing' },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/jwt': { schema: resolver(ErrorSchema) },
          },
          description: 'Job not found `unknown-job`',
        },
        default: ErrorResponseResponse,
      },
      tags: ['scope', 'get'],
    }),
    validator('param', type({ job: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scope/:job',
    describeRoute({
      description:
        'authority updates a JWT with its signature\nSee: https://github.com/skion/authentiq/wiki/JWT-Examples\n',
      operationId: 'sign_update',
      responses: {
        '200': {
          content: {
            'application/jwt': {
              schema: resolver(
                type({
                  'jwt?': type('string').describe('result is JWT or JSON??'),
                  'status?': type('string').describe('ready'),
                }),
              ),
            },
          },
          description: 'Successfully updated',
        },
        '404': {
          content: { 'application/jwt': { schema: resolver(ErrorSchema) } },
          description: 'Job not found `unknown-job`',
        },
        '409': {
          content: { 'application/jwt': { schema: resolver(ErrorSchema) } },
          description: 'Job not confirmed yet `confirm-first`',
        },
        default: ErrorResponseResponse,
      },
      tags: ['scope', 'put'],
    }),
    validator('param', type({ job: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scope/:job',
    describeRoute({
      description: 'this is a scope confirmation',
      operationId: 'sign_confirm',
      responses: {
        '202': {
          content: {
            'application/json': {
              schema: resolver(type({ 'status?': type('string').describe('confirmed') })),
            },
          },
          description: 'Successfully confirmed',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Confirmation error `auth-error`',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Job not found `unknown-job`',
        },
        '405': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'JWT POSTed to scope `not-supported`',
        },
        default: ErrorResponseResponse,
      },
      tags: ['scope', 'post'],
    }),
    validator('param', type({ job: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scope/:job',
    describeRoute({
      description: 'delete a verification job',
      operationId: 'sign_delete',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type({ 'status?': type('string').describe('done') })),
            },
          },
          description: 'Successfully deleted',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Job not found `unknown-job`',
        },
        default: ErrorResponseResponse,
      },
      tags: ['scope', 'delete'],
    }),
    validator('param', type({ job: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/scope/:job',
    describeRoute({
      description: 'HEAD to get the status of a verification job',
      operationId: 'sign_retrieve_head',
      responses: {
        '200': { description: 'Confirmed and signed' },
        '204': { description: 'Confirmed, waiting for signing' },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Job not found `unknown-job`',
        },
        default: ErrorResponseResponse,
      },
      tags: ['scope', 'head'],
    }),
    validator('param', type({ job: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
