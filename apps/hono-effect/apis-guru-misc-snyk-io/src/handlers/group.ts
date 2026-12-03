import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const groupHandler = new Hono()
  .post(
    '/group/:groupId/audit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.String),
          to: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          sortOrder: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filters: Schema.optionalKey(
            Schema.Struct({
              email: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "User email address. Will fetch only audit logs originated from this user's actions. Ignored if the userId filter is set.",
                }),
              ),
              event: Schema.optionalKey(
                Schema.Literals([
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
                ]).annotate({
                  description:
                    'Will return only logs for this specific event. Only one of event and excludeEvent may be specified in a request.',
                }),
              ),
              excludeEvent: Schema.optionalKey(
                Schema.Literals([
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
                ]).annotate({
                  description:
                    'Will return logs except logs for this event. Only one of event and excludeEvent may be specified in a request.',
                }),
              ),
              projectId: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Will return only logs for this specific project.',
                }),
              ),
              userId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "User public ID. Will fetch only audit logs originated from this user's actions.",
                }),
              ),
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [{ filters: { event: 'api.access', excludeEvent: 'api.access' } }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/group/:groupId/members',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/group/:groupId/org/:orgId/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String, orgId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The role of the user, "admin" or "collaborator".',
            }),
          ),
          userId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The id of the user.' }),
          ),
        }).annotate({ jsonSchemaExamples: [{ role: '', userId: '' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/group/:groupId/orgs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          page: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/group/:groupId/roles',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/group/:groupId/settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/group/:groupId/settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/group/:groupId/tags',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          page: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/group/:groupId/tags/delete',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          force: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'force delete tag that has entities (default is `false`).',
            }),
          ),
          key: Schema.optionalKey(Schema.String.annotate({ description: 'Valid tag key.' })),
          value: Schema.optionalKey(Schema.String.annotate({ description: 'Valid tag value.' })),
        }).annotate({ jsonSchemaExamples: [{ force: false, key: '', value: '' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
