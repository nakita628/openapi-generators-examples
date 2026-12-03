import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { AlbumSchema } from '../components'

export const restMethodFlickrPhotosetsGetListHandler = new Hono().get(
  '/rest?method=flickr.photosets.getList',
  describeRoute({
    description: 'Returns the albums belonging to the specified user',
    operationId: 'getAlbumsByPersonID',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'page?': 'number',
                'pages?': 'number',
                'perpage?': 'number',
                'photosets?': type(AlbumSchema).array(),
                'total?': 'number',
              }),
            ),
          },
        },
        description: 'OK',
      },
    },
    tags: ['Public'],
  }),
  validator(
    'query',
    type({
      api_key: 'string',
      user_id: 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
