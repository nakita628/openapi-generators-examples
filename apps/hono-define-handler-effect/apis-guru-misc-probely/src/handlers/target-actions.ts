import { Hono } from 'hono'
import { postTargetActionsIndexHandler } from '../routes'

export const targetActionsHandler = new Hono().post(
  '/target-actions/',
  postTargetActionsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
