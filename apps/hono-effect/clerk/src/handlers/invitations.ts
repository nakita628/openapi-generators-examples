import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const invitationsHandler = new Hono()
  .get(
    '/invitations',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ invitation_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invitations/:invitation_id/revoke',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ invitation_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
