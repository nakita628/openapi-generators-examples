import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema } from '../components'

export const setStickerPositionInSetHandler = new Hono().post(
  '/setStickerPositionInSet',
  describeRoute({
    description:
      'Use this method to move a sticker in a set created by the bot to a specific position. Returns *True* on success.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#setstickerpositioninset' },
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
      position: z.int().meta({ description: 'New sticker position in the set, zero-based' }),
      sticker: z.string().meta({ description: 'File identifier of the sticker' }),
    }),
  ),
  validator(
    'form',
    z.object({
      position: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'New sticker position in the set, zero-based' }),
      sticker: z.string().meta({ description: 'File identifier of the sticker' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
