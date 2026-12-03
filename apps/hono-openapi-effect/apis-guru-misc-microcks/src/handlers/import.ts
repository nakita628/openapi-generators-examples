import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { SnapshotUploadSchema } from '../components'

export const importHandler = new Hono().post(
  '/import',
  describeRoute({
    description: 'Import a repository snapshot previsouly exported into Microcks',
    operationId: 'importSnapshot',
    responses: { '201': { description: 'Snasphot has been correctly imported' } },
    security: [{ 'jwt-bearer': ['admin'] }],
    summary: 'Import a snapshot',
    tags: ['mock'],
  }),
  validator('form', Schema.toStandardSchemaV1(SnapshotUploadSchema)),
  (c) => { throw new Error('Not implemented') },
)
