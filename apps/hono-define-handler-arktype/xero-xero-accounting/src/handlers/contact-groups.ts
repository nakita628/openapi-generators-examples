import { Hono } from 'hono'
import {
  getContactGroupsHandler,
  putContactGroupsHandler,
  getContactGroupsContactGroupIDHandler,
  postContactGroupsContactGroupIDHandler,
  putContactGroupsContactGroupIDContactsHandler,
  deleteContactGroupsContactGroupIDContactsHandler,
  deleteContactGroupsContactGroupIDContactsContactIDHandler,
} from '../routes'

export const contactGroupsHandler = new Hono()
  .get(
    '/ContactGroups',
    getContactGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ContactGroups',
    putContactGroupsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ContactGroups/:ContactGroupID',
    getContactGroupsContactGroupIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ContactGroups/:ContactGroupID',
    postContactGroupsContactGroupIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ContactGroups/:ContactGroupID/Contacts',
    putContactGroupsContactGroupIDContactsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ContactGroups/:ContactGroupID/Contacts',
    deleteContactGroupsContactGroupIDContactsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ContactGroups/:ContactGroupID/Contacts/:ContactID',
    deleteContactGroupsContactGroupIDContactsContactIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
