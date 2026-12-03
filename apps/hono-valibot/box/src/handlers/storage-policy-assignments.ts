import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const storagePolicyAssignmentsHandler = new Hono()
  .get(
    '/storage_policy_assignments',
    sValidator(
      'query',
      v.object({
        marker: v.optional(v.string()),
        resolved_for_type: v.picklist(['user', 'enterprise']),
        resolved_for_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/storage_policy_assignments',
    sValidator(
      'json',
      v.object({
        storage_policy: v.pipe(
          v.object({
            type: v.pipe(
              v.literal('storage_policy'),
              v.description('The type to assign.'),
              v.metadata({ examples: ['storage_policy'] }),
            ),
            id: v.pipe(
              v.string(),
              v.description('The ID of the storage policy to assign.'),
              v.metadata({ examples: ['1434325'] }),
            ),
          }),
          v.description('The storage policy to assign to the user or\nenterprise.'),
        ),
        assigned_to: v.pipe(
          v.object({
            type: v.pipe(
              v.picklist(['user', 'enterprise']),
              v.description('The type to assign the policy to.'),
              v.metadata({ examples: ['user'] }),
            ),
            id: v.pipe(
              v.string(),
              v.description('The ID of the user or enterprise.'),
              v.metadata({ examples: ['9987987'] }),
            ),
          }),
          v.description('The user or enterprise to assign the storage\npolicy to.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/storage_policy_assignments/:storage_policy_assignment_id',
    sValidator('param', v.object({ storage_policy_assignment_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/storage_policy_assignments/:storage_policy_assignment_id',
    sValidator('param', v.object({ storage_policy_assignment_id: v.string() })),
    sValidator(
      'json',
      v.object({
        storage_policy: v.pipe(
          v.object({
            type: v.pipe(
              v.literal('storage_policy'),
              v.description('The type to assign.'),
              v.metadata({ examples: ['storage_policy'] }),
            ),
            id: v.pipe(
              v.string(),
              v.description('The ID of the storage policy to assign.'),
              v.metadata({ examples: ['1434325'] }),
            ),
          }),
          v.description('The storage policy to assign to the user or\nenterprise.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/storage_policy_assignments/:storage_policy_assignment_id',
    sValidator('param', v.object({ storage_policy_assignment_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
