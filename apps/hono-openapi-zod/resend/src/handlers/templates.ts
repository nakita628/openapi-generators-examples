import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TemplateSchema,
  CreateTemplateRequestSchema,
  CreateTemplateResponseSuccessSchema,
  ListTemplatesResponseSuccessSchema,
  UpdateTemplateOptionsSchema,
  UpdateTemplateResponseSuccessSchema,
  RemoveTemplateResponseSuccessSchema,
  PublishTemplateResponseSuccessSchema,
  DuplicateTemplateResponseSuccessSchema,
} from '../components'

export const templatesHandler = new Hono()
  .get(
    '/templates',
    describeRoute({
      operationId: 'templates/list',
      tags: ['Templates'],
      summary: 'Retrieve a list of templates',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListTemplatesResponseSuccessSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates',
    describeRoute({
      operationId: 'templates/create',
      tags: ['Templates'],
      summary: 'Create a template',
      responses: {
        '201': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(CreateTemplateResponseSuccessSchema) },
          },
        },
      },
    }),
    validator('json', CreateTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:id',
    describeRoute({
      operationId: 'templates/get',
      tags: ['Templates'],
      summary: 'Retrieve a single template',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(TemplateSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/templates/:id',
    describeRoute({
      operationId: 'templates/remove',
      tags: ['Templates'],
      summary: 'Remove an existing template',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(RemoveTemplateResponseSuccessSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/templates/:id',
    describeRoute({
      operationId: 'templates/update',
      tags: ['Templates'],
      summary: 'Update an existing template',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(UpdateTemplateResponseSuccessSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('json', UpdateTemplateOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:id/publish',
    describeRoute({
      operationId: 'templates/publish',
      tags: ['Templates'],
      summary: 'Publish a template',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(PublishTemplateResponseSuccessSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:id/duplicate',
    describeRoute({
      operationId: 'templates/duplicate',
      tags: ['Templates'],
      summary: 'Duplicate a template',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(DuplicateTemplateResponseSuccessSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
