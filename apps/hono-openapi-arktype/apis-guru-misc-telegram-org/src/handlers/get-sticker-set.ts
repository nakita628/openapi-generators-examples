import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
            schema: resolver(type({ ok: 'boolean', result: StickerSetSchema })),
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
  validator('json', type({ name: type('string').describe('Name of the sticker set') })),
  validator('form', type({ name: type('string').describe('Name of the sticker set') })),
  (c) => { throw new Error('Not implemented') },
)
