import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LinksSchema, NetworkSchema, ResourceLinkSchema } from '../components'

const t = initTRPC.create()

export const networksRouter = t.router({
  getNetworks: t.procedure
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
          ad_rep_account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ad_deal_status: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['active', 'inactive', 'pending_active', 'pending_inactive']),
            ),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.Literals(['created_at', 'name', 'updated_at'])),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(NetworkSchema)),
          links: Schema.optionalKey(LinksSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(NetworkSchema),
          links: Schema.optionalKey(ResourceLinkSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
