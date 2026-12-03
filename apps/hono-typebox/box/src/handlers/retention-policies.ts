import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  RetentionPolicyMaxExtensionLengthRequestSchema,
  UserBaseSchema,
  UserMiniSchema,
} from '../components'

export const retentionPoliciesHandler = new Hono()
  .get(
    '/retention_policies',
    tbValidator(
      'query',
      Type.Object({
        policy_name: Type.Optional(Type.String()),
        policy_type: Type.Optional(
          Type.Union([Type.Literal('finite'), Type.Literal('indefinite')]),
        ),
        created_by_user_id: Type.Optional(Type.String()),
        fields: Type.Optional(Type.Array(Type.String())),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        marker: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/retention_policies',
    tbValidator(
      'json',
      Type.Object({
        policy_name: Type.String({
          description: 'The name for the retention policy.',
          examples: ['Some Policy Name'],
        }),
        description: Type.Optional(
          Type.String({
            description: 'The additional text description of the retention policy.',
            examples: ['Policy to retain all reports for at least one month'],
          }),
        ),
        policy_type: Type.Union([Type.Literal('finite'), Type.Literal('indefinite')], {
          description:
            'The type of the retention policy. A retention\npolicy type can either be `finite`, where a\nspecific amount of time to retain the content is known\nupfront, or `indefinite`, where the amount of time\nto retain the content is still unknown.',
          examples: ['finite'],
        }),
        disposition_action: Type.Union(
          [Type.Literal('permanently_delete'), Type.Literal('remove_retention')],
          {
            description:
              'The disposition action of the retention policy.\n`permanently_delete` deletes the content\nretained by the policy permanently.\n`remove_retention` lifts retention policy\nfrom the content, allowing it to be deleted\nby users once the retention policy has expired.',
            examples: ['permanently_delete'],
          },
        ),
        retention_length: Type.Optional(
          Type.Union([Type.Union([Type.String(), Type.Null()]), Type.Number()], {
            description:
              'The length of the retention policy. This value\nspecifies the duration in days that the retention\npolicy will be active for after being assigned to\ncontent.  If the policy has a `policy_type` of\n`indefinite`, the `retention_length` will also be\n`indefinite`.',
            examples: ['365'],
          }),
        ),
        retention_type: Type.Optional(
          Type.Union([Type.Literal('modifiable'), Type.Literal('non_modifiable')], {
            description:
              'Specifies the retention type:\n\n* `modifiable`: You can modify the retention policy. For example,\nyou can add or remove folders, shorten or lengthen\nthe policy duration, or delete the assignment.\nUse this type if your retention policy\nis not related to any regulatory purposes.\n\n* `non_modifiable`: You can modify the retention policy\nonly in a limited way: add a folder, lengthen the duration,\nretire the policy, change the disposition action\nor notification settings. You cannot perform other actions,\nsuch as deleting the assignment or shortening the\npolicy duration. Use this type to ensure\ncompliance with regulatory retention policies.',
            examples: ['modifiable'],
          }),
        ),
        can_owner_extend_retention: Type.Optional(
          Type.Boolean({
            description: 'Whether the owner of a file will be allowed to\nextend the retention.',
            examples: [true],
          }),
        ),
        max_extension_length: Type.Optional(RetentionPolicyMaxExtensionLengthRequestSchema),
        are_owners_notified: Type.Optional(
          Type.Boolean({
            description:
              'Whether owner and co-owners of a file are notified\nwhen the policy nears expiration.',
            examples: [true],
          }),
        ),
        custom_notification_recipients: Type.Optional(
          Type.Array(UserMiniSchema, {
            description:
              'A list of users notified when\nthe retention policy duration is about to end.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/retention_policies/:retention_policy_id',
    tbValidator('param', Type.Object({ retention_policy_id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/retention_policies/:retention_policy_id',
    tbValidator('param', Type.Object({ retention_policy_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        policy_name: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The name for the retention policy.',
              examples: ['Some Policy Name'],
            }),
            Type.Null(),
          ]),
        ),
        description: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The additional text description of the retention policy.',
              examples: ['Policy to retain all reports for at least one month'],
            }),
            Type.Null(),
          ]),
        ),
        disposition_action: Type.Optional(
          Type.Union(
            [
              Type.Union([Type.Literal('permanently_delete'), Type.Literal('remove_retention')]),
              Type.Union([Type.String({ pattern: '.^' }), Type.Null()]),
            ],
            {
              description:
                "The disposition action of the retention policy.\nThis action can be `permanently_delete`, which\nwill cause the content retained by the policy\nto be permanently deleted, or `remove_retention`,\nwhich will lift the retention policy from the content,\nallowing it to be deleted by users,\nonce the retention policy has expired.\nYou can use `null` if you don't want to change `disposition_action`.",
              examples: ['permanently_delete'],
            },
          ),
        ),
        retention_type: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Specifies the retention type:\n\n* `modifiable`: You can modify the retention policy. For example,\nyou can add or remove folders, shorten or lengthen\nthe policy duration, or delete the assignment.\nUse this type if your retention policy\nis not related to any regulatory purposes.\n* `non-modifiable`: You can modify the retention policy\nonly in a limited way: add a folder, lengthen the duration,\nretire the policy, change the disposition action\nor notification settings. You cannot perform other actions,\nsuch as deleting the assignment or shortening the\npolicy duration. Use this type to ensure\ncompliance with regulatory retention policies.\n\nWhen updating a retention policy, you can use\n`non-modifiable` type only. You can convert a\n`modifiable` policy to `non-modifiable`, but\nnot the other way around.',
              examples: ['non-modifiable'],
            }),
            Type.Null(),
          ]),
        ),
        retention_length: Type.Optional(
          Type.Union([Type.Union([Type.String(), Type.Null()]), Type.Number()], {
            description:
              'The length of the retention policy. This value\nspecifies the duration in days that the retention\npolicy will be active for after being assigned to\ncontent.  If the policy has a `policy_type` of\n`indefinite`, the `retention_length` will also be\n`indefinite`.',
            examples: ['365'],
          }),
        ),
        status: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Used to retire a retention policy.\n\nIf not retiring a policy, do not include this parameter\nor set it to `null`.',
              examples: ['retired'],
            }),
            Type.Null(),
          ]),
        ),
        can_owner_extend_retention: Type.Optional(
          Type.Union([
            Type.Boolean({
              description:
                'Determines if the owner of items under the policy\ncan extend the retention when the original retention\nduration is about to end.',
              examples: [false],
            }),
            Type.Null(),
          ]),
        ),
        max_extension_length: Type.Optional(RetentionPolicyMaxExtensionLengthRequestSchema),
        are_owners_notified: Type.Optional(
          Type.Union([
            Type.Boolean({
              description:
                'Determines if owners and co-owners of items\nunder the policy are notified when\nthe retention duration is about to end.',
              examples: [false],
            }),
            Type.Null(),
          ]),
        ),
        custom_notification_recipients: Type.Optional(
          Type.Union([
            Type.Array(UserBaseSchema, {
              description: 'A list of users notified when the retention duration is about to end.',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/retention_policies/:retention_policy_id',
    tbValidator('param', Type.Object({ retention_policy_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/retention_policies/:retention_policy_id/assignments',
    tbValidator('param', Type.Object({ retention_policy_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(
          Type.Union([
            Type.Literal('folder'),
            Type.Literal('enterprise'),
            Type.Literal('metadata_template'),
          ]),
        ),
        fields: Type.Optional(Type.Array(Type.String())),
        marker: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
