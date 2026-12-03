import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ClientSchema, PatchedClientSchema } from '../components'

export const clientsHandler = new Hono()
  .get(
    '/clients/',
    sValidator(
      'query',
      z.object({
        account: z.string().exactOptional(),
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
        search: z.string().exactOptional(),
        slug: z.string().exactOptional(),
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
    '/clients/',
    sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    sValidator('json', ClientSchema),
    sValidator(
      'form',
      z.object({
        account: z.url(),
        archived: z.stringbool().exactOptional(),
        contact_addresses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.record(z.string(), z.any())),
          )
          .meta({ readOnly: true }),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        id: z.uuid().meta({ readOnly: true }),
        name: z.string().max(200),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .meta({ readOnly: true }),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clients/:id/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/clients/:id/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    sValidator('json', ClientSchema),
    sValidator(
      'form',
      z.object({
        account: z.url(),
        archived: z.stringbool().exactOptional(),
        contact_addresses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.record(z.string(), z.any())),
          )
          .meta({ readOnly: true }),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        id: z.uuid().meta({ readOnly: true }),
        name: z.string().max(200),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .meta({ readOnly: true }),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/clients/:id/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    sValidator('json', PatchedClientSchema),
    sValidator(
      'form',
      z.object({
        account: z.url().exactOptional(),
        archived: z.stringbool().exactOptional(),
        contact_addresses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.record(z.string(), z.any())),
          )
          .meta({ readOnly: true })
          .exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        name: z.string().max(200).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .meta({ readOnly: true })
          .exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
