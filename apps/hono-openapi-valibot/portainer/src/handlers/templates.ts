import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(TemplatesListResponseSchema) } },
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
          content: { 'application/json': { schema: resolver(TemplatesFileResponseSchema) } },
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(v.string()) } },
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
      v.object({
        repo: v.string(),
        chart: v.optional(v.string()),
        useCache: v.optional(v.string()),
      }),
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
          content: { 'text/plain': { schema: resolver(v.string()) } },
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Environment(Endpoint) or ServiceAccount not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Show Helm Chart Information',
      tags: ['helm'],
    }),
    validator('param', v.object({ command: v.string() })),
    validator(
      'query',
      v.object({
        repo: v.optional(v.string()),
        chart: v.string(),
        version: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
