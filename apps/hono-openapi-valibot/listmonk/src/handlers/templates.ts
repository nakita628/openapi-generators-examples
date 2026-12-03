import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(v.partial(v.object({ data: v.array(TemplateSchema) }))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        no_body: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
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
            'application/json': { schema: resolver(v.partial(v.object({ data: TemplateSchema }))) },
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
            'application/json': { schema: resolver(v.partial(v.object({ data: TemplateSchema }))) },
          },
        },
      },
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
    validator(
      'query',
      v.partial(
        v.object({
          no_body: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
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
            'application/json': { schema: resolver(v.partial(v.object({ data: TemplateSchema }))) },
          },
        },
      },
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
            'application/json': { schema: resolver(v.partial(v.object({ data: v.boolean() }))) },
          },
        },
      },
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
            'text/html': {
              schema: resolver(v.pipe(v.string(), v.metadata({ examples: ['<p>Hi there</p>'] }))),
            },
          },
        },
      },
    }),
    validator(
      'form',
      v.partial(
        v.object({
          template_type: v.pipe(v.string(), v.description('type of template')),
          body: v.pipe(v.string(), v.description('template body')),
        }),
      ),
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
            'text/html': {
              schema: resolver(v.pipe(v.string(), v.metadata({ examples: ['<p>Hi there</p>'] }))),
            },
          },
        },
      },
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
    validator(
      'form',
      v.partial(
        v.object({
          template_type: v.pipe(v.string(), v.description('type of template')),
          body: v.pipe(v.string(), v.description('template body')),
        }),
      ),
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
