import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            schema: resolver(
              v.object({ ok: v.optional(v.boolean(), true), result: StickerSetSchema }),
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
    v.object({ name: v.pipe(v.string(), v.description('Name of the sticker set')) }),
  ),
  validator(
    'form',
    v.object({ name: v.pipe(v.string(), v.description('Name of the sticker set')) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
