import { Hono } from 'hono'
import {
  getContactPropertiesHandler,
  postContactPropertiesHandler,
  getContactPropertiesIdHandler,
  deleteContactPropertiesIdHandler,
  patchContactPropertiesIdHandler,
} from '../routes'

export const contactPropertiesHandler = new Hono()
  .get(
    '/contact-properties',
    getContactPropertiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contact-properties',
    postContactPropertiesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contact-properties/:id',
    getContactPropertiesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/contact-properties/:id',
    deleteContactPropertiesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/contact-properties/:id',
    patchContactPropertiesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
