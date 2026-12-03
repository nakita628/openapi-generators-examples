import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
            schema: resolver(type({ ok: 'boolean', result: UserProfilePhotosSchema })),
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
    type({
      'limit?': type('number.integer >= 1 & number.integer <= 100').describe(
        'Limits the number of photos to be retrieved. Values between 1-100 are accepted. Defaults to 100.',
      ),
      'offset?': type('number.integer').describe(
        'Sequential number of the first photo to be returned. By default, all photos are returned.',
      ),
      user_id: type('number.integer').describe('Unique identifier of the target user'),
    }),
  ),
  validator(
    'form',
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe(
          'Limits the number of photos to be retrieved. Values between 1-100 are accepted. Defaults to 100.',
        ),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'Sequential number of the first photo to be returned. By default, all photos are returned.',
        ),
      user_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Unique identifier of the target user'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
