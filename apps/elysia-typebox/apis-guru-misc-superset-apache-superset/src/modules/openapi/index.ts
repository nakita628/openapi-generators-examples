import { Elysia } from 'elysia'
import { OpenapiModel } from './model'

export const openapi = new Elysia().get('/openapi/:version/_openapi', ({ params }) => { throw new Error('Not implemented') }, {
  params: OpenapiModel.getOpenapiByVersion_openapiParams,
  response: {
    200: OpenapiModel.getOpenapiByVersion_openapiResponse200,
    404: OpenapiModel.getOpenapiByVersion_openapiResponse404,
    500: OpenapiModel.getOpenapiByVersion_openapiResponse500,
  },
  detail: {
    tags: ['OpenApi'],
    description: 'Get the OpenAPI spec for a specific API version',
    operationId: 'getOpenapiByVersion_openapi',
    security: [{ jwt: [] }],
  },
})
