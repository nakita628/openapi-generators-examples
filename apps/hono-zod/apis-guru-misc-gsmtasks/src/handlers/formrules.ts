import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { FormRuleSchema, PatchedFormRuleSchema } from '../components'

export const formrulesHandler = new Hono()
  .get(
    '/formrules/',
    sValidator(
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
    sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    sValidator('json', FormRuleSchema),
    sValidator(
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
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/formrules/:id/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    sValidator('json', FormRuleSchema),
    sValidator(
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
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/formrules/:id/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    sValidator('json', PatchedFormRuleSchema),
    sValidator(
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
