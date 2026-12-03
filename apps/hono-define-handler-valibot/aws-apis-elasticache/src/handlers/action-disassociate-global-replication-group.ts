import { Hono } from 'hono'
import {
  getActionDisassociateGlobalReplicationGroupHandler,
  postActionDisassociateGlobalReplicationGroupHandler,
} from '../routes'

export const actionDisassociateGlobalReplicationGroupHandler = new Hono()
  .get(
    '/#Action=DisassociateGlobalReplicationGroup',
    getActionDisassociateGlobalReplicationGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DisassociateGlobalReplicationGroup',
    postActionDisassociateGlobalReplicationGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
