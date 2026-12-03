import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DataSetListSchema = z.object({
  total: z.int().exactOptional(),
  apis: z
    .array(
      z.object({
        apiKey: z
          .string()
          .meta({ description: 'To be used as a dataset parameter value' })
          .exactOptional(),
        apiVersionNumber: z
          .string()
          .meta({ description: 'To be used as a version parameter value' })
          .exactOptional(),
        apiUrl: z
          .string()
          .meta({ description: "The URL describing the dataset's fields" })
          .exactOptional(),
        apiDocumentationUrl: z
          .string()
          .meta({ description: 'A URL to the API console for each API' })
          .exactOptional(),
      }),
    )
    .exactOptional(),
})

export type DataSetList = z.infer<typeof DataSetListSchema>

export const getHandler = defineHandler({ response: DataSetListSchema })

export const getDatasetVersionFieldsHandler = defineHandler({
  param: z.object({ dataset: z.string(), version: z.string() }),
  response: z.string(),
})

export const postDatasetVersionRecordsHandler = defineHandler({
  param: z.object({
    version: z.string().default('v1'),
    dataset: z.string().default('oa_citations'),
  }),
  form: z.object({
    criteria: z
      .string()
      .default('*:*')
      .meta({
        description:
          "Uses Lucene Query Syntax in the format of propertyName:value, propertyName:[num1 TO num2] and date range format: propertyName:[yyyyMMdd TO yyyyMMdd]. In the response please see the 'docs' element which has the list of record objects. Each record structure would consist of all the fields and their corresponding values.",
      }),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .meta({ description: 'Starting record number. Default value is 0.' })
      .exactOptional(),
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .meta({
        description:
          "Specify number of rows to be returned. If you run the search with default values, in the response you will see 'numFound' attribute which will tell the number of records available in the dataset.",
      })
      .exactOptional(),
  }),
  response: z.array(z.record(z.string(), z.object({}))),
})
