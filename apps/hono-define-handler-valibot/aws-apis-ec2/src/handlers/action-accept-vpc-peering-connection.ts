import { Hono } from 'hono'
import {
  getActionAcceptVpcPeeringConnectionHandler,
  postActionAcceptVpcPeeringConnectionHandler,
} from '../routes'

export const actionAcceptVpcPeeringConnectionHandler = new Hono()
  .get(
    '/#Action=AcceptVpcPeeringConnection',
    getActionAcceptVpcPeeringConnectionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AcceptVpcPeeringConnection',
    postActionAcceptVpcPeeringConnectionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
