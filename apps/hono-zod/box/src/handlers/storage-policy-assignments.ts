import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const storagePolicyAssignmentsHandler = new Hono()
  .get(
    '/storage_policy_assignments',
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ storage_policy_assignment_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/storage_policy_assignments/:storage_policy_assignment_id',
    sValidator('param', z.object({ storage_policy_assignment_id: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ storage_policy_assignment_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
