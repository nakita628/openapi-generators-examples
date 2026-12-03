import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ExportSchema } from '../components'

const t = initTRPC.create()

export const exportsRouter = t.router({
  postExportsCustomers: t.procedure
    .output(type({ export: ExportSchema.describe('Resource object representing export\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsAttachedItems: t.procedure
    .output(type({ export: ExportSchema.describe('Resource object representing export\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsTransactions: t.procedure
    .output(type({ export: ExportSchema.describe('Resource object representing export\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsRamps: t.procedure
    .output(type({ export: ExportSchema.describe('Resource object representing export\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsDifferentialPrices: t.procedure
    .output(type({ export: ExportSchema.describe('Resource object representing export\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsItemFamilies: t.procedure
    .output(type({ export: ExportSchema.describe('Resource object representing export\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsInvoices: t.procedure
    .output(type({ export: ExportSchema.describe('Resource object representing export\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportsExportId: t.procedure
    .input(type({ 'export-id': 'string' }))
    .output(type({ export: ExportSchema.describe('Resource object representing export\n') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsPriceVariants: t.procedure
    .output(type({ export: ExportSchema.describe('Resource object representing export\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsItems: t.procedure
    .output(type({ export: ExportSchema.describe('Resource object representing export\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsDeferredRevenue: t.procedure
    .output(type({ export: ExportSchema.describe('Resource object representing export\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsRevenueRecognition: t.procedure
    .output(type({ export: ExportSchema.describe('Resource object representing export\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsCreditNotes: t.procedure
    .output(type({ export: ExportSchema.describe('Resource object representing export\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsCoupons: t.procedure
    .output(type({ export: ExportSchema.describe('Resource object representing export\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsOrders: t.procedure
    .output(type({ export: ExportSchema.describe('Resource object representing export\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsItemPrices: t.procedure
    .output(type({ export: ExportSchema.describe('Resource object representing export\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsSubscriptions: t.procedure
    .output(type({ export: ExportSchema.describe('Resource object representing export\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
