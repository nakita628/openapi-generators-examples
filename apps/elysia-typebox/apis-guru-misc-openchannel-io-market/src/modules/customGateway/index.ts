import { Elysia, t } from 'elysia'
import { CustomGatewayModel } from './model'

export const customGateway = new Elysia()
  .post('/custom-gateway/payment/:ownershipId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CustomGatewayModel.postCustomGatewayPaymentByOwnershipIdParams,
    query: CustomGatewayModel.postCustomGatewayPaymentByOwnershipIdQuery,
    response: { 400: t.Void(), 412: t.Void(), default: t.Void() },
    detail: {
      tags: ['custom-gateway : Process payments and refunds'],
      summary: 'Adds a payment for an app on behalf of a user',
      description:
        "- Results are returned for the market provided within the basic authentication credentials \n- Payments must be enabled and 'Custom' must be selected as the gateway in order to use this API endpoint\n",
      operationId: 'postCustomGatewayPaymentByOwnershipId',
    },
  })
  .post('/custom-gateway/refund/:ownershipId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CustomGatewayModel.postCustomGatewayRefundByOwnershipIdParams,
    query: CustomGatewayModel.postCustomGatewayRefundByOwnershipIdQuery,
    response: { 400: t.Void(), 412: t.Void(), default: t.Void() },
    detail: {
      tags: ['custom-gateway : Process payments and refunds'],
      summary: 'Fully or partially refund payment for an app on behalf of a user',
      description:
        "- Results are returned for the market provided within the basic authentication credentials\n- Payments must be enabled and 'Custom' must be selected as the gateway in order to use this API endpoint\n",
      operationId: 'postCustomGatewayRefundByOwnershipId',
    },
  })
