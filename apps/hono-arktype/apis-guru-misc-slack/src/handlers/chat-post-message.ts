import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const chatPostMessageHandler = new Hono().post(
  '/chat.postMessage',
  sValidator('header', type({ token: 'string' })),
  sValidator(
    'form',
    type({
      'as_user?': type('string').describe(
        'Pass true to post the message as the authed user, instead of as a bot. Defaults to false. See [authorship](#authorship) below.',
      ),
      'attachments?': type('string').describe(
        'A JSON-based array of structured attachments, presented as a URL-encoded string.',
      ),
      'blocks?': type('string').describe(
        'A JSON-based array of structured blocks, presented as a URL-encoded string.',
      ),
      channel: type('string').describe(
        'Channel, private group, or IM channel to send message to. Can be an encoded ID, or a name. See [below](#channels) for more details.',
      ),
      'icon_emoji?': type('string').describe(
        'Emoji to use as the icon for this message. Overrides `icon_url`. Must be used in conjunction with `as_user` set to `false`, otherwise ignored. See [authorship](#authorship) below.',
      ),
      'icon_url?': type('string').describe(
        'URL to an image to use as the icon for this message. Must be used in conjunction with `as_user` set to false, otherwise ignored. See [authorship](#authorship) below.',
      ),
      'link_names?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Find and link channel names and usernames.'),
      'mrkdwn?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Disable Slack markup parsing by setting to `false`. Enabled by default.'),
      'parse?': type('string').describe(
        'Change how messages are treated. Defaults to `none`. See [below](#formatting).',
      ),
      'reply_broadcast?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Used in conjunction with `thread_ts` and indicates whether reply should be made visible to everyone in the channel or conversation. Defaults to `false`.',
        ),
      'text?': type('string').describe(
        'How this field works and whether it is required depends on other fields you use in your API call. [See below](#text_usage) for more detail.',
      ),
      'thread_ts?': type('string').describe(
        "Provide another message's `ts` value to make this message a reply. Avoid using a reply's `ts` value; use its parent instead.",
      ),
      'unfurl_links?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Pass true to enable unfurling of primarily text-based content.'),
      'unfurl_media?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Pass false to disable unfurling of media content.'),
      'username?': type('string').describe(
        "Set your bot's user name. Must be used in conjunction with `as_user` set to false, otherwise ignored. See [authorship](#authorship) below.",
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
