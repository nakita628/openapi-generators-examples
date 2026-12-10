import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
        content: { 'application/json': { schema: resolver(v.file()) } },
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
    v.object({
      serviceIds: v.pipe(
        v.unknown(),
        v.metadata({ type: 'array', items: { type: 'string' } }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
