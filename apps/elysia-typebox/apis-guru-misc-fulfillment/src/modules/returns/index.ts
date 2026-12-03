import { Elysia } from 'elysia'
import { ReturnsModel } from './model'

export const returns = new Elysia()
  .get('/returns', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReturnsModel.getReturnsQuery,
    response: { 200: ReturnsModel.getReturnsResponse200 },
    detail: {
      tags: ['Returns'],
      summary: 'List Returns',
      description:
        'Retrieves summary return activity during the queried timespan. Although return knowledge can be learned from `GET /orders/{id}` it can take an unknown amount of time for an order that is refused or undeliverable to return to an FDC facility. Instead we recommend regularly querying this API.',
      operationId: 'get-returns',
      security: [{ fdcAuth: ['oms'] }],
    },
  })
  .put('/returns', ({ body }) => { throw new Error('Not implemented') }, {
    body: ReturnsModel.putReturnsBody,
    response: {
      201: ReturnsModel.putReturnsResponse201,
      202: ReturnsModel.putReturnsResponse202,
      404: ReturnsModel.putReturnsResponse404,
      409: ReturnsModel.putReturnsResponse409,
    },
    detail: {
      tags: ['Returns'],
      summary: 'Inform us of an RMA',
      description: 'Inform FDC of an expected return.',
      operationId: 'put-returns',
      security: [{ fdcAuth: ['oms'] }],
    },
  })
