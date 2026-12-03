import { Hono } from 'hono'
import { postCardacquisitionHandler } from '../routes'

export const cardacquisitionHandler = new Hono().post(
  '/cardacquisition',
  postCardacquisitionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
