import { Hono } from 'hono'
import { postExportsProjectIdHandler } from '../routes'

export const exportsHandler = new Hono().post(
  '/exports/:projectId',
  postExportsProjectIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)
