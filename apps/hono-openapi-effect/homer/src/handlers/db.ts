import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import {
  NodeListResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ServerErrorResponse,
} from '../components'

export const dbHandler = new Hono().get(
  '/db/nodes',
  describeRoute({
    tags: ['System'],
    summary: 'DB nodes',
    operationId: 'dbNodesList',
    responses: {
      '200': {
        description: 'Nodes',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NodeListResponseSchema)),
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
