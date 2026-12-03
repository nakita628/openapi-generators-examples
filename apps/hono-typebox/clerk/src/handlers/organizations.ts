import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { AdjustCreditBalanceRequestSchema, ReassignmentMappingsSchema } from '../components'

export const organizationsHandler = new Hono()
  .get(
    '/organizations',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations',
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organization_id',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id/metadata',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organization_id/metadata',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id/logo',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator(
      'form',
      Type.Object({
        uploader_user_id: Type.Optional(
          Type.String({
            description: 'The ID of the user that will be credited with the image upload.',
          }),
        ),
        file: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id/logo',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id/billing/subscription',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id/billing/credits',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id/billing/credits',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator('json', AdjustCreditBalanceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id/invitations',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id/invitations',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id/invitations/bulk',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id/invitations/pending',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id/invitations/:invitation_id',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), invitation_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id/invitations/:invitation_id/revoke',
    tbValidator(
      'param',
      Type.Object({ organization_id: Type.String(), invitation_id: Type.String() }),
    ),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id/memberships',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id/memberships',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id/memberships/:user_id',
    tbValidator('param', Type.Object({ organization_id: Type.String(), user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organization_id/memberships/:user_id',
    tbValidator('param', Type.Object({ organization_id: Type.String(), user_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ role: Type.String({ description: 'The new role of the given membership.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organization_id/memberships/:user_id/metadata',
    tbValidator('param', Type.Object({ organization_id: Type.String(), user_id: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id/domains',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id/domains',
    tbValidator('param', Type.Object({ organization_id: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id/domains/:domain_id',
    tbValidator('param', Type.Object({ organization_id: Type.String(), domain_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organization_id/domains/:domain_id',
    tbValidator('param', Type.Object({ organization_id: Type.String(), domain_id: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id/domains/:domain_id/verify_ownership',
    tbValidator('param', Type.Object({ organization_id: Type.String(), domain_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
