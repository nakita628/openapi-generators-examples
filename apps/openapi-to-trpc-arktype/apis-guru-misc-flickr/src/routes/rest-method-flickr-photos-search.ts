import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PhotoSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrPhotosSearchRouter = t.router({
  getRestMethodFlickrPhotosSearch: t.procedure
    .input(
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
        'privacy_filter?': 'number',
        'bbox?': 'string',
        'accuracy?': 'string',
        'safe_search?': 'number',
        'content_type?': 'number',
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
        'radius?': 'number',
        'radius_units?': 'string',
        'is_commons?': 'boolean',
        'in_gallery?': 'boolean',
        'is_getty?': 'boolean',
        'per_page?': 'number',
        'page?': 'number',
      }),
    )
    .output(
      type({
        'page?': 'number',
        'pages?': 'number',
        'perpage?': 'number',
        'photos?': type(PhotoSchema).array(),
        'total?': 'number',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
