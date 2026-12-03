import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const permissionHandler = new Hono()
  .get(
    '/Permission/:PermissionId',
    sValidator('param', v.object({ PermissionId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Permission/:PermissionId',
    sValidator('param', v.object({ PermissionId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Permission/:PermissionId',
    sValidator('param', v.object({ PermissionId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Permission/:PermissionId',
    sValidator('param', v.object({ PermissionId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Permission/:PermissionId/Tag/:TagId',
    sValidator('param', v.object({ PermissionId: v.string(), TagId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Permission/:PermissionId/Tag/:TagId',
    sValidator('param', v.object({ PermissionId: v.string(), TagId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Permission/:PermissionId/Tag/:TagId',
    sValidator('param', v.object({ PermissionId: v.string(), TagId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Permission/:PermissionId/Tags',
    sValidator('param', v.object({ PermissionId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
