import { Hono } from 'hono'
import {
  getContactsHandler,
  getContactsIdHandler,
  getContactsIdDistrictHandler,
  getContactsIdStudentHandler,
} from '../routes'

export const contactsHandler = new Hono()
  .get(
    '/contacts',
    getContactsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contacts/:id',
    getContactsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contacts/:id/district',
    getContactsIdDistrictHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contacts/:id/student',
    getContactsIdStudentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
