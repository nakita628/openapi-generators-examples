import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const invitationsHandler = new Hono()
  .get(
    '/invitations',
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
        query: Type.Optional(Type.String()),
        email_address: Type.Optional(Type.Array(Type.String())),
        order_by: Type.Optional(Type.String({ default: '-created_at' })),
        paginated: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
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
    '/invitations',
    tbValidator(
      'json',
      Type.Object(
        {
          email_address: Type.String({
            description: 'The email address the invitation will be sent to',
          }),
          public_metadata: Type.Optional(
            Type.Any({
              description:
                "Metadata that will be attached to the newly created invitation.\nThe value of this property should be a well-formed JSON object.\nOnce the user accepts the invitation and signs up, these metadata will end up in the user's public metadata.",
            }),
          ),
          redirect_url: Type.Optional(
            Type.String({
              description:
                "Optional URL which specifies where to redirect the user once they click the invitation link.\nThis is only required if you have implemented a [custom flow](https://clerk.com/docs/authentication/invitations#custom-flow) and you're not using Clerk Hosted Pages or Clerk Components.",
            }),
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
          ignore_existing: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  "Whether an invitation should be created if there is already an existing invitation for this email address, or it's claimed by another user.",
                default: false,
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
                  'The number of days the invitation will be valid for. By default, the invitation expires after 30 days.',
              }),
              Type.Null(),
            ]),
          ),
          template_slug: Type.Optional(
            Type.Union([Type.Literal('invitation'), Type.Literal('waitlist_invitation')], {
              description: 'The slug of the email template to use for the invitation email.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invitations/bulk',
    tbValidator(
      'json',
      Type.Array(
        Type.Object(
          {
            email_address: Type.String({
              description: 'The email address the invitation will be sent to',
            }),
            public_metadata: Type.Optional(
              Type.Union([
                Type.Any({
                  description:
                    "Metadata that will be attached to the newly created invitation.\nThe value of this property should be a well-formed JSON object.\nOnce the user accepts the invitation and signs up, these metadata will end up in the user's public metadata.",
                }),
                Type.Null(),
              ]),
            ),
            redirect_url: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'The URL where the user is redirected upon visiting the invitation link, where they can accept the invitation. Required if you have implemented a [custom flow for handling application invitations](/docs/custom-flows/invitations).',
                }),
                Type.Null(),
              ]),
            ),
            notify: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to true.',
                  default: true,
                }),
                Type.Null(),
              ]),
            ),
            ignore_existing: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    "Whether an invitation should be created if there is already an existing invitation for this email\naddress, or it's claimed by another user.",
                  default: false,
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
                    'The number of days the invitation will be valid for. By default, the invitation expires after 30 days.',
                }),
                Type.Null(),
              ]),
            ),
            template_slug: Type.Optional(
              Type.Union([Type.Literal('invitation'), Type.Literal('waitlist_invitation')], {
                description: 'The slug of the email template to use for the invitation email.',
                default: 'invitation',
              }),
            ),
          },
          { additionalProperties: false },
        ),
        { minItems: 1, maxItems: 10 },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/invitations/:invitation_id',
    tbValidator('param', Type.Object({ invitation_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invitations/:invitation_id/revoke',
    tbValidator('param', Type.Object({ invitation_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
