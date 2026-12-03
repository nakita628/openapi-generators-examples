import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ClassificationInclusionSchema, LinksSchema, ResourceLinkSchema } from '../components'

const t = initTRPC.create()

export const classificationInclusionsRouter = t.router({
  getClassificationInclusions: t.procedure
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
          classification_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          classification_type: Schema.optionalKey(
            Schema.Literals(['AlternateFeedType', 'Genre', 'Industry', 'Language', 'MediaRating']),
          ),
          classified_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          classified_type: Schema.optionalKey(Schema.Literals(['Series', 'Season', 'Episode'])),
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(
            Schema.Array(Schema.Literals(['classification_value', 'created_at', 'position'])),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(ClassificationInclusionSchema)),
          links: Schema.optionalKey(LinksSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassificationInclusionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(ClassificationInclusionSchema),
          links: Schema.optionalKey(ResourceLinkSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
