import { Hono } from 'hono'
import {
  getSecureSendPolicyHandler,
  postSecureSendCreateHandler,
  getSecureSendListHandler,
  deleteSecureSendRevokeHandler,
} from '../routes'

export const secureSendHandler = new Hono()
  .get(
    '/secureSend/policy',
    getSecureSendPolicyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/secureSend/create',
    postSecureSendCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/secureSend/list',
    getSecureSendListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/secureSend/revoke',
    deleteSecureSendRevokeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
