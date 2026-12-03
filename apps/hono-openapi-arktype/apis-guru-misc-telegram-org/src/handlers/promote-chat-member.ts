import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorSchema } from '../components'

export const promoteChatMemberHandler = new Hono().post(
  '/promoteChatMember',
  describeRoute({
    description:
      'Use this method to promote or demote a user in a supergroup or a channel. The bot must be an administrator in the chat for this to work and must have the appropriate admin rights. Pass *False* for all boolean parameters to demote a user. Returns *True* on success.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#promotechatmember' },
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(type({ ok: 'boolean', result: 'boolean' })) },
        },
        description: '',
      },
      default: {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: '',
      },
    },
  }),
  validator(
    'json',
    type({
      'can_change_info?': type('boolean').describe(
        'Pass True, if the administrator can change chat title, photo and other settings',
      ),
      'can_delete_messages?': type('boolean').describe(
        'Pass True, if the administrator can delete messages of other users',
      ),
      'can_edit_messages?': type('boolean').describe(
        'Pass True, if the administrator can edit messages of other users and can pin messages, channels only',
      ),
      'can_invite_users?': type('boolean').describe(
        'Pass True, if the administrator can invite new users to the chat',
      ),
      'can_pin_messages?': type('boolean').describe(
        'Pass True, if the administrator can pin messages, supergroups only',
      ),
      'can_post_messages?': type('boolean').describe(
        'Pass True, if the administrator can create channel posts, channels only',
      ),
      'can_promote_members?': type('boolean').describe(
        'Pass True, if the administrator can add new administrators with a subset of their own privileges or demote administrators that he has promoted, directly or indirectly (promoted by administrators that were appointed by him)',
      ),
      'can_restrict_members?': type('boolean').describe(
        'Pass True, if the administrator can restrict, ban or unban chat members',
      ),
      chat_id: type('number.integer | string').describe(
        'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
      ),
      'is_anonymous?': type('boolean').describe(
        "Pass *True*, if the administrator's presence in the chat is hidden",
      ),
      user_id: type('number.integer').describe('Unique identifier of the target user'),
    }),
  ),
  validator(
    'form',
    type({
      'can_change_info?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Pass True, if the administrator can change chat title, photo and other settings',
        ),
      'can_delete_messages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Pass True, if the administrator can delete messages of other users'),
      'can_edit_messages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Pass True, if the administrator can edit messages of other users and can pin messages, channels only',
        ),
      'can_invite_users?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Pass True, if the administrator can invite new users to the chat'),
      'can_pin_messages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Pass True, if the administrator can pin messages, supergroups only'),
      'can_post_messages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Pass True, if the administrator can create channel posts, channels only'),
      'can_promote_members?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Pass True, if the administrator can add new administrators with a subset of their own privileges or demote administrators that he has promoted, directly or indirectly (promoted by administrators that were appointed by him)',
        ),
      'can_restrict_members?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Pass True, if the administrator can restrict, ban or unban chat members'),
      chat_id: type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            type('string'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        ),
      'is_anonymous?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe("Pass *True*, if the administrator's presence in the chat is hidden"),
      user_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Unique identifier of the target user'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
