import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ModulesStatusResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ServerErrorResponse,
} from '../components'

export const modulesHandler = new Hono().get(
  '/modules',
  describeRoute({
    tags: ['System'],
    summary: 'Modules status',
    operationId: 'modulesStatusGet',
    responses: {
      '200': {
        description: 'Status',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ModulesStatusResponseSchema)),
          },
        },
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '500': ServerErrorResponse,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
