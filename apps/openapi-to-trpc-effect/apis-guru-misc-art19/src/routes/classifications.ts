import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ClassificationSchema, LinksSchema, ResourceLinkSchema } from '../components'

const t = initTRPC.create()

export const classificationsRouter = t.router({
  getClassifications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ids[]': Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isUnique()),
          ),
          'page[number]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          'page[size]': Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['AlternateFeedType', 'Genre', 'Industry', 'Language', 'MediaRating']),
          ),
          q: Schema.optionalKey(Schema.String),
          is_country: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(
            Schema.Array(Schema.Literals(['created_at', 'updated_at', 'value'])),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(ClassificationSchema)),
          links: Schema.optionalKey(LinksSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassificationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(ClassificationSchema),
          links: Schema.optionalKey(ResourceLinkSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
