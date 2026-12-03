import { Hono } from 'hono'
import { getSubmissionsOptionsIndexHandler } from '../routes'

export const submissionsHandler = new Hono().get(
  '/submissions/options/',
  getSubmissionsOptionsIndexHandler(async (c) => { throw new Error('Not implemented') }),
)
