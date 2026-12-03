import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { MenuIngestionCompleteSchema } from '../components'

export const menuIngestionCompleteHandler = new Hono().post(
  '/menu-ingestion-complete',
  describeRoute({
    description:
      'Callback to confirm that an attempt to ingest a menu has completed either successfully or unsuccessfully',
    responses: { '200': { description: 'OK' } },
    summary: 'Menu ingestion complete',
    tags: ['Restaurant Webhooks', 'publicly-accessible'],
  }),
  validator('json', MenuIngestionCompleteSchema),
  (c) => { throw new Error('Not implemented') },
)
