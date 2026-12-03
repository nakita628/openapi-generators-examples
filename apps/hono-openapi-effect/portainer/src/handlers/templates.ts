import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { TemplatesFileResponseSchema, TemplatesListResponseSchema } from '../components'

export const templatesHandler = new Hono()
  .get(
    '/templates',
    describeRoute({
      description: 'List available templates.\n**Access policy**: authenticated',
      operationId: 'TemplateList',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TemplatesListResponseSchema)),
            },
          },
        },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'List available templates',
      tags: ['templates'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:id/file',
    describeRoute({
      description: "Get a template's file\n**Access policy**: authenticated",
      operationId: 'TemplateFile',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TemplatesFileResponseSchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: "Get a template's file",
      tags: ['templates'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/helm',
    describeRoute({
      description: '**Access policy**: authenticated',
      operationId: 'HelmRepoSearch',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Search Helm Charts',
      tags: ['helm'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo: Schema.String,
          chart: Schema.optionalKey(Schema.String),
          useCache: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/helm/:command',
    describeRoute({
      description:
        '**Access policy**: authenticated\n`repo` may be omitted when `chart` is a self-contained "oci://host/path" reference.',
      operationId: 'HelmShow',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Environment(Endpoint) or ServiceAccount not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Show Helm Chart Information',
      tags: ['helm'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ command: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo: Schema.optionalKey(Schema.String),
          chart: Schema.String,
          version: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
