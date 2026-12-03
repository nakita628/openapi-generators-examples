import { Hono } from 'hono'
import {
  getTagsHandler,
  postTagsHandler,
  getTagsTagHandler,
  deleteTagsTagHandler,
  patchTagsTagHandler,
  postTagsTagCustomersHandler,
  deleteTagsTagCustomersHandler,
  postTagsTagCustomersCustomerIdHandler,
  deleteTagsTagCustomersCustomerIdHandler,
} from '../routes'

export const tagsHandler = new Hono()
  .get(
    '/tags',
    getTagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tags',
    postTagsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tags/:tag',
    getTagsTagHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tags/:tag',
    deleteTagsTagHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/tags/:tag',
    patchTagsTagHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tags/:tag/customers',
    postTagsTagCustomersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tags/:tag/customers',
    deleteTagsTagCustomersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tags/:tag/customers/:customerId',
    postTagsTagCustomersCustomerIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tags/:tag/customers/:customerId',
    deleteTagsTagCustomersCustomerIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
