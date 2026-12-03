import { Hono } from 'hono'
import { postCancelWorldExportJobHandler } from '../routes'

export const cancelWorldExportJobHandler = new Hono().post(
  '/cancelWorldExportJob',
  postCancelWorldExportJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
