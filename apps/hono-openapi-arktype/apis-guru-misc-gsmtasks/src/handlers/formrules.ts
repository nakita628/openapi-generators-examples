import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'account?': 'string',
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'format?': "'json' | 'xlsx'",
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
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
    validator('query', type({ 'format?': "'json' | 'xlsx'" })),
    validator('json', FormRuleSchema),
    validator(
      'form',
      type({
        account: 'string.url',
        edit_url: type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        id: 'string.uuid',
        'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        'pdf_url?': type(
          type('string.url').narrow(
            (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
          ),
        ).or('null'),
        rules: type({ '[string]': 'unknown' }),
        url: 'string.url',
        'view_url?': type(
          type('string.url').narrow(
            (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
          ),
        ).or('null'),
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
    validator('param', type({ id: 'string.uuid' })),
    validator('query', type({ 'format?': "'json' | 'xlsx'" })),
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
    validator('param', type({ id: 'string.uuid' })),
    validator('query', type({ 'format?': "'json' | 'xlsx'" })),
    validator('json', FormRuleSchema),
    validator(
      'form',
      type({
        account: 'string.url',
        edit_url: type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        id: 'string.uuid',
        'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        'pdf_url?': type(
          type('string.url').narrow(
            (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
          ),
        ).or('null'),
        rules: type({ '[string]': 'unknown' }),
        url: 'string.url',
        'view_url?': type(
          type('string.url').narrow(
            (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
          ),
        ).or('null'),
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
    validator('param', type({ id: 'string.uuid' })),
    validator('query', type({ 'format?': "'json' | 'xlsx'" })),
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
    validator('param', type({ id: 'string.uuid' })),
    validator('query', type({ 'format?': "'json' | 'xlsx'" })),
    validator('json', PatchedFormRuleSchema),
    validator(
      'form',
      type({
        'account?': 'string.url',
        'edit_url?': type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'id?': 'string.uuid',
        'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        'pdf_url?': type(
          type('string.url').narrow(
            (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
          ),
        ).or('null'),
        'rules?': type({ '[string]': 'unknown' }),
        'url?': 'string.url',
        'view_url?': type(
          type('string.url').narrow(
            (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
          ),
        ).or('null'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
