import { Hono } from 'hono'
import {
  getSelfMailersSfmIdHandler,
  deleteSelfMailersSfmIdHandler,
  getSelfMailersHandler,
  postSelfMailersHandler,
} from '../routes'

export const selfMailersHandler = new Hono()
  .get(
    '/self_mailers/:sfm_id',
    getSelfMailersSfmIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/self_mailers/:sfm_id',
    deleteSelfMailersSfmIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self_mailers',
    getSelfMailersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/self_mailers',
    postSelfMailersHandler(async (c, { query, header, form, json }) => { throw new Error('Not implemented') }),
  )
