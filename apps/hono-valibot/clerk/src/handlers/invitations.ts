import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const invitationsHandler = new Hono()
  .get(
    '/invitations',
    sValidator(
      'query',
      v.object({
        status: v.optional(v.picklist(['pending', 'accepted', 'revoked', 'expired'])),
        query: v.optional(v.string()),
        email_address: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        order_by: v.optional(v.string(), '-created_at'),
        paginated: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invitations',
    sValidator(
      'json',
      v.strictObject({
        email_address: v.pipe(
          v.string(),
          v.description('The email address the invitation will be sent to'),
        ),
        public_metadata: v.optional(
          v.pipe(
            v.any(),
            v.description(
              "Metadata that will be attached to the newly created invitation.\nThe value of this property should be a well-formed JSON object.\nOnce the user accepts the invitation and signs up, these metadata will end up in the user's public metadata.",
            ),
          ),
        ),
        redirect_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Optional URL which specifies where to redirect the user once they click the invitation link.\nThis is only required if you have implemented a [custom flow](https://clerk.com/docs/authentication/invitations#custom-flow) and you're not using Clerk Hosted Pages or Clerk Components.",
            ),
          ),
        ),
        notify: v.pipe(
          v.optional(v.nullable(v.boolean()), true),
          v.description(
            'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
          ),
        ),
        ignore_existing: v.pipe(
          v.optional(v.nullable(v.boolean()), false),
          v.description(
            "Whether an invitation should be created if there is already an existing invitation for this email address, or it's claimed by another user.",
          ),
        ),
        expires_in_days: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(365))),
            v.description(
              'The number of days the invitation will be valid for. By default, the invitation expires after 30 days.',
            ),
          ),
        ),
        template_slug: v.optional(
          v.pipe(
            v.picklist(['invitation', 'waitlist_invitation']),
            v.description('The slug of the email template to use for the invitation email.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invitations/bulk',
    sValidator(
      'json',
      v.pipe(
        v.array(
          v.strictObject({
            email_address: v.pipe(
              v.string(),
              v.description('The email address the invitation will be sent to'),
            ),
            public_metadata: v.optional(
              v.pipe(
                v.nullable(v.any()),
                v.description(
                  "Metadata that will be attached to the newly created invitation.\nThe value of this property should be a well-formed JSON object.\nOnce the user accepts the invitation and signs up, these metadata will end up in the user's public metadata.",
                ),
              ),
            ),
            redirect_url: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The URL where the user is redirected upon visiting the invitation link, where they can accept the invitation. Required if you have implemented a [custom flow for handling application invitations](/docs/custom-flows/invitations).',
                ),
              ),
            ),
            notify: v.pipe(
              v.optional(v.nullable(v.boolean()), true),
              v.description(
                'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to true.',
              ),
            ),
            ignore_existing: v.pipe(
              v.optional(v.nullable(v.boolean()), false),
              v.description(
                "Whether an invitation should be created if there is already an existing invitation for this email\naddress, or it's claimed by another user.",
              ),
            ),
            expires_in_days: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(365))),
                v.description(
                  'The number of days the invitation will be valid for. By default, the invitation expires after 30 days.',
                ),
              ),
            ),
            template_slug: v.pipe(
              v.optional(v.picklist(['invitation', 'waitlist_invitation']), 'invitation'),
              v.description('The slug of the email template to use for the invitation email.'),
            ),
          }),
        ),
        v.minLength(1),
        v.maxLength(10),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/invitations/:invitation_id',
    sValidator('param', v.object({ invitation_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invitations/:invitation_id/revoke',
    sValidator('param', v.object({ invitation_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
