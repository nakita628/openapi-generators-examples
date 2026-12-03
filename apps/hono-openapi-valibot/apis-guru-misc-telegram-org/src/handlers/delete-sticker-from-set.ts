import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({ sticker: v.pipe(v.string(), v.description('File identifier of the sticker')) }),
  ),
  validator(
    'form',
    v.object({ sticker: v.pipe(v.string(), v.description('File identifier of the sticker')) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
