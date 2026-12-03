import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ImageSchema, LinksSchema, ResourceLinkSchema } from '../components'

const t = initTRPC.create()

export const imagesRouter = t.router({
  getImages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ids[]': Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isUnique()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(ImageSchema)),
          links: Schema.optionalKey(LinksSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(ImageSchema),
          links: Schema.optionalKey(ResourceLinkSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
