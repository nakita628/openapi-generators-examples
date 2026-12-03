import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          'application/json': {
            schema: resolver(
              z.object({ ok: z.boolean().default(true), result: z.boolean().default(true) }),
            ),
          },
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
    z.object({
      can_change_info: z
        .boolean()
        .meta({
          description:
            'Pass True, if the administrator can change chat title, photo and other settings',
        })
        .exactOptional(),
      can_delete_messages: z
        .boolean()
        .meta({ description: 'Pass True, if the administrator can delete messages of other users' })
        .exactOptional(),
      can_edit_messages: z
        .boolean()
        .meta({
          description:
            'Pass True, if the administrator can edit messages of other users and can pin messages, channels only',
        })
        .exactOptional(),
      can_invite_users: z
        .boolean()
        .meta({ description: 'Pass True, if the administrator can invite new users to the chat' })
        .exactOptional(),
      can_pin_messages: z
        .boolean()
        .meta({ description: 'Pass True, if the administrator can pin messages, supergroups only' })
        .exactOptional(),
      can_post_messages: z
        .boolean()
        .meta({
          description: 'Pass True, if the administrator can create channel posts, channels only',
        })
        .exactOptional(),
      can_promote_members: z
        .boolean()
        .meta({
          description:
            'Pass True, if the administrator can add new administrators with a subset of their own privileges or demote administrators that he has promoted, directly or indirectly (promoted by administrators that were appointed by him)',
        })
        .exactOptional(),
      can_restrict_members: z
        .boolean()
        .meta({
          description: 'Pass True, if the administrator can restrict, ban or unban chat members',
        })
        .exactOptional(),
      chat_id: z
        .union([z.int(), z.string()])
        .meta({
          description:
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        }),
      is_anonymous: z
        .boolean()
        .meta({ description: "Pass *True*, if the administrator's presence in the chat is hidden" })
        .exactOptional(),
      user_id: z.int().meta({ description: 'Unique identifier of the target user' }),
    }),
  ),
  validator(
    'form',
    z.object({
      can_change_info: z
        .stringbool()
        .meta({
          description:
            'Pass True, if the administrator can change chat title, photo and other settings',
        })
        .exactOptional(),
      can_delete_messages: z
        .stringbool()
        .meta({ description: 'Pass True, if the administrator can delete messages of other users' })
        .exactOptional(),
      can_edit_messages: z
        .stringbool()
        .meta({
          description:
            'Pass True, if the administrator can edit messages of other users and can pin messages, channels only',
        })
        .exactOptional(),
      can_invite_users: z
        .stringbool()
        .meta({ description: 'Pass True, if the administrator can invite new users to the chat' })
        .exactOptional(),
      can_pin_messages: z
        .stringbool()
        .meta({ description: 'Pass True, if the administrator can pin messages, supergroups only' })
        .exactOptional(),
      can_post_messages: z
        .stringbool()
        .meta({
          description: 'Pass True, if the administrator can create channel posts, channels only',
        })
        .exactOptional(),
      can_promote_members: z
        .stringbool()
        .meta({
          description:
            'Pass True, if the administrator can add new administrators with a subset of their own privileges or demote administrators that he has promoted, directly or indirectly (promoted by administrators that were appointed by him)',
        })
        .exactOptional(),
      can_restrict_members: z
        .stringbool()
        .meta({
          description: 'Pass True, if the administrator can restrict, ban or unban chat members',
        })
        .exactOptional(),
      chat_id: z
        .union([
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          z.string(),
        ])
        .meta({
          description:
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        }),
      is_anonymous: z
        .stringbool()
        .meta({ description: "Pass *True*, if the administrator's presence in the chat is hidden" })
        .exactOptional(),
      user_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Unique identifier of the target user' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
