import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const ocsHandler = new Hono()
  .post(
    '/ocs/v2.php/apps/user_ldap/api/v1/config',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/user_ldap/api/v1/config/:configID',
    sValidator('param', z.object({ configID: z.string().regex(/^.*$/).default('') })),
    sValidator('query', z.object({ showPassword: z.stringbool().default(false).exactOptional() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/user_ldap/api/v1/config/:configID',
    sValidator('param', z.object({ configID: z.string().regex(/^.*$/).default('') })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        configData: z.record(z.string(), z.object({})).meta({ description: 'New config' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/user_ldap/api/v1/config/:configID',
    sValidator('param', z.object({ configID: z.string().regex(/^.*$/).default('') })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/user_ldap/api/v1/config/:configID/test',
    sValidator('param', z.object({ configID: z.string().regex(/^.*$/).default('') })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/user_ldap/api/v1/config/:configID/copy',
    sValidator('param', z.object({ configID: z.string().regex(/^.*$/).default('') })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/user_ldap/api/v1/wizard/:configID/:wizardAction',
    sValidator('param', z.object({ configID: z.string(), wizardAction: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        loginName: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Login name to test for testLoginName action' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/user_ldap/api/v1/wizard/clearMappings',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        subject: z
          .enum(['user', 'group'])
          .meta({ description: 'Whether to clear group or user mappings' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
