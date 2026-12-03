import { Hono } from 'hono'
import {
  getActionAssociateVpcCidrBlockHandler,
  postActionAssociateVpcCidrBlockHandler,
} from '../routes'

export const actionAssociateVpcCidrBlockHandler = new Hono()
  .get(
    '/#Action=AssociateVpcCidrBlock',
    getActionAssociateVpcCidrBlockHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AssociateVpcCidrBlock',
    postActionAssociateVpcCidrBlockHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
