import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StateSchema, UserStatusSchema } from '../components'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/apps/sharing/api/v1/recipients',
    sValidator(
      'query',
      z.object({
        'filterRecipientTypeClasses[]': z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().min(1)),
              )
              .nullable(),
          )
          .exactOptional(),
        query: z.string(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).default(10n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
        id: z.string().nullable().default(null).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/sharing/api/v1/secret',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/sharing/api/v1/share',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/state',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({ state: StateSchema.meta({ description: 'New state of the share' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/user-status',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        userStatus: UserStatusSchema.meta({ description: 'New user status for the share' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/source',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        class: z.string().min(1).meta({ description: 'Type class of the source' }),
        value: z.string().min(1).meta({ description: 'Value of the source' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/source',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ class: z.string().min(1), value: z.string().min(1) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/recipient',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        class: z.string().min(1).meta({ description: 'Type class of the recipient' }),
        value: z.string().min(1).meta({ description: 'Value of the recipient' }),
        instance: z
          .string()
          .min(1)
          .nullable()
          .meta({ description: 'Instance of the recipient' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/recipient',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        class: z.string().min(1),
        value: z.string().min(1),
        instance: z.string().min(1).nullable().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/recipient/secret',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        class: z.string().min(1).meta({ description: 'Type class of the recipient' }),
        value: z.string().min(1).meta({ description: 'Value of the recipient' }),
        instance: z
          .string()
          .min(1)
          .nullable()
          .meta({ description: 'Instance of the recipient' })
          .exactOptional(),
        secret: z.string().min(1).meta({ description: 'Secret of the recipient' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/property',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        class: z.string().min(1).meta({ description: 'Type class of the property' }),
        value: z.string().nullable().meta({ description: 'Value of the property' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/permission',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        class: z.string().min(1).meta({ description: 'Type class of the permission' }),
        enabled: z.boolean().meta({ description: 'Enabled state of the permission' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/recipient/permission',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        recipientClass: z.string().min(1).meta({ description: 'Type class of the recipient' }),
        recipientValue: z.string().min(1).meta({ description: 'Value of the recipient' }),
        recipientInstance: z
          .string()
          .min(1)
          .nullable()
          .meta({ description: 'Instance of the recipient' })
          .exactOptional(),
        permissionClass: z.string().min(1).meta({ description: 'Type class of the permission' }),
        enabled: z.boolean().meta({ description: 'Enabled state of the permission' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/permission/preset',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        permissionPresetClass: z
          .string()
          .min(1)
          .meta({ description: 'New permission preset of the share' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        secret: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Secret of the share' })
          .exactOptional(),
        arguments: z
          .record(z.string(), z.object({}))
          .default({})
          .meta({ description: 'Arguments for accessing the share' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/sharing/api/v1/shares',
    sValidator(
      'query',
      z.object({
        filterSourceTypeClass: z.string().min(1).nullable().exactOptional(),
        filterSourceTypeValue: z.string().min(1).nullable().exactOptional(),
        filterState: z
          .preprocess((val) => (val === 'null' ? null : val), StateSchema.nullable())
          .exactOptional(),
        filterUserStatus: z
          .preprocess((val) => (val === 'null' ? null : val), UserStatusSchema.nullable())
          .exactOptional(),
        lastShareID: z.string().nullable().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).default(100n).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
