import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AdjustCreditBalanceRequestSchema, ReassignmentMappingsSchema } from '../components'

export const organizationsHandler = new Hono()
  .get(
    '/organizations',
    sValidator(
      'query',
      z.object({
        include_members_count: z.stringbool().exactOptional(),
        include_missing_member_with_elevated_permissions: z.stringbool().exactOptional(),
        query: z.string().exactOptional(),
        user_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        organization_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        order_by: z.string().default('-created_at').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations',
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({
            description:
              'The name of the new organization.\nMay not contain URLs or HTML.\nMax length: 256',
          }),
        created_by: z
          .string()
          .nullable()
          .meta({
            description:
              'The ID of the User who will become the administrator for the new organization',
          })
          .exactOptional(),
        private_metadata: z
          .any()
          .nullable()
          .meta({
            description: 'Metadata saved on the organization, accessible only from the Backend API',
          })
          .exactOptional(),
        public_metadata: z
          .any()
          .nullable()
          .meta({
            description:
              'Metadata saved on the organization, read-only from the Frontend API and fully accessible (read/write) from the Backend API',
          })
          .exactOptional(),
        slug: z
          .string()
          .nullable()
          .meta({
            description:
              'A slug for the new organization.\nCan contain only lowercase alphanumeric characters and the dash "-".\nMust be unique for the instance.\nThis field should only be included when slugs are enabled in the organization settings, refer to our [documentation](https://clerk.com/docs/guides/organizations/overview#organization-slugs).',
          })
          .exactOptional(),
        max_allowed_memberships: z
          .int()
          .min(0)
          .nullable()
          .meta({ description: 'The maximum number of memberships allowed for this organization' })
          .exactOptional(),
        created_at: z
          .string()
          .nullable()
          .meta({
            description:
              'A custom date/time denoting _when_ the organization was created, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
          })
          .exactOptional(),
        role_set_key: z
          .string()
          .nullable()
          .meta({
            description:
              'The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) to assign to this organization.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator(
      'query',
      z.object({
        include_members_count: z.stringbool().exactOptional(),
        include_missing_member_with_elevated_permissions: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id',
    sValidator('param', z.object({ organization_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organization_id',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator(
      'json',
      z.strictObject({
        public_metadata: z
          .any()
          .nullable()
          .meta({
            description:
              'Metadata saved on the organization, that is visible to both your frontend and backend.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/organizations/{organization_id}`. Use `PATCH /v1/organizations/{organization_id}/metadata` to merge updates into existing metadata, or `PUT /v1/organizations/{organization_id}/metadata` to replace a metadata field entirely.',
            deprecated: true,
          })
          .exactOptional(),
        private_metadata: z
          .any()
          .nullable()
          .meta({
            description:
              'Metadata saved on the organization that is only visible to your backend.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/organizations/{organization_id}`. Use `PATCH /v1/organizations/{organization_id}/metadata` to merge updates into existing metadata, or `PUT /v1/organizations/{organization_id}/metadata` to replace a metadata field entirely.',
            deprecated: true,
          })
          .exactOptional(),
        name: z
          .string()
          .nullable()
          .meta({
            description:
              'The new name of the organization.\nMay not contain URLs or HTML.\nMax length: 256',
          })
          .exactOptional(),
        slug: z
          .string()
          .nullable()
          .meta({
            description:
              'The new slug of the organization, which needs to be unique in the instance',
          })
          .exactOptional(),
        max_allowed_memberships: z
          .int()
          .min(0)
          .nullable()
          .meta({ description: 'The maximum number of memberships allowed for this organization' })
          .exactOptional(),
        admin_delete_enabled: z
          .boolean()
          .nullable()
          .meta({
            description: 'If true, an admin can delete this organization with the Frontend API.',
          })
          .exactOptional(),
        self_serve_sso_enabled: z
          .boolean()
          .nullable()
          .meta({
            description: 'Whether this organization can configure self-serve enterprise SSO.',
          })
          .exactOptional(),
        self_serve_directory_sync_enabled: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether this organization can configure self-serve Directory Sync (SCIM).',
          })
          .exactOptional(),
        created_at: z
          .string()
          .nullable()
          .meta({
            description:
              'A custom date/time denoting _when_ the organization was created, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
          })
          .exactOptional(),
        role_set_key: z
          .string()
          .nullable()
          .meta({
            description:
              'The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) to assign to this organization.',
          })
          .exactOptional(),
        reassignment_mappings: ReassignmentMappingsSchema.nullable()
          .meta({
            description:
              "Maps role keys in the organization's current role set to role keys in the new role set. Only applies when `role_set_key` changes the role set.\nEvery role that a member holds and that the new role set does not include must be mapped, otherwise the request fails with a 422.\nMapping a role that both role sets include moves its members to the destination role.\nMemberships are reassigned asynchronously after the response.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id/metadata',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator(
      'json',
      z.strictObject({
        public_metadata: z
          .any()
          .meta({
            description:
              'Metadata saved on the organization, that is visible to both your frontend and backend.\nThe existing value will be replaced entirely with the new object.',
          })
          .exactOptional(),
        private_metadata: z
          .any()
          .meta({
            description:
              'Metadata saved on the organization that is only visible to your backend.\nThe existing value will be replaced entirely with the new object.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organization_id/metadata',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator(
      'json',
      z.strictObject({
        public_metadata: z
          .any()
          .meta({
            description:
              'Metadata saved on the organization, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
          })
          .exactOptional(),
        private_metadata: z
          .any()
          .meta({
            description:
              'Metadata saved on the organization that is only visible to your backend.\nThe new object will be merged with the existing value.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id/logo',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator(
      'form',
      z.object({
        uploader_user_id: z
          .string()
          .meta({ description: 'The ID of the user that will be credited with the image upload.' })
          .exactOptional(),
        file: z.file(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id/logo',
    sValidator('param', z.object({ organization_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id/billing/subscription',
    sValidator('param', z.object({ organization_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id/billing/credits',
    sValidator('param', z.object({ organization_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id/billing/credits',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator('json', AdjustCreditBalanceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id/invitations',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator(
      'query',
      z.object({
        status: z.enum(['pending', 'accepted', 'revoked', 'expired']).exactOptional(),
        email_address: z.string().exactOptional(),
        order_by: z.string().default('-created_at').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id/invitations',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator(
      'json',
      z.object({
        email_address: z
          .string()
          .meta({
            description:
              'The email address of the new member that is going to be invited to the organization',
          }),
        inviter_user_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The ID of the user that invites the new member to the organization.\nMust be an administrator in the organization.',
          })
          .exactOptional(),
        role: z.string().meta({ description: 'The role of the new member in the organization' }),
        public_metadata: z
          .any()
          .nullable()
          .meta({
            description:
              'Metadata saved on the organization invitation, read-only from the Frontend API and fully accessible (read/write) from the Backend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
          })
          .exactOptional(),
        private_metadata: z
          .any()
          .nullable()
          .meta({
            description:
              'Metadata saved on the organization invitation, fully accessible (read/write) from the Backend API but not visible from the Frontend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
          })
          .exactOptional(),
        redirect_url: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional URL that the invitee will be redirected to once they accept the invitation by clicking the join link in the invitation email.',
          })
          .exactOptional(),
        expires_in_days: z
          .int()
          .min(1)
          .max(365)
          .nullable()
          .meta({
            description:
              'The number of days the invitation will be valid for. By default, the invitation has a 30 days expire.',
          })
          .exactOptional(),
        notify: z
          .boolean()
          .nullable()
          .default(true)
          .meta({
            description:
              'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id/invitations/bulk',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator(
      'json',
      z
        .array(
          z.object({
            email_address: z
              .string()
              .meta({
                description:
                  'The email address of the new member that is going to be invited to the organization',
              }),
            inviter_user_id: z
              .string()
              .nullable()
              .meta({
                description:
                  'The ID of the user that invites the new member to the organization.\nMust be an administrator in the organization.',
              })
              .exactOptional(),
            role: z
              .string()
              .meta({ description: 'The role of the new member in the organization' }),
            public_metadata: z
              .any()
              .nullable()
              .meta({
                description:
                  'Metadata saved on the organization invitation, read-only from the Frontend API and fully accessible (read/write) from the Backend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
              })
              .exactOptional(),
            private_metadata: z
              .any()
              .nullable()
              .meta({
                description:
                  'Metadata saved on the organization invitation, fully accessible (read/write) from the Backend API but not visible from the Frontend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
              })
              .exactOptional(),
            redirect_url: z
              .string()
              .nullable()
              .meta({
                description:
                  'Optional URL that the invitee will be redirected to once they accept the invitation by clicking the join link in the invitation email.',
              })
              .exactOptional(),
            expires_in_days: z
              .int()
              .min(1)
              .max(365)
              .nullable()
              .meta({
                description:
                  'The number of days the invitation will be valid for. By default, the invitation has a 30 days expire.',
              })
              .exactOptional(),
            notify: z
              .boolean()
              .nullable()
              .default(true)
              .meta({
                description:
                  'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
              })
              .exactOptional(),
          }),
        )
        .min(1)
        .max(10),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id/invitations/pending',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id/invitations/:invitation_id',
    sValidator('param', z.object({ organization_id: z.string(), invitation_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id/invitations/:invitation_id/revoke',
    sValidator('param', z.object({ organization_id: z.string(), invitation_id: z.string() })),
    sValidator(
      'json',
      z.object({
        requesting_user_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The ID of the user that revokes the invitation.\nMust be an administrator in the organization.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id/memberships',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator(
      'query',
      z.object({
        order_by: z.string().exactOptional(),
        user_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        email_address: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        phone_number: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        username: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        web3_wallet: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        role: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        query: z.string().exactOptional(),
        email_address_query: z.string().exactOptional(),
        phone_number_query: z.string().exactOptional(),
        username_query: z.string().exactOptional(),
        name_query: z.string().exactOptional(),
        last_active_at_before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        last_active_at_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        created_at_before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        created_at_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id/memberships',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator(
      'json',
      z.object({
        user_id: z
          .string()
          .meta({
            description:
              'The ID of the user that will be added as a member in the organization.\nThe user needs to exist in the same instance as the organization and must not be a member of the given organization already.',
          }),
        role: z
          .string()
          .meta({ description: 'The role that the new member will have in the organization.' }),
        public_metadata: z
          .any()
          .nullable()
          .meta({
            description:
              'Metadata saved on the organization membership, that is visible to both your frontend and backend.',
          })
          .exactOptional(),
        private_metadata: z
          .any()
          .nullable()
          .meta({
            description:
              'Metadata saved on the organization membership that is only visible to your backend.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id/memberships/:user_id',
    sValidator('param', z.object({ organization_id: z.string(), user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organization_id/memberships/:user_id',
    sValidator('param', z.object({ organization_id: z.string(), user_id: z.string() })),
    sValidator(
      'json',
      z.object({ role: z.string().meta({ description: 'The new role of the given membership.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organization_id/memberships/:user_id/metadata',
    sValidator('param', z.object({ organization_id: z.string(), user_id: z.string() })),
    sValidator(
      'json',
      z.strictObject({
        public_metadata: z
          .any()
          .meta({
            description:
              'Metadata saved on the organization membership, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
          })
          .exactOptional(),
        private_metadata: z
          .any()
          .meta({
            description:
              'Metadata saved on the organization membership that is only visible to your backend.\nThe new object will be merged with the existing value.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id/domains',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator(
      'query',
      z.object({
        verified: z.string().exactOptional(),
        enrollment_mode: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id/domains',
    sValidator('param', z.object({ organization_id: z.string() })),
    sValidator(
      'json',
      z.strictObject({
        name: z.string().meta({ description: 'The name of the new domain' }).exactOptional(),
        enrollment_mode: z
          .string()
          .meta({
            description:
              'The enrollment_mode for the new domain. This can be `automatic_invitation`, `automatic_suggestion`, `manual_invitation` or `enterprise_sso`',
          })
          .exactOptional(),
        verified: z
          .boolean()
          .nullable()
          .meta({ description: "The status of domain's verification. Defaults to true" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id/domains/:domain_id',
    sValidator('param', z.object({ organization_id: z.string(), domain_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organization_id/domains/:domain_id',
    sValidator('param', z.object({ organization_id: z.string(), domain_id: z.string() })),
    sValidator(
      'json',
      z.object({
        enrollment_mode: z
          .string()
          .nullable()
          .meta({
            description:
              'The enrollment_mode for the new domain. This can be `automatic_invitation`, `automatic_suggestion`, `manual_invitation` or `enterprise_sso`',
          })
          .exactOptional(),
        verified: z
          .boolean()
          .nullable()
          .meta({ description: "The status of the domain's verification" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id/domains/:domain_id/verify_ownership',
    sValidator('param', z.object({ organization_id: z.string(), domain_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
