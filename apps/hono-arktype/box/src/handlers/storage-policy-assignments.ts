import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const storagePolicyAssignmentsHandler = new Hono()
  .get(
    '/storage_policy_assignments',
    sValidator(
      'query',
      type({
        'marker?': 'string',
        resolved_for_type: "'user' | 'enterprise'",
        resolved_for_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/storage_policy_assignments',
    sValidator(
      'json',
      type({
        storage_policy: type({
          type: type("'storage_policy'").describe('The type to assign.'),
          id: type('string').describe('The ID of the storage policy to assign.'),
        }).describe('The storage policy to assign to the user or\nenterprise.'),
        assigned_to: type({
          type: type("'user' | 'enterprise'").describe('The type to assign the policy to.'),
          id: type('string').describe('The ID of the user or enterprise.'),
        }).describe('The user or enterprise to assign the storage\npolicy to.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/storage_policy_assignments/:storage_policy_assignment_id',
    sValidator('param', type({ storage_policy_assignment_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/storage_policy_assignments/:storage_policy_assignment_id',
    sValidator('param', type({ storage_policy_assignment_id: 'string' })),
    sValidator(
      'json',
      type({
        storage_policy: type({
          type: type("'storage_policy'").describe('The type to assign.'),
          id: type('string').describe('The ID of the storage policy to assign.'),
        }).describe('The storage policy to assign to the user or\nenterprise.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/storage_policy_assignments/:storage_policy_assignment_id',
    sValidator('param', type({ storage_policy_assignment_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
