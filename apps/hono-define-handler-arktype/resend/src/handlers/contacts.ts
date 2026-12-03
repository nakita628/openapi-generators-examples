import { Hono } from 'hono'
import {
  getContactsHandler,
  postContactsHandler,
  getContactsImportsHandler,
  postContactsImportsHandler,
  getContactsImportsIdHandler,
  getContactsIdHandler,
  deleteContactsIdHandler,
  patchContactsIdHandler,
  getContactsContactIdSegmentsHandler,
  postContactsContactIdSegmentsSegmentIdHandler,
  deleteContactsContactIdSegmentsSegmentIdHandler,
  getContactsContactIdTopicsHandler,
  patchContactsContactIdTopicsHandler,
} from '../routes'

export const contactsHandler = new Hono()
  .get(
    '/contacts',
    getContactsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contacts',
    postContactsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contacts/imports',
    getContactsImportsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contacts/imports',
    postContactsImportsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contacts/imports/:id',
    getContactsImportsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contacts/:id',
    getContactsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/contacts/:id',
    deleteContactsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/contacts/:id',
    patchContactsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contacts/:contact_id/segments',
    getContactsContactIdSegmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contacts/:contact_id/segments/:segment_id',
    postContactsContactIdSegmentsSegmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/contacts/:contact_id/segments/:segment_id',
    deleteContactsContactIdSegmentsSegmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contacts/:contact_id/topics',
    getContactsContactIdTopicsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/contacts/:contact_id/topics',
    patchContactsContactIdTopicsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
