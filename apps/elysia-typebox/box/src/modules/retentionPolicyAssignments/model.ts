import { t, type UnwrapSchema } from 'elysia'

export const RetentionPolicyAssignmentsModel = {
  post_retention_policy_assignmentsBody: t.Object({
    policy_id: t.String({
      example: '173463',
      description: 'The ID of the retention policy to assign.',
    }),
    assign_to: t.Object(
      {
        type: t.UnionEnum(['enterprise', 'folder', 'metadata_template'], {
          example: 'metadata_template',
          description: 'The type of item to assign the policy to.',
          default: undefined,
        }),
        id: t.Optional(
          t.Union([
            t.String({
              example: '6564564',
              description:
                'The ID of item to assign the policy to.\nSet to `null` or omit when `type` is set to\n`enterprise`.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The item to assign the policy to.' },
    ),
    filter_fields: t.Optional(
      t.Array(
        t.Object({
          field: t.Optional(
            t.String({
              example: 'a0f4ee4e-1dc1-4h90-a8a9-aef55fc681d4',
              description: 'The metadata attribute key id.',
            }),
          ),
          value: t.Optional(
            t.String({
              example: '0c27b756-0p87-4fe0-a43a-59fb661ccc4e',
              description:
                'The metadata attribute field id. For value, only\nenum and multiselect types are supported.',
            }),
          ),
        }),
        {
          description:
            'If the `assign_to` type is `metadata_template`,\nthen optionally add the `filter_fields` parameter which will\nrequire an array of objects with a field entry and a value entry.\nCurrently only one object of `field` and `value` is supported.',
        },
      ),
    ),
    start_date_field: t.Optional(
      t.String({
        example: 'upload_date',
        description:
          "The date the retention policy assignment begins.\n\nIf the `assigned_to` type is `metadata_template`,\nthis field can be a date field's metadata attribute key id.",
      }),
    ),
  }),
  get_retention_policy_assignments_idParams: t.Object({
    retention_policy_assignment_id: t.String(),
  }),
  get_retention_policy_assignments_idQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  delete_retention_policy_assignments_idParams: t.Object({
    retention_policy_assignment_id: t.String(),
  }),
  get_retention_policy_assignments_id_files_under_retentionParams: t.Object({
    retention_policy_assignment_id: t.String(),
  }),
  get_retention_policy_assignments_id_files_under_retentionQuery: t.Object({
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  get_retention_policy_assignments_id_file_versions_under_retentionParams: t.Object({
    retention_policy_assignment_id: t.String(),
  }),
  get_retention_policy_assignments_id_file_versions_under_retentionQuery: t.Object({
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
} as const

export type RetentionPolicyAssignmentsModel = {
  [k in keyof typeof RetentionPolicyAssignmentsModel]: UnwrapSchema<
    (typeof RetentionPolicyAssignmentsModel)[k]
  >
}
