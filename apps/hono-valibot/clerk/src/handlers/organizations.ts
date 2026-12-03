import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AdjustCreditBalanceRequestSchema, ReassignmentMappingsSchema } from '../components'

export const organizationsHandler = new Hono()
  .get(
    '/organizations',
    sValidator(
      'query',
      v.object({
        include_members_count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_missing_member_with_elevated_permissions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        query: v.optional(v.string()),
        user_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        organization_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        order_by: v.optional(v.string(), '-created_at'),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations',
    sValidator(
      'json',
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the new organization.\nMay not contain URLs or HTML.\nMax length: 256',
          ),
        ),
        created_by: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The ID of the User who will become the administrator for the new organization',
            ),
          ),
        ),
        private_metadata: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.description(
              'Metadata saved on the organization, accessible only from the Backend API',
            ),
          ),
        ),
        public_metadata: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.description(
              'Metadata saved on the organization, read-only from the Frontend API and fully accessible (read/write) from the Backend API',
            ),
          ),
        ),
        slug: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'A slug for the new organization.\nCan contain only lowercase alphanumeric characters and the dash "-".\nMust be unique for the instance.\nThis field should only be included when slugs are enabled in the organization settings, refer to our [documentation](https://clerk.com/docs/guides/organizations/overview#organization-slugs).',
            ),
          ),
        ),
        max_allowed_memberships: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
            v.description('The maximum number of memberships allowed for this organization'),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'A custom date/time denoting _when_ the organization was created, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
            ),
          ),
        ),
        role_set_key: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) to assign to this organization.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          include_members_count: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          include_missing_member_with_elevated_permissions: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id',
    sValidator('param', v.object({ organization_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organization_id',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.strictObject({
          public_metadata: v.pipe(
            v.nullable(v.any()),
            v.description(
              'Metadata saved on the organization, that is visible to both your frontend and backend.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/organizations/{organization_id}`. Use `PATCH /v1/organizations/{organization_id}/metadata` to merge updates into existing metadata, or `PUT /v1/organizations/{organization_id}/metadata` to replace a metadata field entirely.',
            ),
            v.metadata({ deprecated: true }),
          ),
          private_metadata: v.pipe(
            v.nullable(v.any()),
            v.description(
              'Metadata saved on the organization that is only visible to your backend.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/organizations/{organization_id}`. Use `PATCH /v1/organizations/{organization_id}/metadata` to merge updates into existing metadata, or `PUT /v1/organizations/{organization_id}/metadata` to replace a metadata field entirely.',
            ),
            v.metadata({ deprecated: true }),
          ),
          name: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The new name of the organization.\nMay not contain URLs or HTML.\nMax length: 256',
            ),
          ),
          slug: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The new slug of the organization, which needs to be unique in the instance',
            ),
          ),
          max_allowed_memberships: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
            v.description('The maximum number of memberships allowed for this organization'),
          ),
          admin_delete_enabled: v.pipe(
            v.nullable(v.boolean()),
            v.description('If true, an admin can delete this organization with the Frontend API.'),
          ),
          self_serve_sso_enabled: v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether this organization can configure self-serve enterprise SSO.'),
          ),
          self_serve_directory_sync_enabled: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether this organization can configure self-serve Directory Sync (SCIM).',
            ),
          ),
          created_at: v.pipe(
            v.nullable(v.string()),
            v.description(
              'A custom date/time denoting _when_ the organization was created, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
            ),
          ),
          role_set_key: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) to assign to this organization.',
            ),
          ),
          reassignment_mappings: v.pipe(
            v.nullable(ReassignmentMappingsSchema),
            v.description(
              "Maps role keys in the organization's current role set to role keys in the new role set. Only applies when `role_set_key` changes the role set.\nEvery role that a member holds and that the new role set does not include must be mapped, otherwise the request fails with a 422.\nMapping a role that both role sets include moves its members to the destination role.\nMemberships are reassigned asynchronously after the response.",
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id/metadata',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.strictObject({
          public_metadata: v.pipe(
            v.any(),
            v.description(
              'Metadata saved on the organization, that is visible to both your frontend and backend.\nThe existing value will be replaced entirely with the new object.',
            ),
          ),
          private_metadata: v.pipe(
            v.any(),
            v.description(
              'Metadata saved on the organization that is only visible to your backend.\nThe existing value will be replaced entirely with the new object.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organization_id/metadata',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.strictObject({
          public_metadata: v.pipe(
            v.any(),
            v.description(
              'Metadata saved on the organization, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
            ),
          ),
          private_metadata: v.pipe(
            v.any(),
            v.description(
              'Metadata saved on the organization that is only visible to your backend.\nThe new object will be merged with the existing value.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id/logo',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator(
      'form',
      v.object({
        uploader_user_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the user that will be credited with the image upload.'),
          ),
        ),
        file: v.file(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id/logo',
    sValidator('param', v.object({ organization_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id/billing/subscription',
    sValidator('param', v.object({ organization_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id/billing/credits',
    sValidator('param', v.object({ organization_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id/billing/credits',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator('json', AdjustCreditBalanceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id/invitations',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator(
      'query',
      v.object({
        status: v.optional(v.picklist(['pending', 'accepted', 'revoked', 'expired'])),
        email_address: v.optional(v.string()),
        order_by: v.optional(v.string(), '-created_at'),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id/invitations',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator(
      'json',
      v.object({
        email_address: v.pipe(
          v.string(),
          v.description(
            'The email address of the new member that is going to be invited to the organization',
          ),
        ),
        inviter_user_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The ID of the user that invites the new member to the organization.\nMust be an administrator in the organization.',
            ),
          ),
        ),
        role: v.pipe(v.string(), v.description('The role of the new member in the organization')),
        public_metadata: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.description(
              'Metadata saved on the organization invitation, read-only from the Frontend API and fully accessible (read/write) from the Backend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
            ),
          ),
        ),
        private_metadata: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.description(
              'Metadata saved on the organization invitation, fully accessible (read/write) from the Backend API but not visible from the Frontend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
            ),
          ),
        ),
        redirect_url: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional URL that the invitee will be redirected to once they accept the invitation by clicking the join link in the invitation email.',
            ),
          ),
        ),
        expires_in_days: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(365))),
            v.description(
              'The number of days the invitation will be valid for. By default, the invitation has a 30 days expire.',
            ),
          ),
        ),
        notify: v.pipe(
          v.optional(v.nullable(v.boolean()), true),
          v.description(
            'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id/invitations/bulk',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.array(
          v.object({
            email_address: v.pipe(
              v.string(),
              v.description(
                'The email address of the new member that is going to be invited to the organization',
              ),
            ),
            inviter_user_id: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The ID of the user that invites the new member to the organization.\nMust be an administrator in the organization.',
                ),
              ),
            ),
            role: v.pipe(
              v.string(),
              v.description('The role of the new member in the organization'),
            ),
            public_metadata: v.optional(
              v.pipe(
                v.nullable(v.any()),
                v.description(
                  'Metadata saved on the organization invitation, read-only from the Frontend API and fully accessible (read/write) from the Backend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
                ),
              ),
            ),
            private_metadata: v.optional(
              v.pipe(
                v.nullable(v.any()),
                v.description(
                  'Metadata saved on the organization invitation, fully accessible (read/write) from the Backend API but not visible from the Frontend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
                ),
              ),
            ),
            redirect_url: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description(
                  'Optional URL that the invitee will be redirected to once they accept the invitation by clicking the join link in the invitation email.',
                ),
              ),
            ),
            expires_in_days: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(365))),
                v.description(
                  'The number of days the invitation will be valid for. By default, the invitation has a 30 days expire.',
                ),
              ),
            ),
            notify: v.pipe(
              v.optional(v.nullable(v.boolean()), true),
              v.description(
                'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
              ),
            ),
          }),
        ),
        v.minLength(1),
        v.maxLength(10),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id/invitations/pending',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id/invitations/:invitation_id',
    sValidator('param', v.object({ organization_id: v.string(), invitation_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id/invitations/:invitation_id/revoke',
    sValidator('param', v.object({ organization_id: v.string(), invitation_id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          requesting_user_id: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The ID of the user that revokes the invitation.\nMust be an administrator in the organization.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id/memberships',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator(
      'query',
      v.object({
        order_by: v.optional(v.string()),
        user_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        email_address: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        phone_number: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        username: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        web3_wallet: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        role: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        query: v.optional(v.string()),
        email_address_query: v.optional(v.string()),
        phone_number_query: v.optional(v.string()),
        username_query: v.optional(v.string()),
        name_query: v.optional(v.string()),
        last_active_at_before: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        last_active_at_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        created_at_before: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        created_at_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id/memberships',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator(
      'json',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.description(
            'The ID of the user that will be added as a member in the organization.\nThe user needs to exist in the same instance as the organization and must not be a member of the given organization already.',
          ),
        ),
        role: v.pipe(
          v.string(),
          v.description('The role that the new member will have in the organization.'),
        ),
        public_metadata: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.description(
              'Metadata saved on the organization membership, that is visible to both your frontend and backend.',
            ),
          ),
        ),
        private_metadata: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.description(
              'Metadata saved on the organization membership that is only visible to your backend.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id/memberships/:user_id',
    sValidator('param', v.object({ organization_id: v.string(), user_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organization_id/memberships/:user_id',
    sValidator('param', v.object({ organization_id: v.string(), user_id: v.string() })),
    sValidator(
      'json',
      v.object({
        role: v.pipe(v.string(), v.description('The new role of the given membership.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organization_id/memberships/:user_id/metadata',
    sValidator('param', v.object({ organization_id: v.string(), user_id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.strictObject({
          public_metadata: v.pipe(
            v.any(),
            v.description(
              'Metadata saved on the organization membership, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
            ),
          ),
          private_metadata: v.pipe(
            v.any(),
            v.description(
              'Metadata saved on the organization membership that is only visible to your backend.\nThe new object will be merged with the existing value.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id/domains',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator(
      'query',
      v.object({
        verified: v.optional(v.string()),
        enrollment_mode: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id/domains',
    sValidator('param', v.object({ organization_id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.strictObject({
          name: v.pipe(v.string(), v.description('The name of the new domain')),
          enrollment_mode: v.pipe(
            v.string(),
            v.description(
              'The enrollment_mode for the new domain. This can be `automatic_invitation`, `automatic_suggestion`, `manual_invitation` or `enterprise_sso`',
            ),
          ),
          verified: v.pipe(
            v.nullable(v.boolean()),
            v.description("The status of domain's verification. Defaults to true"),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id/domains/:domain_id',
    sValidator('param', v.object({ organization_id: v.string(), domain_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organization_id/domains/:domain_id',
    sValidator('param', v.object({ organization_id: v.string(), domain_id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          enrollment_mode: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The enrollment_mode for the new domain. This can be `automatic_invitation`, `automatic_suggestion`, `manual_invitation` or `enterprise_sso`',
            ),
          ),
          verified: v.pipe(
            v.nullable(v.boolean()),
            v.description("The status of the domain's verification"),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id/domains/:domain_id/verify_ownership',
    sValidator('param', v.object({ organization_id: v.string(), domain_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
