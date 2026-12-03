import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ActionCollectionSchema,
  PermissionDeniedResponse,
  UnauthenticatedResponse,
} from '../components'

export const permissionsHandler = new Hono().get(
  '/permissions',
  describeRoute({
    description: 'Get a list of permissions.\n\n*New in version 2.1.0*\n',
    operationId: 'get_permissions',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ActionCollectionSchema) } },
        description: 'Success.',
      },
      '401': UnauthenticatedResponse,
      '403': PermissionDeniedResponse,
    },
    summary: 'List permissions',
    tags: ['Permission'],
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
