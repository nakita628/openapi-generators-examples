import { Hono } from 'hono'
import {
  getActionDisassociateEnvironmentOperationsRoleHandler,
  postActionDisassociateEnvironmentOperationsRoleHandler,
} from '../routes'

export const actionDisassociateEnvironmentOperationsRoleHandler = new Hono()
  .get(
    '/#Action=DisassociateEnvironmentOperationsRole',
    getActionDisassociateEnvironmentOperationsRoleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DisassociateEnvironmentOperationsRole',
    postActionDisassociateEnvironmentOperationsRoleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
