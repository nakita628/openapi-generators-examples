import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FormRuleSchema, PaginatedFormRuleListSchema } from '../components'

const t = initTRPC.create()

export const formrulesRouter = t.router({
  getFormrules: t.procedure
    .input(
      type({
        'account?': 'string',
        'cursor?': 'number.integer',
        'format?': "'json' | 'xlsx'",
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedFormRuleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFormrules: t.procedure
    .input(
      type({
        'format?': "'json' | 'xlsx'",
        account: 'string.url',
        edit_url: type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        id: 'string.uuid',
        'is_active?': 'boolean',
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
    )
    .output(FormRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormrulesId: t.procedure
    .input(type({ 'format?': "'json' | 'xlsx'", id: 'string.uuid' }))
    .output(FormRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFormrulesId: t.procedure
    .input(
      type({
        'format?': "'json' | 'xlsx'",
        id: 'string.uuid',
        account: 'string.url',
        edit_url: type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'is_active?': 'boolean',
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
    )
    .output(FormRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFormrulesId: t.procedure
    .input(type({ 'format?': "'json' | 'xlsx'", id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFormrulesId: t.procedure
    .input(
      type({
        'format?': "'json' | 'xlsx'",
        id: 'string.uuid',
        'account?': 'string.url',
        'edit_url?': type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'is_active?': 'boolean',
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
    )
    .output(FormRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
