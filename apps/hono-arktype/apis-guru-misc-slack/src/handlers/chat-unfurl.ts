import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const chatUnfurlHandler = new Hono().post(
  '/chat.unfurl',
  sValidator('header', type({ token: 'string' })),
  sValidator(
    'form',
    type({
      channel: type('string').describe('Channel ID of the message'),
      ts: type('string').describe('Timestamp of the message to add unfurl behavior to.'),
      'unfurls?': type('string').describe(
        'URL-encoded JSON map with keys set to URLs featured in the the message, pointing to their unfurl blocks or message attachments.',
      ),
      'user_auth_message?': type('string').describe(
        'Provide a simply-formatted string to send as an ephemeral message to the user as invitation to authenticate further and enable full unfurling behavior',
      ),
      'user_auth_required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Set to `true` or `1` to indicate the user must install your Slack app to trigger unfurls for this domain',
        ),
      'user_auth_url?': type('string').describe(
        'Send users to this custom URL where they will complete authentication in your app to fully trigger unfurling. Value should be properly URL-encoded.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
