import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({ ok: z.boolean().default(true), result: UserProfilePhotosSchema }),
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
      limit: z
        .int()
        .min(1)
        .max(100)
        .default(100)
        .meta({
          description:
            'Limits the number of photos to be retrieved. Values between 1-100 are accepted. Defaults to 100.',
        })
        .exactOptional(),
      offset: z
        .int()
        .meta({
          description:
            'Sequential number of the first photo to be returned. By default, all photos are returned.',
        })
        .exactOptional(),
      user_id: z.int().meta({ description: 'Unique identifier of the target user' }),
    }),
  ),
  validator(
    'form',
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .meta({
          description:
            'Limits the number of photos to be retrieved. Values between 1-100 are accepted. Defaults to 100.',
        })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({
          description:
            'Sequential number of the first photo to be returned. By default, all photos are returned.',
        })
        .exactOptional(),
      user_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Unique identifier of the target user' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
