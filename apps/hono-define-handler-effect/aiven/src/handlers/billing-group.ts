import { Hono } from 'hono'
import {
  getBillingGroupHandler,
  postBillingGroupHandler,
  getBillingGroupBillingGroupIdCreditsHandler,
  postBillingGroupBillingGroupIdCreditsHandler,
  getBillingGroupBillingGroupIdHandler,
  putBillingGroupBillingGroupIdHandler,
  deleteBillingGroupBillingGroupIdHandler,
  getBillingGroupBillingGroupIdEventsHandler,
  getBillingGroupBillingGroupIdInvoiceInvoiceNumberCsvHandler,
  getBillingGroupBillingGroupIdInvoiceInvoiceNumberDownloadCookieHandler,
  getBillingGroupBillingGroupIdInvoiceInvoiceNumberHandler,
  getBillingGroupBillingGroupIdInvoiceInvoiceNumberLinesHandler,
  getBillingGroupBillingGroupIdInvoiceHandler,
  postBillingGroupBillingGroupIdProjectAssignProjectHandler,
  getBillingGroupBillingGroupIdProjectsHandler,
  postBillingGroupBillingGroupIdProjectsAssignHandler,
} from '../routes'

export const billingGroupHandler = new Hono()
  .get(
    '/billing-group',
    getBillingGroupHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/billing-group',
    postBillingGroupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/billing-group/:billing_group_id/credits',
    getBillingGroupBillingGroupIdCreditsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/billing-group/:billing_group_id/credits',
    postBillingGroupBillingGroupIdCreditsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/billing-group/:billing_group_id',
    getBillingGroupBillingGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/billing-group/:billing_group_id',
    putBillingGroupBillingGroupIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/billing-group/:billing_group_id',
    deleteBillingGroupBillingGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/billing-group/:billing_group_id/events',
    getBillingGroupBillingGroupIdEventsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/billing-group/:billing_group_id/invoice/:invoice_number/csv',
    getBillingGroupBillingGroupIdInvoiceInvoiceNumberCsvHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/billing-group/:billing_group_id/invoice/:invoice_number/:download_cookie',
    getBillingGroupBillingGroupIdInvoiceInvoiceNumberDownloadCookieHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/billing-group/:billing_group_id/invoice/:invoice_number',
    getBillingGroupBillingGroupIdInvoiceInvoiceNumberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/billing-group/:billing_group_id/invoice/:invoice_number/lines',
    getBillingGroupBillingGroupIdInvoiceInvoiceNumberLinesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/billing-group/:billing_group_id/invoice',
    getBillingGroupBillingGroupIdInvoiceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/billing-group/:billing_group_id/project-assign/:project',
    postBillingGroupBillingGroupIdProjectAssignProjectHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/billing-group/:billing_group_id/projects',
    getBillingGroupBillingGroupIdProjectsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/billing-group/:billing_group_id/projects-assign',
    postBillingGroupBillingGroupIdProjectsAssignHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
