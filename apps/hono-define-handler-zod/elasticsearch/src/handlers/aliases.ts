import { Hono } from 'hono'
import { postAliasesHandler } from '../routes'

export const aliasesHandler = new Hono().post(
  '/_aliases',
  postAliasesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
