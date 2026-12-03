import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const groupHandler = new Hono()
  .post(
    '/group/:groupId/audit',
    sValidator('param', z.object({ groupId: z.string() })),
    sValidator(
      'query',
      z.object({
        from: z.string().exactOptional(),
        to: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        sortOrder: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          filters: z
            .object({
              email: z
                .string()
                .meta({
                  description:
                    "User email address. Will fetch only audit logs originated from this user's actions. Ignored if the userId filter is set.",
                })
                .exactOptional(),
              event: z
                .enum([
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
                ])
                .meta({
                  description:
                    'Will return only logs for this specific event. Only one of event and excludeEvent may be specified in a request.',
                })
                .exactOptional(),
              excludeEvent: z
                .enum([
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
                ])
                .meta({
                  description:
                    'Will return logs except logs for this event. Only one of event and excludeEvent may be specified in a request.',
                })
                .exactOptional(),
              projectId: z
                .string()
                .meta({ description: 'Will return only logs for this specific project.' })
                .exactOptional(),
              userId: z
                .string()
                .meta({
                  description:
                    "User public ID. Will fetch only audit logs originated from this user's actions.",
                })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .meta({ examples: [{ filters: { event: 'api.access', excludeEvent: 'api.access' } }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/group/:groupId/members', sValidator('param', z.object({ groupId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/group/:groupId/org/:orgId/members',
    sValidator('param', z.object({ groupId: z.string(), orgId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          role: z
            .string()
            .meta({ description: 'The role of the user, "admin" or "collaborator".' })
            .exactOptional(),
          userId: z.string().meta({ description: 'The id of the user.' }).exactOptional(),
        })
        .meta({ examples: [{ role: '', userId: '' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/group/:groupId/orgs',
    sValidator('param', z.object({ groupId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/group/:groupId/roles', sValidator('param', z.object({ groupId: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/group/:groupId/settings',
    sValidator('param', z.object({ groupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/group/:groupId/settings',
    sValidator('param', z.object({ groupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/group/:groupId/tags',
    sValidator('param', z.object({ groupId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/group/:groupId/tags/delete',
    sValidator('param', z.object({ groupId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          force: z
            .boolean()
            .meta({ description: 'force delete tag that has entities (default is `false`).' })
            .exactOptional(),
          key: z.string().meta({ description: 'Valid tag key.' }).exactOptional(),
          value: z.string().meta({ description: 'Valid tag value.' }).exactOptional(),
        })
        .meta({ examples: [{ force: false, key: '', value: '' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
