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
      operationId: 'get_storage_policy_assignments',
      summary: 'List storage policy assignments',
      description: 'Fetches all the storage policy assignment for an enterprise or user.',
      responses: {
        '200': {
          description: 'Returns a collection of storage policies for\nthe enterprise or user.',
          content: { 'application/json': { schema: resolver(StoragePolicyAssignmentsSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Standard and Zones Storage Policy Assignments'],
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
      operationId: 'post_storage_policy_assignments',
      summary: 'Assign storage policy',
      description: 'Creates a storage policy assignment for an enterprise or user.',
      responses: {
        '200': {
          description: 'Returns the new storage policy assignment created.',
          content: { 'application/json': { schema: resolver(StoragePolicyAssignmentSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Standard and Zones Storage Policy Assignments'],
    }),
    validator(
      'json',
      z.object({
        storage_policy: z
          .object({
            type: z
              .literal('storage_policy')
              .meta({ description: 'The type to assign.', examples: ['storage_policy'] }),
            id: z
              .string()
              .meta({
                description: 'The ID of the storage policy to assign.',
                examples: ['1434325'],
              }),
          })
          .meta({ description: 'The storage policy to assign to the user or\nenterprise.' }),
        assigned_to: z
          .object({
            type: z
              .enum(['user', 'enterprise'])
              .meta({ description: 'The type to assign the policy to.', examples: ['user'] }),
            id: z
              .string()
              .meta({ description: 'The ID of the user or enterprise.', examples: ['9987987'] }),
          })
          .meta({ description: 'The user or enterprise to assign the storage\npolicy to.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/storage_policy_assignments/:storage_policy_assignment_id',
    describeRoute({
      operationId: 'get_storage_policy_assignments_id',
      summary: 'Get storage policy assignment',
      description: 'Fetches a specific storage policy assignment.',
      responses: {
        '200': {
          description: 'Returns a storage policy assignment object.',
          content: { 'application/json': { schema: resolver(StoragePolicyAssignmentSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Standard and Zones Storage Policy Assignments'],
    }),
    validator('param', z.object({ storage_policy_assignment_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/storage_policy_assignments/:storage_policy_assignment_id',
    describeRoute({
      operationId: 'put_storage_policy_assignments_id',
      summary: 'Update storage policy assignment',
      description: 'Updates a specific storage policy assignment.',
      responses: {
        '200': {
          description: 'Returns an updated storage policy assignment object.',
          content: { 'application/json': { schema: resolver(StoragePolicyAssignmentSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Standard and Zones Storage Policy Assignments'],
    }),
    validator('param', z.object({ storage_policy_assignment_id: z.string() })),
    validator(
      'json',
      z.object({
        storage_policy: z
          .object({
            type: z
              .literal('storage_policy')
              .meta({ description: 'The type to assign.', examples: ['storage_policy'] }),
            id: z
              .string()
              .meta({
                description: 'The ID of the storage policy to assign.',
                examples: ['1434325'],
              }),
          })
          .meta({ description: 'The storage policy to assign to the user or\nenterprise.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/storage_policy_assignments/:storage_policy_assignment_id',
    describeRoute({
      operationId: 'delete_storage_policy_assignments_id',
      summary: 'Unassign storage policy',
      description:
        "Delete a storage policy assignment.\n\nDeleting a storage policy assignment on a user\nwill have the user inherit the enterprise's default\nstorage policy.\n\nThere is a rate limit for calling this endpoint of only\ntwice per user in a 24 hour time frame.",
      responses: {
        '204': {
          description:
            'Returns an empty response when the storage policy\nassignment is successfully deleted.',
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Standard and Zones Storage Policy Assignments'],
    }),
    validator('param', z.object({ storage_policy_assignment_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
