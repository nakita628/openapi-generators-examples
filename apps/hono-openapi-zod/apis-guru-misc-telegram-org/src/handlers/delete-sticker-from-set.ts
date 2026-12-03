import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema } from '../components'

export const deleteStickerFromSetHandler = new Hono().post(
  '/deleteStickerFromSet',
  describeRoute({
    description:
      'Use this method to delete a sticker from a set created by the bot. Returns *True* on success.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#deletestickerfromset' },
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
    z.object({ sticker: z.string().meta({ description: 'File identifier of the sticker' }) }),
  ),
  validator(
    'form',
    z.object({ sticker: z.string().meta({ description: 'File identifier of the sticker' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
