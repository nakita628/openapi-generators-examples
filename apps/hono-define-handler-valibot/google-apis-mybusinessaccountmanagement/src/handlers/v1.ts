import { Hono } from 'hono'
import {
  getV1AccountsHandler,
  postV1AccountsHandler,
  getV1NameHandler,
  deleteV1NameHandler,
  patchV1NameHandler,
  postV1NameAcceptHandler,
  postV1NameDeclineHandler,
  postV1NameTransferHandler,
  getV1ParentAdminsHandler,
  postV1ParentAdminsHandler,
  getV1ParentInvitationsHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/accounts',
    getV1AccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/accounts',
    postV1AccountsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/:name',
    deleteV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/:name',
    patchV1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:accept',
    postV1NameAcceptHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:decline',
    postV1NameDeclineHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:transfer',
    postV1NameTransferHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/admins',
    getV1ParentAdminsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/admins',
    postV1ParentAdminsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/invitations',
    getV1ParentInvitationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
