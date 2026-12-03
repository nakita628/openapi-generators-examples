import { t, type UnwrapSchema } from 'elysia'
import {
  RetentionPolicyMaxExtensionLengthRequestSchema,
  UserBaseSchema,
  UserMiniSchema,
} from '../../components/schemas'

export const RetentionPoliciesModel = {
  get_retention_policiesQuery: t.Object({
    policy_name: t.Optional(t.String()),
    policy_type: t.Optional(t.UnionEnum(['finite', 'indefinite'], { default: undefined })),
    created_by_user_id: t.Optional(t.String()),
    fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
    marker: t.Optional(t.String()),
  }),
  post_retention_policiesBody: t.Object({
    policy_name: t.String({
      example: 'Some Policy Name',
      description: 'The name for the retention policy.',
    }),
    description: t.Optional(
      t.String({
        example: 'Policy to retain all reports for at least one month',
        description: 'The additional text description of the retention policy.',
      }),
    ),
    policy_type: t.UnionEnum(['finite', 'indefinite'], {
      example: 'finite',
      description:
        'The type of the retention policy. A retention\npolicy type can either be `finite`, where a\nspecific amount of time to retain the content is known\nupfront, or `indefinite`, where the amount of time\nto retain the content is still unknown.',
      default: undefined,
    }),
    disposition_action: t.UnionEnum(['permanently_delete', 'remove_retention'], {
      example: 'permanently_delete',
      description:
        'The disposition action of the retention policy.\n`permanently_delete` deletes the content\nretained by the policy permanently.\n`remove_retention` lifts retention policy\nfrom the content, allowing it to be deleted\nby users once the retention policy has expired.',
      default: undefined,
    }),
    retention_length: t.Optional(
      t.Union([t.Union([t.String(), t.Null()]), t.Number({ format: 'int32' })], {
        example: '365',
        description:
          'The length of the retention policy. This value\nspecifies the duration in days that the retention\npolicy will be active for after being assigned to\ncontent.  If the policy has a `policy_type` of\n`indefinite`, the `retention_length` will also be\n`indefinite`.',
      }),
    ),
    retention_type: t.Optional(
      t.UnionEnum(['modifiable', 'non_modifiable'], {
        example: 'modifiable',
        description:
          'Specifies the retention type:\n\n* `modifiable`: You can modify the retention policy. For example,\nyou can add or remove folders, shorten or lengthen\nthe policy duration, or delete the assignment.\nUse this type if your retention policy\nis not related to any regulatory purposes.\n\n* `non_modifiable`: You can modify the retention policy\nonly in a limited way: add a folder, lengthen the duration,\nretire the policy, change the disposition action\nor notification settings. You cannot perform other actions,\nsuch as deleting the assignment or shortening the\npolicy duration. Use this type to ensure\ncompliance with regulatory retention policies.',
        default: undefined,
      }),
    ),
    can_owner_extend_retention: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the owner of a file will be allowed to\nextend the retention.',
      }),
    ),
    max_extension_length: t.Optional(RetentionPolicyMaxExtensionLengthRequestSchema),
    are_owners_notified: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether owner and co-owners of a file are notified\nwhen the policy nears expiration.',
      }),
    ),
    custom_notification_recipients: t.Optional(
      t.Array(UserMiniSchema, {
        description:
          'A list of users notified when\nthe retention policy duration is about to end.',
      }),
    ),
  }),
  get_retention_policies_idParams: t.Object({ retention_policy_id: t.String() }),
  get_retention_policies_idQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  put_retention_policies_idParams: t.Object({ retention_policy_id: t.String() }),
  put_retention_policies_idBody: t.Object({
    policy_name: t.Optional(
      t.Union([
        t.String({
          example: 'Some Policy Name',
          description: 'The name for the retention policy.',
        }),
        t.Null(),
      ]),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Policy to retain all reports for at least one month',
          description: 'The additional text description of the retention policy.',
        }),
        t.Null(),
      ]),
    ),
    disposition_action: t.Optional(
      t.Union(
        [
          t.UnionEnum(['permanently_delete', 'remove_retention'], { default: undefined }),
          t.Union([t.String({ pattern: '.^' }), t.Null()]),
        ],
        {
          example: 'permanently_delete',
          description:
            "The disposition action of the retention policy.\nThis action can be `permanently_delete`, which\nwill cause the content retained by the policy\nto be permanently deleted, or `remove_retention`,\nwhich will lift the retention policy from the content,\nallowing it to be deleted by users,\nonce the retention policy has expired.\nYou can use `null` if you don't want to change `disposition_action`.",
        },
      ),
    ),
    retention_type: t.Optional(
      t.Union([
        t.String({
          example: 'non-modifiable',
          description:
            'Specifies the retention type:\n\n* `modifiable`: You can modify the retention policy. For example,\nyou can add or remove folders, shorten or lengthen\nthe policy duration, or delete the assignment.\nUse this type if your retention policy\nis not related to any regulatory purposes.\n* `non-modifiable`: You can modify the retention policy\nonly in a limited way: add a folder, lengthen the duration,\nretire the policy, change the disposition action\nor notification settings. You cannot perform other actions,\nsuch as deleting the assignment or shortening the\npolicy duration. Use this type to ensure\ncompliance with regulatory retention policies.\n\nWhen updating a retention policy, you can use\n`non-modifiable` type only. You can convert a\n`modifiable` policy to `non-modifiable`, but\nnot the other way around.',
        }),
        t.Null(),
      ]),
    ),
    retention_length: t.Optional(
      t.Union([t.Union([t.String(), t.Null()]), t.Number({ format: 'int32' })], {
        example: '365',
        description:
          'The length of the retention policy. This value\nspecifies the duration in days that the retention\npolicy will be active for after being assigned to\ncontent.  If the policy has a `policy_type` of\n`indefinite`, the `retention_length` will also be\n`indefinite`.',
      }),
    ),
    status: t.Optional(
      t.Union([
        t.String({
          example: 'retired',
          description:
            'Used to retire a retention policy.\n\nIf not retiring a policy, do not include this parameter\nor set it to `null`.',
        }),
        t.Null(),
      ]),
    ),
    can_owner_extend_retention: t.Optional(
      t.Union([
        t.Boolean({
          example: false,
          description:
            'Determines if the owner of items under the policy\ncan extend the retention when the original retention\nduration is about to end.',
        }),
        t.Null(),
      ]),
    ),
    max_extension_length: t.Optional(RetentionPolicyMaxExtensionLengthRequestSchema),
    are_owners_notified: t.Optional(
      t.Union([
        t.Boolean({
          example: false,
          description:
            'Determines if owners and co-owners of items\nunder the policy are notified when\nthe retention duration is about to end.',
        }),
        t.Null(),
      ]),
    ),
    custom_notification_recipients: t.Optional(
      t.Union([
        t.Array(UserBaseSchema, {
          description: 'A list of users notified when the retention duration is about to end.',
        }),
        t.Null(),
      ]),
    ),
  }),
  delete_retention_policies_idParams: t.Object({ retention_policy_id: t.String() }),
  get_retention_policies_id_assignmentsParams: t.Object({ retention_policy_id: t.String() }),
  get_retention_policies_id_assignmentsQuery: t.Object({
    type: t.Optional(
      t.UnionEnum(['folder', 'enterprise', 'metadata_template'], { default: undefined }),
    ),
    fields: t.Optional(t.Array(t.String())),
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
} as const

export type RetentionPoliciesModel = {
  [k in keyof typeof RetentionPoliciesModel]: UnwrapSchema<(typeof RetentionPoliciesModel)[k]>
}
