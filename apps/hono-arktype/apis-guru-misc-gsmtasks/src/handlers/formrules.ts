import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { FormRuleSchema, PatchedFormRuleSchema } from '../components'

export const formrulesHandler = new Hono()
  .get(
    '/formrules/',
    sValidator(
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
    sValidator('query', type({ 'format?': "'json' | 'xlsx'" })),
    sValidator('json', FormRuleSchema),
    sValidator(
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
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ 'format?': "'json' | 'xlsx'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/formrules/:id/',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ 'format?': "'json' | 'xlsx'" })),
    sValidator('json', FormRuleSchema),
    sValidator(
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
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ 'format?': "'json' | 'xlsx'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/formrules/:id/',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ 'format?': "'json' | 'xlsx'" })),
    sValidator('json', PatchedFormRuleSchema),
    sValidator(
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
