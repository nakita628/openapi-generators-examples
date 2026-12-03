import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            'application/json': {
              schema: resolver(z.object({ data: SchemaSchema.exactOptional() })),
            },
            'text/yaml': { schema: resolver(z.file()) },
          },
        },
        '403': UnauthorizedErrorResponse,
      },
      tags: ['Schema'],
    }),
    validator(
      'query',
      z.object({
        export: z.enum(['csv', 'csv_utf8', 'json', 'xml', 'yaml']).exactOptional(),
        includeCollections: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        excludeCollections: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
    validator('json', z.object({ data: DiffSchema.exactOptional() })),
    validator('form', z.object({ file: z.file().exactOptional() })),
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
            'application/json': {
              schema: resolver(z.object({ data: DiffSchema.exactOptional() })),
            },
          },
        },
        '204': { description: 'No schema difference.' },
        '403': UnauthorizedErrorResponse,
      },
      tags: ['Schema'],
    }),
    validator(
      'query',
      z.object({
        force: z.stringbool().exactOptional(),
        mode: z.enum(['merge', 'mirror']).default('mirror').exactOptional(),
      }),
    ),
    validator('json', z.object({ data: SchemaSchema.exactOptional() })),
    validator('form', z.object({ file: z.file().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
