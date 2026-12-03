import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AdjustCreditBalanceRequestSchema, ReassignmentMappingsSchema } from '../components'

export const organizationsHandler = new Hono()
  .get(
    '/organizations',
    sValidator(
      'query',
      type({
        'include_members_count?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_missing_member_with_elevated_permissions?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'query?': 'string',
        'user_id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'organization_id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'order_by?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator(
      'query',
      type({
        'include_members_count?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_missing_member_with_elevated_permissions?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id',
    sValidator('param', type({ organization_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organization_id',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator(
      'json',
      type({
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
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id/metadata',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator(
      'json',
      type({
        'public_metadata?': type('unknown').describe(
          'Metadata saved on the organization, that is visible to both your frontend and backend.\nThe existing value will be replaced entirely with the new object.',
        ),
        'private_metadata?': type('unknown').describe(
          'Metadata saved on the organization that is only visible to your backend.\nThe existing value will be replaced entirely with the new object.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organization_id/metadata',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator(
      'json',
      type({
        'public_metadata?': type('unknown').describe(
          'Metadata saved on the organization, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
        ),
        'private_metadata?': type('unknown').describe(
          'Metadata saved on the organization that is only visible to your backend.\nThe new object will be merged with the existing value.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id/logo',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator(
      'form',
      type({
        'uploader_user_id?': type('string').describe(
          'The ID of the user that will be credited with the image upload.',
        ),
        file: 'File',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id/logo',
    sValidator('param', type({ organization_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id/billing/subscription',
    sValidator('param', type({ organization_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id/billing/credits',
    sValidator('param', type({ organization_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id/billing/credits',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator('json', AdjustCreditBalanceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id/invitations',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator(
      'query',
      type({
        'status?': "'pending' | 'accepted' | 'revoked' | 'expired'",
        'email_address?': 'string',
        'order_by?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id/invitations',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator(
      'json',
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
        'expires_in_days?': type('number.integer >= 1 & number.integer <= 365 | null').describe(
          'The number of days the invitation will be valid for. By default, the invitation has a 30 days expire.',
        ),
        'notify?': type('boolean | null').describe(
          'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id/invitations/bulk',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator(
      'json',
      type(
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
            'expires_in_days?': type('number.integer >= 1 & number.integer <= 365 | null').describe(
              'The number of days the invitation will be valid for. By default, the invitation has a 30 days expire.',
            ),
            'notify?': type('boolean | null').describe(
              'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
            ),
          }),
        ).array(),
      ).and(type('1 <= unknown[] <= 10')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id/invitations/pending',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id/invitations/:invitation_id',
    sValidator('param', type({ organization_id: 'string', invitation_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id/invitations/:invitation_id/revoke',
    sValidator('param', type({ organization_id: 'string', invitation_id: 'string' })),
    sValidator(
      'json',
      type({
        'requesting_user_id?': type('string | null').describe(
          'The ID of the user that revokes the invitation.\nMust be an administrator in the organization.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id/memberships',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator(
      'query',
      type({
        'order_by?': 'string',
        'user_id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'email_address?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'phone_number?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'username?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'web3_wallet?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'role?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'query?': 'string',
        'email_address_query?': 'string',
        'phone_number_query?': 'string',
        'username_query?': 'string',
        'name_query?': 'string',
        'last_active_at_before?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'last_active_at_after?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created_at_before?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created_at_after?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id/memberships',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id/memberships/:user_id',
    sValidator('param', type({ organization_id: 'string', user_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organization_id/memberships/:user_id',
    sValidator('param', type({ organization_id: 'string', user_id: 'string' })),
    sValidator(
      'json',
      type({ role: type('string').describe('The new role of the given membership.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organization_id/memberships/:user_id/metadata',
    sValidator('param', type({ organization_id: 'string', user_id: 'string' })),
    sValidator(
      'json',
      type({
        'public_metadata?': type('unknown').describe(
          'Metadata saved on the organization membership, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
        ),
        'private_metadata?': type('unknown').describe(
          'Metadata saved on the organization membership that is only visible to your backend.\nThe new object will be merged with the existing value.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id/domains',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator(
      'query',
      type({
        'verified?': 'string',
        'enrollment_mode?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id/domains',
    sValidator('param', type({ organization_id: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('The name of the new domain'),
        'enrollment_mode?': type('string').describe(
          'The enrollment_mode for the new domain. This can be `automatic_invitation`, `automatic_suggestion`, `manual_invitation` or `enterprise_sso`',
        ),
        'verified?': type('boolean | null').describe(
          "The status of domain's verification. Defaults to true",
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id/domains/:domain_id',
    sValidator('param', type({ organization_id: 'string', domain_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organization_id/domains/:domain_id',
    sValidator('param', type({ organization_id: 'string', domain_id: 'string' })),
    sValidator(
      'json',
      type({
        'enrollment_mode?': type('string | null').describe(
          'The enrollment_mode for the new domain. This can be `automatic_invitation`, `automatic_suggestion`, `manual_invitation` or `enterprise_sso`',
        ),
        'verified?': type('boolean | null').describe("The status of the domain's verification"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id/domains/:domain_id/verify_ownership',
    sValidator('param', type({ organization_id: 'string', domain_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
