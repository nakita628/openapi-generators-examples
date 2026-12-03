import { t, type UnwrapSchema } from 'elysia'
import { ReassignmentMappingsSchema } from '../../components/schemas'

export const RoleSetsModel = {
  ListRoleSetsQuery: t.Object({
    query: t.Optional(t.String()),
    order_by: t.Optional(t.String({ default: '-created_at' })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 10 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  CreateRoleSetBody: t.Object(
    {
      name: t.String({ description: 'The name of the new role set' }),
      key: t.Optional(
        t.String({
          description:
            "A unique key for the role set. Must start with 'role_set:' and contain only lowercase alphanumeric characters and underscores.\nIf not provided, a key will be generated from the name.",
        }),
      ),
      description: t.Optional(
        t.Union([t.String({ description: 'Optional description for the role set' }), t.Null()]),
      ),
      default_role_key: t.String({
        description:
          'The key of the role to use as the default role for new organization members.\nMust be one of the roles in the `roles` array.',
      }),
      creator_role_key: t.String({
        description:
          'The key of the role to assign to organization creators.\nMust be one of the roles in the `roles` array.',
      }),
      type: t.Optional(
        t.UnionEnum(['initial', 'custom'], {
          description:
            'The type of the role set. "initial" role sets are the default for new organizations.\nOnly one role set can be "initial" per instance.',
          default: undefined,
        }),
      ),
      roles: t.Array(t.String(), {
        description:
          'Array of role keys to include in the role set.\nMust contain at least one role and no more than 10 roles.',
      }),
    },
    { additionalProperties: false },
  ),
  GetRoleSetParams: t.Object({ role_set_key_or_id: t.String() }),
  UpdateRoleSetParams: t.Object({ role_set_key_or_id: t.String() }),
  UpdateRoleSetBody: t.Object({
    name: t.Optional(
      t.Union([t.String({ description: 'The new name for the role set' }), t.Null()]),
    ),
    key: t.Optional(
      t.Union([
        t.String({
          description:
            "A unique key for the role set. Must start with 'role_set:' and contain only lowercase alphanumeric characters and underscores.",
        }),
        t.Null(),
      ]),
    ),
    description: t.Optional(
      t.Union([t.String({ description: 'Optional description for the role set' }), t.Null()]),
    ),
    type: t.Optional(
      t.Union([
        t.Literal('initial', {
          description:
            'Set to "initial" to make this the default role set for new organizations.\nOnly one role set can be "initial" per instance; setting this will change any existing initial role set to "custom".',
        }),
        t.Null(),
      ]),
    ),
    default_role_key: t.Optional(
      t.Union([
        t.String({
          description:
            'The key of the role to use as the default role for new organization members.\nMust be an existing role in the role set.',
        }),
        t.Null(),
      ]),
    ),
    creator_role_key: t.Optional(
      t.Union([
        t.String({
          description:
            'The key of the role to assign to organization creators.\nMust be an existing role in the role set.',
        }),
        t.Null(),
      ]),
    ),
  }),
  ReplaceRoleSetParams: t.Object({ role_set_key_or_id: t.String() }),
  ReplaceRoleSetBody: t.Object({
    dest_role_set_key: t.String({ description: 'The key of the destination role set' }),
    reassignment_mappings: t.Optional(ReassignmentMappingsSchema),
  }),
  AddRolesToRoleSetParams: t.Object({ role_set_key_or_id: t.String() }),
  AddRolesToRoleSetBody: t.Object({
    role_keys: t.Array(t.String(), {
      description:
        'Array of role keys to add to the role set.\nMust contain at least one role and no more than 10 roles.',
    }),
    default_role_key: t.Optional(
      t.String({
        description: 'Optionally update the default role to one of the newly added roles.',
      }),
    ),
    creator_role_key: t.Optional(
      t.String({
        description: 'Optionally update the creator role to one of the newly added roles.',
      }),
    ),
  }),
  ReplaceRoleInRoleSetParams: t.Object({ role_set_key_or_id: t.String() }),
  ReplaceRoleInRoleSetBody: t.Object({
    role_key: t.String({ description: 'The key of the role to remove from the role set' }),
    to_role_key: t.String({ description: 'The key of the role to reassign members to' }),
  }),
} as const

export type RoleSetsModel = {
  [k in keyof typeof RoleSetsModel]: UnwrapSchema<(typeof RoleSetsModel)[k]>
}
