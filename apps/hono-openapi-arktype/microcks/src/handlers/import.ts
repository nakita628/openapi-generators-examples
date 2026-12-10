import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { SnapshotUploadSchema } from '../components'

export const importHandler = new Hono().post(
  '/import',
  describeRoute({
    tags: ['mock'],
    responses: { '201': { description: 'Snasphot has been correctly imported' } },
    security: [{ 'jwt-bearer': ['admin'] }],
    operationId: 'importSnapshot',
    summary: 'Import a snapshot',
    description: 'Import a repository snapshot previsouly exported into Microcks',
  }),
  validator('form', SnapshotUploadSchema),
  (c) => { throw new Error('Not implemented') },
)
