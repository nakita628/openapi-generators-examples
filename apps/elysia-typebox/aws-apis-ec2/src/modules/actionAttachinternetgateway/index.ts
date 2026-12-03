import { Elysia, t } from 'elysia'
import { ActionAttachinternetgatewayModel } from './model'

export const actionAttachinternetgateway = new Elysia()
  .get('/#Action=AttachInternetGateway', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAttachinternetgatewayModel.GET_AttachInternetGatewayQuery,
    headers: ActionAttachinternetgatewayModel.GET_AttachInternetGatewayHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Attaches an internet gateway or a virtual private gateway to a VPC, enabling connectivity between the internet and the VPC. For more information about your VPC and internet gateway, see the <a href="https://docs.aws.amazon.com/vpc/latest/userguide/">Amazon Virtual Private Cloud User Guide</a>.',
      operationId: 'GET_AttachInternetGateway',
    },
  })
  .post('/#Action=AttachInternetGateway', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAttachinternetgatewayModel.POST_AttachInternetGatewayQuery,
    headers: ActionAttachinternetgatewayModel.POST_AttachInternetGatewayHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Attaches an internet gateway or a virtual private gateway to a VPC, enabling connectivity between the internet and the VPC. For more information about your VPC and internet gateway, see the <a href="https://docs.aws.amazon.com/vpc/latest/userguide/">Amazon Virtual Private Cloud User Guide</a>.',
      operationId: 'POST_AttachInternetGateway',
    },
  })
