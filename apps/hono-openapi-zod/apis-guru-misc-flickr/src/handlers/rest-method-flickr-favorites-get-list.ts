import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { PhotoSchema } from '../components'

export const restMethodFlickrFavoritesGetListHandler = new Hono().get(
  '/rest?method=flickr.favorites.getList',
  describeRoute({
    description:
      "Returns a list of the user's favorite photos. Only photos which the calling user has permission to see are returned.",
    operationId: 'getFavoritesByPersonID',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                page: z.number().exactOptional(),
                pages: z.number().exactOptional(),
                perpage: z.number().exactOptional(),
                photos: z.array(PhotoSchema).exactOptional(),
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
      min_fave_date: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      max_fave_date: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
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
