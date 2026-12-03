import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const chatScheduleMessageHandler = new Hono().post(
  '/chat.scheduleMessage',
  sValidator('header', type({ 'token?': 'string' })),
  sValidator(
    'form',
    type({
      'as_user?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Pass true to post the message as the authed user, instead of as a bot. Defaults to false. See [chat.postMessage](chat.postMessage#authorship).',
        ),
      'attachments?': type('string').describe(
        'A JSON-based array of structured attachments, presented as a URL-encoded string.',
      ),
      'blocks?': type('string').describe(
        'A JSON-based array of structured blocks, presented as a URL-encoded string.',
      ),
      'channel?': type('string').describe(
        'Channel, private group, or DM channel to send message to. Can be an encoded ID, or a name. See [below](#channels) for more details.',
      ),
      'link_names?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Find and link channel names and usernames.'),
      'parse?': type('string').describe(
        'Change how messages are treated. Defaults to `none`. See [chat.postMessage](chat.postMessage#formatting).',
      ),
      'post_at?': type('string').describe(
        'Unix EPOCH timestamp of time in future to send the message.',
      ),
      'reply_broadcast?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Used in conjunction with `thread_ts` and indicates whether reply should be made visible to everyone in the channel or conversation. Defaults to `false`.',
        ),
      'text?': type('string').describe(
        'How this field works and whether it is required depends on other fields you use in your API call. [See below](#text_usage) for more detail.',
      ),
      'thread_ts?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe(
          "Provide another message's `ts` value to make this message a reply. Avoid using a reply's `ts` value; use its parent instead.",
        ),
      'unfurl_links?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Pass true to enable unfurling of primarily text-based content.'),
      'unfurl_media?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Pass false to disable unfurling of media content.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
