import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PluginCollectionSchema,
  NotFoundResponse,
  PermissionDeniedResponse,
  UnauthenticatedResponse,
} from '../components'

export const pluginsHandler = new Hono().get(
  '/plugins',
  describeRoute({
    description: 'Get a list of loaded plugins.\n\n*New in version 2.1.0*\n',
    operationId: 'get_plugins',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(PluginCollectionSchema) } },
        description: 'Success',
      },
      '401': UnauthenticatedResponse,
      '403': PermissionDeniedResponse,
      '404': NotFoundResponse,
    },
    summary: 'Get a list of loaded plugins',
    tags: ['Plugin'],
  }),
  validator(
    'query',
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
