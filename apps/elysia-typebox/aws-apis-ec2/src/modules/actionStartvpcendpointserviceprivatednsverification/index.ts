import { Elysia, t } from 'elysia'
import { ActionStartvpcendpointserviceprivatednsverificationModel } from './model'

export const actionStartvpcendpointserviceprivatednsverification = new Elysia()
  .get('/#Action=StartVpcEndpointServicePrivateDnsVerification', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionStartvpcendpointserviceprivatednsverificationModel.GET_StartVpcEndpointServicePrivateDnsVerificationQuery,
    headers:
      ActionStartvpcendpointserviceprivatednsverificationModel.GET_StartVpcEndpointServicePrivateDnsVerificationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Initiates the verification process to prove that the service provider owns the private DNS name domain for the endpoint service.</p> <p>The service provider must successfully perform the verification before the consumer can use the name to access the service.</p> <p>Before the service provider runs this command, they must add a record to the DNS server.</p>',
      operationId: 'GET_StartVpcEndpointServicePrivateDnsVerification',
    },
  })
  .post('/#Action=StartVpcEndpointServicePrivateDnsVerification', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionStartvpcendpointserviceprivatednsverificationModel.POST_StartVpcEndpointServicePrivateDnsVerificationQuery,
    headers:
      ActionStartvpcendpointserviceprivatednsverificationModel.POST_StartVpcEndpointServicePrivateDnsVerificationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Initiates the verification process to prove that the service provider owns the private DNS name domain for the endpoint service.</p> <p>The service provider must successfully perform the verification before the consumer can use the name to access the service.</p> <p>Before the service provider runs this command, they must add a record to the DNS server.</p>',
      operationId: 'POST_StartVpcEndpointServicePrivateDnsVerification',
    },
  })
