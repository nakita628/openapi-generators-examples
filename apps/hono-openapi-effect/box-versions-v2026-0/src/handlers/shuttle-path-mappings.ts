import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ClientErrorSchema,
  ShuttlePathMappingSchema,
  ShuttlePathMappingCreateRequestSchema,
  ShuttlePathMappingsSchema,
  ShuttlePathMappingUpdateRequestSchema,
} from '../components'

export const shuttlePathMappingsHandler = new Hono()
  .get(
    '/shuttle_path_mappings',
    describeRoute({
      operationId: 'get_shuttle_path_mappings_v2026.0',
      summary: 'List shuttle path mappings',
      description:
        'Returns a paginated list of path mappings for the shuttle job identified\nby `job_id`.',
      responses: {
        '200': {
          description: 'Returns a paginated list of shuttle path mappings.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ShuttlePathMappingsSchema)),
            },
          },
        },
        '400': {
          description:
            'Returned when `job_id` is missing or the user has passed in a malformed\n`marker` or `limit` value.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '403': {
          description:
            'Returned when the authenticated user is not an admin or co-admin with\npermission to manage enterprise properties.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returned when the shuttle job is not found or the user does not have\naccess to it.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '429': {
          description:
            'Returned when the user has sent too many requests in a given amount of\ntime.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Shuttle'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: Schema.String,
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(1000n),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shuttle_path_mappings',
    describeRoute({
      operationId: 'post_shuttle_path_mappings_v2026.0',
      summary: 'Create shuttle path mapping',
      description:
        'Creates a path mapping that connects a source location on the migrated\nsystem to a destination in Box for the given shuttle job.',
      responses: {
        '201': {
          description: 'Returns the newly created shuttle path mapping.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ShuttlePathMappingSchema)),
            },
          },
        },
        '400': {
          description:
            'Returned when the request body is malformed or required fields are\nmissing.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '403': {
          description:
            'Returned when the authenticated user is not an admin or co-admin with\npermission to manage enterprise properties.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returned when the referenced shuttle job cannot be found or the user\ndoes not have access to it.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '429': {
          description:
            'Returned when the user has sent too many requests in a given amount of\ntime.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Shuttle'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
    ),
    validator('json', Schema.toStandardSchemaV1(ShuttlePathMappingCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shuttle_path_mappings/:shuttle_path_mapping_id',
    describeRoute({
      operationId: 'get_shuttle_path_mappings_id_v2026.0',
      summary: 'Get shuttle path mapping by ID',
      description:
        'Returns details for a single shuttle path mapping identified by its ID,\nincluding the source location and destination, if any.',
      responses: {
        '200': {
          description: 'Returns the shuttle path mapping.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ShuttlePathMappingSchema)),
            },
          },
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '403': {
          description:
            'Returned when the authenticated user is not an admin or co-admin with\npermission to manage enterprise properties.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returned when the shuttle path mapping is not found or the user does\nnot have access to it.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '429': {
          description:
            'Returned when the user has sent too many requests in a given amount of\ntime.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Shuttle'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ shuttle_path_mapping_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/shuttle_path_mappings/:shuttle_path_mapping_id',
    describeRoute({
      operationId: 'put_shuttle_path_mappings_id_v2026.0',
      summary: 'Update shuttle path mapping',
      description:
        'Updates the mutable properties of an existing shuttle path mapping\nidentified by its ID. Only the fields supplied in the request body are\nchanged.',
      responses: {
        '200': {
          description: 'Returns the updated shuttle path mapping.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ShuttlePathMappingSchema)),
            },
          },
        },
        '400': {
          description: 'Returned when the request body is malformed, empty, or fails\nvalidation.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '403': {
          description:
            'Returned when the authenticated user is not an admin or co-admin with\npermission to manage enterprise properties.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returned when the shuttle path mapping is not found or the user does\nnot have access to it.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '429': {
          description:
            'Returned when the user has sent too many requests in a given amount of\ntime.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Shuttle'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ shuttle_path_mapping_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
    ),
    validator('json', Schema.toStandardSchemaV1(ShuttlePathMappingUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shuttle_path_mappings/:shuttle_path_mapping_id',
    describeRoute({
      operationId: 'delete_shuttle_path_mappings_id_v2026.0',
      summary: 'Delete shuttle path mapping',
      description:
        'Permanently deletes the shuttle path mapping identified by its ID. This\ndoes not affect content that has already been migrated.',
      responses: {
        '204': {
          description:
            'Returns an empty response when the shuttle path mapping was\nsuccessfully deleted.',
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '403': {
          description:
            'Returned when the authenticated user is not an admin or co-admin with\npermission to manage enterprise properties.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returned when the shuttle path mapping is not found or the user does\nnot have access to it.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '429': {
          description:
            'Returned when the user has sent too many requests in a given amount of\ntime.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Shuttle'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ shuttle_path_mapping_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
