import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const promoteChatMemberHandler = new Hono().post(
  '/promoteChatMember',
  sValidator(
    'json',
    v.object({
      can_change_info: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Pass True, if the administrator can change chat title, photo and other settings',
          ),
        ),
      ),
      can_delete_messages: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Pass True, if the administrator can delete messages of other users'),
        ),
      ),
      can_edit_messages: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Pass True, if the administrator can edit messages of other users and can pin messages, channels only',
          ),
        ),
      ),
      can_invite_users: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Pass True, if the administrator can invite new users to the chat'),
        ),
      ),
      can_pin_messages: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Pass True, if the administrator can pin messages, supergroups only'),
        ),
      ),
      can_post_messages: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Pass True, if the administrator can create channel posts, channels only'),
        ),
      ),
      can_promote_members: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Pass True, if the administrator can add new administrators with a subset of their own privileges or demote administrators that he has promoted, directly or indirectly (promoted by administrators that were appointed by him)',
          ),
        ),
      ),
      can_restrict_members: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Pass True, if the administrator can restrict, ban or unban chat members'),
        ),
      ),
      chat_id: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.string()]),
        v.description(
          'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        ),
      ),
      is_anonymous: v.optional(
        v.pipe(
          v.boolean(),
          v.description("Pass *True*, if the administrator's presence in the chat is hidden"),
        ),
      ),
      user_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unique identifier of the target user'),
      ),
    }),
  ),
  sValidator(
    'form',
    v.object({
      can_change_info: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'Pass True, if the administrator can change chat title, photo and other settings',
          ),
        ),
      ),
      can_delete_messages: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Pass True, if the administrator can delete messages of other users'),
        ),
      ),
      can_edit_messages: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'Pass True, if the administrator can edit messages of other users and can pin messages, channels only',
          ),
        ),
      ),
      can_invite_users: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Pass True, if the administrator can invite new users to the chat'),
        ),
      ),
      can_pin_messages: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Pass True, if the administrator can pin messages, supergroups only'),
        ),
      ),
      can_post_messages: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Pass True, if the administrator can create channel posts, channels only'),
        ),
      ),
      can_promote_members: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'Pass True, if the administrator can add new administrators with a subset of their own privileges or demote administrators that he has promoted, directly or indirectly (promoted by administrators that were appointed by him)',
          ),
        ),
      ),
      can_restrict_members: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Pass True, if the administrator can restrict, ban or unban chat members'),
        ),
      ),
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
          'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        ),
      ),
      is_anonymous: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description("Pass *True*, if the administrator's presence in the chat is hidden"),
        ),
      ),
      user_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Unique identifier of the target user'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
