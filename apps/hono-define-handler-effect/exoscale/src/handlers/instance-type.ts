import { Hono } from 'hono'
import { getInstanceTypeIdHandler, getInstanceTypeHandler } from '../routes'

export const instanceTypeHandler = new Hono()
  .get(
    '/instance-type/:id',
    getInstanceTypeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instance-type',
    getInstanceTypeHandler(async (c) => { throw new Error('Not implemented') }),
  )
