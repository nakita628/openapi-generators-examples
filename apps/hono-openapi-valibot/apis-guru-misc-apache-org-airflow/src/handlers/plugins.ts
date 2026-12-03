import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '100',
        ),
        v.metadata({ default: 100 }),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
