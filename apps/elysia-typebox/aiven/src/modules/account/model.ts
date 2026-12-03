import { t, type UnwrapSchema } from 'elysia'

export const AccountModel = {
  AccountPaymentMethodsListParams: t.Object({ account_id: t.String() }),
  AccountAttachPaymentMethodParams: t.Object({ account_id: t.String() }),
  AccountAuthenticationMethodsListParams: t.Object({ account_id: t.String() }),
  AccountAuthenticationMethodCreateParams: t.Object({ account_id: t.String() }),
  AccountAuthenticationMethodGetParams: t.Object({
    account_id: t.String(),
    account_authentication_method_id: t.String(),
  }),
  AccountAuthenticationMethodUpdateParams: t.Object({
    account_id: t.String(),
    account_authentication_method_id: t.String(),
  }),
  AccountAuthenticationMethodDeleteParams: t.Object({
    account_id: t.String(),
    account_authentication_method_id: t.String(),
  }),
  AccountBillingGroupListParams: t.Object({ account_id: t.String() }),
  AccountCreateResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('marketplace_subscription_already_linked_to_organization', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'marketplace_subscription_already_linked_to_organization: Marketplace subscription is already linked to an organization.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AccountCreateResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('account_unit_cannot_create_for_personal_tier', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'account_unit_cannot_create_for_personal_tier: You cannot create organizational units in a Personal organization. Consider upgrading to a Business organization.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AccountGetParams: t.Object({ account_id: t.String() }),
  AccountUpdateParams: t.Object({ account_id: t.String() }),
  AccountDeleteParams: t.Object({ account_id: t.String() }),
  AccountEventListParams: t.Object({ account_id: t.String() }),
  AccountMoveParams: t.Object({ account_id: t.String() }),
  AccountPaymentMethodDeleteParams: t.Object({ account_id: t.String(), card_id: t.String() }),
  AccountProjectsListParams: t.Object({ account_id: t.String() }),
  AccountProjectsTeamsListParams: t.Object({ account_id: t.String(), project_name: t.String() }),
  AccountTeamListParams: t.Object({ account_id: t.String() }),
  AccountTeamCreateParams: t.Object({ account_id: t.String() }),
  AccountTeamCreateResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('team_names_must_be_unique', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'team_names_must_be_unique: Team with the same name already exists',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AccountTeamCreateResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.UnionEnum(['feature_not_enabled', 'team_limit_exceeded'], {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'feature_not_enabled: This feature is not enabled in your context, please contact support to enable it. team_limit_exceeded: Maximum number of teams reached, please contact support to increase the limit',
              default: undefined,
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AccountTeamCreateResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('account_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'account_not_found: No such account exists',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AccountTeamGetParams: t.Object({ account_id: t.String(), team_id: t.String() }),
  AccountTeamUpdateParams: t.Object({ account_id: t.String(), team_id: t.String() }),
  AccountTeamDeleteParams: t.Object({ account_id: t.String(), team_id: t.String() }),
  AccountTeamInvitesListParams: t.Object({ account_id: t.String(), team_id: t.String() }),
  AccountTeamMemberCancelInviteParams: t.Object({
    account_id: t.String(),
    team_id: t.String(),
    user_email: t.String(),
  }),
  AccountTeamMemberVerifyInviteParams: t.Object({
    account_id: t.String(),
    invite_verification_code: t.String(),
  }),
  AccountTeamMembersDeleteParams: t.Object({
    account_id: t.String(),
    team_id: t.String(),
    user_id: t.String(),
  }),
  AccountTeamMembersListParams: t.Object({ account_id: t.String(), team_id: t.String() }),
  AccountTeamMembersInviteParams: t.Object({ account_id: t.String(), team_id: t.String() }),
  AccountTeamProjectAssociationUpdateParams: t.Object({
    account_id: t.String(),
    team_id: t.String(),
    project: t.String(),
  }),
  AccountTeamProjectAssociateParams: t.Object({
    account_id: t.String(),
    team_id: t.String(),
    project: t.String(),
  }),
  AccountTeamProjectDisassociateParams: t.Object({
    account_id: t.String(),
    team_id: t.String(),
    project: t.String(),
  }),
  AccountTeamProjectListParams: t.Object({ account_id: t.String(), team_id: t.String() }),
  AccountUserProjectsListParams: t.Object({ account_id: t.String(), user_id: t.String() }),
  AccountUserTeamsListParams: t.Object({ account_id: t.String(), user_id: t.String() }),
  AccountUsersSearchParams: t.Object({ account_id: t.String() }),
  MySQLAccountQueryOptimizeParams: t.Object({ account_id: t.String() }),
  MySQLAccountQueryOptimizeResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.UnionEnum(['optimization_failed', 'unable_to_parse_query'], {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'optimization_failed: The service was unable to optimize the SQL query. unable_to_parse_query: The service could not parse the query due to syntax errors or unsupported expressions',
              default: undefined,
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  MySQLAccountQueryOptimizeResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('account_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'account_not_found: No such account exists',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  PGAccountQueryOptimizeParams: t.Object({ account_id: t.String() }),
  PGAccountQueryOptimizeResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.UnionEnum(['optimization_failed', 'unable_to_parse_query'], {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'optimization_failed: The service was unable to optimize the SQL query. unable_to_parse_query: The service could not parse the query due to syntax errors or unsupported expressions',
              default: undefined,
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  PGAccountQueryOptimizeResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('account_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'account_not_found: No such account exists',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
} as const

export type AccountModel = {
  [k in keyof typeof AccountModel]: UnwrapSchema<(typeof AccountModel)[k]>
}
