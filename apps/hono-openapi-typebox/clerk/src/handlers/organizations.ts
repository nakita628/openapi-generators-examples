import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(
        Type.Object({
          include_members_count: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_missing_member_with_elevated_permissions: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          query: Type.Optional(Type.String()),
          user_id: Type.Optional(Type.Array(Type.String())),
          organization_id: Type.Optional(Type.Array(Type.String())),
          order_by: Type.Optional(Type.String({ default: '-created_at' })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({
            description:
              'The name of the new organization.\nMay not contain URLs or HTML.\nMax length: 256',
          }),
          created_by: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The ID of the User who will become the administrator for the new organization',
              }),
              Type.Null(),
            ]),
          ),
          private_metadata: Type.Optional(
            Type.Union([
              Type.Any({
                description:
                  'Metadata saved on the organization, accessible only from the Backend API',
              }),
              Type.Null(),
            ]),
          ),
          public_metadata: Type.Optional(
            Type.Union([
              Type.Any({
                description:
                  'Metadata saved on the organization, read-only from the Frontend API and fully accessible (read/write) from the Backend API',
              }),
              Type.Null(),
            ]),
          ),
          slug: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'A slug for the new organization.\nCan contain only lowercase alphanumeric characters and the dash "-".\nMust be unique for the instance.\nThis field should only be included when slugs are enabled in the organization settings, refer to our [documentation](https://clerk.com/docs/guides/organizations/overview#organization-slugs).',
              }),
              Type.Null(),
            ]),
          ),
          max_allowed_memberships: Type.Optional(
            Type.Union([
              Type.Integer({
                minimum: 0,
                description: 'The maximum number of memberships allowed for this organization',
              }),
              Type.Null(),
            ]),
          ),
          created_at: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'A custom date/time denoting _when_ the organization was created, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
              }),
              Type.Null(),
            ]),
          ),
          role_set_key: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) to assign to this organization.',
              }),
              Type.Null(),
            ]),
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
    validator('param', toStandardSchemaV1(Type.Object({ organization_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_members_count: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_missing_member_with_elevated_permissions: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
    validator('param', toStandardSchemaV1(Type.Object({ organization_id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ organization_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            public_metadata: Type.Optional(
              Type.Union([
                Type.Any({
                  description:
                    'Metadata saved on the organization, that is visible to both your frontend and backend.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/organizations/{organization_id}`. Use `PATCH /v1/organizations/{organization_id}/metadata` to merge updates into existing metadata, or `PUT /v1/organizations/{organization_id}/metadata` to replace a metadata field entirely.',
                  deprecated: true,
                }),
                Type.Null(),
              ]),
            ),
            private_metadata: Type.Optional(
              Type.Union([
                Type.Any({
                  description:
                    'Metadata saved on the organization that is only visible to your backend.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/organizations/{organization_id}`. Use `PATCH /v1/organizations/{organization_id}/metadata` to merge updates into existing metadata, or `PUT /v1/organizations/{organization_id}/metadata` to replace a metadata field entirely.',
                  deprecated: true,
                }),
                Type.Null(),
              ]),
            ),
            name: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'The new name of the organization.\nMay not contain URLs or HTML.\nMax length: 256',
                }),
                Type.Null(),
              ]),
            ),
            slug: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'The new slug of the organization, which needs to be unique in the instance',
                }),
                Type.Null(),
              ]),
            ),
            max_allowed_memberships: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 0,
                  description: 'The maximum number of memberships allowed for this organization',
                }),
                Type.Null(),
              ]),
            ),
            admin_delete_enabled: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'If true, an admin can delete this organization with the Frontend API.',
                }),
                Type.Null(),
              ]),
            ),
            self_serve_sso_enabled: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description: 'Whether this organization can configure self-serve enterprise SSO.',
                }),
                Type.Null(),
              ]),
            ),
            self_serve_directory_sync_enabled: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Whether this organization can configure self-serve Directory Sync (SCIM).',
                }),
                Type.Null(),
              ]),
            ),
            created_at: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'A custom date/time denoting _when_ the organization was created, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
                }),
                Type.Null(),
              ]),
            ),
            role_set_key: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) to assign to this organization.',
                }),
                Type.Null(),
              ]),
            ),
            reassignment_mappings: Type.Optional(
              Type.Union([ReassignmentMappingsSchema, Type.Null()]),
            ),
          },
          { additionalProperties: false },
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
    validator('param', toStandardSchemaV1(Type.Object({ organization_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            public_metadata: Type.Optional(
              Type.Any({
                description:
                  'Metadata saved on the organization, that is visible to both your frontend and backend.\nThe existing value will be replaced entirely with the new object.',
              }),
            ),
            private_metadata: Type.Optional(
              Type.Any({
                description:
                  'Metadata saved on the organization that is only visible to your backend.\nThe existing value will be replaced entirely with the new object.',
              }),
            ),
          },
          { additionalProperties: false },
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
    validator('param', toStandardSchemaV1(Type.Object({ organization_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            public_metadata: Type.Optional(
              Type.Any({
                description:
                  'Metadata saved on the organization, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
              }),
            ),
            private_metadata: Type.Optional(
              Type.Any({
                description:
                  'Metadata saved on the organization that is only visible to your backend.\nThe new object will be merged with the existing value.',
              }),
            ),
          },
          { additionalProperties: false },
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
    validator('param', toStandardSchemaV1(Type.Object({ organization_id: Type.String() }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          uploader_user_id: Type.Optional(
            Type.String({
              description: 'The ID of the user that will be credited with the image upload.',
            }),
          ),
          file: Type.String(),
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
    validator('param', toStandardSchemaV1(Type.Object({ organization_id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ organization_id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ organization_id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ organization_id: Type.String() }))),
    validator('json', toStandardSchemaV1(AdjustCreditBalanceRequestSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ organization_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          status: Type.Optional(
            Type.Union([
              Type.Literal('pending'),
              Type.Literal('accepted'),
              Type.Literal('revoked'),
              Type.Literal('expired'),
            ]),
          ),
          email_address: Type.Optional(Type.String()),
          order_by: Type.Optional(Type.String({ default: '-created_at' })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
    validator('param', toStandardSchemaV1(Type.Object({ organization_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          email_address: Type.String({
            description:
              'The email address of the new member that is going to be invited to the organization',
          }),
          inviter_user_id: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The ID of the user that invites the new member to the organization.\nMust be an administrator in the organization.',
              }),
              Type.Null(),
            ]),
          ),
          role: Type.String({ description: 'The role of the new member in the organization' }),
          public_metadata: Type.Optional(
            Type.Union([
              Type.Any({
                description:
                  'Metadata saved on the organization invitation, read-only from the Frontend API and fully accessible (read/write) from the Backend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
              }),
              Type.Null(),
            ]),
          ),
          private_metadata: Type.Optional(
            Type.Union([
              Type.Any({
                description:
                  'Metadata saved on the organization invitation, fully accessible (read/write) from the Backend API but not visible from the Frontend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
              }),
              Type.Null(),
            ]),
          ),
          redirect_url: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Optional URL that the invitee will be redirected to once they accept the invitation by clicking the join link in the invitation email.',
              }),
              Type.Null(),
            ]),
          ),
          expires_in_days: Type.Optional(
            Type.Union([
              Type.Integer({
                minimum: 1,
                maximum: 365,
                description:
                  'The number of days the invitation will be valid for. By default, the invitation has a 30 days expire.',
              }),
              Type.Null(),
            ]),
          ),
          notify: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
                default: true,
              }),
              Type.Null(),
            ]),
          ),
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
    validator('param', toStandardSchemaV1(Type.Object({ organization_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Array(
          Type.Object({
            email_address: Type.String({
              description:
                'The email address of the new member that is going to be invited to the organization',
            }),
            inviter_user_id: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'The ID of the user that invites the new member to the organization.\nMust be an administrator in the organization.',
                }),
                Type.Null(),
              ]),
            ),
            role: Type.String({ description: 'The role of the new member in the organization' }),
            public_metadata: Type.Optional(
              Type.Union([
                Type.Any({
                  description:
                    'Metadata saved on the organization invitation, read-only from the Frontend API and fully accessible (read/write) from the Backend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
                }),
                Type.Null(),
              ]),
            ),
            private_metadata: Type.Optional(
              Type.Union([
                Type.Any({
                  description:
                    'Metadata saved on the organization invitation, fully accessible (read/write) from the Backend API but not visible from the Frontend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
                }),
                Type.Null(),
              ]),
            ),
            redirect_url: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Optional URL that the invitee will be redirected to once they accept the invitation by clicking the join link in the invitation email.',
                }),
                Type.Null(),
              ]),
            ),
            expires_in_days: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 1,
                  maximum: 365,
                  description:
                    'The number of days the invitation will be valid for. By default, the invitation has a 30 days expire.',
                }),
                Type.Null(),
              ]),
            ),
            notify: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
                  default: true,
                }),
                Type.Null(),
              ]),
            ),
          }),
          { minItems: 1, maxItems: 10 },
        ),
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
    validator('param', toStandardSchemaV1(Type.Object({ organization_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
      toStandardSchemaV1(
        Type.Object({ organization_id: Type.String(), invitation_id: Type.String() }),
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
      toStandardSchemaV1(
        Type.Object({ organization_id: Type.String(), invitation_id: Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          requesting_user_id: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The ID of the user that revokes the invitation.\nMust be an administrator in the organization.',
              }),
              Type.Null(),
            ]),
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
    validator('param', toStandardSchemaV1(Type.Object({ organization_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          order_by: Type.Optional(Type.String()),
          user_id: Type.Optional(Type.Array(Type.String())),
          email_address: Type.Optional(Type.Array(Type.String())),
          phone_number: Type.Optional(Type.Array(Type.String())),
          username: Type.Optional(Type.Array(Type.String())),
          web3_wallet: Type.Optional(Type.Array(Type.String())),
          role: Type.Optional(Type.Array(Type.String())),
          query: Type.Optional(Type.String()),
          email_address_query: Type.Optional(Type.String()),
          phone_number_query: Type.Optional(Type.String()),
          username_query: Type.Optional(Type.String()),
          name_query: Type.Optional(Type.String()),
          last_active_at_before: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          last_active_at_after: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          created_at_before: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          created_at_after: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
    validator('param', toStandardSchemaV1(Type.Object({ organization_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          user_id: Type.String({
            description:
              'The ID of the user that will be added as a member in the organization.\nThe user needs to exist in the same instance as the organization and must not be a member of the given organization already.',
          }),
          role: Type.String({
            description: 'The role that the new member will have in the organization.',
          }),
          public_metadata: Type.Optional(
            Type.Union([
              Type.Any({
                description:
                  'Metadata saved on the organization membership, that is visible to both your frontend and backend.',
              }),
              Type.Null(),
            ]),
          ),
          private_metadata: Type.Optional(
            Type.Union([
              Type.Any({
                description:
                  'Metadata saved on the organization membership that is only visible to your backend.',
              }),
              Type.Null(),
            ]),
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
      toStandardSchemaV1(Type.Object({ organization_id: Type.String(), user_id: Type.String() })),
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
      toStandardSchemaV1(Type.Object({ organization_id: Type.String(), user_id: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          role: Type.String({ description: 'The new role of the given membership.' }),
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
      toStandardSchemaV1(Type.Object({ organization_id: Type.String(), user_id: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            public_metadata: Type.Optional(
              Type.Any({
                description:
                  'Metadata saved on the organization membership, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
              }),
            ),
            private_metadata: Type.Optional(
              Type.Any({
                description:
                  'Metadata saved on the organization membership that is only visible to your backend.\nThe new object will be merged with the existing value.',
              }),
            ),
          },
          { additionalProperties: false },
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
    validator('param', toStandardSchemaV1(Type.Object({ organization_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          verified: Type.Optional(Type.String()),
          enrollment_mode: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
    validator('param', toStandardSchemaV1(Type.Object({ organization_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            name: Type.Optional(Type.String({ description: 'The name of the new domain' })),
            enrollment_mode: Type.Optional(
              Type.String({
                description:
                  'The enrollment_mode for the new domain. This can be `automatic_invitation`, `automatic_suggestion`, `manual_invitation` or `enterprise_sso`',
              }),
            ),
            verified: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description: "The status of domain's verification. Defaults to true",
                }),
                Type.Null(),
              ]),
            ),
          },
          { additionalProperties: false },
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
      toStandardSchemaV1(Type.Object({ organization_id: Type.String(), domain_id: Type.String() })),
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
      toStandardSchemaV1(Type.Object({ organization_id: Type.String(), domain_id: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          enrollment_mode: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The enrollment_mode for the new domain. This can be `automatic_invitation`, `automatic_suggestion`, `manual_invitation` or `enterprise_sso`',
              }),
              Type.Null(),
            ]),
          ),
          verified: Type.Optional(
            Type.Union([
              Type.Boolean({ description: "The status of the domain's verification" }),
              Type.Null(),
            ]),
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
      toStandardSchemaV1(Type.Object({ organization_id: Type.String(), domain_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
