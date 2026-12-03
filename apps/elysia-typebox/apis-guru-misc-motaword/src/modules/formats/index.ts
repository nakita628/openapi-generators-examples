import { Elysia } from 'elysia'
import { FormatsSchema } from '../../components/schemas'
import { FormatsModel } from './model'

export const formats = new Elysia()
  .model({ Formats: FormatsSchema })
  .get('/formats', () => { throw new Error('Not implemented') }, {
    response: { 200: FormatsModel.getFormatsResponse200 },
    detail: {
      tags: ['Static'],
      summary: 'List of supported file formats',
      description: 'Get a list of supported formats for documents, style guides and extensions.\n',
      operationId: 'getFormats',
    },
  })
