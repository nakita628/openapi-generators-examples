import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const exportHandler = new Hono().get(
  '/export',
  describeRoute({
    description: 'Export a repostiory snapshot with requested services',
    operationId: 'exportSnapshot',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.file()) } },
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
    v.object({
      serviceIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
