import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AssetOrderBySchema,
  AssetOrderSchema,
  AssetVisibilitySchema,
  TimeBucketAssetResponseDtoSchema,
  TimeBucketsResponseDtoSchema,
} from '../components'

const t = initTRPC.create()

export const timelineRouter = t.router({
  getTimelineBucket: t.procedure
    .input(
      type({
        'albumId?': type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
        'bbox?': 'string',
        'hasCoordinates?': 'boolean',
        'isFavorite?': 'boolean',
        'isTrashed?': 'boolean',
        'key?': 'string',
        'order?': AssetOrderSchema,
        'orderBy?': AssetOrderBySchema,
        'personId?': type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
        'slug?': 'string',
        'tagId?': type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
        timeBucket: 'string',
        'userId?': type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
        'visibility?': AssetVisibilitySchema,
        'withCoordinates?': 'boolean',
        'withPartners?': 'boolean',
        'withStacked?': 'boolean',
      }),
    )
    .output(TimeBucketAssetResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimelineBuckets: t.procedure
    .input(
      type({
        'albumId?': type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
        'bbox?': 'string',
        'hasCoordinates?': 'boolean',
        'isFavorite?': 'boolean',
        'isTrashed?': 'boolean',
        'key?': 'string',
        'order?': AssetOrderSchema,
        'orderBy?': AssetOrderBySchema,
        'personId?': type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
        'slug?': 'string',
        'tagId?': type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
        'userId?': type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
        'visibility?': AssetVisibilitySchema,
        'withCoordinates?': 'boolean',
        'withPartners?': 'boolean',
        'withStacked?': 'boolean',
      }),
    )
    .output(type(TimeBucketsResponseDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
