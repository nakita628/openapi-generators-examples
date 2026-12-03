import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator(
    'json',
    type({
      position: type('number.integer').describe('New sticker position in the set, zero-based'),
      sticker: type('string').describe('File identifier of the sticker'),
    }),
  ),
  validator(
    'form',
    type({
      position: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('New sticker position in the set, zero-based'),
      sticker: type('string').describe('File identifier of the sticker'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
