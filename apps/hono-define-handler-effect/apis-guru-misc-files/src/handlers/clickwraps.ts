import { Hono } from 'hono'
import {
  getClickwrapsHandler,
  postClickwrapsHandler,
  getClickwrapsIdHandler,
  deleteClickwrapsIdHandler,
  patchClickwrapsIdHandler,
} from '../routes'

export const clickwrapsHandler = new Hono()
  .get(
    '/clickwraps',
    getClickwrapsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/clickwraps',
    postClickwrapsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clickwraps/:id',
    getClickwrapsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/clickwraps/:id',
    deleteClickwrapsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/clickwraps/:id',
    patchClickwrapsIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
