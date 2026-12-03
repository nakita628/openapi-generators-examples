import { Hono } from 'hono'
import {
  getAuthorizationsHandler,
  postAuthorizationsHandler,
  getAuthorizationsAuthIDHandler,
  deleteAuthorizationsAuthIDHandler,
  patchAuthorizationsAuthIDHandler,
} from '../routes'

export const authorizationsHandler = new Hono()
  .get(
    '/authorizations',
    getAuthorizationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/authorizations',
    postAuthorizationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authorizations/:authID',
    getAuthorizationsAuthIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/authorizations/:authID',
    deleteAuthorizationsAuthIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/authorizations/:authID',
    patchAuthorizationsAuthIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
