import { t, type UnwrapSchema } from 'elysia'

export const UserModel = {
  UserAccountDeleteParams: t.Object({ user_id: t.String() }),
  UserAccountDeleteResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.UnionEnum(
              [
                'cannot_delete_active_managed_users',
                'cannot_delete_users_with_organizations_memberships',
              ],
              {
                title:
                  'Machine processable error code. Clients must be prepared to handle new codes.',
                description:
                  'cannot_delete_active_managed_users: Managed users must be deactivated before deletion. Please deactivate the user first.. cannot_delete_users_with_organizations_memberships: To delete your user account, you have to first leave all organizations.',
                default: undefined,
              },
            ),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  UserAccountDeleteResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.UnionEnum(
              [
                'action_forbidden_for_managed_users',
                'action_forbidden_on_application_users',
                'action_forbidden_on_unmanaged_users',
                'user_not_organization_admin',
              ],
              {
                title:
                  'Machine processable error code. Clients must be prepared to handle new codes.',
                description:
                  'action_forbidden_for_managed_users: Requested action not allowed for managed users. action_forbidden_on_application_users: Requested action not allowed on application users. action_forbidden_on_unmanaged_users: Requested action not allowed on unmanaged users. user_not_organization_admin: User is not organization administrator.',
                default: undefined,
              },
            ),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  UserPasswordResetParams: t.Object({ verification_code: t.String() }),
  UserVerifyEmailParams: t.Object({ verification_code: t.String() }),
  ValidateCreditCodeParams: t.Object({ credit_code: t.String() }),
} as const

export type UserModel = { [k in keyof typeof UserModel]: UnwrapSchema<(typeof UserModel)[k]> }
