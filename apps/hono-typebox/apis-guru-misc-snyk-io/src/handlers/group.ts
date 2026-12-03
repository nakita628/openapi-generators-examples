import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const groupHandler = new Hono()
  .post(
    '/group/:groupId/audit',
    tbValidator('param', Type.Object({ groupId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(Type.String()),
        to: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sortOrder: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          filters: Type.Optional(
            Type.Object({
              email: Type.Optional(
                Type.String({
                  description:
                    "User email address. Will fetch only audit logs originated from this user's actions. Ignored if the userId filter is set.",
                }),
              ),
              event: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('api.access'),
                    Type.Literal('group.cloud_config.settings.edit'),
                    Type.Literal('group.create'),
                    Type.Literal('group.delete'),
                    Type.Literal('group.edit'),
                    Type.Literal('group.feature_flags.edit'),
                    Type.Literal('group.notification_settings.edit'),
                    Type.Literal('group.org.add'),
                    Type.Literal('group.org.remove'),
                    Type.Literal('group.policy.create'),
                    Type.Literal('group.policy.delete'),
                    Type.Literal('group.policy.edit'),
                    Type.Literal('group.request_access_settings.edit'),
                    Type.Literal('group.role.create'),
                    Type.Literal('group.role.edit'),
                    Type.Literal('group.service_account.create'),
                    Type.Literal('group.service_account.delete'),
                    Type.Literal('group.service_account.edit'),
                    Type.Literal('group.settings.edit'),
                    Type.Literal('group.settings.feature_flag.edit'),
                    Type.Literal('group.sso.auth0_connection.create'),
                    Type.Literal('group.sso.auth0_connection.edit'),
                    Type.Literal('group.sso.create'),
                    Type.Literal('group.sso.edit'),
                    Type.Literal('group.tag.create'),
                    Type.Literal('group.tag.delete'),
                    Type.Literal('group.user.add'),
                    Type.Literal('group.user.provision.accept'),
                    Type.Literal('group.user.provision.create'),
                    Type.Literal('group.user.provision.delete'),
                    Type.Literal('group.user.remove'),
                    Type.Literal('group.user.role.edit'),
                  ],
                  {
                    description:
                      'Will return only logs for this specific event. Only one of event and excludeEvent may be specified in a request.',
                  },
                ),
              ),
              excludeEvent: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('api.access'),
                    Type.Literal('group.cloud_config.settings.edit'),
                    Type.Literal('group.create'),
                    Type.Literal('group.delete'),
                    Type.Literal('group.edit'),
                    Type.Literal('group.feature_flags.edit'),
                    Type.Literal('group.notification_settings.edit'),
                    Type.Literal('group.org.add'),
                    Type.Literal('group.org.remove'),
                    Type.Literal('group.policy.create'),
                    Type.Literal('group.policy.delete'),
                    Type.Literal('group.policy.edit'),
                    Type.Literal('group.request_access_settings.edit'),
                    Type.Literal('group.role.create'),
                    Type.Literal('group.role.edit'),
                    Type.Literal('group.service_account.create'),
                    Type.Literal('group.service_account.delete'),
                    Type.Literal('group.service_account.edit'),
                    Type.Literal('group.settings.edit'),
                    Type.Literal('group.settings.feature_flag.edit'),
                    Type.Literal('group.sso.auth0_connection.create'),
                    Type.Literal('group.sso.auth0_connection.edit'),
                    Type.Literal('group.sso.create'),
                    Type.Literal('group.sso.edit'),
                    Type.Literal('group.tag.create'),
                    Type.Literal('group.tag.delete'),
                    Type.Literal('group.user.add'),
                    Type.Literal('group.user.provision.accept'),
                    Type.Literal('group.user.provision.create'),
                    Type.Literal('group.user.provision.delete'),
                    Type.Literal('group.user.remove'),
                    Type.Literal('group.user.role.edit'),
                  ],
                  {
                    description:
                      'Will return logs except logs for this event. Only one of event and excludeEvent may be specified in a request.',
                  },
                ),
              ),
              projectId: Type.Optional(
                Type.String({ description: 'Will return only logs for this specific project.' }),
              ),
              userId: Type.Optional(
                Type.String({
                  description:
                    "User public ID. Will fetch only audit logs originated from this user's actions.",
                }),
              ),
            }),
          ),
        },
        { examples: [{ filters: { event: 'api.access', excludeEvent: 'api.access' } }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/group/:groupId/members',
    tbValidator('param', Type.Object({ groupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/group/:groupId/org/:orgId/members',
    tbValidator('param', Type.Object({ groupId: Type.String(), orgId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          role: Type.Optional(
            Type.String({ description: 'The role of the user, "admin" or "collaborator".' }),
          ),
          userId: Type.Optional(Type.String({ description: 'The id of the user.' })),
        },
        { examples: [{ role: '', userId: '' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/group/:groupId/orgs',
    tbValidator('param', Type.Object({ groupId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '100',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        name: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/group/:groupId/roles',
    tbValidator('param', Type.Object({ groupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/group/:groupId/settings',
    tbValidator('param', Type.Object({ groupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/group/:groupId/settings',
    tbValidator('param', Type.Object({ groupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/group/:groupId/tags',
    tbValidator('param', Type.Object({ groupId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/group/:groupId/tags/delete',
    tbValidator('param', Type.Object({ groupId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          force: Type.Optional(
            Type.Boolean({
              description: 'force delete tag that has entities (default is `false`).',
            }),
          ),
          key: Type.Optional(Type.String({ description: 'Valid tag key.' })),
          value: Type.Optional(Type.String({ description: 'Valid tag value.' })),
        },
        { examples: [{ force: false, key: '', value: '' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
