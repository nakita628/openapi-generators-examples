import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const groupHandler = new Hono()
  .post(
    '/group/:groupId/audit',
    describeRoute({
      description: '',
      operationId: 'Get group level audit logs',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: [
                    {
                      content: {
                        after: { name: 'Group Current Name' },
                        before: { name: 'Group Previous Name' },
                      },
                      created: '2017-04-11T21:00:00.000Z',
                      event: 'group.edit',
                      groupId: '4a18d42f-0706-4ad0-b127-24078731fbea',
                      orgId: '4a18d42f-0706-4ad0-b127-24078731fbea',
                      projectId: null,
                      userId: '4a18d42f-0706-4ad0-b127-24078731fbea',
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: { Link: { schema: { type: 'string' } } },
        },
      },
      summary: 'Get group level audit logs',
      tags: ['Audit logs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String }))),
    validator(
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
    validator(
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
    describeRoute({
      description: '',
      operationId: 'List all members in a group',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: [
                    {
                      email: '',
                      groupRole: '',
                      id: '',
                      name: '',
                      orgs: [{ name: '', role: '' }],
                      username: '',
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown))),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'List all members in a group',
      tags: ['Groups'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/group/:groupId/org/:orgId/members',
    describeRoute({
      description: '',
      operationId: 'Add a member to an organization within a group',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Add a member to an organization within a group',
      tags: ['Groups'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String, orgId: Schema.String })),
    ),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'List all organizations in a group',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    created: '2021-06-07T00:00:00.000Z',
                    id: 'a060a49f-636e-480f-9e14-38e773b2a97f',
                    name: 'ACME Inc.',
                    orgs: [
                      {
                        created: '2021-06-07T00:00:00.000Z',
                        id: '689ce7f9-7943-4a71-b704-2ba575f01089',
                        name: 'myDefaultOrg',
                        slug: 'my-default-org',
                        url: 'https://api.snyk.io/org/default-org',
                      },
                      {
                        created: '2021-06-07T00:00:00.000Z',
                        id: 'a04d9cbd-ae6e-44af-b573-0556b0ad4bd2',
                        name: 'My Other Org',
                        slug: 'my-other-org',
                        url: 'https://api.snyk.io/org/my-other-org',
                      },
                    ],
                    url: 'https://api.snyk.io/group/0dfc509a-e7a9-48ef-9d39-649d6468fc09',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'List all organizations in a group',
      tags: ['Groups'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String }))),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'List all roles in a group',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: [
                    {
                      created: '2021-04-22T16:02:53.233Z',
                      description: 'Collaborator',
                      modified: '2021-04-22T16:02:53.332Z',
                      name: 'Org Collaborator',
                      publicId: '6525b356-a400-465f-b2e5-3eee1161e69f',
                    },
                    {
                      created: '2021-04-22T16:02:53.233Z',
                      description: 'Admin',
                      modified: '2021-04-22T16:02:53.332Z',
                      name: 'Org Admin',
                      publicId: 'af047fef-69f3-4bd9-9760-8957ce0d2ece',
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'List all roles in a group',
      tags: ['Groups'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/group/:groupId/settings',
    describeRoute({
      description: '',
      operationId: 'View group settings',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    requestAccess: Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.Boolean.annotate({
                          description:
                            'Choose whether a user may request access to Snyk orgs in this group that they are not a member of.',
                        }),
                      }).annotate({
                        description:
                          'Can only be updated if `API_KEY` has edit access to request access settings.',
                      }),
                    ),
                    sessionLength: Schema.optionalKey(
                      Schema.Number.annotate({
                        description:
                          'The new session length for the group in minutes. This must be an integer between 1 and 43200 (30 days). Setting this value to null will result in this group inheriting from the global default of 30 days.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'View group settings',
      tags: ['Groups'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/group/:groupId/settings',
    describeRoute({
      description: '',
      operationId: 'Update group settings',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    requestAccess: Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.Boolean.annotate({
                          description:
                            'Choose whether a user may request access to Snyk orgs in this group that they are not a member of.',
                        }),
                      }).annotate({
                        description:
                          'Can only be updated if `API_KEY` has edit access to request access settings.',
                      }),
                    ),
                    sessionLength: Schema.optionalKey(
                      Schema.Number.annotate({
                        description:
                          'The new session length for the group in minutes. This must be an integer between 1 and 43200 (30 days). Setting this value to null will result in this group inheriting from the global default of 30 days.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Update group settings',
      tags: ['Groups'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/group/:groupId/tags',
    describeRoute({
      description: '',
      operationId: 'List all tags in a group',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    tags: [
                      { key: 'meta', value: 'Alfa' },
                      { key: 'meta', value: 'Bravo' },
                      { key: 'meta', value: 'Charlie' },
                      { key: 'meta', value: 'Delta' },
                      { key: 'meta', value: 'Echo' },
                      { key: 'meta', value: 'Foxtrot' },
                      { key: 'meta', value: 'Golf' },
                      { key: 'meta', value: 'Hotel' },
                      { key: 'meta', value: 'India' },
                      { key: 'meta', value: 'Juliet' },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ tags: Schema.optionalKey(Schema.Array(Schema.Unknown)) }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: { Link: { schema: { type: 'string' } } },
        },
      },
      summary: 'List all tags in a group',
      tags: ['Groups'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String }))),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'Delete tag from group',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: { response: { value: { force: false, key: '', value: '' } } },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    force: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'force delete tag that has entities (default is `false`).',
                      }),
                    ),
                    key: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Valid tag key.' }),
                    ),
                    value: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Valid tag value.' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Delete tag from group',
      tags: ['Groups'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String }))),
    validator(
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
