import { Elysia } from 'elysia'
import { InputCsvConversionJSONSchema, OutputStringSchema } from '../../components/schemas'
import { CsvtojsonModel } from './model'

export const csvtojson = new Elysia()
  .model({ InputCsvConversionJSON: InputCsvConversionJSONSchema, OutputString: OutputStringSchema })
  .post('/CSVtoJSON', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputCsvConversionJSON',
    response: { 200: 'OutputString', 400: 'OutputString' },
    detail: {
      tags: ['Data'],
      summary: 'Data - CSV to JSON',
      description: 'Convert a CSV string to a JSON array',
      operationId: 'CsvToJson',
    },
  })
