import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
    validator('param', toStandardSchemaV1(Type.Object({ groupId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Any()))),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'List all members in a group',
      tags: ['Groups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ groupId: Type.String() }))),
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
      toStandardSchemaV1(Type.Object({ groupId: Type.String(), orgId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    validator('param', toStandardSchemaV1(Type.Object({ groupId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    validator('param', toStandardSchemaV1(Type.Object({ groupId: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    requestAccess: Type.Optional(
                      Type.Object(
                        {
                          enabled: Type.Boolean({
                            description:
                              'Choose whether a user may request access to Snyk orgs in this group that they are not a member of.',
                          }),
                        },
                        {
                          description:
                            'Can only be updated if `API_KEY` has edit access to request access settings.',
                        },
                      ),
                    ),
                    sessionLength: Type.Optional(
                      Type.Number({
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
    validator('param', toStandardSchemaV1(Type.Object({ groupId: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    requestAccess: Type.Optional(
                      Type.Object(
                        {
                          enabled: Type.Boolean({
                            description:
                              'Choose whether a user may request access to Snyk orgs in this group that they are not a member of.',
                          }),
                        },
                        {
                          description:
                            'Can only be updated if `API_KEY` has edit access to request access settings.',
                        },
                      ),
                    ),
                    sessionLength: Type.Optional(
                      Type.Number({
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
    validator('param', toStandardSchemaV1(Type.Object({ groupId: Type.String() }))),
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
                toStandardSchemaV1(Type.Object({ tags: Type.Optional(Type.Array(Type.Any())) })),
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
    validator('param', toStandardSchemaV1(Type.Object({ groupId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Object({
                    force: Type.Optional(
                      Type.Boolean({
                        description: 'force delete tag that has entities (default is `false`).',
                      }),
                    ),
                    key: Type.Optional(Type.String({ description: 'Valid tag key.' })),
                    value: Type.Optional(Type.String({ description: 'Valid tag value.' })),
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
    validator('param', toStandardSchemaV1(Type.Object({ groupId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
