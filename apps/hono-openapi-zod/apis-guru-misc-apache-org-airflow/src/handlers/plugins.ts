import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
