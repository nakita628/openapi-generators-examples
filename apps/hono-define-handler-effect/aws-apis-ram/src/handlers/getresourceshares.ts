import { Hono } from 'hono'
import { postGetresourcesharesHandler } from '../routes'

export const getresourcesharesHandler = new Hono().post(
  '/getresourceshares',
  postGetresourcesharesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
