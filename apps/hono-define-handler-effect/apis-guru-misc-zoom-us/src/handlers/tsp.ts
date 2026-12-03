import { Hono } from 'hono'
import { getTspHandler, patchTspHandler } from '../routes'

export const tspHandler = new Hono()
  .get(
    '/tsp',
    getTspHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/tsp',
    patchTspHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
