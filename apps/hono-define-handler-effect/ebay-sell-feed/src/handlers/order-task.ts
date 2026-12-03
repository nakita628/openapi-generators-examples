import { Hono } from 'hono'
import { getOrderTaskHandler, postOrderTaskHandler, getOrderTaskTaskIdHandler } from '../routes'

export const orderTaskHandler = new Hono()
  .get(
    '/order_task',
    getOrderTaskHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/order_task',
    postOrderTaskHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/order_task/:task_id',
    getOrderTaskTaskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
