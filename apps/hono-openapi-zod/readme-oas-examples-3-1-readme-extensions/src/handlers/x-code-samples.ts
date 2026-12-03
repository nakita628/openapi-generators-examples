import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const xCodeSamplesHandler = new Hono()
  .get(
    '/x-code-samples',
    describeRoute({
      operationId: 'x-code-samples',
      summary: 'Custom code samples with the "x-code-samples" extension',
      description:
        'This is a demonstration of our handling of our `x-code-samples` extension.\n\n> If this is present alongside `x-readme.code-samples` then the `x-readme.code-samples` extension will take precedence over this extension.\n\nhttps://docs.readme.com/docs/openapi-extensions#custom-code-samples',
      tags: ['Custom code samples'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/x-code-samples',
    describeRoute({
      operationId: 'x-readme_code-samples',
      summary: 'Custom code samples with the "x-readme.code-samples" extension',
      description:
        'This is a demonstration of our handling of our `x-readme.code-samples` extension.\n\nhttps://docs.readme.com/docs/openapi-extensions#custom-code-samples',
      tags: ['Custom code samples'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
