import { Hono } from 'hono'
import {
  getActionReplaceRouteTableAssociationHandler,
  postActionReplaceRouteTableAssociationHandler,
} from '../routes'

export const actionReplaceRouteTableAssociationHandler = new Hono()
  .get(
    '/#Action=ReplaceRouteTableAssociation',
    getActionReplaceRouteTableAssociationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ReplaceRouteTableAssociation',
    postActionReplaceRouteTableAssociationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
