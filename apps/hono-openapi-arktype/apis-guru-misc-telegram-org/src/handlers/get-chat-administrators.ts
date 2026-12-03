import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ChatMemberSchema, ErrorSchema } from '../components'

export const getChatAdministratorsHandler = new Hono().post(
  '/getChatAdministrators',
  describeRoute({
    description:
      'Use this method to get a list of administrators in a chat. On success, returns an Array of [ChatMember](https://core.telegram.org/bots/api/#chatmember) objects that contains information about all chat administrators except other bots. If the chat is a group or a supergroup and no administrators were appointed, only the creator will be returned.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#getchatadministrators' },
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(type({ ok: 'boolean', result: type(ChatMemberSchema).array() })),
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
    type({
      chat_id: type('number.integer | string').describe(
        'Unique identifier for the target chat or username of the target supergroup or channel (in the format `@channelusername`)',
      ),
    }),
  ),
  validator(
    'form',
    type({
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
          'Unique identifier for the target chat or username of the target supergroup or channel (in the format `@channelusername`)',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
