import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  QuotaSpecSchema,
  BadRequestResponseResponse,
  CreateQuotaSpecResponseResponse,
  DeleteNamespaceResponseResponse,
  ForbiddenResponseResponse,
  GetQuotaSpecResponseResponse,
  InternalServerErrorResponseResponse,
  MethodNotAllowedResponseResponse,
  PostQuotaSpecResponseResponse,
} from '../components'

export const quotaHandler = new Hono()
  .post(
    '/quota',
    describeRoute({
      operationId: 'CreateQuotaSpec',
      responses: {
        '200': CreateQuotaSpecResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Enterprise'],
    }),
    validator(
      'query',
      type({ 'region?': 'string', 'namespace?': 'string', 'idempotency_token?': 'string' }),
    ),
    validator('header', type({ 'x-nomad-token?': 'string' })),
    validator('json', QuotaSpecSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quota/:specName',
    describeRoute({
      operationId: 'GetQuotaSpec',
      responses: {
        '200': GetQuotaSpecResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Enterprise'],
    }),
    validator('param', type({ specName: 'string' })),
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
  .post(
    '/quota/:specName',
    describeRoute({
      operationId: 'PostQuotaSpec',
      responses: {
        '200': PostQuotaSpecResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Enterprise'],
    }),
    validator('param', type({ specName: 'string' })),
    validator(
      'query',
      type({ 'region?': 'string', 'namespace?': 'string', 'idempotency_token?': 'string' }),
    ),
    validator('header', type({ 'x-nomad-token?': 'string' })),
    validator('json', QuotaSpecSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/quota/:specName',
    describeRoute({
      operationId: 'DeleteQuotaSpec',
      responses: {
        '200': DeleteNamespaceResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Enterprise'],
    }),
    validator('param', type({ specName: 'string' })),
    validator(
      'query',
      type({ 'region?': 'string', 'namespace?': 'string', 'idempotency_token?': 'string' }),
    ),
    validator('header', type({ 'x-nomad-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
