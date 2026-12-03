import { Hono } from 'hono'
import { getCategorizedObjectNamesHandler } from '../routes'

export const categorizedObjectNamesHandler = new Hono().get(
  '/categorized_object_names',
  getCategorizedObjectNamesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
