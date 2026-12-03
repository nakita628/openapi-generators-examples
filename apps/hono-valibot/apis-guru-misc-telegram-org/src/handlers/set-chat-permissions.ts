import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ChatPermissionsSchema } from '../components'

export const setChatPermissionsHandler = new Hono().post(
  '/setChatPermissions',
  sValidator(
    'json',
    v.object({
      chat_id: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.string()]),
        v.description(
          'Unique identifier for the target chat or username of the target supergroup (in the format `@supergroupusername`)',
        ),
      ),
      permissions: ChatPermissionsSchema,
    }),
  ),
  sValidator(
    'form',
    v.object({
      chat_id: v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.string(),
        ]),
        v.description(
          'Unique identifier for the target chat or username of the target supergroup (in the format `@supergroupusername`)',
        ),
      ),
      permissions: v.pipe(
        v.partial(
          v.object({
            can_add_web_page_previews: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                '*Optional*. True, if the user is allowed to add web page previews to their messages, implies can\\_send\\_media\\_messages',
              ),
            ),
            can_change_info: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                '*Optional*. True, if the user is allowed to change the chat title, photo and other settings. Ignored in public supergroups',
              ),
            ),
            can_invite_users: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                '*Optional*. True, if the user is allowed to invite new users to the chat',
              ),
            ),
            can_pin_messages: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                '*Optional*. True, if the user is allowed to pin messages. Ignored in public supergroups',
              ),
            ),
            can_send_media_messages: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                '*Optional*. True, if the user is allowed to send audios, documents, photos, videos, video notes and voice notes, implies can\\_send\\_messages',
              ),
            ),
            can_send_messages: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                '*Optional*. True, if the user is allowed to send text messages, contacts, locations and venues',
              ),
            ),
            can_send_other_messages: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                '*Optional*. True, if the user is allowed to send animations, games, stickers and use inline bots, implies can\\_send\\_media\\_messages',
              ),
            ),
            can_send_polls: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                '*Optional*. True, if the user is allowed to send polls, implies can\\_send\\_messages',
              ),
            ),
          }),
        ),
        v.description(
          'Describes actions that a non-administrator user is allowed to take in a chat.',
        ),
        v.metadata({
          externalDocs: { url: 'https://core.telegram.org/bots/api/#chatpermissions' },
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
