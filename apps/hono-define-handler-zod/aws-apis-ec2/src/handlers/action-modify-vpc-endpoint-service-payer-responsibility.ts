import { Hono } from 'hono'
import {
  getActionModifyVpcEndpointServicePayerResponsibilityHandler,
  postActionModifyVpcEndpointServicePayerResponsibilityHandler,
} from '../routes'

export const actionModifyVpcEndpointServicePayerResponsibilityHandler = new Hono()
  .get(
    '/#Action=ModifyVpcEndpointServicePayerResponsibility',
    getActionModifyVpcEndpointServicePayerResponsibilityHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyVpcEndpointServicePayerResponsibility',
    postActionModifyVpcEndpointServicePayerResponsibilityHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
