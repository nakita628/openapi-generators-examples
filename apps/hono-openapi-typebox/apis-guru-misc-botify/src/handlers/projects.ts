import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DefaultSchema,
  DefaultPayloadSchema,
  ProjectSchema,
  ProjectSavedFilterSchema,
  URLRewritingRulesSerializerSchema,
  UrlsAggsQueriesSchema,
} from '../components'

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

export const projectsHandler = new Hono()
  .get(
    '/projects/:username',
    describeRoute({
      description: 'List all active projects for the user',
      operationId: 'getUserProjects',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Optional(Type.Integer({ description: '', readOnly: true })),
                    next: Type.Optional(Type.String({ description: '', readOnly: true })),
                    page: Type.Optional(Type.Integer({ description: '', readOnly: true })),
                    previous: Type.Optional(Type.String({ description: '', readOnly: true })),
                    results: Type.Optional(
                      Type.Array(ProjectSchema, { description: '', readOnly: true }),
                    ),
                    size: Type.Optional(Type.Integer({ description: '', readOnly: true })),
                  }),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DefaultPayloadSchema)) },
          },
          description: 'error payload',
        },
      },
      summary: 'List all active projects for the user',
      tags: ['User'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:username/:project_slug/features/url_rewriting/rules_validator',
    describeRoute({
      description: 'Match and replace parts of a URL based on rules passed in POST data.',
      operationId: 'testUrlRewritingRules',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(URLRewritingRulesSerializerSchema)),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DefaultPayloadSchema)) },
          },
          description: 'error payload',
        },
      },
      summary: 'Match and replace parts of a URL based on rules passed in POST data',
      tags: ['Project'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ username: Type.String(), project_slug: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:username/:project_slug/filters',
    describeRoute({
      description: "List all the project's saved filters (each filter's name, ID and filter value)",
      operationId: 'getSavedFilters',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Optional(Type.Integer({ description: '', readOnly: true })),
                    next: Type.Optional(Type.String({ description: '', readOnly: true })),
                    page: Type.Optional(Type.Integer({ description: '', readOnly: true })),
                    previous: Type.Optional(Type.String({ description: '', readOnly: true })),
                    results: Type.Optional(
                      Type.Array(ProjectSavedFilterSchema, { description: '', readOnly: true }),
                    ),
                    size: Type.Optional(Type.Integer({ description: '', readOnly: true })),
                  }),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DefaultPayloadSchema)) },
          },
          description: 'error payload',
        },
      },
      summary: "List all the project's saved filters (each filter's name, ID and filter value)",
      tags: ['Project'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ username: Type.String(), project_slug: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:username/:project_slug/filters/:identifier',
    describeRoute({
      description: "Retrieves a specific saved filter's name, ID and filter value",
      operationId: 'getSavedFilter',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProjectSavedFilterSchema)) },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DefaultPayloadSchema)) },
          },
          description: 'error payload',
        },
      },
      summary: "Retrieves a specific saved filter's name, ID and filter value",
      tags: ['Project'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          username: Type.String(),
          project_slug: Type.String(),
          identifier: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:username/:project_slug/urls/aggs',
    describeRoute({
      description:
        'Project Query aggregator. It accepts multiple queries that will be executed on all completed analyses in the project',
      operationId: 'getProjectUrlsAggs',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DefaultSchema)) } },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DefaultPayloadSchema)) },
          },
          description: 'error payload',
        },
      },
      summary: 'Project Query aggregator',
      tags: ['Project'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ username: Type.String(), project_slug: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          area: Type.Optional(
            Type.Union(
              [Type.Literal('current'), Type.Literal('disappeared'), Type.Literal('new')],
              { default: 'current' },
            ),
          ),
          last_analysis_slug: Type.Optional(Type.String()),
          nb_analyses: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 20,
                () => 'must be <= 20',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UrlsAggsQueriesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
