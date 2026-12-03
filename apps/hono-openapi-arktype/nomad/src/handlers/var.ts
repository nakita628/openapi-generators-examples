import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('param', type({ path: 'string' })),
    validator(
      'query',
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': 'string',
      }),
    ),
    validator(
      'header',
      type({
        'index?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'x-nomad-token?': 'string',
      }),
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
    validator('param', type({ path: 'string' })),
    validator(
      'query',
      type({
        'region?': 'string',
        'namespace?': 'string',
        'idempotency_token?': 'string',
        'cas?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-nomad-token?': 'string' })),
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
    validator('param', type({ path: 'string' })),
    validator(
      'query',
      type({
        'region?': 'string',
        'namespace?': 'string',
        'idempotency_token?': 'string',
        'cas?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-nomad-token?': 'string' })),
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
    validator('param', type({ path: 'string' })),
    validator(
      'query',
      type({
        'region?': 'string',
        'namespace?': 'string',
        'idempotency_token?': 'string',
        'cas?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-nomad-token?': 'string' })),
    validator('json', VariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
