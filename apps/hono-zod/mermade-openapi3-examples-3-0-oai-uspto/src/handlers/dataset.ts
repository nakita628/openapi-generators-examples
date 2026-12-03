import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const datasetHandler = new Hono()
  .get(
    '/:dataset/:version/fields',
    sValidator('param', z.object({ dataset: z.string(), version: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:dataset/:version/records',
    sValidator(
      'param',
      z.object({ version: z.string().default('v1'), dataset: z.string().default('oa_citations') }),
    ),
    sValidator(
      'form',
      z.object({
        criteria: z
          .string()
          .default('*:*')
          .meta({
            description:
              "Uses Lucene Query Syntax in the format of propertyName:value, propertyName:[num1 TO num2] and date range format: propertyName:[yyyyMMdd TO yyyyMMdd]. In the response please see the 'docs' element which has the list of record objects. Each record structure would consist of all the fields and their corresponding values.",
          }),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .meta({ description: 'Starting record number. Default value is 0.' })
          .exactOptional(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .meta({
            description:
              "Specify number of rows to be returned. If you run the search with default values, in the response you will see 'numFound' attribute which will tell the number of records available in the dataset.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
