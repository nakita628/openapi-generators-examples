import { Hono } from 'hono'
import { getBranchesHandler, headBranchesHandler } from '../routes'

export const branchesHandler = new Hono()
  .get(
    '/branches',
    getBranchesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/branches',
    headBranchesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
