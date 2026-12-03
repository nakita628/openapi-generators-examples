import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DiffSchema,
  SchemaSchema,
  NoContentResponseResponse,
  UnauthorizedErrorResponse,
} from '../components'

export const schemaHandler = new Hono()
  .get(
    '/schema/snapshot',
    describeRoute({
      summary: 'Retrieve Schema Snapshot',
      description: 'Retrieve the current schema. This endpoint is only available to admin users.',
      operationId: 'schemaSnapshot',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': { schema: resolver(type({ 'data?': SchemaSchema })) },
            'text/yaml': { schema: resolver(type('File')) },
          },
        },
        '403': UnauthorizedErrorResponse,
      },
      tags: ['Schema'],
    }),
    validator(
      'query',
      type({
        'export?': "'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'",
        'includeCollections?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'excludeCollections?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/schema/apply',
    describeRoute({
      summary: 'Apply Schema Difference',
      description:
        "Update the instance's schema by passing the diff previously retrieved via `/schema/diff` endpoint in the JSON request body or a JSON/YAML file. This endpoint is only available to admin users.",
      operationId: 'schemaApply',
      responses: { '204': NoContentResponseResponse, '403': UnauthorizedErrorResponse },
      tags: ['Schema'],
    }),
    validator('json', type({ 'data?': DiffSchema })),
    validator('form', type({ 'file?': 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/schema/diff',
    describeRoute({
      summary: 'Retrieve Schema Difference',
      description:
        "Compare the current instance's schema against the schema snapshot in JSON request body or a JSON/YAML file and retrieve the difference. This endpoint is only available to admin users.",
      operationId: 'schemaDiff',
      responses: {
        '200': {
          description: 'Successful request',
          content: { 'application/json': { schema: resolver(type({ 'data?': DiffSchema })) } },
        },
        '204': { description: 'No schema difference.' },
        '403': UnauthorizedErrorResponse,
      },
      tags: ['Schema'],
    }),
    validator(
      'query',
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'mode?': "'merge' | 'mirror'",
      }),
    ),
    validator('json', type({ 'data?': SchemaSchema })),
    validator('form', type({ 'file?': 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
