import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const exportHandler = new Hono().get(
  '/export',
  describeRoute({
    tags: ['mock'],
    responses: {
      '200': {
        headers: {
          'Content-Disposition': {
            schema: { type: 'string' },
            examples: { filename: { value: 'attachment; filename=microcks-repository.json' } },
          },
        },
        content: { 'application/json': { schema: resolver(z.file()) } },
        description: 'Snapshot file representing the export of requested services',
      },
    },
    security: [{ 'jwt-bearer': ['admin'] }],
    operationId: 'exportSnapshot',
    summary: 'Export a snapshot',
    description: 'Export a repostiory snapshot with requested services',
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
