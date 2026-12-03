import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorSchema, UserProfilePhotosSchema } from '../components'

export const getUserProfilePhotosHandler = new Hono().post(
  '/getUserProfilePhotos',
  describeRoute({
    description:
      'Use this method to get a list of profile pictures for a user. Returns a [UserProfilePhotos](https://core.telegram.org/bots/api/#userprofilephotos) object.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#getuserprofilephotos' },
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.object({ ok: v.optional(v.boolean(), true), result: UserProfilePhotosSchema }),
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
      limit: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        v.description(
          'Limits the number of photos to be retrieved. Values between 1-100 are accepted. Defaults to 100.',
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Sequential number of the first photo to be returned. By default, all photos are returned.',
          ),
        ),
      ),
      user_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unique identifier of the target user'),
      ),
    }),
  ),
  validator(
    'form',
    v.object({
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          '100',
        ),
        v.description(
          'Limits the number of photos to be retrieved. Values between 1-100 are accepted. Defaults to 100.',
        ),
        v.metadata({ default: 100 }),
      ),
      offset: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'Sequential number of the first photo to be returned. By default, all photos are returned.',
          ),
        ),
      ),
      user_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Unique identifier of the target user'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
