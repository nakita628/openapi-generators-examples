import { Hono } from 'hono'
import {
  getActionAssociateSubnetCidrBlockHandler,
  postActionAssociateSubnetCidrBlockHandler,
} from '../routes'

export const actionAssociateSubnetCidrBlockHandler = new Hono()
  .get(
    '/#Action=AssociateSubnetCidrBlock',
    getActionAssociateSubnetCidrBlockHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AssociateSubnetCidrBlock',
    postActionAssociateSubnetCidrBlockHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
