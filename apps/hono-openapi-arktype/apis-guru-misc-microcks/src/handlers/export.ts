import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const exportHandler = new Hono().get(
  '/export',
  describeRoute({
    description: 'Export a repostiory snapshot with requested services',
    operationId: 'exportSnapshot',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type('File')) } },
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
    type({
      serviceIds: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
