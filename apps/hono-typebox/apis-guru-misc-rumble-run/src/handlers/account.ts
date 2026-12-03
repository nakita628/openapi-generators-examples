import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator('query', Type.Object({ search: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/credentials',
    tbValidator('query', Type.Object({ search: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/account/credentials', tbValidator('json', CredentialOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/account/credentials/:credential_id',
    tbValidator('param', Type.Object({ credential_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/credentials/:credential_id',
    tbValidator('param', Type.Object({ credential_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/events.json',
    tbValidator(
      'query',
      Type.Object({ search: Type.Optional(Type.String()), fields: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/events.jsonl',
    tbValidator(
      'query',
      Type.Object({ search: Type.Optional(Type.String()), fields: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/account/groups', (c) => { throw new Error('Not implemented') })
  .put('/account/groups', tbValidator('json', GroupPutSchema), (c) => { throw new Error('Not implemented') })
  .post('/account/groups', tbValidator('json', GroupPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/account/groups/:group_id',
    tbValidator('param', Type.Object({ group_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/groups/:group_id',
    tbValidator('param', Type.Object({ group_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/account/keys', (c) => { throw new Error('Not implemented') })
  .put('/account/keys', tbValidator('json', APIKeyOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/account/keys/:key_id',
    tbValidator('param', Type.Object({ key_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/keys/:key_id',
    tbValidator('param', Type.Object({ key_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/keys/:key_id/rotate',
    tbValidator('param', Type.Object({ key_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/account/license', (c) => { throw new Error('Not implemented') })
  .get(
    '/account/orgs',
    tbValidator('query', Type.Object({ search: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/account/orgs', tbValidator('json', OrgOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/account/orgs/:org_id',
    tbValidator('param', Type.Object({ org_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/orgs/:org_id',
    tbValidator('param', Type.Object({ org_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/orgs/:org_id',
    tbValidator('param', Type.Object({ org_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', OrgOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/orgs/:org_id/exportToken',
    tbValidator('param', Type.Object({ org_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/orgs/:org_id/exportToken/rotate',
    tbValidator('param', Type.Object({ org_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/sites',
    tbValidator('query', Type.Object({ search: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/account/sso/groups', (c) => { throw new Error('Not implemented') })
  .put('/account/sso/groups', tbValidator('json', GroupMappingSchema), (c) => { throw new Error('Not implemented') })
  .post('/account/sso/groups', tbValidator('json', GroupMappingSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/account/sso/groups/:group_mapping_id',
    tbValidator('param', Type.Object({ group_mapping_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/sso/groups/:group_mapping_id',
    tbValidator('param', Type.Object({ group_mapping_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/tasks',
    tbValidator('query', Type.Object({ search: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/tasks/templates',
    tbValidator('query', Type.Object({ search: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/account/tasks/templates', tbValidator('json', ScanTemplateSchema), (c) => { throw new Error('Not implemented') })
  .post('/account/tasks/templates', tbValidator('json', ScanTemplateOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/account/tasks/templates/:scan_template_id',
    tbValidator('param', Type.Object({ scan_template_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/tasks/templates/:scan_template_id',
    tbValidator('param', Type.Object({ scan_template_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/account/users', (c) => { throw new Error('Not implemented') })
  .put('/account/users', tbValidator('json', UserOptionsSchema), (c) => { throw new Error('Not implemented') })
  .put('/account/users/invite', tbValidator('json', UserInviteOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/account/users/:user_id',
    tbValidator('param', Type.Object({ user_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/users/:user_id',
    tbValidator('param', Type.Object({ user_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/users/:user_id',
    tbValidator('param', Type.Object({ user_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', UserOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/users/:user_id/resetLockout',
    tbValidator('param', Type.Object({ user_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/users/:user_id/resetMFA',
    tbValidator('param', Type.Object({ user_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/users/:user_id/resetPassword',
    tbValidator('param', Type.Object({ user_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
