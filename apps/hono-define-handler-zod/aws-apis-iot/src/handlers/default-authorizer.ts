import { Hono } from 'hono'
import {
  getDefaultAuthorizerHandler,
  postDefaultAuthorizerHandler,
  deleteDefaultAuthorizerHandler,
} from '../routes'

export const defaultAuthorizerHandler = new Hono()
  .get(
    '/default-authorizer',
    getDefaultAuthorizerHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/default-authorizer',
    postDefaultAuthorizerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/default-authorizer',
    deleteDefaultAuthorizerHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
