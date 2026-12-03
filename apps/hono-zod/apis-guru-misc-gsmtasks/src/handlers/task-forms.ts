import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PatchedTaskFormSchema, TaskFormSchema } from '../components'

export const taskFormsHandler = new Hono()
  .get(
    '/task_forms/',
    sValidator(
      'query',
      z.object({
        completed: z.string().exactOptional(),
        created_at__date: z.iso.date().exactOptional(),
        created_at__date_or_isnull: z.iso.date().exactOptional(),
        created_at__gt: z.string().exactOptional(),
        created_at__gt_or_isnull: z.string().exactOptional(),
        created_at__gte: z.string().exactOptional(),
        created_at__gte_or_isnull: z.string().exactOptional(),
        created_at__lt: z.string().exactOptional(),
        created_at__lt_or_isnull: z.string().exactOptional(),
        created_at__lte: z.string().exactOptional(),
        created_at__lte_or_isnull: z.string().exactOptional(),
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
        task: z.string().exactOptional(),
        updated_at__date: z.iso.date().exactOptional(),
        updated_at__date_or_isnull: z.iso.date().exactOptional(),
        updated_at__gt: z.string().exactOptional(),
        updated_at__gt_or_isnull: z.string().exactOptional(),
        updated_at__gte: z.string().exactOptional(),
        updated_at__gte_or_isnull: z.string().exactOptional(),
        updated_at__lt: z.string().exactOptional(),
        updated_at__lt_or_isnull: z.string().exactOptional(),
        updated_at__lte: z.string().exactOptional(),
        updated_at__lte_or_isnull: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/task_forms/',
    sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    sValidator('json', TaskFormSchema),
    sValidator(
      'form',
      z.object({
        completed: z.stringbool().exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        edit_url: z.url().max(200),
        id: z.uuid().meta({ readOnly: true }),
        link: z.url().meta({ readOnly: true }),
        name: z.string().max(50),
        pdf_url: z.url().max(200).exactOptional(),
        task: z.url(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
        view_url: z.url().max(200).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/task_forms/:id/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/task_forms/:id/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    sValidator('json', TaskFormSchema),
    sValidator(
      'form',
      z.object({
        completed: z.stringbool().exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        edit_url: z.url().max(200),
        id: z.uuid().meta({ readOnly: true }),
        link: z.url().meta({ readOnly: true }),
        name: z.string().max(50),
        pdf_url: z.url().max(200).exactOptional(),
        task: z.url(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
        view_url: z.url().max(200).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/task_forms/:id/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/task_forms/:id/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    sValidator('json', PatchedTaskFormSchema),
    sValidator(
      'form',
      z.object({
        completed: z.stringbool().exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        edit_url: z.url().max(200).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        link: z.url().meta({ readOnly: true }).exactOptional(),
        name: z.string().max(50).exactOptional(),
        pdf_url: z.url().max(200).exactOptional(),
        task: z.url().exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        view_url: z.url().max(200).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
