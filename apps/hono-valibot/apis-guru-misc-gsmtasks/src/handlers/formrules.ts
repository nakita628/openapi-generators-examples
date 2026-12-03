import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { FormRuleSchema, PatchedFormRuleSchema } from '../components'

export const formrulesHandler = new Hono()
  .get(
    '/formrules/',
    sValidator(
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
    sValidator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
    sValidator('json', FormRuleSchema),
    sValidator(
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
    sValidator(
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
    sValidator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/formrules/:id/',
    sValidator(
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
    sValidator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
    sValidator('json', FormRuleSchema),
    sValidator(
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
    sValidator(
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
    sValidator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/formrules/:id/',
    sValidator(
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
    sValidator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
    sValidator('json', PatchedFormRuleSchema),
    sValidator(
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
