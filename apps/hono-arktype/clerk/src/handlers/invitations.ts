import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const invitationsHandler = new Hono()
  .get(
    '/invitations',
    sValidator(
      'query',
      type({
        'status?': "'pending' | 'accepted' | 'revoked' | 'expired'",
        'query?': 'string',
        'email_address?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'order_by?': 'string',
        'paginated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invitations',
    sValidator(
      'json',
      type({
        email_address: type('string').describe('The email address the invitation will be sent to'),
        'public_metadata?': type('unknown').describe(
          "Metadata that will be attached to the newly created invitation.\nThe value of this property should be a well-formed JSON object.\nOnce the user accepts the invitation and signs up, these metadata will end up in the user's public metadata.",
        ),
        'redirect_url?': type('string').describe(
          "Optional URL which specifies where to redirect the user once they click the invitation link.\nThis is only required if you have implemented a [custom flow](https://clerk.com/docs/authentication/invitations#custom-flow) and you're not using Clerk Hosted Pages or Clerk Components.",
        ),
        'notify?': type('boolean | null').describe(
          'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
        ),
        'ignore_existing?': type('boolean | null').describe(
          "Whether an invitation should be created if there is already an existing invitation for this email address, or it's claimed by another user.",
        ),
        'expires_in_days?': type('number.integer >= 1 & number.integer <= 365 | null').describe(
          'The number of days the invitation will be valid for. By default, the invitation expires after 30 days.',
        ),
        'template_slug?': type("'invitation' | 'waitlist_invitation'").describe(
          'The slug of the email template to use for the invitation email.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invitations/bulk',
    sValidator(
      'json',
      type(
        type(
          type({
            email_address: type('string').describe(
              'The email address the invitation will be sent to',
            ),
            'public_metadata?': type('unknown | null').describe(
              "Metadata that will be attached to the newly created invitation.\nThe value of this property should be a well-formed JSON object.\nOnce the user accepts the invitation and signs up, these metadata will end up in the user's public metadata.",
            ),
            'redirect_url?': type('string | null').describe(
              'The URL where the user is redirected upon visiting the invitation link, where they can accept the invitation. Required if you have implemented a [custom flow for handling application invitations](/docs/custom-flows/invitations).',
            ),
            'notify?': type('boolean | null').describe(
              'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to true.',
            ),
            'ignore_existing?': type('boolean | null').describe(
              "Whether an invitation should be created if there is already an existing invitation for this email\naddress, or it's claimed by another user.",
            ),
            'expires_in_days?': type('number.integer >= 1 & number.integer <= 365 | null').describe(
              'The number of days the invitation will be valid for. By default, the invitation expires after 30 days.',
            ),
            'template_slug?': type("'invitation' | 'waitlist_invitation'").describe(
              'The slug of the email template to use for the invitation email.',
            ),
            '+': 'reject',
          }),
        ).array(),
      ).and(type('1 <= unknown[] <= 10')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/invitations/:invitation_id',
    sValidator('param', type({ invitation_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invitations/:invitation_id/revoke',
    sValidator('param', type({ invitation_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
