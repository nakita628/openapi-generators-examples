import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { AdjustCreditBalanceRequestSchema, ReassignmentMappingsSchema } from '../components'

export const organizationsHandler = new Hono()
  .get(
    '/organizations',
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organization_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id/billing/subscription',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id/billing/credits',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id/billing/credits',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AdjustCreditBalanceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id/invitations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, invitation_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id/invitations/:invitation_id/revoke',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, invitation_id: Schema.String }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, user_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organization_id/memberships/:user_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, user_id: Schema.String }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, user_id: Schema.String }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, domain_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organization_id/domains/:domain_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, domain_id: Schema.String }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, domain_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
