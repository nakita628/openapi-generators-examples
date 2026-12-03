import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ApplicationSchema } from '../components'

const t = initTRPC.create()

export const vendorRouter = t.router({
  postVendorAddons: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getVendorAppsAddonIdLogscollector: t.procedure.input(type({ addonId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getVendorApps: t.procedure
    .input(type({ 'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(ApplicationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVendorAppsAddonId: t.procedure.input(type({ addonId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putVendorAppsAddonId: t.procedure.input(type({ addonId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postVendorAppsAddonIdConsumptions: t.procedure
    .input(type({ addonId: 'string', cost: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVendorAppsAddonIdMigrationCallback: t.procedure
    .input(type({ addonId: 'string', 'plan_id?': 'string', 'region?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
