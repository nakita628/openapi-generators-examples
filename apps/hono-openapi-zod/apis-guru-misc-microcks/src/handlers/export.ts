import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const exportHandler = new Hono().get(
  '/export',
  describeRoute({
    description: 'Export a repostiory snapshot with requested services',
    operationId: 'exportSnapshot',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.file()) } },
        description: 'Snapshot file representing the export of requested services',
        headers: {
          'Content-Disposition': {
            examples: { filename: { value: 'attachment; filename=microcks-repository.json' } },
            schema: { type: 'string' },
          },
        },
      },
    },
    security: [{ 'jwt-bearer': ['admin'] }],
    summary: 'Export a snapshot',
    tags: ['mock'],
  }),
  validator(
    'query',
    z.object({
      serviceIds: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
