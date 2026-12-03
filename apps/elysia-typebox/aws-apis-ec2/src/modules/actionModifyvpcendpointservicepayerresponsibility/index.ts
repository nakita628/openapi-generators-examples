import { Elysia, t } from 'elysia'
import { ActionModifyvpcendpointservicepayerresponsibilityModel } from './model'

export const actionModifyvpcendpointservicepayerresponsibility = new Elysia()
  .get('/#Action=ModifyVpcEndpointServicePayerResponsibility', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionModifyvpcendpointservicepayerresponsibilityModel.GET_ModifyVpcEndpointServicePayerResponsibilityQuery,
    headers:
      ActionModifyvpcendpointservicepayerresponsibilityModel.GET_ModifyVpcEndpointServicePayerResponsibilityHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies the payer responsibility for your VPC endpoint service.',
      operationId: 'GET_ModifyVpcEndpointServicePayerResponsibility',
    },
  })
  .post('/#Action=ModifyVpcEndpointServicePayerResponsibility', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionModifyvpcendpointservicepayerresponsibilityModel.POST_ModifyVpcEndpointServicePayerResponsibilityQuery,
    headers:
      ActionModifyvpcendpointservicepayerresponsibilityModel.POST_ModifyVpcEndpointServicePayerResponsibilityHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies the payer responsibility for your VPC endpoint service.',
      operationId: 'POST_ModifyVpcEndpointServicePayerResponsibility',
    },
  })
