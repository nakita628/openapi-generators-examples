import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const DataSetListSchema = type({
  'total?': 'number.integer',
  'apis?': type(
    type({
      'apiKey?': type('string').describe('To be used as a dataset parameter value'),
      'apiVersionNumber?': type('string').describe('To be used as a version parameter value'),
      'apiUrl?': type('string').describe("The URL describing the dataset's fields"),
      'apiDocumentationUrl?': type('string').describe('A URL to the API console for each API'),
    }),
  ).array(),
})

export type DataSetList = typeof DataSetListSchema.infer

export const getHandler = defineHandler({
  response: { '~standard': DataSetListSchema['~standard'] },
})

export const getDatasetVersionFieldsHandler = defineHandler({
  param: { '~standard': type({ dataset: 'string', version: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const postDatasetVersionRecordsHandler = defineHandler({
  param: { '~standard': type({ version: 'string', dataset: 'string' })['~standard'] },
  form: {
    '~standard': type({
      criteria: type('string').describe(
        "Uses Lucene Query Syntax in the format of propertyName:value, propertyName:[num1 TO num2] and date range format: propertyName:[yyyyMMdd TO yyyyMMdd]. In the response please see the 'docs' element which has the list of record objects. Each record structure would consist of all the fields and their corresponding values.",
      ),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Starting record number. Default value is 0.'),
      'rows?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          "Specify number of rows to be returned. If you run the search with default values, in the response you will see 'numFound' attribute which will tell the number of records available in the dataset.",
        ),
    })['~standard'],
  },
  response: { '~standard': type(type({ '[string]': type({}) })).array()['~standard'] },
})
