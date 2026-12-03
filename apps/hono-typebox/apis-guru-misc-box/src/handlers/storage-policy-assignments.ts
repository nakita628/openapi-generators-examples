import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const storagePolicyAssignmentsHandler = new Hono()
  .get(
    '/storage_policy_assignments',
    tbValidator(
      'query',
      Type.Object({
        marker: Type.Optional(Type.String()),
        resolved_for_type: Type.Union([Type.Literal('user'), Type.Literal('enterprise')]),
        resolved_for_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/storage_policy_assignments',
    tbValidator(
      'json',
      Type.Object({
        assigned_to: Type.Object(
          {
            id: Type.String({
              description: 'The ID of the user or enterprise',
              examples: ['9987987'],
            }),
            type: Type.Union([Type.Literal('user'), Type.Literal('enterprise')], {
              description: 'The type to assign the policy to.',
              examples: ['user'],
            }),
          },
          { description: 'The user or enterprise to assign the storage\npolicy to.' },
        ),
        storage_policy: Type.Object(
          {
            id: Type.String({
              description: 'The ID of the storage policy to assign.',
              examples: ['1434325'],
            }),
            type: Type.Literal('storage_policy', {
              description: 'The type to assign.',
              examples: ['storage_policy'],
            }),
          },
          { description: 'The storage policy to assign to the user or\nenterprise' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/storage_policy_assignments/:storage_policy_assignment_id',
    tbValidator('param', Type.Object({ storage_policy_assignment_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/storage_policy_assignments/:storage_policy_assignment_id',
    tbValidator('param', Type.Object({ storage_policy_assignment_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        storage_policy: Type.Object(
          {
            id: Type.String({
              description: 'The ID of the storage policy to assign.',
              examples: ['1434325'],
            }),
            type: Type.Literal('storage_policy', {
              description: 'The type to assign.',
              examples: ['storage_policy'],
            }),
          },
          { description: 'The storage policy to assign to the user or\nenterprise' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/storage_policy_assignments/:storage_policy_assignment_id',
    tbValidator('param', Type.Object({ storage_policy_assignment_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
