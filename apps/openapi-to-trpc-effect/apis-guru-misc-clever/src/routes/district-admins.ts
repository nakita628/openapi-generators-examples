import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DistrictAdminResponseSchema, DistrictAdminsResponseSchema } from '../components'

const t = initTRPC.create()

export const districtAdminsRouter = t.router({
  getDistrictAdmins: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          starting_after: Schema.optionalKey(Schema.String),
          ending_before: Schema.optionalKey(Schema.String),
          show_links: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DistrictAdminsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictAdminsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DistrictAdminResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
