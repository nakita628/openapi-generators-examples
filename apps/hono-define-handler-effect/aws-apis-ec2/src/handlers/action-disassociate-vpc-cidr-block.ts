import { Hono } from 'hono'
import {
  getActionDisassociateVpcCidrBlockHandler,
  postActionDisassociateVpcCidrBlockHandler,
} from '../routes'

export const actionDisassociateVpcCidrBlockHandler = new Hono()
  .get(
    '/#Action=DisassociateVpcCidrBlock',
    getActionDisassociateVpcCidrBlockHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DisassociateVpcCidrBlock',
    postActionDisassociateVpcCidrBlockHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
