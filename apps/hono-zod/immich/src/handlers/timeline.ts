import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AssetOrderSchema, AssetOrderBySchema, AssetVisibilitySchema } from '../components'

export const timelineHandler = new Hono()
  .get(
    '/timeline/bucket',
    sValidator(
      'query',
      z.object({
        albumId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        bbox: z
          .string()
          .meta({ examples: ['11.075683,49.416711,11.117589,49.454875'] })
          .exactOptional(),
        hasCoordinates: z.stringbool().exactOptional(),
        isFavorite: z.stringbool().exactOptional(),
        isTrashed: z.stringbool().exactOptional(),
        key: z.string().exactOptional(),
        order: AssetOrderSchema.exactOptional(),
        orderBy: AssetOrderBySchema.exactOptional(),
        personId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        slug: z.string().exactOptional(),
        tagId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        timeBucket: z.string().meta({ examples: ['2024-01-01T00:00:00.000Z'] }),
        userId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        visibility: AssetVisibilitySchema.exactOptional(),
        withCoordinates: z.stringbool().exactOptional(),
        withPartners: z.stringbool().exactOptional(),
        withStacked: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timeline/buckets',
    sValidator(
      'query',
      z.object({
        albumId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        bbox: z
          .string()
          .meta({ examples: ['11.075683,49.416711,11.117589,49.454875'] })
          .exactOptional(),
        hasCoordinates: z.stringbool().exactOptional(),
        isFavorite: z.stringbool().exactOptional(),
        isTrashed: z.stringbool().exactOptional(),
        key: z.string().exactOptional(),
        order: AssetOrderSchema.exactOptional(),
        orderBy: AssetOrderBySchema.exactOptional(),
        personId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        slug: z.string().exactOptional(),
        tagId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        userId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        visibility: AssetVisibilitySchema.exactOptional(),
        withCoordinates: z.stringbool().exactOptional(),
        withPartners: z.stringbool().exactOptional(),
        withStacked: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
