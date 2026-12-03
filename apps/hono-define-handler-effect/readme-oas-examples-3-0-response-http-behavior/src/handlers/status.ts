import { Hono } from 'hono'
import { getStatus302Handler, getStatus204Handler } from '../routes'

export const statusHandler = new Hono()
  .get(
    '/status/302',
    getStatus302Handler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/status/204',
    getStatus204Handler(async (c) => { throw new Error('Not implemented') }),
  )
