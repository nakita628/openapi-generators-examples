import { Elysia } from 'elysia'
import { InputJsonConversionCSVSchema, OutputStringSchema } from '../../components/schemas'
import { JsontocsvModel } from './model'

export const jsontocsv = new Elysia()
  .model({ InputJsonConversionCSV: InputJsonConversionCSVSchema, OutputString: OutputStringSchema })
  .post('/JSONtoCSV', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputJsonConversionCSV',
    response: { 200: 'OutputString', 400: 'OutputString' },
    detail: {
      tags: ['Data'],
      summary: 'Data - JSON to CSV',
      description: 'Convert a JSON array to CSV string',
      operationId: 'JsonToCsv',
    },
  })
