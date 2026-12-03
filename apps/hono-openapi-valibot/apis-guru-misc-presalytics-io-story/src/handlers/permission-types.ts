import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
import {
  PermissionTypeSchema,
  ForbiddenResponse,
  NotfoundResponse,
  UnauthorizedResponse,
} from '../components'

export const permissionTypesHandler = new Hono().get(
  '/permission_types',
  describeRoute({
    description: 'Returns a list of possible user permission types',
    operationId: 'story_permission_types_get',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.array(PermissionTypeSchema)) } },
        description: 'Array of all possible permission types',
      },
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '404': NotfoundResponse,
    },
    summary: 'Permissions: List Permission Types',
    tags: ['Permissions'],
  }),
  (c) => { throw new Error('Not implemented') },
)
