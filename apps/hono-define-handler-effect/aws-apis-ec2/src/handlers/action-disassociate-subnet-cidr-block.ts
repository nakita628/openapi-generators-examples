import { Hono } from 'hono'
import {
  getActionDisassociateSubnetCidrBlockHandler,
  postActionDisassociateSubnetCidrBlockHandler,
} from '../routes'

export const actionDisassociateSubnetCidrBlockHandler = new Hono()
  .get(
    '/#Action=DisassociateSubnetCidrBlock',
    getActionDisassociateSubnetCidrBlockHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DisassociateSubnetCidrBlock',
    postActionDisassociateSubnetCidrBlockHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
