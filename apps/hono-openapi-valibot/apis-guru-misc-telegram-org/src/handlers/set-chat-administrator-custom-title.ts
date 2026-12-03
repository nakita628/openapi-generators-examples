import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorSchema } from '../components'

export const setChatAdministratorCustomTitleHandler = new Hono().post(
  '/setChatAdministratorCustomTitle',
  describeRoute({
    description:
      'Use this method to set a custom title for an administrator in a supergroup promoted by the bot. Returns *True* on success.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#setchatadministratorcustomtitle' },
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.object({
                ok: v.optional(v.boolean(), true),
                result: v.optional(v.boolean(), true),
              }),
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
    v.object({
      chat_id: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.string()]),
        v.description(
          'Unique identifier for the target chat or username of the target supergroup (in the format `@supergroupusername`)',
        ),
      ),
      custom_title: v.pipe(
        v.string(),
        v.description(
          'New custom title for the administrator; 0-16 characters, emoji are not allowed',
        ),
      ),
      user_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unique identifier of the target user'),
      ),
    }),
  ),
  validator(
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
      custom_title: v.pipe(
        v.string(),
        v.description(
          'New custom title for the administrator; 0-16 characters, emoji are not allowed',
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
