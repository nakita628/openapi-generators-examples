import { Hono } from 'hono'
import { getAliasesHandler } from '../routes'

export const aliasesHandler = new Hono().get(
  '/aliases',
  getAliasesHandler(async (c) => { throw new Error('Not implemented') }),
)
