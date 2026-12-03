import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const exportHandler = new Hono().get(
  '/export',
  describeRoute({
    description: 'Export a repostiory snapshot with requested services',
    operationId: 'exportSnapshot',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
          },
        },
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
