import { Elysia, t } from 'elysia'
import { TagSchema } from '../../components/schemas'
import { XCodeSamplesModel } from './model'

export const xCodeSamples = new Elysia()
  .model({ Tag: TagSchema })
  .get('/x-code-samples', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Custom code samples'],
      summary: 'Custom code samples with the "x-code-samples" extension',
      description:
        'This is a demonstration of our handling of our `x-code-samples` extension.\n\n> If this is present alongside `x-readme.code-samples` then the `x-readme.code-samples` extension will take precedence over this extension.\n\nhttps://docs.readme.com/docs/openapi-extensions#custom-code-samples',
      operationId: 'x-code-samples',
    },
  })
  .post('/x-code-samples', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Tag',
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Custom code samples'],
      summary: 'Custom code samples with the "x-readme.code-samples" extension',
      description:
        'This is a demonstration of our handling of our `x-readme.code-samples` extension.\n\nhttps://docs.readme.com/docs/openapi-extensions#custom-code-samples',
      operationId: 'x-readme_code-samples',
    },
  })
