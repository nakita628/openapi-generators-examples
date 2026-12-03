import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema } from '../components'

export const setChatDescriptionHandler = new Hono().post(
  '/setChatDescription',
  describeRoute({
    description:
      'Use this method to change the description of a group, a supergroup or a channel. The bot must be an administrator in the chat for this to work and must have the appropriate admin rights. Returns *True* on success.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#setchatdescription' },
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
      chat_id: z
        .union([z.int(), z.string()])
        .meta({
          description:
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        }),
      description: z
        .string()
        .meta({ description: 'New chat description, 0-255 characters' })
        .exactOptional(),
    }),
  ),
  validator(
    'form',
    z.object({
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
      description: z
        .string()
        .meta({ description: 'New chat description, 0-255 characters' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
