import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FeatureCollectionTagSchema, StaticOverlayFeatureSchema } from '../components'

const t = initTRPC.create()

export const styleRouter = t.router({
  getStyleStyleId: t.procedure.input(type({ style_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStyleStyleIdZXYFormat: t.procedure
    .input(
      type({
        style_id: 'string',
        z: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        x: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        y: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        format: type("'png' | 'jpg' | 'webp'").describe('Image format requested in the URL.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStyleStyleIdStaticCameraSizeFormat: t.procedure
    .input(
      type({
        style_id: 'string',
        camera: 'string',
        size: 'string',
        format: type("'png' | 'jpg' | 'webp'").describe('Image format requested in the URL.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStyleStyleIdStaticCameraSizeFormat: t.procedure
    .input(
      type({
        style_id: 'string',
        camera: 'string',
        size: 'string',
        format: type("'png' | 'jpg' | 'webp'").describe('Image format requested in the URL.'),
        features: type(StaticOverlayFeatureSchema)
          .array()
          .describe('Features to overlay on the rendered base map, in draw order.'),
        type: FeatureCollectionTagSchema.describe(
          '`GeoJSON` type discriminator. Must be `"FeatureCollection"`.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
