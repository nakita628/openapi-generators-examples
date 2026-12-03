import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(
                  v.object({
                    count: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                    next: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
                    page: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                    previous: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
                    results: v.pipe(
                      v.array(ProjectSchema),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                    size: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: { 'application/json': { schema: resolver(DefaultPayloadSchema) } },
          description: 'error payload',
        },
      },
      summary: 'List all active projects for the user',
      tags: ['User'],
    }),
    validator('param', v.object({ username: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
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
          content: { 'application/json': { schema: resolver(URLRewritingRulesSerializerSchema) } },
          description: 'Successful operation',
        },
        default: {
          content: { 'application/json': { schema: resolver(DefaultPayloadSchema) } },
          description: 'error payload',
        },
      },
      summary: 'Match and replace parts of a URL based on rules passed in POST data',
      tags: ['Project'],
    }),
    validator('param', v.object({ username: v.string(), project_slug: v.string() })),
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
                v.partial(
                  v.object({
                    count: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                    next: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
                    page: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                    previous: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
                    results: v.pipe(
                      v.array(ProjectSavedFilterSchema),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                    size: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: { 'application/json': { schema: resolver(DefaultPayloadSchema) } },
          description: 'error payload',
        },
      },
      summary: "List all the project's saved filters (each filter's name, ID and filter value)",
      tags: ['Project'],
    }),
    validator('param', v.object({ username: v.string(), project_slug: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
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
          content: { 'application/json': { schema: resolver(ProjectSavedFilterSchema) } },
          description: 'Successful operation',
        },
        default: {
          content: { 'application/json': { schema: resolver(DefaultPayloadSchema) } },
          description: 'error payload',
        },
      },
      summary: "Retrieves a specific saved filter's name, ID and filter value",
      tags: ['Project'],
    }),
    validator(
      'param',
      v.object({ username: v.string(), project_slug: v.string(), identifier: v.string() }),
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
          content: { 'application/json': { schema: resolver(DefaultSchema) } },
          description: 'Successful operation',
        },
        default: {
          content: { 'application/json': { schema: resolver(DefaultPayloadSchema) } },
          description: 'error payload',
        },
      },
      summary: 'Project Query aggregator',
      tags: ['Project'],
    }),
    validator('param', v.object({ username: v.string(), project_slug: v.string() })),
    validator(
      'query',
      v.object({
        area: v.optional(v.picklist(['current', 'disappeared', 'new']), 'current'),
        last_analysis_slug: v.optional(v.string()),
        nb_analyses: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 20 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(20),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    validator('json', UrlsAggsQueriesSchema),
    (c) => { throw new Error('Not implemented') },
  )
