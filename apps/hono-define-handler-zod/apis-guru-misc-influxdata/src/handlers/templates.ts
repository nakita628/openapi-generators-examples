import { Hono } from 'hono'
import { postTemplatesApplyHandler, postTemplatesExportHandler } from '../routes'

export const templatesHandler = new Hono()
  .post(
    '/templates/apply',
    postTemplatesApplyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/templates/export',
    postTemplatesExportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
