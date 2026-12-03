import { Hono } from 'hono'
import {
  getPasswordTokensHandler,
  postPasswordTokensHandler,
  getPasswordTokensIdHandler,
  deletePasswordTokensIdHandler,
} from '../routes'

export const passwordTokensHandler = new Hono()
  .get(
    '/password-tokens',
    getPasswordTokensHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/password-tokens',
    postPasswordTokensHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/password-tokens/:id',
    getPasswordTokensIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/password-tokens/:id',
    deletePasswordTokensIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
