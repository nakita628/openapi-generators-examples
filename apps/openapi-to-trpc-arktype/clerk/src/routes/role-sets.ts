import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DeletedObjectSchema,
  ReassignmentMappingsSchema,
  RoleSetSchema,
  RoleSetsSchema,
} from '../components'

const t = initTRPC.create()

export const roleSetsRouter = t.router({
  getRoleSets: t.procedure
    .input(
      type({
        'query?': 'string',
        'order_by?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(RoleSetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleSets: t.procedure
    .input(
      type({
        name: type('string').describe('The name of the new role set'),
        'key?': type('string').describe(
          "A unique key for the role set. Must start with 'role_set:' and contain only lowercase alphanumeric characters and underscores.\nIf not provided, a key will be generated from the name.",
        ),
        'description?': type('string | null').describe('Optional description for the role set'),
        default_role_key: type('string').describe(
          'The key of the role to use as the default role for new organization members.\nMust be one of the roles in the `roles` array.',
        ),
        creator_role_key: type('string').describe(
          'The key of the role to assign to organization creators.\nMust be one of the roles in the `roles` array.',
        ),
        'type?': type("'initial' | 'custom'").describe(
          'The type of the role set. "initial" role sets are the default for new organizations.\nOnly one role set can be "initial" per instance.',
        ),
        roles: type('string[]').describe(
          'Array of role keys to include in the role set.\nMust contain at least one role and no more than 10 roles.',
        ),
        '+': 'reject',
      }),
    )
    .output(RoleSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleSetsRoleSetKeyOrId: t.procedure
    .input(type({ role_set_key_or_id: 'string' }))
    .output(RoleSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleSetsRoleSetKeyOrId: t.procedure
    .input(
      type({
        role_set_key_or_id: 'string',
        'name?': type('string | null').describe('The new name for the role set'),
        'key?': type('string | null').describe(
          "A unique key for the role set. Must start with 'role_set:' and contain only lowercase alphanumeric characters and underscores.",
        ),
        'description?': type('string | null').describe('Optional description for the role set'),
        'type?': type("'initial' | null").describe(
          'Set to "initial" to make this the default role set for new organizations.\nOnly one role set can be "initial" per instance; setting this will change any existing initial role set to "custom".',
        ),
        'default_role_key?': type('string | null').describe(
          'The key of the role to use as the default role for new organization members.\nMust be an existing role in the role set.',
        ),
        'creator_role_key?': type('string | null').describe(
          'The key of the role to assign to organization creators.\nMust be an existing role in the role set.',
        ),
      }),
    )
    .output(RoleSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleSetsRoleSetKeyOrIdReplace: t.procedure
    .input(
      type({
        role_set_key_or_id: 'string',
        dest_role_set_key: type('string').describe('The key of the destination role set'),
        'reassignment_mappings?': ReassignmentMappingsSchema.describe(
          'Mappings from source role keys to destination role keys.\nRequired if members have roles that need to be reassigned.',
        ),
      }),
    )
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleSetsRoleSetKeyOrIdRoles: t.procedure
    .input(
      type({
        role_set_key_or_id: 'string',
        role_keys: type('string[]').describe(
          'Array of role keys to add to the role set.\nMust contain at least one role and no more than 10 roles.',
        ),
        'default_role_key?': type('string').describe(
          'Optionally update the default role to one of the newly added roles.',
        ),
        'creator_role_key?': type('string').describe(
          'Optionally update the creator role to one of the newly added roles.',
        ),
      }),
    )
    .output(RoleSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleSetsRoleSetKeyOrIdRolesReplace: t.procedure
    .input(
      type({
        role_set_key_or_id: 'string',
        role_key: type('string').describe('The key of the role to remove from the role set'),
        to_role_key: type('string').describe('The key of the role to reassign members to'),
      }),
    )
    .output(RoleSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
