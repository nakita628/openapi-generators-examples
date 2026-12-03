import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  BadRequestResponseResponse,
  ForbiddenResponseResponse,
  GetNamespacesResponseResponse,
  InternalServerErrorResponseResponse,
  MethodNotAllowedResponseResponse,
} from '../components'

export const namespacesHandler = new Hono().get(
  '/namespaces',
  describeRoute({
    operationId: 'GetNamespaces',
    responses: {
      '200': GetNamespacesResponseResponse,
      '400': BadRequestResponseResponse,
      '403': ForbiddenResponseResponse,
      '405': MethodNotAllowedResponseResponse,
      '500': InternalServerErrorResponseResponse,
    },
    security: [{ 'X-Nomad-Token': [] }],
    tags: ['Namespaces'],
  }),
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
