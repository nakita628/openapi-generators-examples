import { t, type UnwrapSchema } from 'elysia'
import { InvitationSchema } from '../../components/schemas'

export const InvitationsModel = {
  ListInvitationsQuery: t.Object({
    status: t.Optional(
      t.UnionEnum(['pending', 'accepted', 'revoked', 'expired'], { default: undefined }),
    ),
    query: t.Optional(t.String()),
    email_address: t.Optional(t.Array(t.String())),
    order_by: t.Optional(t.String({ default: '-created_at' })),
    paginated: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 10 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  ListInvitationsResponse200: t.Array(InvitationSchema),
  CreateInvitationBody: t.Object(
    {
      email_address: t.String({ description: 'The email address the invitation will be sent to' }),
      public_metadata: t.Optional(
        t.Object(
          {},
          {
            description:
              "Metadata that will be attached to the newly created invitation.\nThe value of this property should be a well-formed JSON object.\nOnce the user accepts the invitation and signs up, these metadata will end up in the user's public metadata.",
          },
        ),
      ),
      redirect_url: t.Optional(
        t.String({
          description:
            "Optional URL which specifies where to redirect the user once they click the invitation link.\nThis is only required if you have implemented a [custom flow](https://clerk.com/docs/authentication/invitations#custom-flow) and you're not using Clerk Hosted Pages or Clerk Components.",
        }),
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
      ignore_existing: t.Optional(
        t.Union([
          t.Boolean({
            description:
              "Whether an invitation should be created if there is already an existing invitation for this email address, or it's claimed by another user.",
            default: false,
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
              'The number of days the invitation will be valid for. By default, the invitation expires after 30 days.',
          }),
          t.Null(),
        ]),
      ),
      template_slug: t.Optional(
        t.UnionEnum(['invitation', 'waitlist_invitation'], {
          description: 'The slug of the email template to use for the invitation email.',
          default: undefined,
        }),
      ),
    },
    { additionalProperties: false },
  ),
  CreateBulkInvitationsBody: t.Array(
    t.Object(
      {
        email_address: t.String({
          description: 'The email address the invitation will be sent to',
        }),
        public_metadata: t.Optional(
          t.Union([
            t.Object(
              {},
              {
                description:
                  "Metadata that will be attached to the newly created invitation.\nThe value of this property should be a well-formed JSON object.\nOnce the user accepts the invitation and signs up, these metadata will end up in the user's public metadata.",
              },
            ),
            t.Null(),
          ]),
        ),
        redirect_url: t.Optional(
          t.Union([
            t.String({
              description:
                'The URL where the user is redirected upon visiting the invitation link, where they can accept the invitation. Required if you have implemented a [custom flow for handling application invitations](/docs/custom-flows/invitations).',
            }),
            t.Null(),
          ]),
        ),
        notify: t.Optional(
          t.Union([
            t.Boolean({
              description:
                'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to true.',
              default: true,
            }),
            t.Null(),
          ]),
        ),
        ignore_existing: t.Optional(
          t.Union([
            t.Boolean({
              description:
                "Whether an invitation should be created if there is already an existing invitation for this email\naddress, or it's claimed by another user.",
              default: false,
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
                'The number of days the invitation will be valid for. By default, the invitation expires after 30 days.',
            }),
            t.Null(),
          ]),
        ),
        template_slug: t.Optional(
          t.UnionEnum(['invitation', 'waitlist_invitation'], {
            description: 'The slug of the email template to use for the invitation email.',
            default: 'invitation',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    { minItems: 1, maxItems: 10 },
  ),
  CreateBulkInvitationsResponse200: t.Array(InvitationSchema),
  DeleteInvitationParams: t.Object({ invitation_id: t.String() }),
  RevokeInvitationParams: t.Object({ invitation_id: t.String() }),
  RevokeInvitationResponse200: t.Intersect([
    InvitationSchema,
    t.Object({
      revoked: t.Optional(t.Literal(true, { example: true })),
      status: t.Optional(t.Literal('revoked', { example: 'revoked' })),
    }),
  ]),
} as const

export type InvitationsModel = {
  [k in keyof typeof InvitationsModel]: UnwrapSchema<(typeof InvitationsModel)[k]>
}
