import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DbaasServiceLogsSchema, EnumSortOrderSchema } from '../components'

export const dbaasServiceLogsHandler = new Hono().post(
  '/dbaas-service-logs/:service-name',
  describeRoute({
    tags: ['dbaas'],
    responses: {
      '200': {
        description: '200',
        content: { 'application/json': { schema: resolver(DbaasServiceLogsSchema) } },
      },
    },
    description: 'Get logs of DBaaS service',
    summary: 'Get logs of DBaaS service',
    operationId: 'get-dbaas-service-logs',
  }),
  validator('param', z.object({ 'service-name': z.string() })),
  validator(
    'json',
    z.object({
      limit: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(500n))
        .meta({ description: 'How many log entries to receive at most, up to 500 (default: 100)' })
        .exactOptional(),
      'sort-order': EnumSortOrderSchema.meta({
        description: 'Sort order for log messages (default: desc)',
      }).exactOptional(),
      offset: z.string().meta({ description: 'Opaque offset identifier' }).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
