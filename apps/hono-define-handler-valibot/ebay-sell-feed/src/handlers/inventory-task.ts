import { Hono } from 'hono'
import {
  getInventoryTaskHandler,
  postInventoryTaskHandler,
  getInventoryTaskTaskIdHandler,
} from '../routes'

export const inventoryTaskHandler = new Hono()
  .get(
    '/inventory_task',
    getInventoryTaskHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/inventory_task',
    postInventoryTaskHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/inventory_task/:task_id',
    getInventoryTaskTaskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
