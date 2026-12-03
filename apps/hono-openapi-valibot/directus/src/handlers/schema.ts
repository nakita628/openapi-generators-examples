import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            'application/json': { schema: resolver(v.partial(v.object({ data: SchemaSchema }))) },
            'text/yaml': { schema: resolver(v.file()) },
          },
        },
        '403': UnauthorizedErrorResponse,
      },
      tags: ['Schema'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          export: v.picklist(['csv', 'csv_utf8', 'json', 'xml', 'yaml']),
          includeCollections: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          excludeCollections: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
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
    validator('json', v.partial(v.object({ data: DiffSchema }))),
    validator('form', v.partial(v.object({ file: v.file() }))),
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ data: DiffSchema }))) },
          },
        },
        '204': { description: 'No schema difference.' },
        '403': UnauthorizedErrorResponse,
      },
      tags: ['Schema'],
    }),
    validator(
      'query',
      v.object({
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        mode: v.optional(v.picklist(['merge', 'mirror']), 'mirror'),
      }),
    ),
    validator('json', v.partial(v.object({ data: SchemaSchema }))),
    validator('form', v.partial(v.object({ file: v.file() }))),
    (c) => { throw new Error('Not implemented') },
  )
