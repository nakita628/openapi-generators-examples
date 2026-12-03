import { t, type UnwrapSchema } from 'elysia'

export const LegalHoldPolicyAssignmentsModel = {
  get_legal_hold_policy_assignmentsQuery: t.Object({
    policy_id: t.String(),
    assign_to_type: t.Optional(
      t.UnionEnum(['file', 'file_version', 'folder', 'user'], { default: undefined }),
    ),
    assign_to_id: t.Optional(t.String()),
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
    fields: t.Optional(t.Array(t.String())),
  }),
  post_legal_hold_policy_assignmentsBody: t.Object({
    assign_to: t.Object(
      {
        id: t.String({ example: '6564564', description: 'The ID of item to assign the policy to' }),
        type: t.UnionEnum(['file', 'file_version', 'folder', 'user'], {
          example: 'folder',
          description: 'The type of item to assign the policy to',
          default: undefined,
        }),
      },
      { description: 'The item to assign the policy to' },
    ),
    policy_id: t.String({ example: '123244', description: 'The ID of the policy to assign.' }),
  }),
  get_legal_hold_policy_assignments_idParams: t.Object({
    legal_hold_policy_assignment_id: t.String(),
  }),
  delete_legal_hold_policy_assignments_idParams: t.Object({
    legal_hold_policy_assignment_id: t.String(),
  }),
  get_legal_hold_policy_assignments_id_file_versions_on_holdParams: t.Object({
    legal_hold_policy_assignment_id: t.String(),
  }),
  get_legal_hold_policy_assignments_id_file_versions_on_holdQuery: t.Object({
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
    fields: t.Optional(t.Array(t.String())),
  }),
  get_legal_hold_policy_assignments_id_files_on_holdParams: t.Object({
    legal_hold_policy_assignment_id: t.String(),
  }),
  get_legal_hold_policy_assignments_id_files_on_holdQuery: t.Object({
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
    fields: t.Optional(t.Array(t.String())),
  }),
} as const

export type LegalHoldPolicyAssignmentsModel = {
  [k in keyof typeof LegalHoldPolicyAssignmentsModel]: UnwrapSchema<
    (typeof LegalHoldPolicyAssignmentsModel)[k]
  >
}
