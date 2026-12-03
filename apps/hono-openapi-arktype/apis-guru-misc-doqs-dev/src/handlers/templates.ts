import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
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
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string' })),
    validator('json', FillTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
