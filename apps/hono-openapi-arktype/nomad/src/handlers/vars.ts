import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  BadRequestResponseResponse,
  ForbiddenResponseResponse,
  GetVariablesListResponseResponse,
  InternalServerErrorResponseResponse,
  MethodNotAllowedResponseResponse,
} from '../components'

export const varsHandler = new Hono().get(
  '/vars',
  describeRoute({
    operationId: 'GetVariablesListRequest',
    responses: {
      '200': GetVariablesListResponseResponse,
      '400': BadRequestResponseResponse,
      '403': ForbiddenResponseResponse,
      '405': MethodNotAllowedResponseResponse,
      '500': InternalServerErrorResponseResponse,
    },
    security: [{ 'X-Nomad-Token': [] }],
    tags: ['Variables'],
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
