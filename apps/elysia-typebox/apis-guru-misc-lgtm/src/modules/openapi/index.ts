import { Elysia } from 'elysia'
import { OpenapiModel } from './model'

export const openapi = new Elysia().get('/openapi', () => { throw new Error('Not implemented') }, {
  response: { 200: OpenapiModel.getSpecResponse200 },
  detail: {
    tags: ['API root'],
    summary: 'API specification',
    description:
      'Get the specification of this API in [OpenAPI](https://github.com/OAI/OpenAPI-Specification) format. This endpoint does not require an access token. This makes it easier for you to use the specification with third-party tools.',
    operationId: 'getSpec',
  },
})
