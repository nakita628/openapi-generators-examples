import { Elysia, t } from 'elysia'
import { XHeadersModel } from './model'

export const xHeaders = new Elysia()
  .post('/x-headers', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Statically defined headers'],
      summary: 'Static headers with the "x-readme.headers" extension',
      description:
        'This is a demonstration of our handling of our `x-readme.headers` extension where when present, headers specified within it will be statically sent with API requests made in "Try It" and added into generated code snippets.\n\nIn this case we have statically defined an `x-api-key` header with the value of `static-value`.\n\nhttps://docs.readme.com/docs/openapi-extensions#static-headers',
      operationId: 'x-readme_headers',
    },
  })
  .patch('/x-headers', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Statically defined headers'],
      summary: 'Static headers with the "x-headers" extension',
      description:
        'This is a demonstration of our handling of our `x-readme.headers` extension where when present, headers specified within it will be statically sent with API requests made in "Try It" and added into generated code snippets.\n\nIn this case we have statically defined an `x-api-key` header with the value of `static-value`.\n\n> If this is present alongside `x-readme.headers` then the `x-readme.headers` extension will take precedence over this extension.\n\nhttps://docs.readme.com/docs/openapi-extensions#static-headers',
      operationId: 'x-headers',
    },
  })
