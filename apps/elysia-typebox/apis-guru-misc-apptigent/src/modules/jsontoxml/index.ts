import { Elysia } from 'elysia'
import { InputJsonConversionXMLSchema, OutputStringSchema } from '../../components/schemas'
import { JsontoxmlModel } from './model'

export const jsontoxml = new Elysia()
  .model({ InputJsonConversionXML: InputJsonConversionXMLSchema, OutputString: OutputStringSchema })
  .post('/JSONtoXML', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputJsonConversionXML',
    response: { 200: 'OutputString', 400: 'OutputString' },
    detail: {
      tags: ['Data'],
      summary: 'Data - JSON to XML',
      description: 'Convert a JSON object to an XML string',
      operationId: 'JsonToXml',
    },
  })
