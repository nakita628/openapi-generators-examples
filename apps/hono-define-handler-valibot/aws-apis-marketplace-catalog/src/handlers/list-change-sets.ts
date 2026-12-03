import { Hono } from 'hono'
import { postListChangeSetsHandler } from '../routes'

export const listChangeSetsHandler = new Hono().post(
  '/ListChangeSets',
  postListChangeSetsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
