import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({
                'page?': 'number',
                'pages?': 'number',
                'perpage?': 'number',
                'photos?': type(PhotoSchema).array(),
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
      'text?': 'string',
      'tags?': 'string',
      'user_id?': 'string',
      'min_upload_date?': 'string',
      'max_upload_date?': 'string',
      'min_taken_date?': 'string',
      'max_taken_date?': 'string',
      'license?': 'string',
      'sort?': 'string',
      'privacy_filter?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'bbox?': 'string',
      'accuracy?': 'string',
      'safe_search?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'content_type?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'machine_tags?': 'string',
      'machine_tag_mode?': 'string',
      'group_id?': 'string',
      'contacts?': 'string',
      'woe_id?': 'string',
      'place_id?': 'string',
      'media?': 'string',
      'has_geo?': 'string',
      'geo_context?': 'string',
      'lat?': 'string',
      'lon?': 'string',
      'radius?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'radius_units?': 'string',
      'is_commons?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'in_gallery?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'is_getty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
