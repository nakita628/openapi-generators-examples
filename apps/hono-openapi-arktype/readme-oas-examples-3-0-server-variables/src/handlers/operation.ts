import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const operationHandler = new Hono().post(
  '/operation',
  describeRoute({
    summary: 'Operation-level servers + variables',
    description:
      'Support and handling of servers and server variables set at the operation level.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Operation Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#operationObject)\n\n* [3.1.0 Operation Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#operationObject)',
    tags: ['Operation'],
    servers: [
      {
        url: 'https://httpbin.com/anything/{subpath}',
        variables: { subpath: { default: 'demo' } },
      },
      {
        url: 'http://httpbin.com/anything/alt/{subpath}',
        variables: { subpath: { default: 'demo' } },
      },
    ],
    responses: { '200': { description: 'OK' } },
  }),
  (c) => { throw new Error('Not implemented') },
)
