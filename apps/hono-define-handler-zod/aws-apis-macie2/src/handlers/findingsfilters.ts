import { Hono } from 'hono'
import {
  getFindingsfiltersHandler,
  postFindingsfiltersHandler,
  getFindingsfiltersIdHandler,
  deleteFindingsfiltersIdHandler,
  patchFindingsfiltersIdHandler,
} from '../routes'

export const findingsfiltersHandler = new Hono()
  .get(
    '/findingsfilters',
    getFindingsfiltersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/findingsfilters',
    postFindingsfiltersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/findingsfilters/:id',
    getFindingsfiltersIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/findingsfilters/:id',
    deleteFindingsfiltersIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/findingsfilters/:id',
    patchFindingsfiltersIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
