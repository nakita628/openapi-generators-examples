import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  'count?': type('number.integer').describe(''),
                  'next?': type('string').describe(''),
                  'page?': type('number.integer').describe(''),
                  'previous?': type('string').describe(''),
                  'results?': type(ProjectSchema).array().describe(''),
                  'size?': type('number.integer').describe(''),
                }),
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
    validator('param', type({ username: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
    validator('param', type({ username: 'string', project_slug: 'string' })),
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
                type({
                  'count?': type('number.integer').describe(''),
                  'next?': type('string').describe(''),
                  'page?': type('number.integer').describe(''),
                  'previous?': type('string').describe(''),
                  'results?': type(ProjectSavedFilterSchema).array().describe(''),
                  'size?': type('number.integer').describe(''),
                }),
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
    validator('param', type({ username: 'string', project_slug: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
    validator('param', type({ username: 'string', project_slug: 'string', identifier: 'string' })),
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
    validator('param', type({ username: 'string', project_slug: 'string' })),
    validator(
      'query',
      type({
        'area?': "'current' | 'disappeared' | 'new'",
        'last_analysis_slug?': 'string',
        'nb_analyses?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 20',
          ),
      }),
    ),
    validator('json', UrlsAggsQueriesSchema),
    (c) => { throw new Error('Not implemented') },
  )
