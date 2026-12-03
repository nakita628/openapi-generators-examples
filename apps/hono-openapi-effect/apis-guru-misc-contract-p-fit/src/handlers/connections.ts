import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ConnectionModelGetSchema, ConnectionModelPostSchema } from '../components'

export const connectionsHandler = new Hono()
  .get(
    '/connections',
    describeRoute({
      description:
        'Return the list of set up connections\n\n**Permission required:** edit_integrations',
      operationId: 'get_connections_resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ConnectionModelGetSchema))),
            },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get all Connections',
      tags: ['connections'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/connections',
    describeRoute({
      description:
        'Create a new connection bound to the given scope (can be a project or inbox)\n\n**Permission required:** edit_integrations',
      operationId: 'post_connections_resource',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionModelGetSchema)),
            },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Create connection',
      tags: ['connections'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ConnectionModelPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connections/:connection_id',
    describeRoute({
      description: 'Return the connection attributes\n\n**Permission required:** edit_integrations',
      operationId: 'get_connection_resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionModelGetSchema)),
            },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get connection',
      tags: ['connections'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ connection_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/connections/:connection_id',
    describeRoute({
      description:
        'Delete the given connection.\n\n**WARNING** This will completely remove the connection, this is not recoverable\n\n**Permission required:** edit_integrations',
      operationId: 'delete_connection_resource',
      responses: {
        '204': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Delete a connection',
      tags: ['connections'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ connection_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/connections/:connection_id',
    describeRoute({
      description: 'attributes\n\n**Permission required:** edit_integrations',
      operationId: 'patch_connection_resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionModelGetSchema)),
            },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Update connection',
      tags: ['connections'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ connection_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ConnectionModelPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
