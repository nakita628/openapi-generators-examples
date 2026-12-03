import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { FormRuleSchema, PaginatedFormRuleListSchema, PatchedFormRuleSchema } from '../components'

export const formrulesHandler = new Hono()
  .get(
    '/formrules/',
    describeRoute({
      operationId: 'formrules_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(PaginatedFormRuleListSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(PaginatedFormRuleListSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['formrules'],
    }),
    validator(
      'query',
      z.object({
        account: z.string().exactOptional(),
        cursor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        format: z.enum(['json', 'xlsx']).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/formrules/',
    describeRoute({
      operationId: 'formrules_create',
      responses: {
        '201': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(FormRuleSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(FormRuleSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['formrules'],
    }),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', FormRuleSchema),
    validator(
      'form',
      z.object({
        account: z.url(),
        edit_url: z.url().max(200),
        id: z.uuid().meta({ readOnly: true }),
        is_active: z.stringbool().exactOptional(),
        name: z.string().max(50),
        pdf_url: z.url().max(200).nullable().exactOptional(),
        rules: z.record(z.string(), z.any()),
        url: z.url().meta({ readOnly: true }),
        view_url: z.url().max(200).nullable().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/formrules/:id/',
    describeRoute({
      operationId: 'formrules_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(FormRuleSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(FormRuleSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['formrules'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/formrules/:id/',
    describeRoute({
      operationId: 'formrules_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(FormRuleSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(FormRuleSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['formrules'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', FormRuleSchema),
    validator(
      'form',
      z.object({
        account: z.url(),
        edit_url: z.url().max(200),
        id: z.uuid().meta({ readOnly: true }),
        is_active: z.stringbool().exactOptional(),
        name: z.string().max(50),
        pdf_url: z.url().max(200).nullable().exactOptional(),
        rules: z.record(z.string(), z.any()),
        url: z.url().meta({ readOnly: true }),
        view_url: z.url().max(200).nullable().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/formrules/:id/',
    describeRoute({
      operationId: 'formrules_destroy',
      responses: { '204': { description: 'No response body' } },
      security: [{ tokenAuth: [] }],
      tags: ['formrules'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/formrules/:id/',
    describeRoute({
      operationId: 'formrules_partial_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(FormRuleSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(FormRuleSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['formrules'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', PatchedFormRuleSchema),
    validator(
      'form',
      z.object({
        account: z.url().exactOptional(),
        edit_url: z.url().max(200).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        is_active: z.stringbool().exactOptional(),
        name: z.string().max(50).exactOptional(),
        pdf_url: z.url().max(200).nullable().exactOptional(),
        rules: z.record(z.string(), z.any()).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        view_url: z.url().max(200).nullable().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
