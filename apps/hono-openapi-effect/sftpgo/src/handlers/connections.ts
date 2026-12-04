import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ConnectionStatusSchema,
  ApiResponseSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
  DefaultResponseResponse,
} from '../components'

export const connectionsHandler = new Hono()
  .get(
    '/connections',
    describeRoute({
      tags: ['connections'],
      summary: 'Get connections details',
      description:
        'Returns the active users and info about their current uploads/downloads. An authenticated SSH connection with no open SFTP, SCP or SSH command session is listed with protocol `SSH` and no command',
      operationId: 'get_connections',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ConnectionStatusSchema))),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/connections/:connectionID',
    describeRoute({
      tags: ['connections'],
      summary: 'Close connection',
      description: 'Terminates an active connection',
      operationId: 'close_connection',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)),
              example: { message: 'Connection closed' },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ connectionID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
