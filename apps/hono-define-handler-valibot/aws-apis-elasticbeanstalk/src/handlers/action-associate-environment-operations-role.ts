import { Hono } from 'hono'
import {
  getActionAssociateEnvironmentOperationsRoleHandler,
  postActionAssociateEnvironmentOperationsRoleHandler,
} from '../routes'

export const actionAssociateEnvironmentOperationsRoleHandler = new Hono()
  .get(
    '/#Action=AssociateEnvironmentOperationsRole',
    getActionAssociateEnvironmentOperationsRoleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AssociateEnvironmentOperationsRole',
    postActionAssociateEnvironmentOperationsRoleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
