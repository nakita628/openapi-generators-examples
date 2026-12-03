import { Hono } from 'hono'
import { postCreateWorldExportJobHandler } from '../routes'

export const createWorldExportJobHandler = new Hono().post(
  '/createWorldExportJob',
  postCreateWorldExportJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
