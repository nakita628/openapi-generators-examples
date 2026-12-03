import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_members_count: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include_missing_member_with_elevated_permissions: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          query: Schema.optionalKey(Schema.String),
          user_id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          organization_id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          order_by: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('-created_at')),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description:
              'The name of the new organization.\nMay not contain URLs or HTML.\nMax length: 256',
          }),
          created_by: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The ID of the User who will become the administrator for the new organization',
            }),
          ),
          private_metadata: Schema.optionalKey(
            Schema.NullOr(Schema.Unknown).annotate({
              description:
                'Metadata saved on the organization, accessible only from the Backend API',
            }),
          ),
          public_metadata: Schema.optionalKey(
            Schema.NullOr(Schema.Unknown).annotate({
              description:
                'Metadata saved on the organization, read-only from the Frontend API and fully accessible (read/write) from the Backend API',
            }),
          ),
          slug: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'A slug for the new organization.\nCan contain only lowercase alphanumeric characters and the dash "-".\nMust be unique for the instance.\nThis field should only be included when slugs are enabled in the organization settings, refer to our [documentation](https://clerk.com/docs/guides/organizations/overview#organization-slugs).',
            }),
          ),
          max_allowed_memberships: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ).annotate({
              description: 'The maximum number of memberships allowed for this organization',
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'A custom date/time denoting _when_ the organization was created, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
            }),
          ),
          role_set_key: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) to assign to this organization.',
            }),
          ),
        }),
      ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_members_count: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include_missing_member_with_elevated_permissions: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            public_metadata: Schema.optionalKey(
              Schema.NullOr(Schema.Unknown).annotate({
                description:
                  'Metadata saved on the organization, that is visible to both your frontend and backend.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/organizations/{organization_id}`. Use `PATCH /v1/organizations/{organization_id}/metadata` to merge updates into existing metadata, or `PUT /v1/organizations/{organization_id}/metadata` to replace a metadata field entirely.',
                jsonSchemaDeprecated: true,
              }),
            ),
            private_metadata: Schema.optionalKey(
              Schema.NullOr(Schema.Unknown).annotate({
                description:
                  'Metadata saved on the organization that is only visible to your backend.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/organizations/{organization_id}`. Use `PATCH /v1/organizations/{organization_id}/metadata` to merge updates into existing metadata, or `PUT /v1/organizations/{organization_id}/metadata` to replace a metadata field entirely.',
                jsonSchemaDeprecated: true,
              }),
            ),
            name: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The new name of the organization.\nMay not contain URLs or HTML.\nMax length: 256',
              }),
            ),
            slug: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The new slug of the organization, which needs to be unique in the instance',
              }),
            ),
            max_allowed_memberships: Schema.optionalKey(
              Schema.NullOr(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
              ).annotate({
                description: 'The maximum number of memberships allowed for this organization',
              }),
            ),
            admin_delete_enabled: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description:
                  'If true, an admin can delete this organization with the Frontend API.',
              }),
            ),
            self_serve_sso_enabled: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description: 'Whether this organization can configure self-serve enterprise SSO.',
              }),
            ),
            self_serve_directory_sync_enabled: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description:
                  'Whether this organization can configure self-serve Directory Sync (SCIM).',
              }),
            ),
            created_at: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'A custom date/time denoting _when_ the organization was created, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
              }),
            ),
            role_set_key: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) to assign to this organization.',
              }),
            ),
            reassignment_mappings: Schema.optionalKey(
              Schema.NullOr(ReassignmentMappingsSchema).annotate({
                description:
                  "Maps role keys in the organization's current role set to role keys in the new role set. Only applies when `role_set_key` changes the role set.\nEvery role that a member holds and that the new role set does not include must be mapped, otherwise the request fails with a 422.\nMapping a role that both role sets include moves its members to the destination role.\nMemberships are reassigned asynchronously after the response.",
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'public_metadata',
                'private_metadata',
                'name',
                'slug',
                'max_allowed_memberships',
                'admin_delete_enabled',
                'self_serve_sso_enabled',
                'self_serve_directory_sync_enabled',
                'created_at',
                'role_set_key',
                'reassignment_mappings',
              ].includes(key),
            ),
          ),
        ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            public_metadata: Schema.optionalKey(
              Schema.Unknown.annotate({
                description:
                  'Metadata saved on the organization, that is visible to both your frontend and backend.\nThe existing value will be replaced entirely with the new object.',
              }),
            ),
            private_metadata: Schema.optionalKey(
              Schema.Unknown.annotate({
                description:
                  'Metadata saved on the organization that is only visible to your backend.\nThe existing value will be replaced entirely with the new object.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['public_metadata', 'private_metadata'].includes(key),
            ),
          ),
        ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            public_metadata: Schema.optionalKey(
              Schema.Unknown.annotate({
                description:
                  'Metadata saved on the organization, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
              }),
            ),
            private_metadata: Schema.optionalKey(
              Schema.Unknown.annotate({
                description:
                  'Metadata saved on the organization that is only visible to your backend.\nThe new object will be merged with the existing value.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['public_metadata', 'private_metadata'].includes(key),
            ),
          ),
        ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uploader_user_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the user that will be credited with the image upload.',
            }),
          ),
          file: Schema.instanceOf(File),
        }),
      ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(AdjustCreditBalanceRequestSchema)),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Literals(['pending', 'accepted', 'revoked', 'expired']),
          ),
          email_address: Schema.optionalKey(Schema.String),
          order_by: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('-created_at')),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email_address: Schema.String.annotate({
            description:
              'The email address of the new member that is going to be invited to the organization',
          }),
          inviter_user_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The ID of the user that invites the new member to the organization.\nMust be an administrator in the organization.',
            }),
          ),
          role: Schema.String.annotate({
            description: 'The role of the new member in the organization',
          }),
          public_metadata: Schema.optionalKey(
            Schema.NullOr(Schema.Unknown).annotate({
              description:
                'Metadata saved on the organization invitation, read-only from the Frontend API and fully accessible (read/write) from the Backend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
            }),
          ),
          private_metadata: Schema.optionalKey(
            Schema.NullOr(Schema.Unknown).annotate({
              description:
                'Metadata saved on the organization invitation, fully accessible (read/write) from the Backend API but not visible from the Frontend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
            }),
          ),
          redirect_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional URL that the invitee will be redirected to once they accept the invitation by clicking the join link in the invitation email.',
            }),
          ),
          expires_in_days: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(365),
              ),
            ).annotate({
              description:
                'The number of days the invitation will be valid for. By default, the invitation has a 30 days expire.',
            }),
          ),
          notify: Schema.NullOr(Schema.Boolean)
            .pipe(Schema.withDecodingDefault(Effect.succeed(true)))
            .annotate({
              description:
                'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
            }),
        }),
      ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            email_address: Schema.String.annotate({
              description:
                'The email address of the new member that is going to be invited to the organization',
            }),
            inviter_user_id: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The ID of the user that invites the new member to the organization.\nMust be an administrator in the organization.',
              }),
            ),
            role: Schema.String.annotate({
              description: 'The role of the new member in the organization',
            }),
            public_metadata: Schema.optionalKey(
              Schema.NullOr(Schema.Unknown).annotate({
                description:
                  'Metadata saved on the organization invitation, read-only from the Frontend API and fully accessible (read/write) from the Backend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
              }),
            ),
            private_metadata: Schema.optionalKey(
              Schema.NullOr(Schema.Unknown).annotate({
                description:
                  'Metadata saved on the organization invitation, fully accessible (read/write) from the Backend API but not visible from the Frontend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
              }),
            ),
            redirect_url: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'Optional URL that the invitee will be redirected to once they accept the invitation by clicking the join link in the invitation email.',
              }),
            ),
            expires_in_days: Schema.optionalKey(
              Schema.NullOr(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(365),
                ),
              ).annotate({
                description:
                  'The number of days the invitation will be valid for. By default, the invitation has a 30 days expire.',
              }),
            ),
            notify: Schema.NullOr(Schema.Boolean)
              .pipe(Schema.withDecodingDefault(Effect.succeed(true)))
              .annotate({
                description:
                  'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
              }),
          }),
        ).check(Schema.isMinLength(1), Schema.isMaxLength(10)),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, invitation_id: Schema.String }),
      ),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, invitation_id: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requesting_user_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The ID of the user that revokes the invitation.\nMust be an administrator in the organization.',
            }),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order_by: Schema.optionalKey(Schema.String),
          user_id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          email_address: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          phone_number: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          username: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          web3_wallet: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          role: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          query: Schema.optionalKey(Schema.String),
          email_address_query: Schema.optionalKey(Schema.String),
          phone_number_query: Schema.optionalKey(Schema.String),
          username_query: Schema.optionalKey(Schema.String),
          name_query: Schema.optionalKey(Schema.String),
          last_active_at_before: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          last_active_at_after: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          created_at_before: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          created_at_after: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.annotate({
            description:
              'The ID of the user that will be added as a member in the organization.\nThe user needs to exist in the same instance as the organization and must not be a member of the given organization already.',
          }),
          role: Schema.String.annotate({
            description: 'The role that the new member will have in the organization.',
          }),
          public_metadata: Schema.optionalKey(
            Schema.NullOr(Schema.Unknown).annotate({
              description:
                'Metadata saved on the organization membership, that is visible to both your frontend and backend.',
            }),
          ),
          private_metadata: Schema.optionalKey(
            Schema.NullOr(Schema.Unknown).annotate({
              description:
                'Metadata saved on the organization membership that is only visible to your backend.',
            }),
          ),
        }),
      ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, user_id: Schema.String }),
      ),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, user_id: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.String.annotate({ description: 'The new role of the given membership.' }),
        }),
      ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, user_id: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            public_metadata: Schema.optionalKey(
              Schema.Unknown.annotate({
                description:
                  'Metadata saved on the organization membership, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
              }),
            ),
            private_metadata: Schema.optionalKey(
              Schema.Unknown.annotate({
                description:
                  'Metadata saved on the organization membership that is only visible to your backend.\nThe new object will be merged with the existing value.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['public_metadata', 'private_metadata'].includes(key),
            ),
          ),
        ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          verified: Schema.optionalKey(Schema.String),
          enrollment_mode: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'The name of the new domain' }),
            ),
            enrollment_mode: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The enrollment_mode for the new domain. This can be `automatic_invitation`, `automatic_suggestion`, `manual_invitation` or `enterprise_sso`',
              }),
            ),
            verified: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description: "The status of domain's verification. Defaults to true",
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['name', 'enrollment_mode', 'verified'].includes(key),
            ),
          ),
        ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, domain_id: Schema.String }),
      ),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, domain_id: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enrollment_mode: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The enrollment_mode for the new domain. This can be `automatic_invitation`, `automatic_suggestion`, `manual_invitation` or `enterprise_sso`',
            }),
          ),
          verified: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: "The status of the domain's verification",
            }),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, domain_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
