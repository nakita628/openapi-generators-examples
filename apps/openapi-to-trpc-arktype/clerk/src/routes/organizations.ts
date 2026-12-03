import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CommerceCreditBalanceResponseSchema,
  CommerceCreditLedgerResponseSchema,
  CommerceSubscriptionSchema,
  DeletedObjectSchema,
  OrganizationDomainSchema,
  OrganizationDomainsSchema,
  OrganizationInvitationSchema,
  OrganizationInvitationsSchema,
  OrganizationMembershipSchema,
  OrganizationMembershipsSchema,
  OrganizationSchema,
  OrganizationWithLogoSchema,
  OrganizationsSchema,
  ReassignmentMappingsSchema,
} from '../components'

const t = initTRPC.create()

export const organizationsRouter = t.router({
  getOrganizations: t.procedure
    .input(
      type({
        'include_members_count?': 'boolean',
        'include_missing_member_with_elevated_permissions?': 'boolean',
        'query?': 'string',
        'user_id?': 'string[]',
        'organization_id?': 'string[]',
        'order_by?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(OrganizationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizations: t.procedure
    .input(
      type({
        name: type('string').describe(
          'The name of the new organization.\nMay not contain URLs or HTML.\nMax length: 256',
        ),
        'created_by?': type('string | null').describe(
          'The ID of the User who will become the administrator for the new organization',
        ),
        'private_metadata?': type('unknown | null').describe(
          'Metadata saved on the organization, accessible only from the Backend API',
        ),
        'public_metadata?': type('unknown | null').describe(
          'Metadata saved on the organization, read-only from the Frontend API and fully accessible (read/write) from the Backend API',
        ),
        'slug?': type('string | null').describe(
          'A slug for the new organization.\nCan contain only lowercase alphanumeric characters and the dash "-".\nMust be unique for the instance.\nThis field should only be included when slugs are enabled in the organization settings, refer to our [documentation](https://clerk.com/docs/guides/organizations/overview#organization-slugs).',
        ),
        'max_allowed_memberships?': type('number.integer >= 0 | null').describe(
          'The maximum number of memberships allowed for this organization',
        ),
        'created_at?': type('string | null').describe(
          'A custom date/time denoting _when_ the organization was created, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
        ),
        'role_set_key?': type('string | null').describe(
          'The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) to assign to this organization.',
        ),
      }),
    )
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationId: t.procedure
    .input(
      type({
        organization_id: 'string',
        'include_members_count?': 'boolean',
        'include_missing_member_with_elevated_permissions?': 'boolean',
      }),
    )
    .output(OrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationId: t.procedure
    .input(type({ organization_id: 'string' }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationsOrganizationId: t.procedure
    .input(
      type({
        organization_id: 'string',
        'public_metadata?': type('unknown | null').describe(
          'Metadata saved on the organization, that is visible to both your frontend and backend.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/organizations/{organization_id}`. Use `PATCH /v1/organizations/{organization_id}/metadata` to merge updates into existing metadata, or `PUT /v1/organizations/{organization_id}/metadata` to replace a metadata field entirely.',
        ),
        'private_metadata?': type('unknown | null').describe(
          'Metadata saved on the organization that is only visible to your backend.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/organizations/{organization_id}`. Use `PATCH /v1/organizations/{organization_id}/metadata` to merge updates into existing metadata, or `PUT /v1/organizations/{organization_id}/metadata` to replace a metadata field entirely.',
        ),
        'name?': type('string | null').describe(
          'The new name of the organization.\nMay not contain URLs or HTML.\nMax length: 256',
        ),
        'slug?': type('string | null').describe(
          'The new slug of the organization, which needs to be unique in the instance',
        ),
        'max_allowed_memberships?': type('number.integer >= 0 | null').describe(
          'The maximum number of memberships allowed for this organization',
        ),
        'admin_delete_enabled?': type('boolean | null').describe(
          'If true, an admin can delete this organization with the Frontend API.',
        ),
        'self_serve_sso_enabled?': type('boolean | null').describe(
          'Whether this organization can configure self-serve enterprise SSO.',
        ),
        'self_serve_directory_sync_enabled?': type('boolean | null').describe(
          'Whether this organization can configure self-serve Directory Sync (SCIM).',
        ),
        'created_at?': type('string | null').describe(
          'A custom date/time denoting _when_ the organization was created, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
        ),
        'role_set_key?': type('string | null').describe(
          'The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) to assign to this organization.',
        ),
        'reassignment_mappings?': type(ReassignmentMappingsSchema)
          .or('null')
          .describe(
            "Maps role keys in the organization's current role set to role keys in the new role set. Only applies when `role_set_key` changes the role set.\nEvery role that a member holds and that the new role set does not include must be mapped, otherwise the request fails with a 422.\nMapping a role that both role sets include moves its members to the destination role.\nMemberships are reassigned asynchronously after the response.",
          ),
      }),
    )
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationIdMetadata: t.procedure
    .input(
      type({
        organization_id: 'string',
        'public_metadata?': type('unknown').describe(
          'Metadata saved on the organization, that is visible to both your frontend and backend.\nThe existing value will be replaced entirely with the new object.',
        ),
        'private_metadata?': type('unknown').describe(
          'Metadata saved on the organization that is only visible to your backend.\nThe existing value will be replaced entirely with the new object.',
        ),
      }),
    )
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationsOrganizationIdMetadata: t.procedure
    .input(
      type({
        organization_id: 'string',
        'public_metadata?': type('unknown').describe(
          'Metadata saved on the organization, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
        ),
        'private_metadata?': type('unknown').describe(
          'Metadata saved on the organization that is only visible to your backend.\nThe new object will be merged with the existing value.',
        ),
      }),
    )
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationIdLogo: t.procedure
    .input(type({ organization_id: 'string' }))
    .output(OrganizationWithLogoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationIdLogo: t.procedure
    .input(type({ organization_id: 'string' }))
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdBillingSubscription: t.procedure
    .input(type({ organization_id: 'string' }))
    .output(CommerceSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdBillingCredits: t.procedure
    .input(type({ organization_id: 'string' }))
    .output(CommerceCreditBalanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdBillingCredits: t.procedure
    .input(
      type({
        organization_id: 'string',
        amount: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The credit amount in cents. Must be greater than zero.'),
        action: type("'increase' | 'decrease'").describe(
          'Whether to increase or decrease the credit balance.',
        ),
        'currency?': type('string').describe(
          'The currency code (e.g. "USD"). Defaults to USD if not provided.',
        ),
        idempotency_key: type('string').describe(
          'A unique key to ensure the adjustment is applied only once. Repeated requests with the same key return the original ledger entry.',
        ),
        'note?': type('string').describe('An optional note to attach to the ledger entry.'),
      }),
    )
    .output(CommerceCreditLedgerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdInvitations: t.procedure
    .input(
      type({
        organization_id: 'string',
        'status?': "'pending' | 'accepted' | 'revoked' | 'expired'",
        'email_address?': 'string',
        'order_by?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(OrganizationInvitationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdInvitations: t.procedure
    .input(
      type({
        organization_id: 'string',
        email_address: type('string').describe(
          'The email address of the new member that is going to be invited to the organization',
        ),
        'inviter_user_id?': type('string | null').describe(
          'The ID of the user that invites the new member to the organization.\nMust be an administrator in the organization.',
        ),
        role: type('string').describe('The role of the new member in the organization'),
        'public_metadata?': type('unknown | null').describe(
          'Metadata saved on the organization invitation, read-only from the Frontend API and fully accessible (read/write) from the Backend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
        ),
        'private_metadata?': type('unknown | null').describe(
          'Metadata saved on the organization invitation, fully accessible (read/write) from the Backend API but not visible from the Frontend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
        ),
        'redirect_url?': type('string | null').describe(
          'Optional URL that the invitee will be redirected to once they accept the invitation by clicking the join link in the invitation email.',
        ),
        'expires_in_days?': type('number.integer >= 1 & number.integer <= 365 | null').describe(
          'The number of days the invitation will be valid for. By default, the invitation has a 30 days expire.',
        ),
        'notify?': type('boolean | null').describe(
          'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
        ),
      }),
    )
    .output(OrganizationInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdInvitationsBulk: t.procedure
    .input(
      type({
        organization_id: 'string',
        body: type(
          type(
            type({
              email_address: type('string').describe(
                'The email address of the new member that is going to be invited to the organization',
              ),
              'inviter_user_id?': type('string | null').describe(
                'The ID of the user that invites the new member to the organization.\nMust be an administrator in the organization.',
              ),
              role: type('string').describe('The role of the new member in the organization'),
              'public_metadata?': type('unknown | null').describe(
                'Metadata saved on the organization invitation, read-only from the Frontend API and fully accessible (read/write) from the Backend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
              ),
              'private_metadata?': type('unknown | null').describe(
                'Metadata saved on the organization invitation, fully accessible (read/write) from the Backend API but not visible from the Frontend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
              ),
              'redirect_url?': type('string | null').describe(
                'Optional URL that the invitee will be redirected to once they accept the invitation by clicking the join link in the invitation email.',
              ),
              'expires_in_days?': type(
                'number.integer >= 1 & number.integer <= 365 | null',
              ).describe(
                'The number of days the invitation will be valid for. By default, the invitation has a 30 days expire.',
              ),
              'notify?': type('boolean | null').describe(
                'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
              ),
            }),
          ).array(),
        ).and(type('1 <= unknown[] <= 10')),
      }),
    )
    .output(OrganizationInvitationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdInvitationsPending: t.procedure
    .input(
      type({
        organization_id: 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(OrganizationInvitationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdInvitationsInvitationId: t.procedure
    .input(type({ organization_id: 'string', invitation_id: 'string' }))
    .output(OrganizationInvitationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdInvitationsInvitationIdRevoke: t.procedure
    .input(
      type({
        organization_id: 'string',
        invitation_id: 'string',
        'requesting_user_id?': type('string | null').describe(
          'The ID of the user that revokes the invitation.\nMust be an administrator in the organization.',
        ),
      }),
    )
    .output(OrganizationInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdMemberships: t.procedure
    .input(
      type({
        organization_id: 'string',
        'order_by?': 'string',
        'user_id?': 'string[]',
        'email_address?': 'string[]',
        'phone_number?': 'string[]',
        'username?': 'string[]',
        'web3_wallet?': 'string[]',
        'role?': 'string[]',
        'query?': 'string',
        'email_address_query?': 'string',
        'phone_number_query?': 'string',
        'username_query?': 'string',
        'name_query?': 'string',
        'last_active_at_before?': 'number.integer',
        'last_active_at_after?': 'number.integer',
        'created_at_before?': 'number.integer',
        'created_at_after?': 'number.integer',
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(OrganizationMembershipsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdMemberships: t.procedure
    .input(
      type({
        organization_id: 'string',
        user_id: type('string').describe(
          'The ID of the user that will be added as a member in the organization.\nThe user needs to exist in the same instance as the organization and must not be a member of the given organization already.',
        ),
        role: type('string').describe(
          'The role that the new member will have in the organization.',
        ),
        'public_metadata?': type('unknown | null').describe(
          'Metadata saved on the organization membership, that is visible to both your frontend and backend.',
        ),
        'private_metadata?': type('unknown | null').describe(
          'Metadata saved on the organization membership that is only visible to your backend.',
        ),
      }),
    )
    .output(OrganizationMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationIdMembershipsUserId: t.procedure
    .input(type({ organization_id: 'string', user_id: 'string' }))
    .output(OrganizationMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationsOrganizationIdMembershipsUserId: t.procedure
    .input(
      type({
        organization_id: 'string',
        user_id: 'string',
        role: type('string').describe('The new role of the given membership.'),
      }),
    )
    .output(OrganizationMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationsOrganizationIdMembershipsUserIdMetadata: t.procedure
    .input(
      type({
        organization_id: 'string',
        user_id: 'string',
        'public_metadata?': type('unknown').describe(
          'Metadata saved on the organization membership, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
        ),
        'private_metadata?': type('unknown').describe(
          'Metadata saved on the organization membership that is only visible to your backend.\nThe new object will be merged with the existing value.',
        ),
      }),
    )
    .output(OrganizationMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdDomains: t.procedure
    .input(
      type({
        organization_id: 'string',
        'verified?': 'string',
        'enrollment_mode?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(OrganizationDomainsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdDomains: t.procedure
    .input(
      type({
        organization_id: 'string',
        'name?': type('string').describe('The name of the new domain'),
        'enrollment_mode?': type('string').describe(
          'The enrollment_mode for the new domain. This can be `automatic_invitation`, `automatic_suggestion`, `manual_invitation` or `enterprise_sso`',
        ),
        'verified?': type('boolean | null').describe(
          "The status of domain's verification. Defaults to true",
        ),
      }),
    )
    .output(OrganizationDomainSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationIdDomainsDomainId: t.procedure
    .input(type({ organization_id: 'string', domain_id: 'string' }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationsOrganizationIdDomainsDomainId: t.procedure
    .input(
      type({
        organization_id: 'string',
        domain_id: 'string',
        'enrollment_mode?': type('string | null').describe(
          'The enrollment_mode for the new domain. This can be `automatic_invitation`, `automatic_suggestion`, `manual_invitation` or `enterprise_sso`',
        ),
        'verified?': type('boolean | null').describe("The status of the domain's verification"),
      }),
    )
    .output(OrganizationDomainSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdDomainsDomainIdVerifyOwnership: t.procedure
    .input(type({ organization_id: 'string', domain_id: 'string' }))
    .output(OrganizationDomainSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
