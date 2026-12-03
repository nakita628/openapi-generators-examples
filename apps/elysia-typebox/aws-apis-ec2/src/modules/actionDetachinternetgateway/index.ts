import { Elysia, t } from 'elysia'
import { ActionDetachinternetgatewayModel } from './model'

export const actionDetachinternetgateway = new Elysia()
  .get('/#Action=DetachInternetGateway', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDetachinternetgatewayModel.GET_DetachInternetGatewayQuery,
    headers: ActionDetachinternetgatewayModel.GET_DetachInternetGatewayHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Detaches an internet gateway from a VPC, disabling connectivity between the internet and the VPC. The VPC must not contain any running instances with Elastic IP addresses or public IPv4 addresses.',
      operationId: 'GET_DetachInternetGateway',
    },
  })
  .post('/#Action=DetachInternetGateway', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDetachinternetgatewayModel.POST_DetachInternetGatewayQuery,
    headers: ActionDetachinternetgatewayModel.POST_DetachInternetGatewayHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Detaches an internet gateway from a VPC, disabling connectivity between the internet and the VPC. The VPC must not contain any running instances with Elastic IP addresses or public IPv4 addresses.',
      operationId: 'POST_DetachInternetGateway',
    },
  })
