import { t, type UnwrapSchema } from 'elysia'
import { ReassignmentMappingsSchema } from '../../components/schemas'

export const OrganizationsModel = {
  ListOrganizationsQuery: t.Object({
    include_members_count: t.Optional(t.Boolean()),
    include_missing_member_with_elevated_permissions: t.Optional(t.Boolean()),
    query: t.Optional(t.String()),
    user_id: t.Optional(t.Array(t.String())),
    organization_id: t.Optional(t.Array(t.String())),
    order_by: t.Optional(t.String({ default: '-created_at' })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 10 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  CreateOrganizationBody: t.Object({
    name: t.String({
      description:
        'The name of the new organization.\nMay not contain URLs or HTML.\nMax length: 256',
    }),
    created_by: t.Optional(
      t.Union([
        t.String({
          description:
            'The ID of the User who will become the administrator for the new organization',
        }),
        t.Null(),
      ]),
    ),
    private_metadata: t.Optional(
      t.Union([
        t.Object(
          {},
          {
            description: 'Metadata saved on the organization, accessible only from the Backend API',
          },
        ),
        t.Null(),
      ]),
    ),
    public_metadata: t.Optional(
      t.Union([
        t.Object(
          {},
          {
            description:
              'Metadata saved on the organization, read-only from the Frontend API and fully accessible (read/write) from the Backend API',
          },
        ),
        t.Null(),
      ]),
    ),
    slug: t.Optional(
      t.Union([
        t.String({
          description:
            'A slug for the new organization.\nCan contain only lowercase alphanumeric characters and the dash "-".\nMust be unique for the instance.\nThis field should only be included when slugs are enabled in the organization settings, refer to our [documentation](https://clerk.com/docs/guides/organizations/overview#organization-slugs).',
        }),
        t.Null(),
      ]),
    ),
    max_allowed_memberships: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description: 'The maximum number of memberships allowed for this organization',
        }),
        t.Null(),
      ]),
    ),
    created_at: t.Optional(
      t.Union([
        t.String({
          description:
            'A custom date/time denoting _when_ the organization was created, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
        }),
        t.Null(),
      ]),
    ),
    role_set_key: t.Optional(
      t.Union([
        t.String({
          description:
            'The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) to assign to this organization.',
        }),
        t.Null(),
      ]),
    ),
  }),
  GetOrganizationParams: t.Object({ organization_id: t.String() }),
  GetOrganizationQuery: t.Object({
    include_members_count: t.Optional(t.Boolean()),
    include_missing_member_with_elevated_permissions: t.Optional(t.Boolean()),
  }),
  DeleteOrganizationParams: t.Object({ organization_id: t.String() }),
  UpdateOrganizationParams: t.Object({ organization_id: t.String() }),
  UpdateOrganizationBody: t.Object(
    {
      public_metadata: t.Optional(
        t.Union([
          t.Object(
            {},
            {
              description:
                'Metadata saved on the organization, that is visible to both your frontend and backend.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/organizations/{organization_id}`. Use `PATCH /v1/organizations/{organization_id}/metadata` to merge updates into existing metadata, or `PUT /v1/organizations/{organization_id}/metadata` to replace a metadata field entirely.',
              deprecated: true,
            },
          ),
          t.Null(),
        ]),
      ),
      private_metadata: t.Optional(
        t.Union([
          t.Object(
            {},
            {
              description:
                'Metadata saved on the organization that is only visible to your backend.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/organizations/{organization_id}`. Use `PATCH /v1/organizations/{organization_id}/metadata` to merge updates into existing metadata, or `PUT /v1/organizations/{organization_id}/metadata` to replace a metadata field entirely.',
              deprecated: true,
            },
          ),
          t.Null(),
        ]),
      ),
      name: t.Optional(
        t.Union([
          t.String({
            description:
              'The new name of the organization.\nMay not contain URLs or HTML.\nMax length: 256',
          }),
          t.Null(),
        ]),
      ),
      slug: t.Optional(
        t.Union([
          t.String({
            description:
              'The new slug of the organization, which needs to be unique in the instance',
          }),
          t.Null(),
        ]),
      ),
      max_allowed_memberships: t.Optional(
        t.Union([
          t.Integer({
            minimum: 0,
            maximum: 9007199254740991,
            description: 'The maximum number of memberships allowed for this organization',
          }),
          t.Null(),
        ]),
      ),
      admin_delete_enabled: t.Optional(
        t.Union([
          t.Boolean({
            description: 'If true, an admin can delete this organization with the Frontend API.',
          }),
          t.Null(),
        ]),
      ),
      self_serve_sso_enabled: t.Optional(
        t.Union([
          t.Boolean({
            description: 'Whether this organization can configure self-serve enterprise SSO.',
          }),
          t.Null(),
        ]),
      ),
      self_serve_directory_sync_enabled: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'Whether this organization can configure self-serve Directory Sync (SCIM).',
          }),
          t.Null(),
        ]),
      ),
      created_at: t.Optional(
        t.Union([
          t.String({
            description:
              'A custom date/time denoting _when_ the organization was created, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
          }),
          t.Null(),
        ]),
      ),
      role_set_key: t.Optional(
        t.Union([
          t.String({
            description:
              'The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) to assign to this organization.',
          }),
          t.Null(),
        ]),
      ),
      reassignment_mappings: t.Optional(t.Union([ReassignmentMappingsSchema, t.Null()])),
    },
    { additionalProperties: false },
  ),
  ReplaceOrganizationMetadataParams: t.Object({ organization_id: t.String() }),
  ReplaceOrganizationMetadataBody: t.Object(
    {
      public_metadata: t.Optional(
        t.Object(
          {},
          {
            description:
              'Metadata saved on the organization, that is visible to both your frontend and backend.\nThe existing value will be replaced entirely with the new object.',
          },
        ),
      ),
      private_metadata: t.Optional(
        t.Object(
          {},
          {
            description:
              'Metadata saved on the organization that is only visible to your backend.\nThe existing value will be replaced entirely with the new object.',
          },
        ),
      ),
    },
    { additionalProperties: false },
  ),
  MergeOrganizationMetadataParams: t.Object({ organization_id: t.String() }),
  MergeOrganizationMetadataBody: t.Object(
    {
      public_metadata: t.Optional(
        t.Object(
          {},
          {
            description:
              'Metadata saved on the organization, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
          },
        ),
      ),
      private_metadata: t.Optional(
        t.Object(
          {},
          {
            description:
              'Metadata saved on the organization that is only visible to your backend.\nThe new object will be merged with the existing value.',
          },
        ),
      ),
    },
    { additionalProperties: false },
  ),
  UploadOrganizationLogoParams: t.Object({ organization_id: t.String() }),
  UploadOrganizationLogoBody: t.Form({
    uploader_user_id: t.Optional(
      t.String({ description: 'The ID of the user that will be credited with the image upload.' }),
    ),
    file: t.File(),
  }),
  DeleteOrganizationLogoParams: t.Object({ organization_id: t.String() }),
  GetOrganizationBillingSubscriptionParams: t.Object({ organization_id: t.String() }),
  GetOrganizationBillingCreditBalanceParams: t.Object({ organization_id: t.String() }),
  AdjustOrganizationBillingCreditBalanceParams: t.Object({ organization_id: t.String() }),
  ListOrganizationInvitationsParams: t.Object({ organization_id: t.String() }),
  ListOrganizationInvitationsQuery: t.Object({
    status: t.Optional(
      t.UnionEnum(['pending', 'accepted', 'revoked', 'expired'], { default: undefined }),
    ),
    email_address: t.Optional(t.String()),
    order_by: t.Optional(t.String({ default: '-created_at' })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 10 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  CreateOrganizationInvitationParams: t.Object({ organization_id: t.String() }),
  CreateOrganizationInvitationBody: t.Object({
    email_address: t.String({
      description:
        'The email address of the new member that is going to be invited to the organization',
    }),
    inviter_user_id: t.Optional(
      t.Union([
        t.String({
          description:
            'The ID of the user that invites the new member to the organization.\nMust be an administrator in the organization.',
        }),
        t.Null(),
      ]),
    ),
    role: t.String({ description: 'The role of the new member in the organization' }),
    public_metadata: t.Optional(
      t.Union([
        t.Object(
          {},
          {
            description:
              'Metadata saved on the organization invitation, read-only from the Frontend API and fully accessible (read/write) from the Backend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
          },
        ),
        t.Null(),
      ]),
    ),
    private_metadata: t.Optional(
      t.Union([
        t.Object(
          {},
          {
            description:
              'Metadata saved on the organization invitation, fully accessible (read/write) from the Backend API but not visible from the Frontend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
          },
        ),
        t.Null(),
      ]),
    ),
    redirect_url: t.Optional(
      t.Union([
        t.String({
          description:
            'Optional URL that the invitee will be redirected to once they accept the invitation by clicking the join link in the invitation email.',
        }),
        t.Null(),
      ]),
    ),
    expires_in_days: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 365,
          description:
            'The number of days the invitation will be valid for. By default, the invitation has a 30 days expire.',
        }),
        t.Null(),
      ]),
    ),
    notify: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
          default: true,
        }),
        t.Null(),
      ]),
    ),
  }),
  CreateOrganizationInvitationBulkParams: t.Object({ organization_id: t.String() }),
  CreateOrganizationInvitationBulkBody: t.Array(
    t.Object({
      email_address: t.String({
        description:
          'The email address of the new member that is going to be invited to the organization',
      }),
      inviter_user_id: t.Optional(
        t.Union([
          t.String({
            description:
              'The ID of the user that invites the new member to the organization.\nMust be an administrator in the organization.',
          }),
          t.Null(),
        ]),
      ),
      role: t.String({ description: 'The role of the new member in the organization' }),
      public_metadata: t.Optional(
        t.Union([
          t.Object(
            {},
            {
              description:
                'Metadata saved on the organization invitation, read-only from the Frontend API and fully accessible (read/write) from the Backend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
            },
          ),
          t.Null(),
        ]),
      ),
      private_metadata: t.Optional(
        t.Union([
          t.Object(
            {},
            {
              description:
                'Metadata saved on the organization invitation, fully accessible (read/write) from the Backend API but not visible from the Frontend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
            },
          ),
          t.Null(),
        ]),
      ),
      redirect_url: t.Optional(
        t.Union([
          t.String({
            description:
              'Optional URL that the invitee will be redirected to once they accept the invitation by clicking the join link in the invitation email.',
          }),
          t.Null(),
        ]),
      ),
      expires_in_days: t.Optional(
        t.Union([
          t.Integer({
            minimum: 1,
            maximum: 365,
            description:
              'The number of days the invitation will be valid for. By default, the invitation has a 30 days expire.',
          }),
          t.Null(),
        ]),
      ),
      notify: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
            default: true,
          }),
          t.Null(),
        ]),
      ),
    }),
    { minItems: 1, maxItems: 10 },
  ),
  ListPendingOrganizationInvitationsParams: t.Object({ organization_id: t.String() }),
  ListPendingOrganizationInvitationsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 10 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  GetOrganizationInvitationParams: t.Object({
    organization_id: t.String(),
    invitation_id: t.String(),
  }),
  RevokeOrganizationInvitationParams: t.Object({
    organization_id: t.String(),
    invitation_id: t.String(),
  }),
  RevokeOrganizationInvitationBody: t.Object({
    requesting_user_id: t.Optional(
      t.Union([
        t.String({
          description:
            'The ID of the user that revokes the invitation.\nMust be an administrator in the organization.',
        }),
        t.Null(),
      ]),
    ),
  }),
  ListOrganizationMembershipsParams: t.Object({ organization_id: t.String() }),
  ListOrganizationMembershipsQuery: t.Object({
    order_by: t.Optional(t.String()),
    user_id: t.Optional(t.Array(t.String())),
    email_address: t.Optional(t.Array(t.String())),
    phone_number: t.Optional(t.Array(t.String())),
    username: t.Optional(t.Array(t.String())),
    web3_wallet: t.Optional(t.Array(t.String())),
    role: t.Optional(t.Array(t.String())),
    query: t.Optional(t.String()),
    email_address_query: t.Optional(t.String()),
    phone_number_query: t.Optional(t.String()),
    username_query: t.Optional(t.String()),
    name_query: t.Optional(t.String()),
    last_active_at_before: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    last_active_at_after: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    created_at_before: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    created_at_after: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 10 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  CreateOrganizationMembershipParams: t.Object({ organization_id: t.String() }),
  CreateOrganizationMembershipBody: t.Object({
    user_id: t.String({
      description:
        'The ID of the user that will be added as a member in the organization.\nThe user needs to exist in the same instance as the organization and must not be a member of the given organization already.',
    }),
    role: t.String({ description: 'The role that the new member will have in the organization.' }),
    public_metadata: t.Optional(
      t.Union([
        t.Object(
          {},
          {
            description:
              'Metadata saved on the organization membership, that is visible to both your frontend and backend.',
          },
        ),
        t.Null(),
      ]),
    ),
    private_metadata: t.Optional(
      t.Union([
        t.Object(
          {},
          {
            description:
              'Metadata saved on the organization membership that is only visible to your backend.',
          },
        ),
        t.Null(),
      ]),
    ),
  }),
  DeleteOrganizationMembershipParams: t.Object({
    organization_id: t.String(),
    user_id: t.String(),
  }),
  UpdateOrganizationMembershipParams: t.Object({
    organization_id: t.String(),
    user_id: t.String(),
  }),
  UpdateOrganizationMembershipBody: t.Object({
    role: t.String({ description: 'The new role of the given membership.' }),
  }),
  UpdateOrganizationMembershipMetadataParams: t.Object({
    organization_id: t.String(),
    user_id: t.String(),
  }),
  UpdateOrganizationMembershipMetadataBody: t.Object(
    {
      public_metadata: t.Optional(
        t.Object(
          {},
          {
            description:
              'Metadata saved on the organization membership, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
          },
        ),
      ),
      private_metadata: t.Optional(
        t.Object(
          {},
          {
            description:
              'Metadata saved on the organization membership that is only visible to your backend.\nThe new object will be merged with the existing value.',
          },
        ),
      ),
    },
    { additionalProperties: false },
  ),
  ListOrganizationDomainsParams: t.Object({ organization_id: t.String() }),
  ListOrganizationDomainsQuery: t.Object({
    verified: t.Optional(t.String()),
    enrollment_mode: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 10 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  CreateOrganizationDomainParams: t.Object({ organization_id: t.String() }),
  CreateOrganizationDomainBody: t.Object(
    {
      name: t.Optional(t.String({ description: 'The name of the new domain' })),
      enrollment_mode: t.Optional(
        t.String({
          description:
            'The enrollment_mode for the new domain. This can be `automatic_invitation`, `automatic_suggestion`, `manual_invitation` or `enterprise_sso`',
        }),
      ),
      verified: t.Optional(
        t.Union([
          t.Boolean({ description: "The status of domain's verification. Defaults to true" }),
          t.Null(),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
  DeleteOrganizationDomainParams: t.Object({ organization_id: t.String(), domain_id: t.String() }),
  UpdateOrganizationDomainParams: t.Object({ organization_id: t.String(), domain_id: t.String() }),
  UpdateOrganizationDomainBody: t.Object({
    enrollment_mode: t.Optional(
      t.Union([
        t.String({
          description:
            'The enrollment_mode for the new domain. This can be `automatic_invitation`, `automatic_suggestion`, `manual_invitation` or `enterprise_sso`',
        }),
        t.Null(),
      ]),
    ),
    verified: t.Optional(
      t.Union([t.Boolean({ description: "The status of the domain's verification" }), t.Null()]),
    ),
  }),
  VerifyOrganizationDomainOwnershipParams: t.Object({
    organization_id: t.String(),
    domain_id: t.String(),
  }),
} as const

export type OrganizationsModel = {
  [k in keyof typeof OrganizationsModel]: UnwrapSchema<(typeof OrganizationsModel)[k]>
}
