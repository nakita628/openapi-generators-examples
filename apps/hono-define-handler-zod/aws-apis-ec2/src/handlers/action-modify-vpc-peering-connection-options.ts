import { Hono } from 'hono'
import {
  getActionModifyVpcPeeringConnectionOptionsHandler,
  postActionModifyVpcPeeringConnectionOptionsHandler,
} from '../routes'

export const actionModifyVpcPeeringConnectionOptionsHandler = new Hono()
  .get(
    '/#Action=ModifyVpcPeeringConnectionOptions',
    getActionModifyVpcPeeringConnectionOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyVpcPeeringConnectionOptions',
    postActionModifyVpcPeeringConnectionOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
