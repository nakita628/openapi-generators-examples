import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ApiResponseSchema } from '../components'

export const statusHandler = new Hono()
  .get(
    '/status',
    describeRoute({
      description: 'Status all current scans.',
      operationId: 'StatusScansPage',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'Status on all scans',
      tags: ['patrowl-engine'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status/:scanId',
    describeRoute({
      description: 'Status of a scan identified by id.',
      operationId: 'StatusScanPage',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'Status of a scan',
      tags: ['patrowl-engine'],
    }),
    validator(
      'param',
      v.object({
        scanId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
