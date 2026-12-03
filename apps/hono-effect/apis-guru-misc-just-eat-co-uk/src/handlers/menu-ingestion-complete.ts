import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { MenuIngestionCompleteSchema } from '../components'

export const menuIngestionCompleteHandler = new Hono().post(
  '/menu-ingestion-complete',
  sValidator('json', Schema.toStandardSchemaV1(MenuIngestionCompleteSchema)),
  (c) => { throw new Error('Not implemented') },
)
