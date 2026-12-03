import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorSchema } from '../components'

export const getChatMembersCountHandler = new Hono().post(
  '/getChatMembersCount',
  describeRoute({
    description:
      'Use this method to get the number of members in a chat. Returns *Int* on success.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#getchatmemberscount' },
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(type({ ok: 'boolean', result: 'number.integer' })),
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
