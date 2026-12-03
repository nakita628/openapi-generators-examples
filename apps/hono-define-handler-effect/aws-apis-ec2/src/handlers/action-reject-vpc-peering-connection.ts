import { Hono } from 'hono'
import {
  getActionRejectVpcPeeringConnectionHandler,
  postActionRejectVpcPeeringConnectionHandler,
} from '../routes'

export const actionRejectVpcPeeringConnectionHandler = new Hono()
  .get(
    '/#Action=RejectVpcPeeringConnection',
    getActionRejectVpcPeeringConnectionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RejectVpcPeeringConnection',
    postActionRejectVpcPeeringConnectionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
