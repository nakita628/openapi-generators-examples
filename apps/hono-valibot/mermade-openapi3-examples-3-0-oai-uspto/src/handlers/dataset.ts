import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const datasetHandler = new Hono()
  .get(
    '/:dataset/:version/fields',
    sValidator('param', v.object({ dataset: v.string(), version: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:dataset/:version/records',
    sValidator(
      'param',
      v.object({
        version: v.optional(v.string(), 'v1'),
        dataset: v.optional(v.string(), 'oa_citations'),
      }),
    ),
    sValidator(
      'form',
      v.object({
        criteria: v.pipe(
          v.optional(v.string(), '*:*'),
          v.description(
            "Uses Lucene Query Syntax in the format of propertyName:value, propertyName:[num1 TO num2] and date range format: propertyName:[yyyyMMdd TO yyyyMMdd]. In the response please see the 'docs' element which has the list of record objects. Each record structure would consist of all the fields and their corresponding values.",
          ),
        ),
        start: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.description('Starting record number. Default value is 0.'),
          v.metadata({ default: 0 }),
        ),
        rows: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.description(
            "Specify number of rows to be returned. If you run the search with default values, in the response you will see 'numFound' attribute which will tell the number of records available in the dataset.",
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
