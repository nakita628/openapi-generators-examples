import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          'application/json': { schema: resolver(type({ ok: 'boolean', result: 'boolean' })) },
        },
        description: '',
      },
      default: {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: '',
      },
    },
  }),
  validator('json', type({ sticker: type('string').describe('File identifier of the sticker') })),
  validator('form', type({ sticker: type('string').describe('File identifier of the sticker') })),
  (c) => { throw new Error('Not implemented') },
)
