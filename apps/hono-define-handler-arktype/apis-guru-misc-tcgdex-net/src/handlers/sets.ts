import { Hono } from 'hono'
import { getSetsHandler, getSetsSetHandler, getSetsSetCardLocalIdHandler } from '../routes'

export const setsHandler = new Hono()
  .get(
    '/sets',
    getSetsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sets/:set',
    getSetsSetHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sets/:set/:cardLocalId',
    getSetsSetCardLocalIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
