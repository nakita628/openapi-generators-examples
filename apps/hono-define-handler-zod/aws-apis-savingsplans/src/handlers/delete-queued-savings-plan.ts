import { Hono } from 'hono'
import { postDeleteQueuedSavingsPlanHandler } from '../routes'

export const deleteQueuedSavingsPlanHandler = new Hono().post(
  '/DeleteQueuedSavingsPlan',
  postDeleteQueuedSavingsPlanHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
