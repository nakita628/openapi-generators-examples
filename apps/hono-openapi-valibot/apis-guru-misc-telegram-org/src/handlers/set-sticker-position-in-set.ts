import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      position: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('New sticker position in the set, zero-based'),
      ),
      sticker: v.pipe(v.string(), v.description('File identifier of the sticker')),
    }),
  ),
  validator(
    'form',
    v.object({
      position: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('New sticker position in the set, zero-based'),
      ),
      sticker: v.pipe(v.string(), v.description('File identifier of the sticker')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
