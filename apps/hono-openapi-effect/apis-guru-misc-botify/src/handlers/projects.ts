import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  DefaultSchema,
  DefaultPayloadSchema,
  ProjectSchema,
  ProjectSavedFilterSchema,
  URLRewritingRulesSerializerSchema,
  UrlsAggsQueriesSchema,
} from '../components'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: '',
                        readOnly: true,
                      }),
                    ),
                    next: Schema.optionalKey(
                      Schema.String.annotate({ description: '', readOnly: true }),
                    ),
                    page: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: '',
                        readOnly: true,
                      }),
                    ),
                    previous: Schema.optionalKey(
                      Schema.String.annotate({ description: '', readOnly: true }),
                    ),
                    results: Schema.optionalKey(
                      Schema.Array(ProjectSchema).annotate({ description: '', readOnly: true }),
                    ),
                    size: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: '',
                        readOnly: true,
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultPayloadSchema)),
            },
          },
          description: 'error payload',
        },
      },
      summary: 'List all active projects for the user',
      tags: ['User'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          ),
          size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              schema: resolver(Schema.toStandardSchemaV1(URLRewritingRulesSerializerSchema)),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultPayloadSchema)),
            },
          },
          description: 'error payload',
        },
      },
      summary: 'Match and replace parts of a URL based on rules passed in POST data',
      tags: ['Project'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String, project_slug: Schema.String }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: '',
                        readOnly: true,
                      }),
                    ),
                    next: Schema.optionalKey(
                      Schema.String.annotate({ description: '', readOnly: true }),
                    ),
                    page: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: '',
                        readOnly: true,
                      }),
                    ),
                    previous: Schema.optionalKey(
                      Schema.String.annotate({ description: '', readOnly: true }),
                    ),
                    results: Schema.optionalKey(
                      Schema.Array(ProjectSavedFilterSchema).annotate({
                        description: '',
                        readOnly: true,
                      }),
                    ),
                    size: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: '',
                        readOnly: true,
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultPayloadSchema)),
            },
          },
          description: 'error payload',
        },
      },
      summary: "List all the project's saved filters (each filter's name, ID and filter value)",
      tags: ['Project'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String, project_slug: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          ),
          size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectSavedFilterSchema)),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultPayloadSchema)),
            },
          },
          description: 'error payload',
        },
      },
      summary: "Retrieves a specific saved filter's name, ID and filter value",
      tags: ['Project'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          identifier: Schema.String,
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DefaultSchema)) },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultPayloadSchema)),
            },
          },
          description: 'error payload',
        },
      },
      summary: 'Project Query aggregator',
      tags: ['Project'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String, project_slug: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          area: Schema.Literals(['current', 'disappeared', 'new']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('current')),
          ),
          last_analysis_slug: Schema.optionalKey(Schema.String),
          nb_analyses: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(20),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UrlsAggsQueriesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
