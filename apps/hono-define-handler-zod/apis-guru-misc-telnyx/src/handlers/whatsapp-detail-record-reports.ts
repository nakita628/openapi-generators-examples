import { Hono } from 'hono'
import {
  getWhatsappDetailRecordReportsHandler,
  postWhatsappDetailRecordReportsHandler,
  getWhatsappDetailRecordReportsIdHandler,
  deleteWhatsappDetailRecordReportsIdHandler,
} from '../routes'

export const whatsappDetailRecordReportsHandler = new Hono()
  .get(
    '/whatsapp_detail_record_reports',
    getWhatsappDetailRecordReportsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/whatsapp_detail_record_reports',
    postWhatsappDetailRecordReportsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/whatsapp_detail_record_reports/:id',
    getWhatsappDetailRecordReportsIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/whatsapp_detail_record_reports/:id',
    deleteWhatsappDetailRecordReportsIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
