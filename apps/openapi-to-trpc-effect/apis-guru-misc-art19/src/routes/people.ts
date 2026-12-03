import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LinksSchema, PersonSchema, ResourceLinkSchema } from '../components'

const t = initTRPC.create()

export const peopleRouter = t.router({
  getPeople: t.procedure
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
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(
            Schema.Array(Schema.Literals(['created_at', 'first_name', 'last_name', 'updated_at'])),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(PersonSchema)),
          links: Schema.optionalKey(LinksSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeopleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(PersonSchema),
          links: Schema.optionalKey(ResourceLinkSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
