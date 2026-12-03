import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AdjustCreditBalanceRequestSchema,
  ReassignmentMappingsSchema,
  ClerkErrorsResponse,
  AuthenticationInvalidResponse,
  UnprocessableEntityResponse,
  ResourceNotFoundResponse,
  AuthorizationInvalidResponse,
  DeletedObjectResponse,
  PaymentRequiredResponse,
  TooManyRequestsResponse,
  CommerceSubscriptionResponse,
  CommerceCreditBalanceResponse,
  CommerceCreditLedgerResponse,
  OrganizationMembershipsResponse,
  OrganizationsResponse,
  OrganizationResponse,
  OrganizationWithLogoResponse,
  OrganizationInvitationsResponse,
  OrganizationInvitationResponse,
  OrganizationMembershipResponse,
  OrganizationDomainsResponse,
  OrganizationDomainResponse,
} from '../components'

export const organizationsHandler = new Hono()
  .get(
    '/organizations',
    describeRoute({
      operationId: 'ListOrganizations',
      summary: 'Get a list of organizations for an instance',
      description:
        'This request returns the list of organizations for an instance.\nResults can be paginated using the optional `limit` and `offset` query parameters.\nThe organizations are ordered by descending creation date.\nMost recent organizations will be returned first.',
      tags: ['Organizations'],
      responses: {
        '200': OrganizationsResponse,
        '400': ClerkErrorsResponse,
        '403': AuthorizationInvalidResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'CreateOrganization',
      summary: 'Create an organization',
      description:
        'Creates a new organization with the given name for an instance.\nYou can specify an optional slug for the new organization.\nIf provided, the organization slug can contain only lowercase alphanumeric characters (letters and digits) and the dash "-".\nOrganization slugs must be unique for the instance.\nYou can provide additional metadata for the organization and set any custom attribute you want.\nOrganizations support private and public metadata.\nPrivate metadata can only be accessed from the Backend API.\nPublic metadata can be accessed from the Backend API, and are read-only from the Frontend API.\nThe `created_by` user will see this as their [active organization](https://clerk.com/docs/organizations/overview#active-organization)\nthe next time they create a session, presuming they don\'t explicitly set a different organization as active before then.',
      tags: ['Organizations'],
      responses: {
        '200': OrganizationResponse,
        '400': ClerkErrorsResponse,
        '402': PaymentRequiredResponse,
        '403': AuthorizationInvalidResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'GetOrganization',
      summary: 'Retrieve an organization by ID or slug',
      description:
        'Fetches the organization whose ID or slug matches the provided `id_or_slug` URL query parameter.',
      tags: ['Organizations'],
      responses: {
        '200': OrganizationResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator('param', v.object({ organization_id: v.string() })),
    validator(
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
    describeRoute({
      operationId: 'DeleteOrganization',
      summary: 'Delete an organization',
      description:
        "Deletes the given organization.\nPlease note that deleting an organization will also delete all memberships and invitations.\nThis is not reversible.\n\nAfter the organization is deleted, any user's active sessions that contain the deleted\norganization will be cleared.",
      tags: ['Organizations'],
      responses: {
        '200': DeletedObjectResponse,
        '404': ResourceNotFoundResponse,
        '409': ClerkErrorsResponse,
      },
    }),
    validator('param', v.object({ organization_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organization_id',
    describeRoute({
      operationId: 'UpdateOrganization',
      summary: 'Update an organization',
      description: 'Updates an existing organization',
      tags: ['Organizations'],
      responses: {
        '200': OrganizationResponse,
        '400': ClerkErrorsResponse,
        '402': PaymentRequiredResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', v.object({ organization_id: v.string() })),
    validator(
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
    describeRoute({
      operationId: 'ReplaceOrganizationMetadata',
      summary: 'Replace metadata for an organization',
      description:
        "Replace an organization's metadata attributes with the provided values.\nUnlike `PATCH /v1/organizations/{organization_id}/metadata` (merge semantics), this\nendpoint replaces the supplied metadata fields entirely — the prior contents of each\nsupplied field are discarded. Fields omitted from the request body are left unchanged.\nPrefer the `PATCH` endpoint for partial updates. Use `PUT` only when you explicitly\nintend to overwrite a metadata field wholesale.",
      tags: ['Organizations'],
      responses: {
        '200': OrganizationResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', v.object({ organization_id: v.string() })),
    validator(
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
    describeRoute({
      operationId: 'MergeOrganizationMetadata',
      summary: 'Merge and update metadata for an organization',
      description:
        'Update organization metadata attributes by merging existing values with the provided parameters.\nMetadata values will be updated via a deep merge.\nDeep meaning that any nested JSON objects will be merged as well.\nYou can remove metadata keys at any level by setting their value to `null`.',
      tags: ['Organizations'],
      responses: {
        '200': OrganizationResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', v.object({ organization_id: v.string() })),
    validator(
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
    describeRoute({
      operationId: 'UploadOrganizationLogo',
      summary: 'Upload a logo for the organization',
      description:
        "Set or replace an organization's logo, by uploading an image file.\nThis endpoint uses the `multipart/form-data` request content type and accepts a file of image type.\nThe file size cannot exceed 10MB.\nOnly the following file content types are supported: `image/jpeg`, `image/png`, `image/gif`, `image/webp`.",
      tags: ['Organizations'],
      responses: {
        '200': OrganizationWithLogoResponse,
        '400': ClerkErrorsResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '413': ClerkErrorsResponse,
      },
    }),
    validator('param', v.object({ organization_id: v.string() })),
    validator(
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
    describeRoute({
      operationId: 'DeleteOrganizationLogo',
      summary: "Delete the organization's logo.",
      description: "Delete the organization's logo.",
      tags: ['Organizations'],
      responses: { '200': OrganizationResponse, '404': ResourceNotFoundResponse },
    }),
    validator('param', v.object({ organization_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id/billing/subscription',
    describeRoute({
      operationId: 'GetOrganizationBillingSubscription',
      summary: "Retrieve an organization's billing subscription",
      description:
        'Retrieves the billing subscription for the specified organization.\nThis includes subscription details, active plans, billing information, and payment status.\nThe subscription contains subscription items which represent the individual plans the organization is subscribed to.',
      tags: ['Organizations', 'Billing'],
      responses: {
        '200': CommerceSubscriptionResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
        '500': ClerkErrorsResponse,
      },
    }),
    validator('param', v.object({ organization_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id/billing/credits',
    describeRoute({
      operationId: 'GetOrganizationBillingCreditBalance',
      summary: "Retrieve an organization's credit balance",
      description:
        'Retrieves the current credit balance for the specified organization.\nCredits can be applied during checkout to reduce the charge or automatically applied to upcoming recurring charges.',
      tags: ['Organizations', 'Billing'],
      responses: {
        '200': CommerceCreditBalanceResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
        '500': ClerkErrorsResponse,
      },
    }),
    validator('param', v.object({ organization_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id/billing/credits',
    describeRoute({
      operationId: 'AdjustOrganizationBillingCreditBalance',
      summary: "Adjust an organization's credit balance",
      description:
        'Increases or decreases the credit balance for the specified organization.\nEach adjustment is recorded as a ledger entry. The idempotency_key parameter\nensures that duplicate requests are safely handled.',
      tags: ['Organizations', 'Billing'],
      responses: {
        '200': CommerceCreditLedgerResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '409': ClerkErrorsResponse,
        '422': UnprocessableEntityResponse,
        '500': ClerkErrorsResponse,
      },
    }),
    validator('param', v.object({ organization_id: v.string() })),
    validator('json', AdjustCreditBalanceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id/invitations',
    describeRoute({
      operationId: 'ListOrganizationInvitations',
      summary: 'Get a list of organization invitations',
      description:
        "This request returns the list of organization invitations.\nResults can be paginated using the optional `limit` and `offset` query parameters.\nYou can filter them by providing the 'status' query parameter, that accepts multiple values.\nThe organization invitations are ordered by descending creation date.\nMost recent invitations will be returned first.\nAny invitations created as a result of an Organization Domain are not included in the results.",
      tags: ['Organization Invitations'],
      responses: {
        '200': OrganizationInvitationsResponse,
        '400': ClerkErrorsResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', v.object({ organization_id: v.string() })),
    validator(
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
    describeRoute({
      operationId: 'CreateOrganizationInvitation',
      summary: 'Create and send an organization invitation',
      description:
        'Creates a new organization invitation and sends an email to the provided `email_address` with a link to accept the invitation and join the organization.\nYou can specify the `role` for the invited organization member.\n\nNew organization invitations get a "pending" status until they are revoked by an organization administrator or accepted by the invitee.\n\nThe request body supports passing an optional `redirect_url` parameter.\nWhen the invited user clicks the link to accept the invitation, they will be redirected to the URL provided.\nUse this parameter to implement a custom invitation acceptance flow.\n\nYou can specify the ID of the user that will send the invitation with the `inviter_user_id` parameter.\nThat user must be a member with administrator privileges in the organization.\nOnly "admin" members can create organization invitations.\n\nYou can optionally provide public and private metadata for the organization invitation.\nThe public metadata are visible by both the Frontend and the Backend whereas the private ones only by the Backend.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
      tags: ['Organization Invitations'],
      responses: {
        '200': OrganizationInvitationResponse,
        '400': ClerkErrorsResponse,
        '402': PaymentRequiredResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', v.object({ organization_id: v.string() })),
    validator(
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
    describeRoute({
      operationId: 'CreateOrganizationInvitationBulk',
      summary: 'Bulk create and send organization invitations',
      description:
        'Creates new organization invitations in bulk and sends out emails to the provided email addresses with a link to accept the invitation and join the organization.\n\nThis endpoint is limited to a maximum of 10 invitations per API call. If you need to send more invitations, please make multiple requests.\n\nYou can specify a different `role` for each invited organization member.\nNew organization invitations get a "pending" status until they are revoked by an organization administrator or accepted by the invitee.\nThe request body supports passing an optional `redirect_url` parameter for each invitation.\nWhen the invited user clicks the link to accept the invitation, they will be redirected to the provided URL.\nUse this parameter to implement a custom invitation acceptance flow.\nYou can specify the ID of the user that will send the invitation with the `inviter_user_id` parameter. Each invitation\ncan have a different inviter user.\nInviter users must be members with administrator privileges in the organization.\nOnly "admin" members can create organization invitations.\nYou can optionally provide public and private metadata for each organization invitation. The public metadata are visible\nby both the Frontend and the Backend, whereas the private metadata are only visible by the Backend.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
      tags: ['Organization Invitations'],
      responses: {
        '200': OrganizationInvitationsResponse,
        '400': ClerkErrorsResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', v.object({ organization_id: v.string() })),
    validator(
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
    describeRoute({
      deprecated: true,
      operationId: 'ListPendingOrganizationInvitations',
      summary: 'Get a list of pending organization invitations',
      description:
        'This request returns the list of organization invitations with "pending" status.\nThese are the organization invitations that can still be used to join the organization, but have not been accepted by the invited user yet.\nResults can be paginated using the optional `limit` and `offset` query parameters.\nThe organization invitations are ordered by descending creation date.\nMost recent invitations will be returned first.\nAny invitations created as a result of an Organization Domain are not included in the results.',
      tags: ['Organization Invitations'],
      responses: {
        '200': OrganizationInvitationsResponse,
        '400': ClerkErrorsResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator('param', v.object({ organization_id: v.string() })),
    validator(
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
    describeRoute({
      operationId: 'GetOrganizationInvitation',
      summary: 'Retrieve an organization invitation by ID',
      description: 'Use this request to get an existing organization invitation by ID.',
      tags: ['Organization Invitations'],
      responses: {
        '200': OrganizationInvitationResponse,
        '400': ClerkErrorsResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator('param', v.object({ organization_id: v.string(), invitation_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id/invitations/:invitation_id/revoke',
    describeRoute({
      operationId: 'RevokeOrganizationInvitation',
      summary: 'Revoke a pending organization invitation',
      description:
        'Use this request to revoke a previously issued organization invitation.\nRevoking an organization invitation makes it invalid; the invited user will no longer be able to join the organization with the revoked invitation.\nOnly organization invitations with "pending" status can be revoked.\nThe request accepts the `requesting_user_id` parameter to specify the user which revokes the invitation.\nOnly users with "admin" role can revoke invitations.',
      tags: ['Organization Invitations'],
      responses: {
        '200': OrganizationInvitationResponse,
        '400': ClerkErrorsResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator('param', v.object({ organization_id: v.string(), invitation_id: v.string() })),
    validator(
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
    describeRoute({
      operationId: 'ListOrganizationMemberships',
      summary: 'Get a list of all members of an organization',
      description: 'Retrieves all user memberships for the given organization',
      tags: ['Organization Memberships'],
      responses: {
        '200': OrganizationMembershipsResponse,
        '401': AuthenticationInvalidResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', v.object({ organization_id: v.string() })),
    validator(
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
    describeRoute({
      operationId: 'CreateOrganizationMembership',
      summary: 'Create a new organization membership',
      description:
        "Adds a user as a member to the given organization.\nOnly users in the same instance as the organization can be added as members.\n\nThis organization will be the user's [active organization] (https://clerk.com/docs/organizations/overview#active-organization)\nthe next time they create a session, presuming they don't explicitly set a\ndifferent organization as active before then.",
      tags: ['Organization Memberships'],
      responses: {
        '200': OrganizationMembershipResponse,
        '400': ClerkErrorsResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', v.object({ organization_id: v.string() })),
    validator(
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
    describeRoute({
      operationId: 'DeleteOrganizationMembership',
      summary: 'Remove a member from an organization',
      description: 'Removes the given membership from the organization',
      tags: ['Organization Memberships'],
      responses: {
        '200': OrganizationMembershipResponse,
        '401': AuthenticationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', v.object({ organization_id: v.string(), user_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organization_id/memberships/:user_id',
    describeRoute({
      operationId: 'UpdateOrganizationMembership',
      summary: 'Update an organization membership',
      description: 'Updates the properties of an existing organization membership',
      tags: ['Organization Memberships'],
      responses: {
        '200': OrganizationMembershipResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', v.object({ organization_id: v.string(), user_id: v.string() })),
    validator(
      'json',
      v.object({
        role: v.pipe(v.string(), v.description('The new role of the given membership.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organization_id/memberships/:user_id/metadata',
    describeRoute({
      operationId: 'UpdateOrganizationMembershipMetadata',
      summary: 'Merge and update organization membership metadata',
      description:
        "Update an organization membership's metadata attributes by merging existing values with the provided parameters.\nMetadata values will be updated via a deep merge. Deep means that any nested JSON objects will be merged as well.\nYou can remove metadata keys at any level by setting their value to `null`.",
      tags: ['Organization Memberships'],
      responses: {
        '200': OrganizationMembershipResponse,
        '400': ClerkErrorsResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', v.object({ organization_id: v.string(), user_id: v.string() })),
    validator(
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
    describeRoute({
      operationId: 'ListOrganizationDomains',
      summary: 'Get a list of all domains of an organization.',
      description: 'Get a list of all domains of an organization.',
      tags: ['Organization Domains'],
      responses: {
        '200': OrganizationDomainsResponse,
        '401': AuthenticationInvalidResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', v.object({ organization_id: v.string() })),
    validator(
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
    describeRoute({
      operationId: 'CreateOrganizationDomain',
      summary: 'Create a new organization domain.',
      description:
        'Creates a new organization domain. By default the domain is verified, but can be optionally set to unverified.',
      tags: ['Organization Domains'],
      responses: {
        '200': OrganizationDomainResponse,
        '400': ClerkErrorsResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', v.object({ organization_id: v.string() })),
    validator(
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
    describeRoute({
      operationId: 'DeleteOrganizationDomain',
      summary: 'Remove a domain from an organization.',
      description: 'Removes the given domain from the organization.',
      tags: ['Organization Domains'],
      responses: {
        '200': DeletedObjectResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': ClerkErrorsResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', v.object({ organization_id: v.string(), domain_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organization_id/domains/:domain_id',
    describeRoute({
      operationId: 'UpdateOrganizationDomain',
      summary: 'Update an organization domain.',
      description: 'Updates the properties of an existing organization domain.',
      tags: ['Organization Domains'],
      responses: {
        '200': OrganizationDomainResponse,
        '400': ClerkErrorsResponse,
        '403': ClerkErrorsResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', v.object({ organization_id: v.string(), domain_id: v.string() })),
    validator(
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
    describeRoute({
      operationId: 'VerifyOrganizationDomainOwnership',
      summary: "Mark an organization domain's ownership as verified",
      description:
        "Flips the organization domain's ownership state to verified via the\nmanual override path, bypassing the self-serve TXT DNS challenge. The\ndomain row records strategy=`manual_override` and an\n`organization_domain.ownership_verified` audit event is emitted with the\nsame strategy.\n\nIdempotent: re-calling on an already-verified domain returns the current\nownership state without re-emitting the audit event.",
      tags: ['Organization Domains'],
      responses: {
        '200': OrganizationDomainResponse,
        '401': AuthenticationInvalidResponse,
        '403': ClerkErrorsResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator('param', v.object({ organization_id: v.string(), domain_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
