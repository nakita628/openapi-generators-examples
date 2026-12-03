import { Hono } from 'hono'
import {
  getLinksLinkIdHandler,
  deleteLinksLinkIdHandler,
  patchLinksLinkIdHandler,
  getLinksHandler,
  postLinksHandler,
} from '../routes'

export const linksHandler = new Hono()
  .get(
    '/links/:link_id',
    getLinksLinkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/links/:link_id',
    deleteLinksLinkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/links/:link_id',
    patchLinksLinkIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/links',
    getLinksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/links',
    postLinksHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
