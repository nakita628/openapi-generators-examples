import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const chatUnfurlHandler = new Hono().post(
  '/chat.unfurl',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.object({
      channel: v.pipe(v.string(), v.description('Channel ID of the message')),
      ts: v.pipe(v.string(), v.description('Timestamp of the message to add unfurl behavior to.')),
      unfurls: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'URL-encoded JSON map with keys set to URLs featured in the the message, pointing to their unfurl blocks or message attachments.',
          ),
        ),
      ),
      user_auth_message: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Provide a simply-formatted string to send as an ephemeral message to the user as invitation to authenticate further and enable full unfurling behavior',
          ),
        ),
      ),
      user_auth_required: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'Set to `true` or `1` to indicate the user must install your Slack app to trigger unfurls for this domain',
          ),
        ),
      ),
      user_auth_url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Send users to this custom URL where they will complete authentication in your app to fully trigger unfurling. Value should be properly URL-encoded.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
