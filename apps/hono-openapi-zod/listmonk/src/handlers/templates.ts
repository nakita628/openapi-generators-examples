import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { TemplateSchema, NewTemplateSchema, UpdateTemplateSchema } from '../components'

export const templatesHandler = new Hono()
  .get(
    '/templates',
    describeRoute({
      description: 'handles retrieval of templates',
      operationId: 'getTemplates',
      tags: ['Templates'],
      responses: {
        '200': {
          description: 'response',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: z.array(TemplateSchema).exactOptional() })),
            },
          },
        },
      },
    }),
    validator('query', z.object({ no_body: z.stringbool() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates',
    describeRoute({
      description: 'handles template creation',
      operationId: 'createTemplate',
      tags: ['Templates'],
      responses: {
        '200': {
          description: 'response',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: TemplateSchema.exactOptional() })),
            },
          },
        },
      },
    }),
    validator('json', NewTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:id',
    describeRoute({
      description: 'handles retrieval of templates',
      operationId: 'getTemplateById',
      tags: ['Templates'],
      responses: {
        '200': {
          description: 'response',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: TemplateSchema.exactOptional() })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ no_body: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/templates/:id',
    describeRoute({
      description: 'handles template modification',
      operationId: 'updateTemplateById',
      tags: ['Templates'],
      responses: {
        '200': {
          description: 'response',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: TemplateSchema.exactOptional() })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', UpdateTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/templates/:id',
    describeRoute({
      description: 'handles deletion of templates',
      operationId: 'deleteTemplateById',
      tags: ['Templates'],
      responses: {
        '200': {
          description: 'response',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: z.boolean().exactOptional() })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/preview',
    describeRoute({
      description: 'get the HTML preview of a template.',
      operationId: 'previewTemplate',
      tags: ['Templates'],
      responses: {
        '200': {
          description: 'response',
          content: {
            'text/html': { schema: resolver(z.string().meta({ examples: ['<p>Hi there</p>'] })) },
          },
        },
      },
    }),
    validator(
      'form',
      z.object({
        template_type: z.string().meta({ description: 'type of template' }).exactOptional(),
        body: z.string().meta({ description: 'template body' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:id/preview',
    describeRoute({
      description: 'renders the HTML preview of a template.',
      operationId: 'previewTemplateById',
      tags: ['Templates'],
      responses: {
        '200': {
          description: 'response',
          content: {
            'text/html': { schema: resolver(z.string().meta({ examples: ['<p>Hi there</p>'] })) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'form',
      z.object({
        template_type: z.string().meta({ description: 'type of template' }).exactOptional(),
        body: z.string().meta({ description: 'template body' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/templates/:id/default',
    describeRoute({
      description: 'handles template modification.',
      operationId: 'setDefaultTemplateById',
      tags: ['Templates'],
      responses: {
        '200': {
          description: 'response',
          content: { 'application/json': { schema: resolver(TemplateSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
