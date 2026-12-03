import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  count: z.int().meta({ description: '', readOnly: true }).exactOptional(),
                  next: z.string().meta({ description: '', readOnly: true }).exactOptional(),
                  page: z.int().meta({ description: '', readOnly: true }).exactOptional(),
                  previous: z.string().meta({ description: '', readOnly: true }).exactOptional(),
                  results: z
                    .array(ProjectSchema)
                    .meta({ description: '', readOnly: true })
                    .exactOptional(),
                  size: z.int().meta({ description: '', readOnly: true }).exactOptional(),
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
    validator('param', z.object({ username: z.string() })),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    validator('param', z.object({ username: z.string(), project_slug: z.string() })),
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
                z.object({
                  count: z.int().meta({ description: '', readOnly: true }).exactOptional(),
                  next: z.string().meta({ description: '', readOnly: true }).exactOptional(),
                  page: z.int().meta({ description: '', readOnly: true }).exactOptional(),
                  previous: z.string().meta({ description: '', readOnly: true }).exactOptional(),
                  results: z
                    .array(ProjectSavedFilterSchema)
                    .meta({ description: '', readOnly: true })
                    .exactOptional(),
                  size: z.int().meta({ description: '', readOnly: true }).exactOptional(),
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
    validator('param', z.object({ username: z.string(), project_slug: z.string() })),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    validator(
      'param',
      z.object({ username: z.string(), project_slug: z.string(), identifier: z.string() }),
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
    validator('param', z.object({ username: z.string(), project_slug: z.string() })),
    validator(
      'query',
      z.object({
        area: z.enum(['current', 'disappeared', 'new']).default('current').exactOptional(),
        last_analysis_slug: z.string().exactOptional(),
        nb_analyses: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(20),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    validator('json', UrlsAggsQueriesSchema),
    (c) => { throw new Error('Not implemented') },
  )
