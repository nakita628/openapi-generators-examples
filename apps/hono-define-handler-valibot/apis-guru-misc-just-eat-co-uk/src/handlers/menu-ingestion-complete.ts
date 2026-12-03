import { Hono } from 'hono'
import { postMenuIngestionCompleteHandler } from '../routes'

export const menuIngestionCompleteHandler = new Hono().post(
  '/menu-ingestion-complete',
  postMenuIngestionCompleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
