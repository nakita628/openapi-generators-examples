import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/cloud/apps',
    sValidator(
      'query',
      z.object({
        filter: z.enum(['enabled', 'disabled']).nullable().default(null).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/apps/:app',
    sValidator('param', z.object({ app: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/apps/:app',
    sValidator('param', z.object({ app: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/cloud/apps/:app',
    sValidator('param', z.object({ app: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/groups/:groupId/subadmins',
    sValidator('param', z.object({ groupId: z.string().regex(/^.+$/) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/groups',
    sValidator(
      'query',
      z.object({
        search: z.string().default('').exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce.bigint().pipe(z.int64()).nullable().default(null),
          )
          .exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/groups',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        groupid: z.string().meta({ description: 'ID of the group' }),
        displayname: z
          .string()
          .default('')
          .meta({ description: 'Display name of the group' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/groups/:groupId',
    sValidator('param', z.object({ groupId: z.string().regex(/^.+$/) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/cloud/groups/:groupId',
    sValidator('param', z.object({ groupId: z.string().regex(/^.+$/) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        key: z.string().meta({ description: "Key to update, only 'displayname'" }),
        value: z.string().meta({ description: 'New value for the key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/cloud/groups/:groupId',
    sValidator('param', z.object({ groupId: z.string().regex(/^.+$/) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/users/recent',
    sValidator(
      'query',
      z.object({
        search: z.string().default('').exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce.bigint().pipe(z.int64()).nullable().default(null),
          )
          .exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        enabled: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().default(null),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/users/:userId/subadmins',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/users/:userId/subadmins',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator('json', z.object({ groupid: z.string().meta({ description: 'ID of the group' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/cloud/users/:userId/subadmins',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('query', z.object({ groupid: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/apps',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/apps/:app',
    sValidator('param', z.object({ app: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/apps/:app/:key',
    sValidator('param', z.object({ app: z.string(), key: z.string() })),
    sValidator('query', z.object({ defaultValue: z.string().default('').exactOptional() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/apps/:app/:key',
    sValidator('param', z.object({ app: z.string(), key: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({ value: z.string().meta({ description: 'New value for the key' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/apps/:app/:key',
    sValidator('param', z.object({ app: z.string(), key: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/groups/details',
    sValidator(
      'query',
      z.object({
        search: z.string().default('').exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce.bigint().pipe(z.int64()).nullable().default(null),
          )
          .exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/groups/:groupId/users',
    sValidator('param', z.object({ groupId: z.string().regex(/^.+$/) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/groups/:groupId/users/details',
    sValidator('param', z.object({ groupId: z.string().regex(/^.+$/) })),
    sValidator(
      'query',
      z.object({
        search: z.string().default('').exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce.bigint().pipe(z.int64()).nullable().default(null),
          )
          .exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        enabled: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().default(null),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/users',
    sValidator(
      'query',
      z.object({
        search: z.string().default('').exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce.bigint().pipe(z.int64()).nullable().default(null),
          )
          .exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/users',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        userid: z.string().meta({ description: 'ID of the user' }),
        password: z
          .string()
          .default('')
          .meta({ description: 'Password of the user' })
          .exactOptional(),
        displayName: z
          .string()
          .default('')
          .meta({ description: 'Display name of the user' })
          .exactOptional(),
        email: z.string().default('').meta({ description: 'Email of the user' }).exactOptional(),
        groups: z
          .array(z.string())
          .default([])
          .meta({ description: 'Groups of the user' })
          .exactOptional(),
        subadmin: z
          .array(z.string())
          .default([])
          .meta({ description: 'Groups where the user is subadmin' })
          .exactOptional(),
        quota: z.string().default('').meta({ description: 'Quota of the user' }).exactOptional(),
        language: z
          .string()
          .default('')
          .meta({ description: 'Language of the user' })
          .exactOptional(),
        manager: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Manager of the user' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/users/details',
    sValidator(
      'query',
      z.object({
        search: z.string().default('').exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce.bigint().pipe(z.int64()).nullable().default(null),
          )
          .exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        enabled: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().default(null),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/users/disabled',
    sValidator(
      'query',
      z.object({
        search: z.string().default('').exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce.bigint().pipe(z.int64()).nullable().default(null),
          )
          .exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/users/search/by-phone',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        location: z
          .string()
          .meta({ description: 'Location of the phone number (for country code)' }),
        search: z
          .record(z.string(), z.array(z.string()))
          .meta({ description: 'Phone numbers to search for' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/users/:userId',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/cloud/users/:userId',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        key: z.string().meta({ description: 'Key that will be updated' }),
        value: z.string().meta({ description: 'New value for the key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/cloud/users/:userId',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ocs/v2.php/cloud/users/:userId',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        displayName: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'New display name (null = no change)' })
          .exactOptional(),
        password: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'New password (null = no change)' })
          .exactOptional(),
        email: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: "New primary email (null = no change, '' = clear)" })
          .exactOptional(),
        quota: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'New quota e.g. "5 GB" (null = no change)' })
          .exactOptional(),
        language: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Language code e.g. "de" (null = no change)' })
          .exactOptional(),
        manager: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: "Manager user ID (null = no change, '' = clear)" })
          .exactOptional(),
        groups: z
          .array(z.string())
          .nullable()
          .default(null)
          .meta({ description: 'Group IDs to assign (null = no change, [] = remove all)' })
          .exactOptional(),
        subadminGroups: z
          .array(z.string())
          .nullable()
          .default(null)
          .meta({ description: 'Subadmin group IDs (null = no change, [] = remove all)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/user',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/user/fields',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/user/fields/:userId',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/user/apps',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/cloud/users/:userId/:collectionName',
    sValidator(
      'param',
      z.object({
        userId: z.string(),
        collectionName: z.string().regex(/^(?!enable$|disable$)[a-zA-Z0-9_]*$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        key: z.string().meta({ description: 'Key that will be updated' }),
        value: z.string().meta({ description: 'New value for the key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/users/:userId/wipe',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/cloud/users/:userId/enable',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/cloud/users/:userId/disable',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/users/:userId/groups',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/users/:userId/groups',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        groupid: z.string().default('').meta({ description: 'ID of the group' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/cloud/users/:userId/groups',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('query', z.object({ groupid: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/users/:userId/groups/details',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/users/:userId/subadmins/details',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/users/:userId/welcome',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/users/:appId/:configKey',
    sValidator('param', z.object({ appId: z.string(), configKey: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator('json', z.object({ configValue: z.string().meta({ description: 'New value' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/users/:appId/:configKey',
    sValidator('param', z.object({ appId: z.string(), configKey: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/users/:appId',
    sValidator('param', z.object({ appId: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        configs: z
          .record(z.string(), z.string())
          .meta({ description: 'Key-value pairs of the preferences' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/users/:appId',
    sValidator('param', z.object({ appId: z.string() })),
    sValidator(
      'query',
      z.object({
        'configKeys[]': z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
