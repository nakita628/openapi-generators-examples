import { Hono } from 'hono'
import { getSchemaSnapshotHandler, postSchemaApplyHandler, postSchemaDiffHandler } from '../routes'

export const schemaHandler = new Hono()
  .get(
    '/schema/snapshot',
    getSchemaSnapshotHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/schema/apply',
    postSchemaApplyHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/schema/diff',
    postSchemaDiffHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
  )
