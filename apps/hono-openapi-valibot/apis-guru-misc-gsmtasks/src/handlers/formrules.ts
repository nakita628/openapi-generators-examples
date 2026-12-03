import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          account: v.string(),
          cursor: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          format: v.picklist(['json', 'xlsx']),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
        }),
      ),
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
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
    validator('json', FormRuleSchema),
    validator(
      'form',
      v.object({
        account: v.pipe(v.string(), v.url()),
        edit_url: v.pipe(v.string(), v.url(), v.maxCodePoints(200)),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        is_active: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        name: v.pipe(v.string(), v.maxCodePoints(50)),
        pdf_url: v.optional(v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(200)))),
        rules: v.record(v.string(), v.any()),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        view_url: v.optional(v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(200)))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
    validator('json', FormRuleSchema),
    validator(
      'form',
      v.object({
        account: v.pipe(v.string(), v.url()),
        edit_url: v.pipe(v.string(), v.url(), v.maxCodePoints(200)),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        is_active: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        name: v.pipe(v.string(), v.maxCodePoints(50)),
        pdf_url: v.optional(v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(200)))),
        rules: v.record(v.string(), v.any()),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        view_url: v.optional(v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(200)))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
    validator('json', PatchedFormRuleSchema),
    validator(
      'form',
      v.partial(
        v.object({
          account: v.pipe(v.string(), v.url()),
          edit_url: v.pipe(v.string(), v.url(), v.maxCodePoints(200)),
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
          is_active: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          name: v.pipe(v.string(), v.maxCodePoints(50)),
          pdf_url: v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(200))),
          rules: v.record(v.string(), v.any()),
          url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
          view_url: v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(200))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
