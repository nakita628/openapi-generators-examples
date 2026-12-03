import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PurchaseInvoiceSchema, PurchaseInvoiceUblSchema } from '../components'

const t = initTRPC.create()

export const purchaseInvoicesRouter = t.router({
  getPurchaseInvoicesGuid: t.procedure
    .input(type({ guid: 'string.uuid', 'pmv?': 'string' }))
    .output(PurchaseInvoiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPurchaseInvoicesGuidPackaging: t.procedure
    .input(
      type({ guid: 'string.uuid', packaging: "'json' | 'ubl' | 'original'", 'pmv?': 'string' }),
    )
    .output(PurchaseInvoiceUblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPurchaseInvoicesGuidPackagingPackageVersion: t.procedure
    .input(
      type({
        guid: 'string.uuid',
        packaging: "'ubl'",
        package_version: "'si11' | 'si12' | 'si20' | 'aunz' | 'sg' | 'jp' | 'en16931' | 'original'",
      }),
    )
    .output(PurchaseInvoiceUblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
