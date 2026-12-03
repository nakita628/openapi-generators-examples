import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  page: v.number(),
                  pages: v.number(),
                  perpage: v.number(),
                  photos: v.array(PhotoSchema),
                  total: v.number(),
                }),
              ),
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
    v.object({
      api_key: v.string(),
      text: v.optional(v.string()),
      tags: v.optional(v.string()),
      user_id: v.optional(v.string()),
      min_upload_date: v.optional(v.string()),
      max_upload_date: v.optional(v.string()),
      min_taken_date: v.optional(v.string()),
      max_taken_date: v.optional(v.string()),
      license: v.optional(v.string()),
      sort: v.optional(v.string()),
      privacy_filter: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      bbox: v.optional(v.string()),
      accuracy: v.optional(v.string()),
      safe_search: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      content_type: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      machine_tags: v.optional(v.string()),
      machine_tag_mode: v.optional(v.string()),
      group_id: v.optional(v.string()),
      contacts: v.optional(v.string()),
      woe_id: v.optional(v.string()),
      place_id: v.optional(v.string()),
      media: v.optional(v.string()),
      has_geo: v.optional(v.string()),
      geo_context: v.optional(v.string()),
      lat: v.optional(v.string()),
      lon: v.optional(v.string()),
      radius: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      radius_units: v.optional(v.string()),
      is_commons: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      in_gallery: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      is_getty: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
