import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const statsHandler = new Hono()
  .get(
    '/stats/usage',
    describeRoute({
      operationId: 'get_usage_stats_resource',
      responses: { '200': { description: 'Success' } },
      tags: ['stats'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          inbox_id: Type.Optional(Type.String()),
          start_date: Type.Optional(Type.String({ default: '2023-01-31T13:36:39' })),
          end_date: Type.Optional(Type.String({ default: '2023-03-02T13:36:39' })),
          excel_output: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/:inbox_id',
    describeRoute({
      description:
        'Compute and return statistics on the given inbox, optionally restricted to a date range and a field.\n\nStats will return per field:\n- accuracy\n- precision\n- f1 score\n- recall\n\n**Note** Depending on the date range and fields, computation might be intensive\n\n**Permission required:** view_statistics',
      operationId: 'get_stats_resource',
      responses: {
        '200': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get inbox statistics',
      tags: ['stats'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ inbox_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          field_name: Type.Optional(Type.String()),
          start_date: Type.Optional(Type.String({ format: 'date-time' })),
          end_date: Type.Optional(Type.String({ format: 'date-time' })),
          version_name: Type.Optional(Type.String({ pattern: '^[A-z0-9_-]+$' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/:inbox_id/automation_blockers',
    describeRoute({
      description: '**Permission required:** view_statistics',
      operationId: 'get_automation_blockers_stats',
      responses: {
        '400': { description: 'Not Supported' },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get summary or details of automation blockers',
      tags: ['stats'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ inbox_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start_date: Type.Optional(
            Type.String({ format: 'date-time', default: '2023-02-02T13:36:39.252495' }),
          ),
          end_date: Type.Optional(
            Type.String({ format: 'date-time', default: '2023-03-02T13:36:39.252527' }),
          ),
          version_name: Type.Optional(
            Type.String({ pattern: '^[A-z0-9_-]+$', default: 'predicted' }),
          ),
          include_detail: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stats/:inbox_id/blue_dots',
    describeRoute({
      description:
        'Compute and return the blue dots statistics, optionally restricted to date range, fields and versions\n\n**Permission required:** submit',
      operationId: 'post_blue_dots_resource',
      responses: {
        '200': { description: 'Success' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Document evaluation missing' },
      },
      summary: 'Get the Blue Dots statistics for the inbox',
      tags: ['stats'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ inbox_id: Type.String() }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          end_date: Type.Optional(
            Type.String({ format: 'date-time', default: '2023-03-02T13:36:39.250962' }),
          ),
          fields_to_exclude: Type.Optional(
            Type.String({ description: 'gross_amount,due_date', default: '' }),
          ),
          level: Type.Optional(
            Type.String({ description: 'possible values: file, field', default: 'file' }),
          ),
          option_level_fields: Type.Optional(
            Type.String({ description: 'invoice,receipt', default: '' }),
          ),
          start_date: Type.Optional(
            Type.String({ format: 'date-time', default: '2023-02-02T13:36:39.250933' }),
          ),
          version_name: Type.Optional(
            Type.String({
              pattern: '^[A-z0-9_-]+$',
              description: 'provide the version name to evaluate',
              default: 'submitted',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/:inbox_id/evaluated_versions',
    describeRoute({
      description:
        'If filter_on_version_date is True, the document\nversions are filtered by timestamp, otherwise, documents are filtered by receive_time.\n\n**Permission required:** view_statistics',
      operationId: 'get_evaluated_versions',
      responses: {
        '200': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get the documents with evaluated versions',
      tags: ['stats'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ inbox_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start_date: Type.Optional(
            Type.String({ format: 'date-time', default: '2023-02-02T13:36:39.251355' }),
          ),
          end_date: Type.Optional(
            Type.String({ format: 'date-time', default: '2023-03-02T13:36:39.251385' }),
          ),
          filter_versions: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          last_one_only: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          version_name: Type.Optional(Type.String({ pattern: '^[A-z0-9_-]+$' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/:inbox_id/processing',
    describeRoute({
      description:
        '**This endpoint is in _preview_ and its interface may change.**\n\nCompute statistics over the documents in the inbox. These stats include:\n- mean\n- min\n- max\n- standard deviation\n- 50th percentile\n- 95th percentile\n- 99th percentile\n\nDocuments are grouped by their page count: this is currently the *only* supported group by attribute.\n\nDocuments can be further filter by any given start or end date: the filter will apply to the start\nprocessing date, and *not* to the done date.\n\n**Permission required:** view_statistics',
      operationId: 'get_processing_stats',
      responses: {
        '400': { description: 'Not Supported' },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get processing runtime stats',
      tags: ['stats'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ inbox_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start_date: Type.Optional(
            Type.String({ format: 'date-time', default: '2023-02-02T13:36:39.251761' }),
          ),
          end_date: Type.Optional(
            Type.String({ format: 'date-time', default: '2023-03-02T13:36:39.251794' }),
          ),
          group_by: Type.Optional(Type.String({ default: 'pages' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/:inbox_id/volume',
    describeRoute({
      operationId: 'get_volume_stats',
      responses: {
        '400': { description: 'Not Supported' },
        '403': { description: 'Permission insufficient' },
      },
      summary: '**Permission required:** view_statistics',
      tags: ['stats'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ inbox_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start_date: Type.Optional(
            Type.String({ format: 'date-time', default: '2023-02-02T13:36:39.252098' }),
          ),
          end_date: Type.Optional(
            Type.String({ format: 'date-time', default: '2023-03-02T13:36:39.252127' }),
          ),
          status: Type.Optional(Type.String({ default: 'to_review' })),
          user: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/:scope/accuracy',
    describeRoute({
      description: '**Permission required:** view_statistics',
      operationId: 'get_accuracy_resource',
      responses: {
        '200': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get the Accuracy counts on documents, sections and fields in the given inbox',
      tags: ['stats'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ scope: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start_date: Type.Optional(
            Type.String({ format: 'date-time', default: '2023-02-02T13:36:39.250494' }),
          ),
          end_date: Type.Optional(
            Type.String({ format: 'date-time', default: '2023-03-02T13:36:39.250527' }),
          ),
          stp_files_only: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          stp_fields_only: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          version_name: Type.Optional(Type.String({ pattern: '^[A-z0-9_-]+$' })),
          filter_by: Type.Optional(Type.String({ pattern: '^[A-z0-9_-]+$' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/:scope/stp',
    describeRoute({
      description: '**Permission required:** view_statistics',
      operationId: 'get_stp_resource',
      responses: {
        '200': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get the STP counts on documents, sections and fields in the given inbox',
      tags: ['stats'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ scope: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start_date: Type.Optional(
            Type.String({ format: 'date-time', default: '2023-02-02T13:36:39.250021' }),
          ),
          end_date: Type.Optional(
            Type.String({ format: 'date-time', default: '2023-03-02T13:36:39.250091' }),
          ),
          version_name: Type.Optional(
            Type.String({ pattern: '^[A-z0-9_-]+$', default: 'predicted' }),
          ),
          filter_by: Type.Optional(Type.String({ pattern: '^[A-z0-9_-]+$' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
