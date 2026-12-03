import { Elysia } from 'elysia'
import { InputXmlConversionJSONSchema, OutputStringSchema } from '../../components/schemas'
import { XmltojsonModel } from './model'

export const xmltojson = new Elysia()
  .model({ InputXmlConversionJSON: InputXmlConversionJSONSchema, OutputString: OutputStringSchema })
  .post('/XMLtoJSON', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputXmlConversionJSON',
    response: { 200: 'OutputString', 400: 'OutputString' },
    detail: {
      tags: ['Data'],
      summary: 'Data - XML to JSON',
      description: 'Convert an XML string to a JSON object',
      operationId: 'XmlToJson',
    },
  })
