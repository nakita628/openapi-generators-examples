import { Hono } from 'hono'
import {
  getChecksHandler,
  postChecksHandler,
  getChecksChkIdHandler,
  deleteChecksChkIdHandler,
} from '../routes'

export const checksHandler = new Hono()
  .get(
    '/checks',
    getChecksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/checks',
    postChecksHandler(async (c, { query, header, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/checks/:chk_id',
    getChecksChkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/checks/:chk_id',
    deleteChecksChkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
