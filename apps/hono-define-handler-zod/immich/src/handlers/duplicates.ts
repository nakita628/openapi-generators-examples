import { Hono } from 'hono'
import {
  getDuplicatesHandler,
  deleteDuplicatesHandler,
  postDuplicatesResolveHandler,
  deleteDuplicatesIdHandler,
} from '../routes'

export const duplicatesHandler = new Hono()
  .get(
    '/duplicates',
    getDuplicatesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/duplicates',
    deleteDuplicatesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/duplicates/resolve',
    postDuplicatesResolveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/duplicates/:id',
    deleteDuplicatesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
