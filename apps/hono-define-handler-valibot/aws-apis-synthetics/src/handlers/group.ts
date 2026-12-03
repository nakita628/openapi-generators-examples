import { Hono } from 'hono'
import {
  patchGroupGroupIdentifierAssociateHandler,
  postGroupHandler,
  getGroupGroupIdentifierHandler,
  deleteGroupGroupIdentifierHandler,
  patchGroupGroupIdentifierDisassociateHandler,
  postGroupGroupIdentifierResourcesHandler,
} from '../routes'

export const groupHandler = new Hono()
  .patch(
    '/group/:groupIdentifier/associate',
    patchGroupGroupIdentifierAssociateHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/group',
    postGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/group/:groupIdentifier',
    getGroupGroupIdentifierHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/group/:groupIdentifier',
    deleteGroupGroupIdentifierHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/group/:groupIdentifier/disassociate',
    patchGroupGroupIdentifierDisassociateHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/group/:groupIdentifier/resources',
    postGroupGroupIdentifierResourcesHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
