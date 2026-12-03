import { Hono } from 'hono'
import { getMacsHandler, postMacsHandler, getMacsIdHandler, deleteMacsIdHandler } from '../routes'

export const macsHandler = new Hono()
  .get(
    '/macs',
    getMacsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/macs',
    postMacsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/macs/:id',
    getMacsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/macs/:id',
    deleteMacsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
