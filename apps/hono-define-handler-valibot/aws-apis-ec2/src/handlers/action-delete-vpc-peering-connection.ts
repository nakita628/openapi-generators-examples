import { Hono } from 'hono'
import {
  getActionDeleteVpcPeeringConnectionHandler,
  postActionDeleteVpcPeeringConnectionHandler,
} from '../routes'

export const actionDeleteVpcPeeringConnectionHandler = new Hono()
  .get(
    '/#Action=DeleteVpcPeeringConnection',
    getActionDeleteVpcPeeringConnectionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteVpcPeeringConnection',
    postActionDeleteVpcPeeringConnectionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
