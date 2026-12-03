import { Hono } from 'hono'
import { postSchedulesPreviewHandler } from '../routes'

export const schedulesHandler = new Hono().post(
  '/schedules/preview',
  postSchedulesPreviewHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
