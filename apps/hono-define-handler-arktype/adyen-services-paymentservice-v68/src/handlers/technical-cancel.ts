import { Hono } from 'hono'
import { postTechnicalCancelHandler } from '../routes'

export const technicalCancelHandler = new Hono().post(
  '/technicalCancel',
  postTechnicalCancelHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
