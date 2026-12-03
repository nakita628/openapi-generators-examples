import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AccountRoleSchema,
  AccountRoleActivationSchema,
  PatchedAccountRoleSchema,
} from '../components'

export const accountRolesHandler = new Hono()
  .get(
    '/account_roles/',
    sValidator(
      'query',
      z.object({
        account: z.string().exactOptional(),
        activated_at__date: z.iso.date().exactOptional(),
        activated_at__date_or_isnull: z.iso.date().exactOptional(),
        activated_at__gt: z.string().exactOptional(),
        activated_at__gt_or_isnull: z.string().exactOptional(),
        activated_at__gte: z.string().exactOptional(),
        activated_at__gte_or_isnull: z.string().exactOptional(),
        activated_at__lt: z.string().exactOptional(),
        activated_at__lt_or_isnull: z.string().exactOptional(),
        activated_at__lte: z.string().exactOptional(),
        activated_at__lte_or_isnull: z.string().exactOptional(),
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
        deleted_at__date: z.iso.date().exactOptional(),
        deleted_at__date_or_isnull: z.iso.date().exactOptional(),
        deleted_at__gt: z.string().exactOptional(),
        deleted_at__gt_or_isnull: z.string().exactOptional(),
        deleted_at__gte: z.string().exactOptional(),
        deleted_at__gte_or_isnull: z.string().exactOptional(),
        deleted_at__lt: z.string().exactOptional(),
        deleted_at__lt_or_isnull: z.string().exactOptional(),
        deleted_at__lte: z.string().exactOptional(),
        deleted_at__lte_or_isnull: z.string().exactOptional(),
        display_name: z.string().exactOptional(),
        format: z.enum(['json', 'xml']).exactOptional(),
        is_active: z.stringbool().exactOptional(),
        is_integration: z.string().exactOptional(),
        is_manager: z.string().exactOptional(),
        is_worker: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        state: z.enum(['inactive', 'active', 'deleted']).exactOptional(),
        state__in: z.string().exactOptional(),
        state__in_or_isnull: z.string().exactOptional(),
        state__not_in: z.string().exactOptional(),
        state__not_in_or_isnull: z.string().exactOptional(),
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
    '/account_roles/',
    sValidator('query', z.object({ format: z.enum(['json', 'xml']).exactOptional() })),
    sValidator('json', AccountRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account_roles/:id/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xml']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account_roles/:id/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xml']).exactOptional() })),
    sValidator('json', AccountRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account_roles/:id/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xml']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account_roles/:id/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xml']).exactOptional() })),
    sValidator('json', PatchedAccountRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account_roles/:id/activate/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xml']).exactOptional() })),
    sValidator('json', AccountRoleActivationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account_roles/:id/notify/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xml']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account_roles/:id/token/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xml']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
