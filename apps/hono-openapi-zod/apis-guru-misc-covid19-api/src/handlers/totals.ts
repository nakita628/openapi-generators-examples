import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const totalsHandler = new Hono().get(
  '/totals',
  describeRoute({
    description: 'Get latest data for whole world.',
    operationId: 'getLatestTotals',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.array(
                z.object({
                  confirmed: z.int().exactOptional(),
                  critical: z.int().exactOptional(),
                  deaths: z.int().exactOptional(),
                  lastChange: z.iso.datetime({ offset: true }).exactOptional(),
                  lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
                  recovered: z.int().exactOptional(),
                }),
              ),
            ),
          },
          'application/xml': {
            schema: resolver(
              z.array(
                z.object({
                  confirmed: z.int().exactOptional(),
                  critical: z.int().exactOptional(),
                  deaths: z.int().exactOptional(),
                  lastChange: z.iso.datetime({ offset: true }).exactOptional(),
                  lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
                  recovered: z.int().exactOptional(),
                }),
              ),
            ),
          },
        },
        description: 'Latest data about COVID-19 for whole world',
      },
    },
    summary: 'getLatestTotals',
    tags: ['Totals'],
  }),
  validator('query', z.object({ format: z.enum(['json', 'xml']).default('json').exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
