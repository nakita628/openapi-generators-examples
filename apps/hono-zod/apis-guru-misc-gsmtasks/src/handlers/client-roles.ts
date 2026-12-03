import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ClientRoleSchema, PatchedClientRoleSchema } from '../components'

export const clientRolesHandler = new Hono()
  .get(
    '/client_roles/',
    sValidator(
      'query',
      z.object({
        account: z.string().exactOptional(),
        client: z.string().exactOptional(),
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
        is_active: z.string().exactOptional(),
        is_manager: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
        user: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/client_roles/',
    sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    sValidator('json', ClientRoleSchema),
    sValidator(
      'form',
      z.object({
        account: z.url(),
        client: z.url(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        id: z.uuid().meta({ readOnly: true }),
        is_active: z
          .stringbool()
          .meta({ description: 'Designates whether this Client Role should be treated as active.' })
          .exactOptional(),
        is_manager: z.stringbool().exactOptional(),
        phone: z.string().max(128).exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
        user: z.url(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/client_roles/:id/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/client_roles/:id/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    sValidator('json', ClientRoleSchema),
    sValidator(
      'form',
      z.object({
        account: z.url(),
        client: z.url(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        id: z.uuid().meta({ readOnly: true }),
        is_active: z
          .stringbool()
          .meta({ description: 'Designates whether this Client Role should be treated as active.' })
          .exactOptional(),
        is_manager: z.stringbool().exactOptional(),
        phone: z.string().max(128).exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
        user: z.url(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/client_roles/:id/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    sValidator('json', PatchedClientRoleSchema),
    sValidator(
      'form',
      z.object({
        account: z.url().exactOptional(),
        client: z.url().exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        is_active: z
          .stringbool()
          .meta({ description: 'Designates whether this Client Role should be treated as active.' })
          .exactOptional(),
        is_manager: z.stringbool().exactOptional(),
        phone: z.string().max(128).exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        user: z.url().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/client_roles/:id/notify/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    sValidator('json', ClientRoleSchema),
    sValidator(
      'form',
      z.object({
        account: z.url(),
        client: z.url(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        id: z.uuid().meta({ readOnly: true }),
        is_active: z
          .stringbool()
          .meta({ description: 'Designates whether this Client Role should be treated as active.' })
          .exactOptional(),
        is_manager: z.stringbool().exactOptional(),
        phone: z.string().max(128).exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
        user: z.url(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
