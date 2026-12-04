import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
import {
  RetentionCheckSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  DefaultResponseResponse,
} from '../components'

export const retentionHandler = new Hono().get(
  '/retention/users/checks',
  describeRoute({
    tags: ['data retention'],
    summary: 'Get retention checks',
    description: 'Returns the active retention checks',
    operationId: 'get_users_retention_checks',
    responses: {
      '200': {
        description: 'successful operation',
        content: { 'application/json': { schema: resolver(v.array(RetentionCheckSchema)) } },
      },
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '500': InternalServerErrorResponse,
      default: DefaultResponseResponse,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
