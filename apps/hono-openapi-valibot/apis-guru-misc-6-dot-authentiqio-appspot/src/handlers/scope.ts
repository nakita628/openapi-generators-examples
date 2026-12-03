import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(
                  v.object({
                    job: v.pipe(v.string(), v.description('20-character ID')),
                    status: v.pipe(v.string(), v.description('waiting')),
                  }),
                ),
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
      v.partial(
        v.object({
          test: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
                v.partial(
                  v.object({
                    exp: v.pipe(v.number(), v.integer()),
                    field: v.string(),
                    sub: v.pipe(v.string(), v.description('base64safe encoded public signing key')),
                  }),
                ),
              ),
            },
            'application/jwt': {
              schema: resolver(
                v.partial(
                  v.object({
                    exp: v.pipe(v.number(), v.integer()),
                    field: v.string(),
                    sub: v.pipe(v.string(), v.description('base64safe encoded public signing key')),
                  }),
                ),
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
    validator('param', v.object({ job: v.string() })),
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
                v.partial(
                  v.object({
                    jwt: v.pipe(v.string(), v.description('result is JWT or JSON??')),
                    status: v.pipe(v.string(), v.description('ready')),
                  }),
                ),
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
    validator('param', v.object({ job: v.string() })),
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
              schema: resolver(
                v.partial(v.object({ status: v.pipe(v.string(), v.description('confirmed')) })),
              ),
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
    validator('param', v.object({ job: v.string() })),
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
              schema: resolver(
                v.partial(v.object({ status: v.pipe(v.string(), v.description('done')) })),
              ),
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
    validator('param', v.object({ job: v.string() })),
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
    validator('param', v.object({ job: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
