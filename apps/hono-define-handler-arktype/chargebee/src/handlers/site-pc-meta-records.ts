import { Hono } from 'hono'
import { getSitePcMetaRecordsHandler } from '../routes'

export const sitePcMetaRecordsHandler = new Hono().get(
  '/site_pc_meta_records',
  getSitePcMetaRecordsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
