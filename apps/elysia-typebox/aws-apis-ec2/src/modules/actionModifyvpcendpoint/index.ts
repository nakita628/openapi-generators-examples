import { Elysia, t } from 'elysia'
import { BooleanSchema, DnsRecordIpTypeSchema } from '../../components/schemas'
import { ActionModifyvpcendpointModel } from './model'

export const actionModifyvpcendpoint = new Elysia()
  .model({ Boolean: BooleanSchema, DnsRecordIpType: DnsRecordIpTypeSchema })
  .get('/#Action=ModifyVpcEndpoint', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyvpcendpointModel.GET_ModifyVpcEndpointQuery,
    headers: ActionModifyvpcendpointModel.GET_ModifyVpcEndpointHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Modifies attributes of a specified VPC endpoint. The attributes that you can modify depend on the type of VPC endpoint (interface, gateway, or Gateway Load Balancer). For more information, see the <a href="https://docs.aws.amazon.com/vpc/latest/privatelink/">Amazon Web Services PrivateLink Guide</a>.',
      operationId: 'GET_ModifyVpcEndpoint',
    },
  })
  .post('/#Action=ModifyVpcEndpoint', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyvpcendpointModel.POST_ModifyVpcEndpointQuery,
    headers: ActionModifyvpcendpointModel.POST_ModifyVpcEndpointHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Modifies attributes of a specified VPC endpoint. The attributes that you can modify depend on the type of VPC endpoint (interface, gateway, or Gateway Load Balancer). For more information, see the <a href="https://docs.aws.amazon.com/vpc/latest/privatelink/">Amazon Web Services PrivateLink Guide</a>.',
      operationId: 'POST_ModifyVpcEndpoint',
    },
  })
