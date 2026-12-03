import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  BodyCreateSchema,
  FillTemplateRequestSchema,
  ResponseErrorSchema,
  ResponseOkHttpUrlSchema,
  ResponseOkListAppsApiRoutesTemplatesTemplateSchema,
  ResponseOkNoneTypeSchema,
  ResponseOkTemplateSchema,
  UpdateTemplateRequestSchema,
} from '../components'

export const templatesHandler = new Hono()
  .get(
    '/templates',
    describeRoute({
      operationId: 'list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(ResponseOkListAppsApiRoutesTemplatesTemplateSchema),
            },
          },
          description: 'Successful Response',
        },
        '4XX': {
          content: { 'application/json': { schema: resolver(ResponseErrorSchema) } },
          description: 'Client Error',
        },
        '5XX': {
          content: { 'application/json': { schema: resolver(ResponseErrorSchema) } },
          description: 'Server Error',
        },
      },
      summary: 'List ',
      tags: ['Templates'],
    }),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates',
    describeRoute({
      operationId: 'create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ResponseOkTemplateSchema) } },
          description: 'Successful Response',
        },
        '4XX': {
          content: { 'application/json': { schema: resolver(ResponseErrorSchema) } },
          description: 'Client Error',
        },
        '5XX': {
          content: { 'application/json': { schema: resolver(ResponseErrorSchema) } },
          description: 'Server Error',
        },
      },
      summary: 'Create',
      tags: ['Templates'],
    }),
    validator('form', BodyCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:id',
    describeRoute({
      operationId: 'get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ResponseOkTemplateSchema) } },
          description: 'Successful Response',
        },
        '4XX': {
          content: { 'application/json': { schema: resolver(ResponseErrorSchema) } },
          description: 'Client Error',
        },
        '5XX': {
          content: { 'application/json': { schema: resolver(ResponseErrorSchema) } },
          description: 'Server Error',
        },
      },
      summary: 'Get Template',
      tags: ['Templates'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/templates/:id',
    describeRoute({
      operationId: 'update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ResponseOkTemplateSchema) } },
          description: 'Successful Response',
        },
        '4XX': {
          content: { 'application/json': { schema: resolver(ResponseErrorSchema) } },
          description: 'Client Error',
        },
        '5XX': {
          content: { 'application/json': { schema: resolver(ResponseErrorSchema) } },
          description: 'Server Error',
        },
      },
      summary: 'Update',
      tags: ['Templates'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', UpdateTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/templates/:id',
    describeRoute({
      operationId: 'delete__templates__id__delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ResponseOkNoneTypeSchema) } },
          description: 'Successful Response',
        },
        '4XX': {
          content: { 'application/json': { schema: resolver(ResponseErrorSchema) } },
          description: 'Client Error',
        },
        '5XX': {
          content: { 'application/json': { schema: resolver(ResponseErrorSchema) } },
          description: 'Server Error',
        },
      },
      summary: 'Delete ',
      tags: ['Templates'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:id/file',
    describeRoute({
      operationId: 'get_file_templates__id__file_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ResponseOkHttpUrlSchema) } },
          description: 'Successful Response',
        },
        '4XX': {
          content: { 'application/json': { schema: resolver(ResponseErrorSchema) } },
          description: 'Client Error',
        },
        '5XX': {
          content: { 'application/json': { schema: resolver(ResponseErrorSchema) } },
          description: 'Server Error',
        },
      },
      summary: 'Get File',
      tags: ['Templates'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:id/fill',
    describeRoute({
      operationId: 'fill',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} } },
          description: 'Successful Response',
        },
        '4XX': {
          content: { 'application/json': { schema: resolver(ResponseErrorSchema) } },
          description: 'Client Error',
        },
        '5XX': {
          content: { 'application/json': { schema: resolver(ResponseErrorSchema) } },
          description: 'Server Error',
        },
      },
      summary: 'Fill',
      tags: ['Templates'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', FillTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
