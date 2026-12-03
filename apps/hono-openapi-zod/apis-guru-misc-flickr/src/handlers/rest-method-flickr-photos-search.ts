import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { PhotoSchema } from '../components'

export const restMethodFlickrPhotosSearchHandler = new Hono().get(
  '/rest?method=flickr.photos.search',
  describeRoute({
    description: 'Return a list of photos matching some criteria.',
    operationId: 'getMediaBySearch',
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
      text: z.string().exactOptional(),
      tags: z.string().exactOptional(),
      user_id: z.string().exactOptional(),
      min_upload_date: z.string().exactOptional(),
      max_upload_date: z.string().exactOptional(),
      min_taken_date: z.string().exactOptional(),
      max_taken_date: z.string().exactOptional(),
      license: z.string().exactOptional(),
      sort: z.string().exactOptional(),
      privacy_filter: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      bbox: z.string().exactOptional(),
      accuracy: z.string().exactOptional(),
      safe_search: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      content_type: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      machine_tags: z.string().exactOptional(),
      machine_tag_mode: z.string().exactOptional(),
      group_id: z.string().exactOptional(),
      contacts: z.string().exactOptional(),
      woe_id: z.string().exactOptional(),
      place_id: z.string().exactOptional(),
      media: z.string().exactOptional(),
      has_geo: z.string().exactOptional(),
      geo_context: z.string().exactOptional(),
      lat: z.string().exactOptional(),
      lon: z.string().exactOptional(),
      radius: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      radius_units: z.string().exactOptional(),
      is_commons: z.stringbool().exactOptional(),
      in_gallery: z.stringbool().exactOptional(),
      is_getty: z.stringbool().exactOptional(),
      per_page: z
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
