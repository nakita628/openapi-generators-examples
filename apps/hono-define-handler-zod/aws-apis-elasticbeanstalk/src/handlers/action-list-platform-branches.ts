import { Hono } from 'hono'
import {
  getActionListPlatformBranchesHandler,
  postActionListPlatformBranchesHandler,
} from '../routes'

export const actionListPlatformBranchesHandler = new Hono()
  .get(
    '/#Action=ListPlatformBranches',
    getActionListPlatformBranchesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListPlatformBranches',
    postActionListPlatformBranchesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
