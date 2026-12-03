import { t, type UnwrapSchema } from 'elysia'

export const StoragePolicyAssignmentsModel = {
  get_storage_policy_assignmentsQuery: t.Object({
    marker: t.Optional(t.String()),
    resolved_for_type: t.UnionEnum(['user', 'enterprise'], { default: undefined }),
    resolved_for_id: t.String(),
  }),
  post_storage_policy_assignmentsBody: t.Object({
    assigned_to: t.Object(
      {
        id: t.String({ example: '9987987', description: 'The ID of the user or enterprise' }),
        type: t.UnionEnum(['user', 'enterprise'], {
          example: 'user',
          description: 'The type to assign the policy to.',
          default: undefined,
        }),
      },
      { description: 'The user or enterprise to assign the storage\npolicy to.' },
    ),
    storage_policy: t.Object(
      {
        id: t.String({
          example: '1434325',
          description: 'The ID of the storage policy to assign.',
        }),
        type: t.Literal('storage_policy', {
          example: 'storage_policy',
          description: 'The type to assign.',
        }),
      },
      { description: 'The storage policy to assign to the user or\nenterprise' },
    ),
  }),
  get_storage_policy_assignments_idParams: t.Object({ storage_policy_assignment_id: t.String() }),
  put_storage_policy_assignments_idParams: t.Object({ storage_policy_assignment_id: t.String() }),
  put_storage_policy_assignments_idBody: t.Object({
    storage_policy: t.Object(
      {
        id: t.String({
          example: '1434325',
          description: 'The ID of the storage policy to assign.',
        }),
        type: t.Literal('storage_policy', {
          example: 'storage_policy',
          description: 'The type to assign.',
        }),
      },
      { description: 'The storage policy to assign to the user or\nenterprise' },
    ),
  }),
  delete_storage_policy_assignments_idParams: t.Object({
    storage_policy_assignment_id: t.String(),
  }),
} as const

export type StoragePolicyAssignmentsModel = {
  [k in keyof typeof StoragePolicyAssignmentsModel]: UnwrapSchema<
    (typeof StoragePolicyAssignmentsModel)[k]
  >
}
