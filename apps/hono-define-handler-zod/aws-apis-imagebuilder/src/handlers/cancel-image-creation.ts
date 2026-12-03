import { Hono } from 'hono'
import { putCancelImageCreationHandler } from '../routes'

export const cancelImageCreationHandler = new Hono().put(
  '/CancelImageCreation',
  putCancelImageCreationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
