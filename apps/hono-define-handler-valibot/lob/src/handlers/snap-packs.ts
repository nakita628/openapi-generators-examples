import { Hono } from 'hono'
import {
  getSnapPacksSnapPackIdHandler,
  deleteSnapPacksSnapPackIdHandler,
  getSnapPacksHandler,
  postSnapPacksHandler,
} from '../routes'

export const snapPacksHandler = new Hono()
  .get(
    '/snap_packs/:snap_pack_id',
    getSnapPacksSnapPackIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/snap_packs/:snap_pack_id',
    deleteSnapPacksSnapPackIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/snap_packs',
    getSnapPacksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/snap_packs',
    postSnapPacksHandler(async (c, { query, header, form, json }) => { throw new Error('Not implemented') }),
  )
