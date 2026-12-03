import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                page: z.number().exactOptional(),
                pages: z.number().exactOptional(),
                perpage: z.number().exactOptional(),
                photosets: z.array(AlbumSchema).exactOptional(),
                total: z.number().exactOptional(),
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
    z.object({
      api_key: z.string(),
      user_id: z.string(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
