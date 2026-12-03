import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  VariableSchema,
  BadRequestResponseResponse,
  DeleteVariableResponseResponse,
  ForbiddenResponseResponse,
  GetVariableResponseResponse,
  InternalServerErrorResponseResponse,
  MethodNotAllowedResponseResponse,
  PostVariableResponseResponse,
  PutVariableResponseResponse,
} from '../components'

export const varHandler = new Hono()
  .get(
    '/var/:path',
    describeRoute({
      operationId: 'GetVariableQuery',
      responses: {
        '200': GetVariableResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Variables'],
    }),
    validator('param', v.object({ path: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          region: v.string(),
          namespace: v.string(),
          wait: v.string(),
          stale: v.string(),
          prefix: v.string(),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          next_token: v.string(),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          index: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'x-nomad-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/var/:path',
    describeRoute({
      operationId: 'PutVariable',
      responses: {
        '200': PutVariableResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Variables'],
    }),
    validator('param', v.object({ path: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          region: v.string(),
          namespace: v.string(),
          idempotency_token: v.string(),
          cas: v.pipe(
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
    validator('header', v.partial(v.object({ 'x-nomad-token': v.string() }))),
    validator('json', VariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/var/:path',
    describeRoute({
      operationId: 'PostVariable',
      responses: {
        '200': PostVariableResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Variables'],
    }),
    validator('param', v.object({ path: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          region: v.string(),
          namespace: v.string(),
          idempotency_token: v.string(),
          cas: v.pipe(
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
    validator('header', v.partial(v.object({ 'x-nomad-token': v.string() }))),
    validator('json', VariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/var/:path',
    describeRoute({
      operationId: 'DeleteVariable',
      responses: {
        '200': DeleteVariableResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Variables'],
    }),
    validator('param', v.object({ path: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          region: v.string(),
          namespace: v.string(),
          idempotency_token: v.string(),
          cas: v.pipe(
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
    validator('header', v.partial(v.object({ 'x-nomad-token': v.string() }))),
    validator('json', VariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
