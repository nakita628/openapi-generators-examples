import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const groupHandler = new Hono()
  .post(
    '/group/:groupId/audit',
    sValidator('param', type({ groupId: 'string' })),
    sValidator(
      'query',
      type({
        'from?': 'string',
        'to?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sortOrder?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'filters?': type({
          'email?': type('string').describe(
            "User email address. Will fetch only audit logs originated from this user's actions. Ignored if the userId filter is set.",
          ),
          'event?': type
            .enumerated(
              'api.access',
              'group.cloud_config.settings.edit',
              'group.create',
              'group.delete',
              'group.edit',
              'group.feature_flags.edit',
              'group.notification_settings.edit',
              'group.org.add',
              'group.org.remove',
              'group.policy.create',
              'group.policy.delete',
              'group.policy.edit',
              'group.request_access_settings.edit',
              'group.role.create',
              'group.role.edit',
              'group.service_account.create',
              'group.service_account.delete',
              'group.service_account.edit',
              'group.settings.edit',
              'group.settings.feature_flag.edit',
              'group.sso.auth0_connection.create',
              'group.sso.auth0_connection.edit',
              'group.sso.create',
              'group.sso.edit',
              'group.tag.create',
              'group.tag.delete',
              'group.user.add',
              'group.user.provision.accept',
              'group.user.provision.create',
              'group.user.provision.delete',
              'group.user.remove',
              'group.user.role.edit',
            )
            .describe(
              'Will return only logs for this specific event. Only one of event and excludeEvent may be specified in a request.',
            ),
          'excludeEvent?': type
            .enumerated(
              'api.access',
              'group.cloud_config.settings.edit',
              'group.create',
              'group.delete',
              'group.edit',
              'group.feature_flags.edit',
              'group.notification_settings.edit',
              'group.org.add',
              'group.org.remove',
              'group.policy.create',
              'group.policy.delete',
              'group.policy.edit',
              'group.request_access_settings.edit',
              'group.role.create',
              'group.role.edit',
              'group.service_account.create',
              'group.service_account.delete',
              'group.service_account.edit',
              'group.settings.edit',
              'group.settings.feature_flag.edit',
              'group.sso.auth0_connection.create',
              'group.sso.auth0_connection.edit',
              'group.sso.create',
              'group.sso.edit',
              'group.tag.create',
              'group.tag.delete',
              'group.user.add',
              'group.user.provision.accept',
              'group.user.provision.create',
              'group.user.provision.delete',
              'group.user.remove',
              'group.user.role.edit',
            )
            .describe(
              'Will return logs except logs for this event. Only one of event and excludeEvent may be specified in a request.',
            ),
          'projectId?': type('string').describe('Will return only logs for this specific project.'),
          'userId?': type('string').describe(
            "User public ID. Will fetch only audit logs originated from this user's actions.",
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/group/:groupId/members', sValidator('param', type({ groupId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/group/:groupId/org/:orgId/members',
    sValidator('param', type({ groupId: 'string', orgId: 'string' })),
    sValidator(
      'json',
      type({
        'role?': type('string').describe('The role of the user, "admin" or "collaborator".'),
        'userId?': type('string').describe('The id of the user.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/group/:groupId/orgs',
    sValidator('param', type({ groupId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/group/:groupId/roles', sValidator('param', type({ groupId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/group/:groupId/settings', sValidator('param', type({ groupId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put('/group/:groupId/settings', sValidator('param', type({ groupId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/group/:groupId/tags',
    sValidator('param', type({ groupId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/group/:groupId/tags/delete',
    sValidator('param', type({ groupId: 'string' })),
    sValidator(
      'json',
      type({
        'force?': type('boolean').describe(
          'force delete tag that has entities (default is `false`).',
        ),
        'key?': type('string').describe('Valid tag key.'),
        'value?': type('string').describe('Valid tag value.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
