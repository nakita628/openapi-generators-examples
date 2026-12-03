import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ApiResponseSchema } from '../components'

export const cleanHandler = new Hono()
  .get(
    '/clean',
    describeRoute({
      description: 'Clean all current scans.',
      operationId: 'CleanScansPage',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'Clean all scans',
      tags: ['patrowl-engine'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clean/:scanId',
    describeRoute({
      description: 'Clean scan identified by id.',
      operationId: 'CleanScanPage',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'Clean scan',
      tags: ['patrowl-engine'],
    }),
    validator(
      'param',
      z.object({
        scanId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
