import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
        content: { 'application/json': { schema: resolver(type('File')) } },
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
    type({
      serviceIds: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
