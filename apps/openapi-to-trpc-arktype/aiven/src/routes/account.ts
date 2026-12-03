import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountAttachPaymentMethodResponseSchema,
  AccountAuthenticationMethodCreateResponseSchema,
  AccountAuthenticationMethodDeleteResponseSchema,
  AccountAuthenticationMethodGetResponseSchema,
  AccountAuthenticationMethodUpdateResponseSchema,
  AccountAuthenticationMethodsListResponseSchema,
  AccountBillingGroupListResponseSchema,
  AccountCreateRequestBodySchema,
  AccountCreateResponseSchema,
  AccountDeleteResponseSchema,
  AccountEventListResponseSchema,
  AccountGetResponseSchema,
  AccountListResponseSchema,
  AccountMoveResponseSchema,
  AccountPaymentMethodDeleteResponseSchema,
  AccountPaymentMethodsListResponseSchema,
  AccountProjectsListResponseSchema,
  AccountProjectsTeamsListResponseSchema,
  AccountTeamCreateResponseSchema,
  AccountTeamDeleteResponseSchema,
  AccountTeamGetResponseSchema,
  AccountTeamInvitesListResponseSchema,
  AccountTeamListResponseSchema,
  AccountTeamMemberCancelInviteResponseSchema,
  AccountTeamMemberVerifyInviteResponseSchema,
  AccountTeamMembersDeleteResponseSchema,
  AccountTeamMembersInviteResponseSchema,
  AccountTeamMembersListResponseSchema,
  AccountTeamProjectAssociateResponseSchema,
  AccountTeamProjectAssociationUpdateResponseSchema,
  AccountTeamProjectDisassociateResponseSchema,
  AccountTeamProjectListResponseSchema,
  AccountTeamUpdateResponseSchema,
  AccountUpdateResponseSchema,
  AccountUserProjectsListResponseSchema,
  AccountUserTeamsListResponseSchema,
  AccountUsersSearchResponseSchema,
  MySQLAccountQueryOptimizeResponseSchema,
  PGAccountQueryOptimizeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const accountRouter = t.router({
  getAccountAccountIdPaymentMethods: t.procedure
    .input(type({ account_id: 'string' }))
    .output(AccountPaymentMethodsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountAccountIdPaymentMethods: t.procedure
    .input(type({ account_id: 'string' }))
    .output(AccountAttachPaymentMethodResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdAuthentication: t.procedure
    .input(type({ account_id: 'string' }))
    .output(AccountAuthenticationMethodsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountAccountIdAuthentication: t.procedure
    .input(
      type({
        account_id: 'string',
        'auth_token_extend_when_used?': type('boolean').describe(
          'Extend authentication token validity when used',
        ),
        'auth_token_max_age_seconds?': type(
          'number.integer >= 300 & number.integer <= 1296000',
        ).describe('Auth Token Max Age Seconds'),
        authentication_method_name: type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Authentication Method Name'),
        authentication_method_type: type("'internal' | 'saml'").describe('An enumeration.'),
        'auto_join_team_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe(
            'Deprecated; always null. Teams are being sunset, so this value is ignored on writes and always returned as null.',
          ),
        'auto_join_user_group_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
          .describe(
            'Automatically add users to a group, when user signs up using this authentication method',
          ),
        'linked_domains?': type(
          type({
            domain_id: type('string')
              .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
              .describe('Domain ID'),
          }),
        )
          .array()
          .describe('Linked Domains'),
        'saml_assertion_signed_enabled?': type('boolean').describe(
          "Set to 'true' to enable WantAssertionsSigned",
        ),
        'saml_authn_requests_signed_enabled?': type('boolean').describe(
          "Set to 'true' to enable AuthnRequestsSigned",
        ),
        'saml_certificate?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
          )
          .describe("Identity provider's certificate"),
        'saml_digest_algorithm?': type("'sha1' | 'sha256' | 'sha384' | 'sha512'").describe(
          'An enumeration.',
        ),
        'saml_entity_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('Saml Entity ID'),
        'saml_field_mapping?': type({
          'email?': type('string')
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
            .describe('Field name for user email'),
          'first_name?': type('string')
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
            .describe("Field name for user's first name"),
          'groups?': type('string')
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
            .describe(
              "Field name for user's groups memberships. Contents of this field are used to handle group memberships when SCIM is not available and SAML is used to manage group memberships.",
            ),
          'identity?': type('string')
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
            .describe(
              "Field name for user's identity. This field must always exist in responses, and must be immutable and unique. Contents of this field are used to identify the user. Using user ID (such as unix user ID) is highly recommended, as email address may change, requiring relinking user to Aiven user.",
            ),
          'last_name?': type('string')
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
            .describe("Field name for user's lastname"),
          'real_name?': type('string')
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
            .describe(
              "Field name for user's full name. If specified, first_name and last_name mappings are ignored",
            ),
        }).describe('SAMLFieldMapping'),
        'saml_idp_login_allowed?': type('boolean').describe(
          "Set to 'true' to enable IdP initiated login",
        ),
        'saml_idp_url?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('Saml Idp Url'),
        'saml_join_groups?': type('boolean').describe('SAML join groups enabled'),
        'saml_requested_authn_context_enabled?': type('boolean').describe(
          "Set to 'false' to disable RequestedAuthnContext",
        ),
        'saml_signature_algorithm?': type(
          "'rsa-sha1' | 'dsa-sha1' | 'rsa-sha256' | 'rsa-sha384' | 'rsa-sha512'",
        ).describe('An enumeration.'),
        'saml_variant?': type("'adfs'").describe('An enumeration.'),
        'scim_enabled?': type('boolean').describe('SCIM enabled'),
      }),
    )
    .output(AccountAuthenticationMethodCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdAuthenticationAccountAuthenticationMethodId: t.procedure
    .input(type({ account_id: 'string', account_authentication_method_id: 'string' }))
    .output(AccountAuthenticationMethodGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountAccountIdAuthenticationAccountAuthenticationMethodId: t.procedure
    .input(
      type({
        account_id: 'string',
        account_authentication_method_id: 'string',
        'auth_token_extend_when_used?': type('boolean').describe(
          'Extend authentication token validity when used',
        ),
        'auth_token_max_age_seconds?': type(
          'number.integer >= 300 & number.integer <= 1296000',
        ).describe('Auth Token Max Age Seconds'),
        'authentication_method_enabled?': type('boolean').describe(
          'If true, authentication method can be used to access account/projects in account. If false, authentication method can still be used to sign in',
        ),
        'authentication_method_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Authentication Method Name'),
        'auto_join_team_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe(
            'Deprecated; always null. Teams are being sunset, so this value is ignored on writes and always returned as null.',
          ),
        'auto_join_user_group_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
          .describe(
            'Automatically add users to a group, when user signs up using this authentication method',
          ),
        'saml_assertion_signed_enabled?': type('boolean').describe(
          "Set to 'true' to enable WantAssertionsSigned",
        ),
        'saml_authn_requests_signed_enabled?': type('boolean').describe(
          "Set to 'true' to enable AuthnRequestsSigned",
        ),
        'saml_certificate?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
          )
          .describe("Identity provider's certificate"),
        'saml_digest_algorithm?': type("'sha1' | 'sha256' | 'sha384' | 'sha512'").describe(
          'An enumeration.',
        ),
        'saml_entity_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('Saml Entity ID'),
        'saml_field_mapping?': type({
          'email?': type('string')
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
            .describe('Field name for user email'),
          'first_name?': type('string')
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
            .describe("Field name for user's first name"),
          'groups?': type('string')
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
            .describe(
              "Field name for user's groups memberships. Contents of this field are used to handle group memberships when SCIM is not available and SAML is used to manage group memberships.",
            ),
          'identity?': type('string')
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
            .describe(
              "Field name for user's identity. This field must always exist in responses, and must be immutable and unique. Contents of this field are used to identify the user. Using user ID (such as unix user ID) is highly recommended, as email address may change, requiring relinking user to Aiven user.",
            ),
          'last_name?': type('string')
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
            .describe("Field name for user's lastname"),
          'real_name?': type('string')
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
            .describe(
              "Field name for user's full name. If specified, first_name and last_name mappings are ignored",
            ),
        }).describe('SAMLFieldMapping'),
        'saml_idp_login_allowed?': type('boolean').describe(
          "Set to 'true' to enable IdP initiated login",
        ),
        'saml_idp_url?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('Saml Idp Url'),
        'saml_join_groups?': type('boolean').describe('SAML join groups enabled'),
        'saml_requested_authn_context_enabled?': type('boolean').describe(
          "Set to 'false' to disable RequestedAuthnContext",
        ),
        'saml_signature_algorithm?': type(
          "'rsa-sha1' | 'dsa-sha1' | 'rsa-sha256' | 'rsa-sha384' | 'rsa-sha512'",
        ).describe('An enumeration.'),
        'saml_variant?': type("'adfs'").describe('An enumeration.'),
        'scim_enabled?': type('boolean').describe('SCIM enabled'),
      }),
    )
    .output(AccountAuthenticationMethodUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountAccountIdAuthenticationAccountAuthenticationMethodId: t.procedure
    .input(type({ account_id: 'string', account_authentication_method_id: 'string' }))
    .output(AccountAuthenticationMethodDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdBillingGroup: t.procedure
    .input(type({ account_id: 'string' }))
    .output(AccountBillingGroupListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccount: t.procedure.output(AccountListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAccount: t.procedure
    .input(AccountCreateRequestBodySchema)
    .output(AccountCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountId: t.procedure
    .input(type({ account_id: 'string' }))
    .output(AccountGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountAccountId: t.procedure
    .input(
      type({
        account_id: 'string',
        'account_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 83 || ctx.mustBe('at most 83 characters'))
          .describe('Account name'),
        'primary_billing_group_id?': type('string')
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
          .describe('Billing group ID'),
      }),
    )
    .output(AccountUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountAccountId: t.procedure
    .input(type({ account_id: 'string' }))
    .output(AccountDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdEvents: t.procedure
    .input(type({ account_id: 'string' }))
    .output(AccountEventListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountAccountIdParentAccount: t.procedure
    .input(
      type({
        account_id: 'string',
        parent_account_id: type('string')
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
          .describe('Account ID'),
      }),
    )
    .output(AccountMoveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountAccountIdPaymentMethodCardId: t.procedure
    .input(type({ account_id: 'string', card_id: 'string' }))
    .output(AccountPaymentMethodDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdProjects: t.procedure
    .input(type({ account_id: 'string' }))
    .output(AccountProjectsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdProjectProjectNameTeams: t.procedure
    .input(type({ account_id: 'string', project_name: 'string' }))
    .output(AccountProjectsTeamsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdTeams: t.procedure
    .input(type({ account_id: 'string' }))
    .output(AccountTeamListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountAccountIdTeams: t.procedure
    .input(type({ account_id: 'string' }))
    .output(AccountTeamCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdTeamTeamId: t.procedure
    .input(type({ account_id: 'string', team_id: 'string' }))
    .output(AccountTeamGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountAccountIdTeamTeamId: t.procedure
    .input(
      type({
        account_id: 'string',
        team_id: 'string',
        team_name: type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Team name'),
      }),
    )
    .output(AccountTeamUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountAccountIdTeamTeamId: t.procedure
    .input(type({ account_id: 'string', team_id: 'string' }))
    .output(AccountTeamDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdTeamTeamIdInvites: t.procedure
    .input(type({ account_id: 'string', team_id: 'string' }))
    .output(AccountTeamInvitesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountAccountIdTeamTeamIdInvitesUserEmail: t.procedure
    .input(type({ account_id: 'string', team_id: 'string', user_email: 'string' }))
    .output(AccountTeamMemberCancelInviteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountAccountIdInviteInviteVerificationCode: t.procedure
    .input(type({ account_id: 'string', invite_verification_code: 'string' }))
    .output(AccountTeamMemberVerifyInviteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountAccountIdTeamTeamIdMemberUserId: t.procedure
    .input(type({ account_id: 'string', team_id: 'string', user_id: 'string' }))
    .output(AccountTeamMembersDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdTeamTeamIdMembers: t.procedure
    .input(type({ account_id: 'string', team_id: 'string' }))
    .output(AccountTeamMembersListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountAccountIdTeamTeamIdMembers: t.procedure
    .input(type({ account_id: 'string', team_id: 'string' }))
    .output(AccountTeamMembersInviteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountAccountIdTeamTeamIdProjectProject: t.procedure
    .input(
      type({
        account_id: 'string',
        team_id: 'string',
        project: 'string',
        'team_type?': type
          .enumerated(
            'admin',
            'operator',
            'developer',
            'read_only',
            'project:ai_gateway_keys:read',
            'project:ai_gateway_keys:write',
            'project:integrations:read',
            'project:integrations:write',
            'project:networking:read',
            'project:networking:write',
            'project:permissions:read',
            'service:configuration:write',
            'service:logs:read',
            'project:services:read',
            'project:services:write',
            'project:audit_logs:read',
            'project:event_logs:read',
            'service:data:write',
            'service:secrets:read',
            'service:users:write',
            'service:metrics:read',
            'application:access:connect',
            'role:project:admin',
            'role:project:manager',
            'role:project:read',
            'role:services:maintenance',
            'role:services:recover',
            'organization:projects:write',
            'organization:billing:read',
            'organization:billing:write',
            'organization:event_logs:read',
            'organization:users:read',
            'organization:users:write',
            'organization:app_users:write',
            'organization:groups:read',
            'organization:groups:write',
            'organization:domains:write',
            'organization:networking:read',
            'organization:networking:write',
            'organization:sustainability:read',
            'role:organization:admin',
          )
          .describe('Team type (permission level)'),
      }),
    )
    .output(AccountTeamProjectAssociationUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountAccountIdTeamTeamIdProjectProject: t.procedure
    .input(
      type({
        account_id: 'string',
        team_id: 'string',
        project: 'string',
        team_type: type
          .enumerated(
            'admin',
            'operator',
            'developer',
            'read_only',
            'project:ai_gateway_keys:read',
            'project:ai_gateway_keys:write',
            'project:integrations:read',
            'project:integrations:write',
            'project:networking:read',
            'project:networking:write',
            'project:permissions:read',
            'service:configuration:write',
            'service:logs:read',
            'project:services:read',
            'project:services:write',
            'project:audit_logs:read',
            'project:event_logs:read',
            'service:data:write',
            'service:secrets:read',
            'service:users:write',
            'service:metrics:read',
            'application:access:connect',
            'role:project:admin',
            'role:project:manager',
            'role:project:read',
            'role:services:maintenance',
            'role:services:recover',
            'organization:projects:write',
            'organization:billing:read',
            'organization:billing:write',
            'organization:event_logs:read',
            'organization:users:read',
            'organization:users:write',
            'organization:app_users:write',
            'organization:groups:read',
            'organization:groups:write',
            'organization:domains:write',
            'organization:networking:read',
            'organization:networking:write',
            'organization:sustainability:read',
            'role:organization:admin',
          )
          .describe('Team type (permission level)'),
      }),
    )
    .output(AccountTeamProjectAssociateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountAccountIdTeamTeamIdProjectProject: t.procedure
    .input(type({ account_id: 'string', team_id: 'string', project: 'string' }))
    .output(AccountTeamProjectDisassociateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdTeamTeamIdProjects: t.procedure
    .input(type({ account_id: 'string', team_id: 'string' }))
    .output(AccountTeamProjectListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdUserUserIdProjects: t.procedure
    .input(type({ account_id: 'string', user_id: 'string' }))
    .output(AccountUserProjectsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdUserUserIdTeams: t.procedure
    .input(type({ account_id: 'string', user_id: 'string' }))
    .output(AccountUserTeamsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountAccountIdUsersSearch: t.procedure
    .input(
      type({
        account_id: 'string',
        'limit?': type('number.integer >= 1 & number.integer <= 500').describe(
          'Maximum number of results to return',
        ),
        'order_by?': type(
          "'user_email:asc' | 'user_email:desc' | 'user_id:asc' | 'user_id:desc' | 'real_name:asc' | 'real_name:desc'",
        ).describe('Sorting criteria; desc is descending order and asc ascending'),
        'query?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Very simple filtering is used; a single word is recommended'),
      }),
    )
    .output(AccountUsersSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountAccountIdMysqlQueryOptimize: t.procedure
    .input(
      type({
        account_id: 'string',
        'do_not_store?': type('boolean').describe('Do not store details'),
        flags: type('string[]').describe('Optimization flags'),
        mysql_version: type(
          "'5.0' | '5.1' | '5.5' | '5.6' | '5.7' | '8.0' | '8.1' | '8.2' | '8.3' | '8.4'",
        ).describe('An enumeration.'),
        query: type('string').describe('Query'),
        'schema_metadata?': type('string').describe('Schema metadata'),
      }),
    )
    .output(MySQLAccountQueryOptimizeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountAccountIdPgQueryOptimize: t.procedure
    .input(
      type({
        account_id: 'string',
        'do_not_store?': type('boolean').describe('Do not store details'),
        flags: type('string[]').describe('Optimization flags'),
        pg_version: type(
          "'18' | '17' | '16' | '15' | '14' | '13' | '12' | '11' | '10' | '9' | '8' | '7'",
        ).describe('An enumeration.'),
        query: type('string').describe('Query'),
        'schema_metadata?': type('string').describe('Schema metadata'),
      }),
    )
    .output(PGAccountQueryOptimizeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
