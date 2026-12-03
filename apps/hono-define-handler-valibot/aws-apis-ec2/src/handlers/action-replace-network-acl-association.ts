import { Hono } from 'hono'
import {
  getActionReplaceNetworkAclAssociationHandler,
  postActionReplaceNetworkAclAssociationHandler,
} from '../routes'

export const actionReplaceNetworkAclAssociationHandler = new Hono()
  .get(
    '/#Action=ReplaceNetworkAclAssociation',
    getActionReplaceNetworkAclAssociationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ReplaceNetworkAclAssociation',
    postActionReplaceNetworkAclAssociationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
