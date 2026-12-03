import { Hono } from 'hono'
import {
  getPurchaseInvoicesGuidHandler,
  getPurchaseInvoicesGuidPackagingHandler,
  getPurchaseInvoicesGuidPackagingPackageVersionHandler,
} from '../routes'

export const purchaseInvoicesHandler = new Hono()
  .get(
    '/purchase_invoices/:guid',
    getPurchaseInvoicesGuidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/purchase_invoices/:guid/:packaging',
    getPurchaseInvoicesGuidPackagingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/purchase_invoices/:guid/:packaging/:package_version',
    getPurchaseInvoicesGuidPackagingPackageVersionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
