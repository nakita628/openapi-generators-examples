import { Hono } from 'hono'
import {
  getProducersIdHandler,
  getProducersIdFullHandler,
  getProducersIdExternalHandler,
  getProducersHandler,
} from '../routes'

export const producersHandler = new Hono()
  .get(
    '/producers/:id',
    getProducersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/producers/:id/full',
    getProducersIdFullHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/producers/:id/external',
    getProducersIdExternalHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/producers',
    getProducersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
