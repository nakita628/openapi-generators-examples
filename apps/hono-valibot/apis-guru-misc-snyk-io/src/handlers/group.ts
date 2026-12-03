import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const groupHandler = new Hono()
  .post(
    '/group/:groupId/audit',
    sValidator('param', v.object({ groupId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.string(),
          to: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          sortOrder: v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            filters: v.partial(
              v.object({
                email: v.pipe(
                  v.string(),
                  v.description(
                    "User email address. Will fetch only audit logs originated from this user's actions. Ignored if the userId filter is set.",
                  ),
                ),
                event: v.pipe(
                  v.picklist([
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
                  ]),
                  v.description(
                    'Will return only logs for this specific event. Only one of event and excludeEvent may be specified in a request.',
                  ),
                ),
                excludeEvent: v.pipe(
                  v.picklist([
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
                  ]),
                  v.description(
                    'Will return logs except logs for this event. Only one of event and excludeEvent may be specified in a request.',
                  ),
                ),
                projectId: v.pipe(
                  v.string(),
                  v.description('Will return only logs for this specific project.'),
                ),
                userId: v.pipe(
                  v.string(),
                  v.description(
                    "User public ID. Will fetch only audit logs originated from this user's actions.",
                  ),
                ),
              }),
            ),
          }),
        ),
        v.metadata({
          examples: [{ filters: { event: 'api.access', excludeEvent: 'api.access' } }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/group/:groupId/members', sValidator('param', v.object({ groupId: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/group/:groupId/org/:orgId/members',
    sValidator('param', v.object({ groupId: v.string(), orgId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            role: v.pipe(
              v.string(),
              v.description('The role of the user, "admin" or "collaborator".'),
            ),
            userId: v.pipe(v.string(), v.description('The id of the user.')),
          }),
        ),
        v.metadata({ examples: [{ role: '', userId: '' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/group/:groupId/orgs',
    sValidator('param', v.object({ groupId: v.string() })),
    sValidator(
      'query',
      v.object({
        perPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        name: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/group/:groupId/roles', sValidator('param', v.object({ groupId: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/group/:groupId/settings',
    sValidator('param', v.object({ groupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/group/:groupId/settings',
    sValidator('param', v.object({ groupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/group/:groupId/tags',
    sValidator('param', v.object({ groupId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/group/:groupId/tags/delete',
    sValidator('param', v.object({ groupId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            force: v.pipe(
              v.boolean(),
              v.description('force delete tag that has entities (default is `false`).'),
            ),
            key: v.pipe(v.string(), v.description('Valid tag key.')),
            value: v.pipe(v.string(), v.description('Valid tag value.')),
          }),
        ),
        v.metadata({ examples: [{ force: false, key: '', value: '' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
