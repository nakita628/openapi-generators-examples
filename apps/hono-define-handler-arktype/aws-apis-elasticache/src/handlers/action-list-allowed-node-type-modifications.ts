import { Hono } from 'hono'
import {
  getActionListAllowedNodeTypeModificationsHandler,
  postActionListAllowedNodeTypeModificationsHandler,
} from '../routes'

export const actionListAllowedNodeTypeModificationsHandler = new Hono()
  .get(
    '/#Action=ListAllowedNodeTypeModifications',
    getActionListAllowedNodeTypeModificationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListAllowedNodeTypeModifications',
    postActionListAllowedNodeTypeModificationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
