import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ClerkErrorsResponse,
  UnprocessableEntityResponse,
  ResourceNotFoundResponse,
  DeletedObjectResponse,
  InvitationListResponse,
  InvitationResponse,
  InvitationRevokedResponse,
} from '../components'

export const invitationsHandler = new Hono()
  .get(
    '/invitations',
    describeRoute({
      summary: 'List all invitations',
      description:
        'Returns non-revoked invitations for your application, sorted by creation date.\nWithout `limit`, `offset` or `paginated=true`, returns at most 500 invitations.',
      operationId: 'ListInvitations',
      tags: ['Invitations'],
      responses: { '200': InvitationListResponse },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Literals(['pending', 'accepted', 'revoked', 'expired']),
          ),
          query: Schema.optionalKey(Schema.String),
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
          order_by: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('-created_at')),
          ),
          paginated: Schema.optionalKey(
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
    '/invitations',
    describeRoute({
      operationId: 'CreateInvitation',
      summary: 'Create an invitation',
      description:
        'Creates a new invitation for the given email address and sends the invitation email.\nKeep in mind that you cannot create an invitation if there is already one for the given email address.\nAlso, trying to create an invitation for an email address that already exists in your application will result to an error.',
      tags: ['Invitations'],
      responses: {
        '200': InvitationResponse,
        '400': ClerkErrorsResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            email_address: Schema.String.annotate({
              description: 'The email address the invitation will be sent to',
            }),
            public_metadata: Schema.optionalKey(
              Schema.Unknown.annotate({
                description:
                  "Metadata that will be attached to the newly created invitation.\nThe value of this property should be a well-formed JSON object.\nOnce the user accepts the invitation and signs up, these metadata will end up in the user's public metadata.",
              }),
            ),
            redirect_url: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Optional URL which specifies where to redirect the user once they click the invitation link.\nThis is only required if you have implemented a [custom flow](https://clerk.com/docs/authentication/invitations#custom-flow) and you're not using Clerk Hosted Pages or Clerk Components.",
              }),
            ),
            notify: Schema.NullOr(Schema.Boolean)
              .pipe(Schema.withDecodingDefault(Effect.succeed(true)))
              .annotate({
                description:
                  'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
              }),
            ignore_existing: Schema.NullOr(Schema.Boolean)
              .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
              .annotate({
                description:
                  "Whether an invitation should be created if there is already an existing invitation for this email address, or it's claimed by another user.",
              }),
            expires_in_days: Schema.optionalKey(
              Schema.NullOr(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(365),
                ),
              ).annotate({
                description:
                  'The number of days the invitation will be valid for. By default, the invitation expires after 30 days.',
              }),
            ),
            template_slug: Schema.optionalKey(
              Schema.Literals(['invitation', 'waitlist_invitation']).annotate({
                description: 'The slug of the email template to use for the invitation email.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'email_address',
                'public_metadata',
                'redirect_url',
                'notify',
                'ignore_existing',
                'expires_in_days',
                'template_slug',
              ].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invitations/bulk',
    describeRoute({
      operationId: 'CreateBulkInvitations',
      summary: 'Create multiple invitations',
      description:
        'Use this API operation to create multiple invitations for the provided email addresses. You can choose to send the\ninvitations as emails by setting the `notify` parameter to `true`. There cannot be an existing invitation for any\nof the email addresses you provide unless you set `ignore_existing` to `true` for specific email addresses. Please\nnote that there must be no existing user for any of the email addresses you provide, and this rule cannot be bypassed.\n\nThis endpoint is limited to a maximum of 10 invitations per API call. If you need to send more invitations, please make multiple requests.',
      tags: ['Invitations'],
      responses: {
        '200': InvitationListResponse,
        '400': ClerkErrorsResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              email_address: Schema.String.annotate({
                description: 'The email address the invitation will be sent to',
              }),
              public_metadata: Schema.optionalKey(
                Schema.NullOr(Schema.Unknown).annotate({
                  description:
                    "Metadata that will be attached to the newly created invitation.\nThe value of this property should be a well-formed JSON object.\nOnce the user accepts the invitation and signs up, these metadata will end up in the user's public metadata.",
                }),
              ),
              redirect_url: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'The URL where the user is redirected upon visiting the invitation link, where they can accept the invitation. Required if you have implemented a [custom flow for handling application invitations](/docs/custom-flows/invitations).',
                }),
              ),
              notify: Schema.NullOr(Schema.Boolean)
                .pipe(Schema.withDecodingDefault(Effect.succeed(true)))
                .annotate({
                  description:
                    'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to true.',
                }),
              ignore_existing: Schema.NullOr(Schema.Boolean)
                .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
                .annotate({
                  description:
                    "Whether an invitation should be created if there is already an existing invitation for this email\naddress, or it's claimed by another user.",
                }),
              expires_in_days: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1),
                    Schema.isLessThanOrEqualTo(365),
                  ),
                ).annotate({
                  description:
                    'The number of days the invitation will be valid for. By default, the invitation expires after 30 days.',
                }),
              ),
              template_slug: Schema.Literals(['invitation', 'waitlist_invitation'])
                .pipe(Schema.withDecodingDefault(Effect.succeed('invitation')))
                .annotate({
                  description: 'The slug of the email template to use for the invitation email.',
                }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'email_address',
                  'public_metadata',
                  'redirect_url',
                  'notify',
                  'ignore_existing',
                  'expires_in_days',
                  'template_slug',
                ].includes(key),
              ),
            ),
          ),
        ).check(Schema.isMinLength(1), Schema.isMaxLength(10)),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/invitations/:invitation_id',
    describeRoute({
      operationId: 'DeleteInvitation',
      summary: 'Delete an invitation',
      description:
        'Permanently deletes the given invitation and the copies of the invitation email Clerk stored for its recipient.\nUnlike revoking, deleting removes the invitation record itself, which helps honor a data erasure request from someone who was invited but never signed up.\nOther records that contain the same email address, such as users or organization invitations, are not affected.\nInvitations of any status can be deleted.',
      tags: ['Invitations'],
      responses: { '200': DeletedObjectResponse, '404': ResourceNotFoundResponse },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ invitation_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invitations/:invitation_id/revoke',
    describeRoute({
      operationId: 'RevokeInvitation',
      summary: 'Revokes an invitation',
      description:
        "Revokes the given invitation.\nRevoking an invitation will prevent the user from using the invitation link that was sent to them.\nHowever, it doesn't prevent the user from signing up if they follow the sign up flow.\nOnly active (i.e. non-revoked) invitations can be revoked.",
      tags: ['Invitations'],
      responses: {
        '200': InvitationRevokedResponse,
        '400': ClerkErrorsResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ invitation_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
