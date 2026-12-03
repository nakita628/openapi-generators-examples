import { Hono } from 'hono'
import { getMaterialHandler, getMaterialSearchHandler, postMaterialSearchHandler } from '../routes'

export const materialHandler = new Hono()
  .get(
    '/material',
    getMaterialHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/material/search',
    getMaterialSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/material/search',
    postMaterialSearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
