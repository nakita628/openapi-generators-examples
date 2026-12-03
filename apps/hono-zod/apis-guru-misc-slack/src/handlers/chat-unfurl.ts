import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const chatUnfurlHandler = new Hono().post(
  '/chat.unfurl',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      channel: z.string().meta({ description: 'Channel ID of the message' }),
      ts: z.string().meta({ description: 'Timestamp of the message to add unfurl behavior to.' }),
      unfurls: z
        .string()
        .meta({
          description:
            'URL-encoded JSON map with keys set to URLs featured in the the message, pointing to their unfurl blocks or message attachments.',
        })
        .exactOptional(),
      user_auth_message: z
        .string()
        .meta({
          description:
            'Provide a simply-formatted string to send as an ephemeral message to the user as invitation to authenticate further and enable full unfurling behavior',
        })
        .exactOptional(),
      user_auth_required: z
        .stringbool()
        .meta({
          description:
            'Set to `true` or `1` to indicate the user must install your Slack app to trigger unfurls for this domain',
        })
        .exactOptional(),
      user_auth_url: z
        .string()
        .meta({
          description:
            'Send users to this custom URL where they will complete authentication in your app to fully trigger unfurling. Value should be properly URL-encoded.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
