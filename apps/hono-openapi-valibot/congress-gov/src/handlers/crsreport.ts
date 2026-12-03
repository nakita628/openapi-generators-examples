import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { CrsReportSchema, CrsReportDetailSchema } from '../components'

export const crsreportHandler = new Hono()
  .get(
    '/crsreport',
    describeRoute({
      operationId: 'getCRSReports',
      tags: ['crsreport'],
      summary: 'Returns a list of Congressional Research Service (CRS) reports',
      description: 'Returns a list of Congressional Research Service (CRS) reports',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(CrsReportSchema) },
            'application/xml': { schema: resolver(CrsReportSchema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'query',
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crsreport/:reportNumber',
    describeRoute({
      operationId: 'getCRSReportByNumber',
      tags: ['crsreport'],
      summary: 'Returns a specific Congressional Research Service (CRS) report',
      description: 'Returns a specific Congressional Research Service (CRS) report',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(CrsReportDetailSchema) },
            'application/xml': { schema: resolver(CrsReportDetailSchema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator('param', v.object({ reportNumber: v.string() })),
    validator('query', v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') })),
    (c) => { throw new Error('Not implemented') },
  )
