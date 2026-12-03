import { Hono } from 'hono'
import { getAllocationHandler } from '../routes'

export const allocationHandler = new Hono().get(
  '/allocation',
  getAllocationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
