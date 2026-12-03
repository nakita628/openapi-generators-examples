import { Elysia } from 'elysia'
import { InputJsonConversionHTMLSchema, OutputStringSchema } from '../../components/schemas'
import { JsontohtmlModel } from './model'

export const jsontohtml = new Elysia()
  .model({
    InputJsonConversionHTML: InputJsonConversionHTMLSchema,
    OutputString: OutputStringSchema,
  })
  .post('/JSONtoHTML', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputJsonConversionHTML',
    response: { 200: 'OutputString', 400: 'OutputString' },
    detail: {
      tags: ['Data'],
      summary: 'Data - JSON to HTML Table',
      description: 'Convert a JSON array to an HTML table',
      operationId: 'JsonToHtml',
    },
  })
