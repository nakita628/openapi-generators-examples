import { t, type UnwrapSchema } from 'elysia'

export const LegalHoldPoliciesModel = {
  get_legal_hold_policiesQuery: t.Object({
    policy_name: t.Optional(t.String()),
    fields: t.Optional(t.Array(t.String())),
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  post_legal_hold_policiesBody: t.Object({
    description: t.Optional(
      t.String({
        maxLength: 500,
        example: 'A custom policy for the sales team',
        description: 'A description for the policy.',
      }),
    ),
    filter_ended_at: t.Optional(
      t.Date({
        example: '2012-12-18T10:53:43-08:00',
        description:
          'The filter end date.\n\nWhen this policy is applied using a `custodian` legal\nhold assignments, it will only apply to file versions\ncreated or uploaded inside of the\ndate range. Other assignment types, such as folders and\nfiles, will ignore the date filter.\n\nRequired if `is_ongoing` is set to `false`.',
      }),
    ),
    filter_started_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description:
          'The filter start date.\n\nWhen this policy is applied using a `custodian` legal\nhold assignments, it will only apply to file versions\ncreated or uploaded inside of the\ndate range. Other assignment types, such as folders and\nfiles, will ignore the date filter.\n\nRequired if `is_ongoing` is set to `false`.',
      }),
    ),
    is_ongoing: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether new assignments under this policy should\ncontinue applying to files even after initialization.\n\nWhen this policy is applied using a legal hold assignment,\nit will continue applying the policy to any new file versions\neven after it has been applied.\n\nFor example, if a legal hold assignment is placed on a user\ntoday, and that user uploads a file tomorrow, that file will\nget held. This will continue until the policy is retired.\n\nRequired if no filter dates are set.',
      }),
    ),
    policy_name: t.String({
      maxLength: 254,
      example: 'Sales Policy',
      description: 'The name of the policy.',
    }),
  }),
  get_legal_hold_policies_idParams: t.Object({ legal_hold_policy_id: t.String() }),
  put_legal_hold_policies_idParams: t.Object({ legal_hold_policy_id: t.String() }),
  put_legal_hold_policies_idBody: t.Object({
    description: t.Optional(
      t.String({
        maxLength: 500,
        example: 'A custom policy for the sales team',
        description: 'A description for the policy.',
      }),
    ),
    policy_name: t.Optional(
      t.String({ maxLength: 254, example: 'Sales Policy', description: 'The name of the policy.' }),
    ),
    release_notes: t.Optional(
      t.String({
        maxLength: 500,
        example: 'Required for GDPR',
        description: 'Notes around why the policy was released.',
      }),
    ),
  }),
  delete_legal_hold_policies_idParams: t.Object({ legal_hold_policy_id: t.String() }),
} as const

export type LegalHoldPoliciesModel = {
  [k in keyof typeof LegalHoldPoliciesModel]: UnwrapSchema<(typeof LegalHoldPoliciesModel)[k]>
}
