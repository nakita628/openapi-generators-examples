import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AccountPaymentMethodsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountAccountIdPaymentMethods: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AccountAttachPaymentMethodResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdAuthentication: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AccountAuthenticationMethodsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountAccountIdAuthentication: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          auth_token_extend_when_used: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Extend authentication token validity when used' }),
          auth_token_max_age_seconds: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(300),
            Schema.isLessThanOrEqualTo(1296000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(36000)))
            .annotate({ description: 'Auth Token Max Age Seconds' }),
          authentication_method_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'Authentication Method Name' }),
          authentication_method_type: Schema.Literals(['internal', 'saml']).annotate({
            description: 'An enumeration.',
          }),
          auto_join_team_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 32, {
                expected: 'a string of at most 32 characters',
              }),
            ).annotate({
              description:
                'Deprecated; always null. Teams are being sunset, so this value is ignored on writes and always returned as null.',
            }),
          ),
          auto_join_user_group_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ).annotate({
              description:
                'Automatically add users to a group, when user signs up using this authentication method',
            }),
          ),
          linked_domains: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                domain_id: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 36, {
                    expected: 'a string of at most 36 characters',
                  }),
                ).annotate({ description: 'Domain ID' }),
              }),
            ).annotate({ description: 'Linked Domains' }),
          ),
          saml_assertion_signed_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "Set to 'true' to enable WantAssertionsSigned",
            }),
          ),
          saml_authn_requests_signed_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: "Set to 'true' to enable AuthnRequestsSigned" }),
          ),
          saml_certificate: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 16384, {
                expected: 'a string of at most 16384 characters',
              }),
            ).annotate({ description: "Identity provider's certificate" }),
          ),
          saml_digest_algorithm: Schema.Literals(['sha1', 'sha256', 'sha384', 'sha512'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('sha256')))
            .annotate({ description: 'An enumeration.' }),
          saml_entity_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({ description: 'Saml Entity ID' }),
          ),
          saml_field_mapping: Schema.Struct({
            email: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed('email')))
              .annotate({ description: 'Field name for user email' }),
            first_name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed('first_name')))
              .annotate({ description: "Field name for user's first name" }),
            groups: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed('groups')))
              .annotate({
                description:
                  "Field name for user's groups memberships. Contents of this field are used to handle group memberships when SCIM is not available and SAML is used to manage group memberships.",
              }),
            identity: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed('email')))
              .annotate({
                description:
                  "Field name for user's identity. This field must always exist in responses, and must be immutable and unique. Contents of this field are used to identify the user. Using user ID (such as unix user ID) is highly recommended, as email address may change, requiring relinking user to Aiven user.",
              }),
            last_name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed('last_name')))
              .annotate({ description: "Field name for user's lastname" }),
            real_name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ).annotate({
                description:
                  "Field name for user's full name. If specified, first_name and last_name mappings are ignored",
              }),
            ),
          }).annotate({ description: 'SAMLFieldMapping' }),
          saml_idp_login_allowed: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: "Set to 'true' to enable IdP initiated login" }),
          saml_idp_url: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({ description: 'Saml Idp Url' }),
          ),
          saml_join_groups: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'SAML join groups enabled' }),
          saml_requested_authn_context_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "Set to 'false' to disable RequestedAuthnContext",
            }),
          ),
          saml_signature_algorithm: Schema.Literals([
            'rsa-sha1',
            'dsa-sha1',
            'rsa-sha256',
            'rsa-sha384',
            'rsa-sha512',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('rsa-sha256')))
            .annotate({ description: 'An enumeration.' }),
          saml_variant: Schema.optionalKey(
            Schema.Literal('adfs').annotate({ description: 'An enumeration.' }),
          ),
          scim_enabled: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'SCIM enabled' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountAuthenticationMethodCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdAuthenticationAccountAuthenticationMethodId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          account_authentication_method_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountAuthenticationMethodGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountAccountIdAuthenticationAccountAuthenticationMethodId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          account_authentication_method_id: Schema.String,
          auth_token_extend_when_used: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Extend authentication token validity when used',
            }),
          ),
          auth_token_max_age_seconds: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(300),
              Schema.isLessThanOrEqualTo(1296000),
            ).annotate({ description: 'Auth Token Max Age Seconds' }),
          ),
          authentication_method_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, authentication method can be used to access account/projects in account. If false, authentication method can still be used to sign in',
            }),
          ),
          authentication_method_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'Authentication Method Name' }),
          ),
          auto_join_team_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 32, {
                expected: 'a string of at most 32 characters',
              }),
            ).annotate({
              description:
                'Deprecated; always null. Teams are being sunset, so this value is ignored on writes and always returned as null.',
            }),
          ),
          auto_join_user_group_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ).annotate({
              description:
                'Automatically add users to a group, when user signs up using this authentication method',
            }),
          ),
          saml_assertion_signed_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "Set to 'true' to enable WantAssertionsSigned",
            }),
          ),
          saml_authn_requests_signed_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: "Set to 'true' to enable AuthnRequestsSigned" }),
          ),
          saml_certificate: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 16384, {
                expected: 'a string of at most 16384 characters',
              }),
            ).annotate({ description: "Identity provider's certificate" }),
          ),
          saml_digest_algorithm: Schema.Literals(['sha1', 'sha256', 'sha384', 'sha512'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('sha256')))
            .annotate({ description: 'An enumeration.' }),
          saml_entity_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({ description: 'Saml Entity ID' }),
          ),
          saml_field_mapping: Schema.Struct({
            email: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed('email')))
              .annotate({ description: 'Field name for user email' }),
            first_name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed('first_name')))
              .annotate({ description: "Field name for user's first name" }),
            groups: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed('groups')))
              .annotate({
                description:
                  "Field name for user's groups memberships. Contents of this field are used to handle group memberships when SCIM is not available and SAML is used to manage group memberships.",
              }),
            identity: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed('email')))
              .annotate({
                description:
                  "Field name for user's identity. This field must always exist in responses, and must be immutable and unique. Contents of this field are used to identify the user. Using user ID (such as unix user ID) is highly recommended, as email address may change, requiring relinking user to Aiven user.",
              }),
            last_name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed('last_name')))
              .annotate({ description: "Field name for user's lastname" }),
            real_name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ).annotate({
                description:
                  "Field name for user's full name. If specified, first_name and last_name mappings are ignored",
              }),
            ),
          }).annotate({ description: 'SAMLFieldMapping' }),
          saml_idp_login_allowed: Schema.optionalKey(
            Schema.Boolean.annotate({ description: "Set to 'true' to enable IdP initiated login" }),
          ),
          saml_idp_url: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({ description: 'Saml Idp Url' }),
          ),
          saml_join_groups: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'SAML join groups enabled' }),
          ),
          saml_requested_authn_context_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "Set to 'false' to disable RequestedAuthnContext",
            }),
          ),
          saml_signature_algorithm: Schema.Literals([
            'rsa-sha1',
            'dsa-sha1',
            'rsa-sha256',
            'rsa-sha384',
            'rsa-sha512',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('rsa-sha256')))
            .annotate({ description: 'An enumeration.' }),
          saml_variant: Schema.optionalKey(
            Schema.Literal('adfs').annotate({ description: 'An enumeration.' }),
          ),
          scim_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'SCIM enabled' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountAuthenticationMethodUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountAccountIdAuthenticationAccountAuthenticationMethodId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          account_authentication_method_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountAuthenticationMethodDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdBillingGroup: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AccountBillingGroupListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccount: t.procedure.output(Schema.toStandardSchemaV1(AccountListResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAccount: t.procedure
    .input(Schema.toStandardSchemaV1(AccountCreateRequestBodySchema))
    .output(Schema.toStandardSchemaV1(AccountCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AccountGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          account_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 83, {
                expected: 'a string of at most 83 characters',
              }),
            ).annotate({ description: 'Account name' }),
          ),
          primary_billing_group_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length === 36, {
                expected: 'a string of 36 characters',
              }),
            ).annotate({ description: 'Billing group ID' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountAccountId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AccountDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdEvents: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AccountEventListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountAccountIdParentAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          parent_account_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ).annotate({ description: 'Account ID' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountMoveResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountAccountIdPaymentMethodCardId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, card_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountPaymentMethodDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdProjects: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AccountProjectsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdProjectProjectNameTeams: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, project_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountProjectsTeamsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdTeams: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AccountTeamListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountAccountIdTeams: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AccountTeamCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdTeamTeamId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, team_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountTeamGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountAccountIdTeamTeamId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          team_id: Schema.String,
          team_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'Team name' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountTeamUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountAccountIdTeamTeamId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, team_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountTeamDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdTeamTeamIdInvites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, team_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountTeamInvitesListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountAccountIdTeamTeamIdInvitesUserEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          team_id: Schema.String,
          user_email: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountTeamMemberCancelInviteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountAccountIdInviteInviteVerificationCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, invite_verification_code: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountTeamMemberVerifyInviteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountAccountIdTeamTeamIdMemberUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          team_id: Schema.String,
          user_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountTeamMembersDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdTeamTeamIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, team_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountTeamMembersListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountAccountIdTeamTeamIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, team_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountTeamMembersInviteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountAccountIdTeamTeamIdProjectProject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          team_id: Schema.String,
          project: Schema.String,
          team_type: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({ description: 'Team type (permission level)' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountTeamProjectAssociationUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountAccountIdTeamTeamIdProjectProject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          team_id: Schema.String,
          project: Schema.String,
          team_type: Schema.Literals([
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
          ]).annotate({ description: 'Team type (permission level)' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountTeamProjectAssociateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountAccountIdTeamTeamIdProjectProject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          team_id: Schema.String,
          project: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountTeamProjectDisassociateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdTeamTeamIdProjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, team_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountTeamProjectListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdUserUserIdProjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, user_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountUserProjectsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccountIdUserUserIdTeams: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, user_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountUserTeamsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountAccountIdUsersSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'Maximum number of results to return' }),
          order_by: Schema.optionalKey(
            Schema.Literals([
              'user_email:asc',
              'user_email:desc',
              'user_id:asc',
              'user_id:desc',
              'real_name:asc',
              'real_name:desc',
            ]).annotate({
              description: 'Sorting criteria; desc is descending order and asc ascending',
            }),
          ),
          query: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({
              description: 'Very simple filtering is used; a single word is recommended',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountUsersSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountAccountIdMysqlQueryOptimize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          do_not_store: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Do not store details' }),
          flags: Schema.Array(Schema.String).annotate({ description: 'Optimization flags' }),
          mysql_version: Schema.Literals([
            '5.0',
            '5.1',
            '5.5',
            '5.6',
            '5.7',
            '8.0',
            '8.1',
            '8.2',
            '8.3',
            '8.4',
          ]).annotate({ description: 'An enumeration.' }),
          query: Schema.String.annotate({ description: 'Query' }),
          schema_metadata: Schema.optionalKey(
            Schema.String.annotate({ description: 'Schema metadata' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MySQLAccountQueryOptimizeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountAccountIdPgQueryOptimize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          do_not_store: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Do not store details' }),
          flags: Schema.Array(Schema.String).annotate({ description: 'Optimization flags' }),
          pg_version: Schema.Literals([
            '18',
            '17',
            '16',
            '15',
            '14',
            '13',
            '12',
            '11',
            '10',
            '9',
            '8',
            '7',
          ]).annotate({ description: 'An enumeration.' }),
          query: Schema.String.annotate({ description: 'Query' }),
          schema_metadata: Schema.optionalKey(
            Schema.String.annotate({ description: 'Schema metadata' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PGAccountQueryOptimizeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
