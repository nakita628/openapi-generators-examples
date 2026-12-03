import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const chatScheduleMessageHandler = new Hono().post(
  '/chat.scheduleMessage',
  sValidator('header', v.partial(v.object({ token: v.string() }))),
  sValidator(
    'form',
    v.partial(
      v.object({
        as_user: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'Pass true to post the message as the authed user, instead of as a bot. Defaults to false. See [chat.postMessage](chat.postMessage#authorship).',
          ),
        ),
        attachments: v.pipe(
          v.string(),
          v.description(
            'A JSON-based array of structured attachments, presented as a URL-encoded string.',
          ),
        ),
        blocks: v.pipe(
          v.string(),
          v.description(
            'A JSON-based array of structured blocks, presented as a URL-encoded string.',
          ),
        ),
        channel: v.pipe(
          v.string(),
          v.description(
            'Channel, private group, or DM channel to send message to. Can be an encoded ID, or a name. See [below](#channels) for more details.',
          ),
        ),
        link_names: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Find and link channel names and usernames.'),
        ),
        parse: v.pipe(
          v.string(),
          v.description(
            'Change how messages are treated. Defaults to `none`. See [chat.postMessage](chat.postMessage#formatting).',
          ),
        ),
        post_at: v.pipe(
          v.string(),
          v.description('Unix EPOCH timestamp of time in future to send the message.'),
        ),
        reply_broadcast: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'Used in conjunction with `thread_ts` and indicates whether reply should be made visible to everyone in the channel or conversation. Defaults to `false`.',
          ),
        ),
        text: v.pipe(
          v.string(),
          v.description(
            'How this field works and whether it is required depends on other fields you use in your API call. [See below](#text_usage) for more detail.',
          ),
        ),
        thread_ts: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description(
            "Provide another message's `ts` value to make this message a reply. Avoid using a reply's `ts` value; use its parent instead.",
          ),
        ),
        unfurl_links: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Pass true to enable unfurling of primarily text-based content.'),
        ),
        unfurl_media: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Pass false to disable unfurling of media content.'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
