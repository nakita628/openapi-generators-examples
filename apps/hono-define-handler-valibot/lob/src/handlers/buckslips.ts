import { Hono } from 'hono'
import {
  getBuckslipsHandler,
  postBuckslipsHandler,
  getBuckslipsBuckslipIdHandler,
  deleteBuckslipsBuckslipIdHandler,
  patchBuckslipsBuckslipIdHandler,
  getBuckslipsBuckslipIdOrdersHandler,
  postBuckslipsBuckslipIdOrdersHandler,
} from '../routes'

export const buckslipsHandler = new Hono()
  .get(
    '/buckslips',
    getBuckslipsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/buckslips',
    postBuckslipsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/buckslips/:buckslip_id',
    getBuckslipsBuckslipIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/buckslips/:buckslip_id',
    deleteBuckslipsBuckslipIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/buckslips/:buckslip_id',
    patchBuckslipsBuckslipIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/buckslips/:buckslip_id/orders',
    getBuckslipsBuckslipIdOrdersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/buckslips/:buckslip_id/orders',
    postBuckslipsBuckslipIdOrdersHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
