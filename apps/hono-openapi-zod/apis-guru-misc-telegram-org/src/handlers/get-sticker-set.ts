import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema, StickerSetSchema } from '../components'

export const getStickerSetHandler = new Hono().post(
  '/getStickerSet',
  describeRoute({
    description:
      'Use this method to get a sticker set. On success, a [StickerSet](https://core.telegram.org/bots/api/#stickerset) object is returned.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#getstickerset' },
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(z.object({ ok: z.boolean().default(true), result: StickerSetSchema })),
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
    z.object({ name: z.string().meta({ description: 'Name of the sticker set' }) }),
  ),
  validator(
    'form',
    z.object({ name: z.string().meta({ description: 'Name of the sticker set' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
