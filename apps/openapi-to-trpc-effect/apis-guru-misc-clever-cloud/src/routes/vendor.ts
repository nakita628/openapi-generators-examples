import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ApplicationSchema } from '../components'

const t = initTRPC.create()

export const vendorRouter = t.router({
  postVendorAddons: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getVendorAppsAddonIdLogscollector: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVendorApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ApplicationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVendorAppsAddonId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVendorAppsAddonId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVendorAppsAddonIdConsumptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String, cost: Schema.Number })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVendorAppsAddonIdMigrationCallback: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          addonId: Schema.String,
          plan_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
