import { Hono } from 'hono'
import {
  getActionCreateVpcPeeringConnectionHandler,
  postActionCreateVpcPeeringConnectionHandler,
} from '../routes'

export const actionCreateVpcPeeringConnectionHandler = new Hono()
  .get(
    '/#Action=CreateVpcPeeringConnection',
    getActionCreateVpcPeeringConnectionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateVpcPeeringConnection',
    postActionCreateVpcPeeringConnectionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
