import { Hono } from 'hono'
import {
  getAuthorizerAuthorizerNameHandler,
  putAuthorizerAuthorizerNameHandler,
  postAuthorizerAuthorizerNameHandler,
  deleteAuthorizerAuthorizerNameHandler,
  postAuthorizerAuthorizerNameTestHandler,
} from '../routes'

export const authorizerHandler = new Hono()
  .get(
    '/authorizer/:authorizerName',
    getAuthorizerAuthorizerNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/authorizer/:authorizerName',
    putAuthorizerAuthorizerNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/authorizer/:authorizerName',
    postAuthorizerAuthorizerNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/authorizer/:authorizerName',
    deleteAuthorizerAuthorizerNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/authorizer/:authorizerName/test',
    postAuthorizerAuthorizerNameTestHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
