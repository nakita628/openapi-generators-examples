import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ClientErrorSchema,
  StoragePolicyAssignmentSchema,
  StoragePolicyAssignmentsSchema,
} from '../components'

export const storagePolicyAssignmentsHandler = new Hono()
  .get(
    '/storage_policy_assignments',
    describeRoute({
      description: 'Fetches all the storage policy assignment for an enterprise or user.',
      operationId: 'get_storage_policy_assignments',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoragePolicyAssignmentsSchema)),
            },
          },
          description: 'Returns a collection of storage policies for\nthe enterprise or user.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List storage policy assignments',
      tags: ['Storage policy assignments'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marker: Schema.optionalKey(Schema.String),
          resolved_for_type: Schema.Literals(['user', 'enterprise']),
          resolved_for_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/storage_policy_assignments',
    describeRoute({
      description: 'Creates a storage policy assignment for an enterprise or user.',
      operationId: 'post_storage_policy_assignments',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoragePolicyAssignmentSchema)),
            },
          },
          description: 'Returns the new storage policy assignment created.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Assign storage policy',
      tags: ['Storage policy assignments'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assigned_to: Schema.Struct({
            id: Schema.String.annotate({
              description: 'The ID of the user or enterprise',
              jsonSchemaExamples: ['9987987'],
            }),
            type: Schema.Literals(['user', 'enterprise']).annotate({
              description: 'The type to assign the policy to.',
              jsonSchemaExamples: ['user'],
            }),
          }).annotate({ description: 'The user or enterprise to assign the storage\npolicy to.' }),
          storage_policy: Schema.Struct({
            id: Schema.String.annotate({
              description: 'The ID of the storage policy to assign.',
              jsonSchemaExamples: ['1434325'],
            }),
            type: Schema.Literal('storage_policy').annotate({
              description: 'The type to assign.',
              jsonSchemaExamples: ['storage_policy'],
            }),
          }).annotate({ description: 'The storage policy to assign to the user or\nenterprise' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/storage_policy_assignments/:storage_policy_assignment_id',
    describeRoute({
      description: 'Fetches a specific storage policy assignment.',
      operationId: 'get_storage_policy_assignments_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoragePolicyAssignmentSchema)),
            },
          },
          description: 'Returns a storage policy assignment object.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get storage policy assignment',
      tags: ['Storage policy assignments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ storage_policy_assignment_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/storage_policy_assignments/:storage_policy_assignment_id',
    describeRoute({
      description: 'Updates a specific storage policy assignment.',
      operationId: 'put_storage_policy_assignments_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoragePolicyAssignmentSchema)),
            },
          },
          description: 'Returns an updated storage policy assignment object.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Update storage policy assignment',
      tags: ['Storage policy assignments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ storage_policy_assignment_id: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storage_policy: Schema.Struct({
            id: Schema.String.annotate({
              description: 'The ID of the storage policy to assign.',
              jsonSchemaExamples: ['1434325'],
            }),
            type: Schema.Literal('storage_policy').annotate({
              description: 'The type to assign.',
              jsonSchemaExamples: ['storage_policy'],
            }),
          }).annotate({ description: 'The storage policy to assign to the user or\nenterprise' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/storage_policy_assignments/:storage_policy_assignment_id',
    describeRoute({
      description:
        "Delete a storage policy assignment.\n\nDeleting a storage policy assignment on a user\nwill have the user inherit the enterprise's default\nstorage policy.\n\nThere is a rate limit for calling this endpoint of only\ntwice per user in a 24 hour time frame.",
      operationId: 'delete_storage_policy_assignments_id',
      responses: {
        '204': {
          description:
            'Returns an empty response when the storage policy\nassignment is successfully deleted.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Unassign storage policy',
      tags: ['Storage policy assignments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ storage_policy_assignment_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
