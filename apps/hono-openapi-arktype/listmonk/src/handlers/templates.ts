import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              schema: resolver(type({ 'data?': type(TemplateSchema).array() })),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        no_body: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
          content: { 'application/json': { schema: resolver(type({ 'data?': TemplateSchema })) } },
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
          content: { 'application/json': { schema: resolver(type({ 'data?': TemplateSchema })) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'no_body?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(type({ 'data?': TemplateSchema })) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
          content: { 'application/json': { schema: resolver(type({ 'data?': 'boolean' })) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
          content: { 'text/html': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'form',
      type({
        'template_type?': type('string').describe('type of template'),
        'body?': type('string').describe('template body'),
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
          content: { 'text/html': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'form',
      type({
        'template_type?': type('string').describe('type of template'),
        'body?': type('string').describe('template body'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
