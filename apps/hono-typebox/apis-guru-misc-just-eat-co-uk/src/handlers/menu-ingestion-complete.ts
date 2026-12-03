import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { MenuIngestionCompleteSchema } from '../components'

export const menuIngestionCompleteHandler = new Hono().post(
  '/menu-ingestion-complete',
  tbValidator('json', MenuIngestionCompleteSchema),
  (c) => { throw new Error('Not implemented') },
)
