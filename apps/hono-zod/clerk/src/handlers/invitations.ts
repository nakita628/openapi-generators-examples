import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const invitationsHandler = new Hono()
  .get(
    '/invitations',
    sValidator(
      'query',
      z.object({
        status: z.enum(['pending', 'accepted', 'revoked', 'expired']).exactOptional(),
        query: z.string().exactOptional(),
        email_address: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        order_by: z.string().default('-created_at').exactOptional(),
        paginated: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invitations',
    sValidator(
      'json',
      z.strictObject({
        email_address: z
          .string()
          .meta({ description: 'The email address the invitation will be sent to' }),
        public_metadata: z
          .any()
          .meta({
            description:
              "Metadata that will be attached to the newly created invitation.\nThe value of this property should be a well-formed JSON object.\nOnce the user accepts the invitation and signs up, these metadata will end up in the user's public metadata.",
          })
          .exactOptional(),
        redirect_url: z
          .string()
          .meta({
            description:
              "Optional URL which specifies where to redirect the user once they click the invitation link.\nThis is only required if you have implemented a [custom flow](https://clerk.com/docs/authentication/invitations#custom-flow) and you're not using Clerk Hosted Pages or Clerk Components.",
          })
          .exactOptional(),
        notify: z
          .boolean()
          .nullable()
          .default(true)
          .meta({
            description:
              'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
          })
          .exactOptional(),
        ignore_existing: z
          .boolean()
          .nullable()
          .default(false)
          .meta({
            description:
              "Whether an invitation should be created if there is already an existing invitation for this email address, or it's claimed by another user.",
          })
          .exactOptional(),
        expires_in_days: z
          .int()
          .min(1)
          .max(365)
          .nullable()
          .meta({
            description:
              'The number of days the invitation will be valid for. By default, the invitation expires after 30 days.',
          })
          .exactOptional(),
        template_slug: z
          .enum(['invitation', 'waitlist_invitation'])
          .meta({ description: 'The slug of the email template to use for the invitation email.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invitations/bulk',
    sValidator(
      'json',
      z
        .array(
          z.strictObject({
            email_address: z
              .string()
              .meta({ description: 'The email address the invitation will be sent to' }),
            public_metadata: z
              .any()
              .nullable()
              .meta({
                description:
                  "Metadata that will be attached to the newly created invitation.\nThe value of this property should be a well-formed JSON object.\nOnce the user accepts the invitation and signs up, these metadata will end up in the user's public metadata.",
              })
              .exactOptional(),
            redirect_url: z
              .string()
              .nullable()
              .meta({
                description:
                  'The URL where the user is redirected upon visiting the invitation link, where they can accept the invitation. Required if you have implemented a [custom flow for handling application invitations](/docs/custom-flows/invitations).',
              })
              .exactOptional(),
            notify: z
              .boolean()
              .nullable()
              .default(true)
              .meta({
                description:
                  'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to true.',
              })
              .exactOptional(),
            ignore_existing: z
              .boolean()
              .nullable()
              .default(false)
              .meta({
                description:
                  "Whether an invitation should be created if there is already an existing invitation for this email\naddress, or it's claimed by another user.",
              })
              .exactOptional(),
            expires_in_days: z
              .int()
              .min(1)
              .max(365)
              .nullable()
              .meta({
                description:
                  'The number of days the invitation will be valid for. By default, the invitation expires after 30 days.',
              })
              .exactOptional(),
            template_slug: z
              .enum(['invitation', 'waitlist_invitation'])
              .default('invitation')
              .meta({
                description: 'The slug of the email template to use for the invitation email.',
              })
              .exactOptional(),
          }),
        )
        .min(1)
        .max(10),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/invitations/:invitation_id',
    sValidator('param', z.object({ invitation_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invitations/:invitation_id/revoke',
    sValidator('param', z.object({ invitation_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
