import { Hono } from 'hono'
import { getShuttleMappingErrorsHandler } from '../routes'

export const shuttleMappingErrorsHandler = new Hono().get(
  '/shuttle_mapping_errors',
  getShuttleMappingErrorsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
