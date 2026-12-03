import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ClientErrorSchema,
  ShuttleSubjectMappingSchema,
  ShuttleSubjectMappingCreateRequestSchema,
  ShuttleSubjectMappingsSchema,
  ShuttleSubjectMappingUpdateRequestSchema,
} from '../components'

export const shuttleSubjectMappingsHandler = new Hono()
  .get(
    '/shuttle_subject_mappings',
    describeRoute({
      operationId: 'get_shuttle_subject_mappings_v2026.0',
      summary: 'List shuttle subject mappings',
      description:
        'Returns a paginated list of subject mappings for the shuttle job identified\nby `job_id`.',
      responses: {
        '200': {
          description: 'Returns a paginated list of shuttle subject mappings.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ShuttleSubjectMappingsSchema)),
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
    '/shuttle_subject_mappings',
    describeRoute({
      operationId: 'post_shuttle_subject_mappings_v2026.0',
      summary: 'Create shuttle subject mapping',
      description:
        'Creates a subject mapping that connects a discovered source subject to a\nBox user or group for the given shuttle job.',
      responses: {
        '201': {
          description: 'Returns the newly created shuttle subject mapping.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ShuttleSubjectMappingSchema)),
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
            'Returned when the referenced shuttle job or discovered subject cannot\nbe found or the user does not have access to it.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '409': {
          description:
            'Returned when the provided revision does not match the current\ndiscovery-requirements revision.',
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
    validator('json', Schema.toStandardSchemaV1(ShuttleSubjectMappingCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shuttle_subject_mappings/:shuttle_subject_mapping_id',
    describeRoute({
      operationId: 'get_shuttle_subject_mappings_id_v2026.0',
      summary: 'Get shuttle subject mapping by ID',
      description:
        'Returns details for a single shuttle subject mapping identified by its ID,\nincluding the source subject and Box target, if any.',
      responses: {
        '200': {
          description: 'Returns the shuttle subject mapping.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ShuttleSubjectMappingSchema)),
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
            'Returned when the shuttle subject mapping is not found or the user does\nnot have access to it.',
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
      Schema.toStandardSchemaV1(Schema.Struct({ shuttle_subject_mapping_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/shuttle_subject_mappings/:shuttle_subject_mapping_id',
    describeRoute({
      operationId: 'put_shuttle_subject_mappings_id_v2026.0',
      summary: 'Update shuttle subject mapping',
      description:
        'Updates the mutable properties of an existing shuttle subject mapping\nidentified by its ID. Only the fields supplied in the request body are\nchanged.',
      responses: {
        '200': {
          description: 'Returns the updated shuttle subject mapping.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ShuttleSubjectMappingSchema)),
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
            'Returned when the shuttle subject mapping is not found or the user does\nnot have access to it.',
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
      Schema.toStandardSchemaV1(Schema.Struct({ shuttle_subject_mapping_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
    ),
    validator('json', Schema.toStandardSchemaV1(ShuttleSubjectMappingUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shuttle_subject_mappings/:shuttle_subject_mapping_id',
    describeRoute({
      operationId: 'delete_shuttle_subject_mappings_id_v2026.0',
      summary: 'Delete shuttle subject mapping',
      description: 'Permanently deletes the shuttle subject mapping identified by its ID.',
      responses: {
        '204': {
          description:
            'Returns an empty response when the shuttle subject mapping was\nsuccessfully deleted.',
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
            'Returned when the shuttle subject mapping is not found or the user does\nnot have access to it.',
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
      Schema.toStandardSchemaV1(Schema.Struct({ shuttle_subject_mapping_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
