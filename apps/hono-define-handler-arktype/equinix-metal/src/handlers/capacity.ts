import { Hono } from 'hono'
import {
  getCapacityHandler,
  postCapacityHandler,
  getCapacityMetrosHandler,
  postCapacityMetrosHandler,
} from '../routes'

export const capacityHandler = new Hono()
  .get(
    '/capacity',
    getCapacityHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/capacity',
    postCapacityHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/capacity/metros',
    getCapacityMetrosHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/capacity/metros',
    postCapacityMetrosHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
