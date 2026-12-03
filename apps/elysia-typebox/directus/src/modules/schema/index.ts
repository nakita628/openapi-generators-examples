import { Elysia, t } from 'elysia'
import {
  CollectionsSchema,
  DiffSchema,
  ErrorSchema,
  FieldsSchema,
  RelationsSchema,
  SchemaSchema,
} from '../../components/schemas'
import { SchemaModel } from './model'

export const schema = new Elysia()
  .model({
    Collections: CollectionsSchema,
    Diff: DiffSchema,
    Error: ErrorSchema,
    Fields: FieldsSchema,
    Relations: RelationsSchema,
    Schema: SchemaSchema,
  })
  .get('/schema/snapshot', ({ query }) => { throw new Error('Not implemented') }, {
    query: SchemaModel.schemaSnapshotQuery,
    response: {
      200: SchemaModel.schemaSnapshotResponse200,
      403: SchemaModel.schemaSnapshotResponse403,
    },
    detail: {
      tags: ['Schema'],
      summary: 'Retrieve Schema Snapshot',
      description: 'Retrieve the current schema. This endpoint is only available to admin users.',
      operationId: 'schemaSnapshot',
    },
  })
  .post('/schema/apply', ({ body }) => { throw new Error('Not implemented') }, {
    body: SchemaModel.schemaApplyBody,
    response: { 204: t.Void(), 403: SchemaModel.schemaApplyResponse403 },
    detail: {
      tags: ['Schema'],
      summary: 'Apply Schema Difference',
      description:
        "Update the instance's schema by passing the diff previously retrieved via `/schema/diff` endpoint in the JSON request body or a JSON/YAML file. This endpoint is only available to admin users.",
      operationId: 'schemaApply',
    },
  })
  .post('/schema/diff', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: SchemaModel.schemaDiffQuery,
    body: SchemaModel.schemaDiffBody,
    response: {
      200: SchemaModel.schemaDiffResponse200,
      204: t.Void(),
      403: SchemaModel.schemaDiffResponse403,
    },
    detail: {
      tags: ['Schema'],
      summary: 'Retrieve Schema Difference',
      description:
        "Compare the current instance's schema against the schema snapshot in JSON request body or a JSON/YAML file and retrieve the difference. This endpoint is only available to admin users.",
      operationId: 'schemaDiff',
    },
  })
