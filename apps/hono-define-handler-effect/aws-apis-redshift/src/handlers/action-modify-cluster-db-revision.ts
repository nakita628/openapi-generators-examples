import { Hono } from 'hono'
import {
  getActionModifyClusterDbRevisionHandler,
  postActionModifyClusterDbRevisionHandler,
} from '../routes'

export const actionModifyClusterDbRevisionHandler = new Hono()
  .get(
    '/#Action=ModifyClusterDbRevision',
    getActionModifyClusterDbRevisionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyClusterDbRevision',
    postActionModifyClusterDbRevisionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
