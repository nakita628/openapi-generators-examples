import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        scanId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
