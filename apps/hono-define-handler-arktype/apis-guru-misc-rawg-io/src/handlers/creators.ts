import { Hono } from 'hono'
import { getCreatorsHandler, getCreatorsIdHandler } from '../routes'

export const creatorsHandler = new Hono()
  .get(
    '/creators',
    getCreatorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/creators/:id',
    getCreatorsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
