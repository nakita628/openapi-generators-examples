import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(StoragePolicyAssignmentsSchema) } },
          description: 'Returns a collection of storage policies for\nthe enterprise or user.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List storage policy assignments',
      tags: ['Storage policy assignments'],
    }),
    validator(
      'query',
      z.object({
        marker: z.string().exactOptional(),
        resolved_for_type: z.enum(['user', 'enterprise']),
        resolved_for_id: z.string(),
      }),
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
          content: { 'application/json': { schema: resolver(StoragePolicyAssignmentSchema) } },
          description: 'Returns the new storage policy assignment created.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Assign storage policy',
      tags: ['Storage policy assignments'],
    }),
    validator(
      'json',
      z.object({
        assigned_to: z
          .object({
            id: z
              .string()
              .meta({ description: 'The ID of the user or enterprise', examples: ['9987987'] }),
            type: z
              .enum(['user', 'enterprise'])
              .meta({ description: 'The type to assign the policy to.', examples: ['user'] }),
          })
          .meta({ description: 'The user or enterprise to assign the storage\npolicy to.' }),
        storage_policy: z
          .object({
            id: z
              .string()
              .meta({
                description: 'The ID of the storage policy to assign.',
                examples: ['1434325'],
              }),
            type: z
              .literal('storage_policy')
              .meta({ description: 'The type to assign.', examples: ['storage_policy'] }),
          })
          .meta({ description: 'The storage policy to assign to the user or\nenterprise' }),
      }),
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
          content: { 'application/json': { schema: resolver(StoragePolicyAssignmentSchema) } },
          description: 'Returns a storage policy assignment object.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get storage policy assignment',
      tags: ['Storage policy assignments'],
    }),
    validator('param', z.object({ storage_policy_assignment_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/storage_policy_assignments/:storage_policy_assignment_id',
    describeRoute({
      description: 'Updates a specific storage policy assignment.',
      operationId: 'put_storage_policy_assignments_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StoragePolicyAssignmentSchema) } },
          description: 'Returns an updated storage policy assignment object.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Update storage policy assignment',
      tags: ['Storage policy assignments'],
    }),
    validator('param', z.object({ storage_policy_assignment_id: z.string() })),
    validator(
      'json',
      z.object({
        storage_policy: z
          .object({
            id: z
              .string()
              .meta({
                description: 'The ID of the storage policy to assign.',
                examples: ['1434325'],
              }),
            type: z
              .literal('storage_policy')
              .meta({ description: 'The type to assign.', examples: ['storage_policy'] }),
          })
          .meta({ description: 'The storage policy to assign to the user or\nenterprise' }),
      }),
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
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Unassign storage policy',
      tags: ['Storage policy assignments'],
    }),
    validator('param', z.object({ storage_policy_assignment_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
