import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  APIKeyOptionsSchema,
  CredentialOptionsSchema,
  GroupMappingSchema,
  GroupPostSchema,
  GroupPutSchema,
  OrgOptionsSchema,
  ScanTemplateSchema,
  ScanTemplateOptionsSchema,
  UserInviteOptionsSchema,
  UserOptionsSchema,
} from '../components'

export const accountHandler = new Hono()
  .get(
    '/account/agents',
    sValidator('query', z.object({ search: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/credentials',
    sValidator('query', z.object({ search: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/account/credentials', sValidator('json', CredentialOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/account/credentials/:credential_id',
    sValidator('param', z.object({ credential_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/credentials/:credential_id',
    sValidator('param', z.object({ credential_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/events.json',
    sValidator(
      'query',
      z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/events.jsonl',
    sValidator(
      'query',
      z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/account/groups', (c) => { throw new Error('Not implemented') })
  .put('/account/groups', sValidator('json', GroupPutSchema), (c) => { throw new Error('Not implemented') })
  .post('/account/groups', sValidator('json', GroupPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/account/groups/:group_id',
    sValidator('param', z.object({ group_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/groups/:group_id',
    sValidator('param', z.object({ group_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/account/keys', (c) => { throw new Error('Not implemented') })
  .put('/account/keys', sValidator('json', APIKeyOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get('/account/keys/:key_id', sValidator('param', z.object({ key_id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete('/account/keys/:key_id', sValidator('param', z.object({ key_id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/account/keys/:key_id/rotate',
    sValidator('param', z.object({ key_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/account/license', (c) => { throw new Error('Not implemented') })
  .get(
    '/account/orgs',
    sValidator('query', z.object({ search: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/account/orgs', sValidator('json', OrgOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get('/account/orgs/:org_id', sValidator('param', z.object({ org_id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete('/account/orgs/:org_id', sValidator('param', z.object({ org_id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/account/orgs/:org_id',
    sValidator('param', z.object({ org_id: z.uuid() })),
    sValidator('json', OrgOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/orgs/:org_id/exportToken',
    sValidator('param', z.object({ org_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/orgs/:org_id/exportToken/rotate',
    sValidator('param', z.object({ org_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/sites',
    sValidator('query', z.object({ search: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/account/sso/groups', (c) => { throw new Error('Not implemented') })
  .put('/account/sso/groups', sValidator('json', GroupMappingSchema), (c) => { throw new Error('Not implemented') })
  .post('/account/sso/groups', sValidator('json', GroupMappingSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/account/sso/groups/:group_mapping_id',
    sValidator('param', z.object({ group_mapping_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/sso/groups/:group_mapping_id',
    sValidator('param', z.object({ group_mapping_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/tasks',
    sValidator('query', z.object({ search: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/tasks/templates',
    sValidator('query', z.object({ search: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/account/tasks/templates', sValidator('json', ScanTemplateSchema), (c) => { throw new Error('Not implemented') })
  .post('/account/tasks/templates', sValidator('json', ScanTemplateOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/account/tasks/templates/:scan_template_id',
    sValidator('param', z.object({ scan_template_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/tasks/templates/:scan_template_id',
    sValidator('param', z.object({ scan_template_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/account/users', (c) => { throw new Error('Not implemented') })
  .put('/account/users', sValidator('json', UserOptionsSchema), (c) => { throw new Error('Not implemented') })
  .put('/account/users/invite', sValidator('json', UserInviteOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get('/account/users/:user_id', sValidator('param', z.object({ user_id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/account/users/:user_id',
    sValidator('param', z.object({ user_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/users/:user_id',
    sValidator('param', z.object({ user_id: z.uuid() })),
    sValidator('json', UserOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/users/:user_id/resetLockout',
    sValidator('param', z.object({ user_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/users/:user_id/resetMFA',
    sValidator('param', z.object({ user_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/users/:user_id/resetPassword',
    sValidator('param', z.object({ user_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
