import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
          },
        },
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        serviceIds: Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
