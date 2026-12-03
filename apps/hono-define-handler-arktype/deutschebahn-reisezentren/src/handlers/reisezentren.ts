import { Hono } from 'hono'
import {
  getReisezentrenHandler,
  getReisezentrenLocLatLonHandler,
  getReisezentrenLocLatLonDistHandler,
  getReisezentrenIdHandler,
} from '../routes'

export const reisezentrenHandler = new Hono()
  .get(
    '/reisezentren',
    getReisezentrenHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/reisezentren/loc/:lat/:lon',
    getReisezentrenLocLatLonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/reisezentren/loc/:lat/:lon/:dist',
    getReisezentrenLocLatLonDistHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/reisezentren/:id',
    getReisezentrenIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
