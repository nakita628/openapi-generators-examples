import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/credentials',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/credentials',
    sValidator('json', Schema.toStandardSchemaV1(CredentialOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/credentials/:credential_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ credential_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/credentials/:credential_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ credential_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/events.json',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/events.jsonl',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/account/groups', (c) => { throw new Error('Not implemented') })
  .put('/account/groups', sValidator('json', Schema.toStandardSchemaV1(GroupPutSchema)), (c) => { throw new Error('Not implemented') })
  .post(
    '/account/groups',
    sValidator('json', Schema.toStandardSchemaV1(GroupPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/groups/:group_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/groups/:group_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/account/keys', (c) => { throw new Error('Not implemented') })
  .put(
    '/account/keys',
    sValidator('json', Schema.toStandardSchemaV1(APIKeyOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/keys/:key_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ key_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/keys/:key_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ key_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/keys/:key_id/rotate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ key_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/account/license', (c) => { throw new Error('Not implemented') })
  .get(
    '/account/orgs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/account/orgs', sValidator('json', Schema.toStandardSchemaV1(OrgOptionsSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/account/orgs/:org_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ org_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/orgs/:org_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ org_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/orgs/:org_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ org_id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrgOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/orgs/:org_id/exportToken',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ org_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/orgs/:org_id/exportToken/rotate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ org_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/sites',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/account/sso/groups', (c) => { throw new Error('Not implemented') })
  .put(
    '/account/sso/groups',
    sValidator('json', Schema.toStandardSchemaV1(GroupMappingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/sso/groups',
    sValidator('json', Schema.toStandardSchemaV1(GroupMappingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/sso/groups/:group_mapping_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ group_mapping_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/sso/groups/:group_mapping_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ group_mapping_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/tasks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/tasks/templates',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/tasks/templates',
    sValidator('json', Schema.toStandardSchemaV1(ScanTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/tasks/templates',
    sValidator('json', Schema.toStandardSchemaV1(ScanTemplateOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/tasks/templates/:scan_template_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ scan_template_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/tasks/templates/:scan_template_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ scan_template_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/account/users', (c) => { throw new Error('Not implemented') })
  .put(
    '/account/users',
    sValidator('json', Schema.toStandardSchemaV1(UserOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/users/invite',
    sValidator('json', Schema.toStandardSchemaV1(UserInviteOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/users/:user_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/users/:user_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/users/:user_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/users/:user_id/resetLockout',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/users/:user_id/resetMFA',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/users/:user_id/resetPassword',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
