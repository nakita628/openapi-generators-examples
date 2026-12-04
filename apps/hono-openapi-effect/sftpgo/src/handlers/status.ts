import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ServicesStatusSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  DefaultResponseResponse,
} from '../components'

export const statusHandler = new Hono().get(
  '/status',
  describeRoute({
    tags: ['maintenance'],
    summary: 'Get status',
    description: 'Retrieves the status of the active services',
    operationId: 'get_status',
    responses: {
      '200': {
        description: 'successful operation',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServicesStatusSchema)) },
        },
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '500': InternalServerErrorResponse,
      default: DefaultResponseResponse,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
