import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('query', v.partial(v.object({ search: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/credentials',
    sValidator('query', v.partial(v.object({ search: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/account/credentials', sValidator('json', CredentialOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/account/credentials/:credential_id',
    sValidator(
      'param',
      v.object({
        credential_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/credentials/:credential_id',
    sValidator(
      'param',
      v.object({
        credential_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/events.json',
    sValidator('query', v.partial(v.object({ search: v.string(), fields: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/events.jsonl',
    sValidator('query', v.partial(v.object({ search: v.string(), fields: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/account/groups', (c) => { throw new Error('Not implemented') })
  .put('/account/groups', sValidator('json', GroupPutSchema), (c) => { throw new Error('Not implemented') })
  .post('/account/groups', sValidator('json', GroupPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/account/groups/:group_id',
    sValidator(
      'param',
      v.object({
        group_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/groups/:group_id',
    sValidator(
      'param',
      v.object({
        group_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/account/keys', (c) => { throw new Error('Not implemented') })
  .put('/account/keys', sValidator('json', APIKeyOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/account/keys/:key_id',
    sValidator(
      'param',
      v.object({
        key_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/keys/:key_id',
    sValidator(
      'param',
      v.object({
        key_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/keys/:key_id/rotate',
    sValidator(
      'param',
      v.object({
        key_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/account/license', (c) => { throw new Error('Not implemented') })
  .get('/account/orgs', sValidator('query', v.partial(v.object({ search: v.string() }))), (c) => { throw new Error('Not implemented') })
  .put('/account/orgs', sValidator('json', OrgOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/account/orgs/:org_id',
    sValidator(
      'param',
      v.object({
        org_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/orgs/:org_id',
    sValidator(
      'param',
      v.object({
        org_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/orgs/:org_id',
    sValidator(
      'param',
      v.object({
        org_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', OrgOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/orgs/:org_id/exportToken',
    sValidator(
      'param',
      v.object({
        org_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/orgs/:org_id/exportToken/rotate',
    sValidator(
      'param',
      v.object({
        org_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/sites',
    sValidator('query', v.partial(v.object({ search: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/account/sso/groups', (c) => { throw new Error('Not implemented') })
  .put('/account/sso/groups', sValidator('json', GroupMappingSchema), (c) => { throw new Error('Not implemented') })
  .post('/account/sso/groups', sValidator('json', GroupMappingSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/account/sso/groups/:group_mapping_id',
    sValidator(
      'param',
      v.object({
        group_mapping_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/sso/groups/:group_mapping_id',
    sValidator(
      'param',
      v.object({
        group_mapping_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/tasks',
    sValidator('query', v.partial(v.object({ search: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/tasks/templates',
    sValidator('query', v.partial(v.object({ search: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/account/tasks/templates', sValidator('json', ScanTemplateSchema), (c) => { throw new Error('Not implemented') })
  .post('/account/tasks/templates', sValidator('json', ScanTemplateOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/account/tasks/templates/:scan_template_id',
    sValidator(
      'param',
      v.object({
        scan_template_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/tasks/templates/:scan_template_id',
    sValidator(
      'param',
      v.object({
        scan_template_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/account/users', (c) => { throw new Error('Not implemented') })
  .put('/account/users', sValidator('json', UserOptionsSchema), (c) => { throw new Error('Not implemented') })
  .put('/account/users/invite', sValidator('json', UserInviteOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/account/users/:user_id',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/users/:user_id',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/users/:user_id',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', UserOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/users/:user_id/resetLockout',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/users/:user_id/resetMFA',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/users/:user_id/resetPassword',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
