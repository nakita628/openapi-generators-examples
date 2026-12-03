import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { MenuIngestionCompleteSchema } from '../components'

export const menuIngestionCompleteHandler = new Hono().post(
  '/menu-ingestion-complete',
  sValidator('json', MenuIngestionCompleteSchema),
  (c) => { throw new Error('Not implemented') },
)
