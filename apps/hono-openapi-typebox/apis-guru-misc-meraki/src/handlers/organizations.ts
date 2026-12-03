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

export const organizationsHandler = new Hono()
  .get(
    '/organizations',
    describeRoute({
      description: 'List the organizations that the user has privileges on',
      operationId: 'getOrganizations',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      id: '2930418',
                      name: 'My organization',
                      url: 'https://dashboard.meraki.com/o/VjjsAd/manage/organization/overview',
                    },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Object({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the organizations that the user has privileges on',
      tags: ['Organizations'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId',
    describeRoute({
      description: 'Return an organization',
      operationId: 'getOrganization',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: '2930418',
                    name: 'My organization',
                    url: 'https://dashboard.meraki.com/o/VjjsAd/manage/organization/overview',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return an organization',
      tags: ['Organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/actionBatches',
    describeRoute({
      description: 'Return the list of action batches in the organization',
      operationId: 'getOrganizationActionBatches',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      actions: [
                        {
                          body: { name: 'Group 1' },
                          operation: 'create',
                          resource: '/networks/L_XXXXX/groupPolicies',
                        },
                      ],
                      confirmed: true,
                      id: '123',
                      organizationId: '2930418',
                      status: {
                        completed: true,
                        createdResources: [{ id: 100, uri: '/networks/L_XXXXX/groupPolicies/100' }],
                        errors: [],
                        failed: false,
                      },
                      synchronous: false,
                    },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Object({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return the list of action batches in the organization',
      tags: ['Action batches'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          status: Type.Optional(
            Type.Union([
              Type.Literal('completed'),
              Type.Literal('failed'),
              Type.Literal('pending'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/actionBatches',
    describeRoute({
      description: 'Create an action batch',
      operationId: 'createOrganizationActionBatch',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    actions: [
                      {
                        body: { name: 'Group 1' },
                        operation: 'create',
                        resource: '/networks/L_XXXXX/groupPolicies',
                      },
                    ],
                    confirmed: true,
                    id: '123',
                    organizationId: '2930418',
                    status: {
                      completed: true,
                      createdResources: [{ id: 100, uri: '/networks/L_XXXXX/groupPolicies/100' }],
                      errors: [],
                      failed: false,
                    },
                    synchronous: false,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Create an action batch',
      tags: ['Action batches'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            actions: Type.Array(
              Type.Object({
                body: Type.Optional(
                  Type.Object({}, { description: 'The body of the action', default: {} }),
                ),
                operation: Type.String({ description: 'The operation to be used' }),
                resource: Type.String({
                  description: 'Unique identifier for the resource to be acted on',
                }),
              }),
              {
                description:
                  "A set of changes to make as part of this action (<a href='https://developer.cisco.com/meraki/api/#/rest/guides/action-batches/'>more details</a>)",
              },
            ),
            confirmed: Type.Optional(
              Type.Boolean({
                description:
                  'Set to true for immediate execution. Set to false if the action should be previewed before executing. This property cannot be unset once it is true. Defaults to false.',
              }),
            ),
            synchronous: Type.Optional(
              Type.Boolean({
                description:
                  'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch. Defaults to false.',
              }),
            ),
          },
          {
            examples: [
              {
                actions: [
                  {
                    body: { name: 'Group 1' },
                    operation: 'create',
                    resource: '/networks/L_XXXXX/groupPolicies',
                  },
                ],
                confirmed: true,
                synchronous: false,
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/actionBatches/:actionBatchId',
    describeRoute({
      description: 'Update an action batch',
      operationId: 'updateOrganizationActionBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    actions: [
                      {
                        body: { name: 'Group 1' },
                        operation: 'create',
                        resource: '/networks/L_XXXXX/groupPolicies',
                      },
                    ],
                    confirmed: true,
                    id: '123',
                    organizationId: '2930418',
                    status: { completed: false, createdResources: [], errors: [], failed: false },
                    synchronous: false,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update an action batch',
      tags: ['Action batches'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ organizationId: Type.String(), actionBatchId: Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            confirmed: Type.Optional(
              Type.Boolean({
                description:
                  'A boolean representing whether or not the batch has been confirmed. This property cannot be unset once it is true.',
              }),
            ),
            synchronous: Type.Optional(
              Type.Boolean({
                description:
                  'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch.',
              }),
            ),
          },
          { examples: [{ confirmed: true, synchronous: false }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/actionBatches/:actionBatchId',
    describeRoute({
      description: 'Delete an action batch',
      operationId: 'deleteOrganizationActionBatch',
      responses: { '204': { description: 'Successful operation' } },
      summary: 'Delete an action batch',
      tags: ['Action batches'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ organizationId: Type.String(), actionBatchId: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/admins',
    describeRoute({
      description: 'List the dashboard administrators in this organization',
      operationId: 'getOrganizationAdmins',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      accountStatus: 'ok',
                      authenticationMethod: 'Email',
                      email: 'miles@meraki.com',
                      hasApiKey: true,
                      id: '212406',
                      lastActive: 1526087474,
                      name: 'Miles Meraki',
                      networks: [{ access: 'full', id: 'N_24329156' }],
                      orgAccess: 'none',
                      tags: [{ access: 'read-only', tag: 'west' }],
                      twoFactorAuthEnabled: false,
                    },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Object({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the dashboard administrators in this organization',
      tags: ['Admins'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/admins',
    describeRoute({
      description: 'Create a new dashboard administrator',
      operationId: 'createOrganizationAdmin',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    accountStatus: 'ok',
                    authenticationMethod: 'Email',
                    email: 'miles@meraki.com',
                    hasApiKey: true,
                    id: '212406',
                    lastActive: 1526087474,
                    name: 'Miles Meraki',
                    networks: [{ access: 'full', id: 'N_24329156' }],
                    orgAccess: 'none',
                    tags: [{ access: 'read-only', tag: 'west' }],
                    twoFactorAuthEnabled: false,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Create a new dashboard administrator',
      tags: ['Admins'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            authenticationMethod: Type.Optional(
              Type.Union([Type.Literal('Cisco SecureX Sign-On'), Type.Literal('Email')], {
                description:
                  "The method of authentication the user will use to sign in to the Meraki dashboard. Can be one of 'Email' or 'Cisco SecureX Sign-On'. The default is Email authentication",
              }),
            ),
            email: Type.String({
              description:
                'The email of the dashboard administrator. This attribute can not be updated.',
            }),
            name: Type.String({ description: 'The name of the dashboard administrator' }),
            networks: Type.Optional(
              Type.Array(
                Type.Object({
                  access: Type.String({
                    description: 'The privilege of the dashboard administrator on the network',
                  }),
                  id: Type.String({ description: 'The network ID' }),
                }),
                {
                  description:
                    'The list of networks that the dashboard administrator has privileges on',
                },
              ),
            ),
            orgAccess: Type.Union(
              [
                Type.Literal('enterprise'),
                Type.Literal('full'),
                Type.Literal('none'),
                Type.Literal('read-only'),
              ],
              {
                description:
                  "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
              },
            ),
            tags: Type.Optional(
              Type.Array(
                Type.Object({
                  access: Type.String({
                    description: 'The privilege of the dashboard administrator on the tag',
                  }),
                  tag: Type.String({ description: 'The name of the tag' }),
                }),
                {
                  description:
                    'The list of tags that the dashboard administrator has privileges on',
                },
              ),
            ),
          },
          {
            examples: [
              {
                email: 'miles@meraki.com',
                name: 'Miles Meraki',
                orgAccess: 'none',
                tags: [{ access: 'read-only', tag: 'west' }],
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/admins/:adminId',
    describeRoute({
      description: 'Update an administrator',
      operationId: 'updateOrganizationAdmin',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    accountStatus: 'ok',
                    authenticationMethod: 'Email',
                    email: 'miles@meraki.com',
                    hasApiKey: true,
                    id: '212406',
                    lastActive: 1526087474,
                    name: 'Miles Meraki',
                    networks: [{ access: 'full', id: 'N_24329156' }],
                    orgAccess: 'none',
                    tags: [{ access: 'read-only', tag: 'west' }],
                    twoFactorAuthEnabled: false,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update an administrator',
      tags: ['Admins'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ organizationId: Type.String(), adminId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            name: Type.Optional(
              Type.String({ description: 'The name of the dashboard administrator' }),
            ),
            networks: Type.Optional(
              Type.Array(
                Type.Object({
                  access: Type.String({
                    description: 'The privilege of the dashboard administrator on the network',
                  }),
                  id: Type.String({ description: 'The network ID' }),
                }),
                {
                  description:
                    'The list of networks that the dashboard administrator has privileges on',
                },
              ),
            ),
            orgAccess: Type.Optional(
              Type.Union(
                [
                  Type.Literal('enterprise'),
                  Type.Literal('full'),
                  Type.Literal('none'),
                  Type.Literal('read-only'),
                ],
                {
                  description:
                    "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
                },
              ),
            ),
            tags: Type.Optional(
              Type.Array(
                Type.Object({
                  access: Type.String({
                    description: 'The privilege of the dashboard administrator on the tag',
                  }),
                  tag: Type.String({ description: 'The name of the tag' }),
                }),
                {
                  description:
                    'The list of tags that the dashboard administrator has privileges on',
                },
              ),
            ),
          },
          {
            examples: [
              {
                name: 'Miles Meraki',
                orgAccess: 'none',
                tags: [{ access: 'read-only', tag: 'west' }],
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/admins/:adminId',
    describeRoute({
      description: 'Revoke all access for a dashboard administrator within this organization',
      operationId: 'deleteOrganizationAdmin',
      responses: { '204': { description: 'Successful operation' } },
      summary: 'Revoke all access for a dashboard administrator within this organization',
      tags: ['Admins'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ organizationId: Type.String(), adminId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/apiRequests',
    describeRoute({
      description: 'List the API requests made by an organization',
      operationId: 'getOrganizationApiRequests',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      adminId: '212406',
                      host: 'api.meraki.com',
                      method: 'GET',
                      path: '/api/v0/organizations/33349/apiRequests',
                      queryString: 'timespan=604800',
                      responseCode: 200,
                      sourceIp: '123.123.123.1',
                      ts: '2019-02-20T17:31:23Z',
                      userAgent: 'PostmanRuntime/7.6.0',
                    },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Object({})))),
            },
          },
          description: 'Successful operation',
          headers: {
            Link: {
              description:
                'A comma-separated list of first, last, prev, and next relative links used for subsequent paginated requests.',
              schema: { type: 'string' },
            },
          },
        },
      },
      summary: 'List the API requests made by an organization',
      tags: ['API usage'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          t0: Type.Optional(Type.String()),
          t1: Type.Optional(Type.String()),
          timespan: Type.Optional(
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
          perPage: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          startingAfter: Type.Optional(Type.String()),
          endingBefore: Type.Optional(Type.String()),
          adminId: Type.Optional(Type.String()),
          path: Type.Optional(Type.String()),
          method: Type.Optional(Type.String()),
          responseCode: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sourceIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/apiRequests/overview',
    describeRoute({
      description: 'Return an aggregated overview of API requests data',
      operationId: 'getOrganizationApiRequestsOverview',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    responseCodeCounts: {
                      '200': 50000,
                      '201': 4000,
                      '204': 1000,
                      '400': 3500,
                      '404': 1500,
                      '429': 10000,
                    },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return an aggregated overview of API requests data',
      tags: ['API usage'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          t0: Type.Optional(Type.String()),
          t1: Type.Optional(Type.String()),
          timespan: Type.Optional(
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
    '/organizations/:organizationId/claim',
    describeRoute({
      description:
        "Claim a list of devices, licenses, and/or orders into an organization. When claiming by order, all devices and licenses in the order will be claimed; licenses will be added to the organization and devices will be placed in the organization's inventory.",
      operationId: 'claimIntoOrganization',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    licenses: [{ key: 'Z2XXXXXXXXXX', mode: 'addDevices' }],
                    orders: ['4CXXXXXXX'],
                    serials: ['Q234-ABCD-5678'],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Claim a list of devices, licenses, and/or orders into an organization',
      tags: ['Organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            licenses: Type.Optional(
              Type.Array(
                Type.Object({
                  key: Type.String({ description: 'The key of the license' }),
                  mode: Type.Optional(
                    Type.Union([Type.Literal('addDevices'), Type.Literal('renew')], {
                      description:
                        "Either 'renew' or 'addDevices'. 'addDevices' will increase the license limit, while 'renew' will extend the amount of time until expiration. Defaults to 'addDevices'. All licenses must be claimed with the same mode, and at most one renewal can be claimed at a time. This parameter is legacy and does not apply to organizations with per-device licensing enabled.",
                    }),
                  ),
                }),
                { description: 'The licenses that should be claimed' },
              ),
            ),
            orders: Type.Optional(
              Type.Array(Type.String(), {
                description: 'The numbers of the orders that should be claimed',
              }),
            ),
            serials: Type.Optional(
              Type.Array(Type.String(), {
                description: 'The serials of the devices that should be claimed',
              }),
            ),
          },
          {
            examples: [
              {
                licenses: [{ key: 'Z2XXXXXXXXXX', mode: 'addDevices' }],
                orders: ['4CXXXXXXX'],
                serials: ['Q234-ABCD-5678'],
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/clone',
    describeRoute({
      description: 'Create a new organization by cloning the addressed organization',
      operationId: 'cloneOrganization',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: '2930418',
                    name: 'My organization',
                    url: 'https://dashboard.meraki.com/o/VjjsAd/manage/organization/overview',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Create a new organization by cloning the addressed organization',
      tags: ['Organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          { name: Type.String({ description: 'The name of the new organization' }) },
          { examples: [{ name: 'My organization' }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configTemplates',
    describeRoute({
      description: 'List the configuration templates for this organization',
      operationId: 'getOrganizationConfigTemplates',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      id: 'N_24329156',
                      name: 'My config template',
                      productTypes: ['appliance', 'switch', 'wireless'],
                      timeZone: 'America/Los_Angeles',
                    },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Object({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the configuration templates for this organization',
      tags: ['Config templates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/configTemplates/:configTemplateId',
    describeRoute({
      description: 'Remove a configuration template',
      operationId: 'deleteOrganizationConfigTemplate',
      responses: { '204': { description: 'Successful operation' } },
      summary: 'Remove a configuration template',
      tags: ['Config templates'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ organizationId: Type.String(), configTemplateId: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configTemplates/:configTemplateId/switchProfiles',
    describeRoute({
      description: 'List the switch profiles for your switch template configuration',
      operationId: 'getOrganizationConfigTemplateSwitchProfiles',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    { model: 'MS450-24', name: 'A Simple Switch Profile', switchProfileId: '1234' },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Object({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the switch profiles for your switch template configuration',
      tags: ['Switch profiles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ organizationId: Type.String(), configTemplateId: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configurationChanges',
    describeRoute({
      description: 'View the Change Log for your organization',
      operationId: 'getOrganizationConfigurationChanges',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      adminEmail: 'miles@meraki.com',
                      adminId: '212406',
                      adminName: 'Miles Meraki',
                      label: 'PUT /api/v1/organizations/2930418',
                      newValue:
                        '{"id":"2930418","name":"My organization changed","url":"https://dashboard.meraki.com/o/VjjsAd/manage/organization/overview"}',
                      oldValue:
                        '{"id":"2930418","name":"My organization","url":"https://dashboard.meraki.com/o/VjjsAd/manage/organization/overview"}',
                      page: 'via API',
                      ts: '2018-02-11T00:00:00.090210Z',
                    },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Object({})))),
            },
          },
          description: 'Successful operation',
          headers: {
            Link: {
              description:
                'A comma-separated list of first, last, prev, and next relative links used for subsequent paginated requests.',
              schema: { type: 'string' },
            },
          },
        },
      },
      summary: 'View the Change Log for your organization',
      tags: ['Change log'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          t0: Type.Optional(Type.String()),
          t1: Type.Optional(Type.String()),
          timespan: Type.Optional(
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
          perPage: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          startingAfter: Type.Optional(Type.String()),
          endingBefore: Type.Optional(Type.String()),
          networkId: Type.Optional(Type.String()),
          adminId: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/deviceStatuses',
    describeRoute({
      description: 'List the status of every Meraki device in the organization',
      operationId: 'getOrganizationDeviceStatuses',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      lanIp: '1.2.3.4',
                      mac: '00:11:22:33:44:55',
                      name: 'My AP',
                      networkId: 'N_24329156',
                      publicIp: '123.123.123.1',
                      serial: 'Q234-ABCD-5678',
                      status: 'online',
                    },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Object({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the status of every Meraki device in the organization',
      tags: ['Organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices',
    describeRoute({
      description: 'List the devices in an organization',
      operationId: 'getOrganizationDevices',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      address: '1600 Pennsylvania Ave',
                      firmware: 'wireless-25-14',
                      lanIp: '1.2.3.4',
                      lat: 37.4180951010362,
                      lng: -122.098531723022,
                      mac: '00:11:22:33:44:55',
                      model: 'MR34',
                      name: 'My AP',
                      networkId: 'N_24329156',
                      notes: "My AP's note",
                      serial: 'Q234-ABCD-5678',
                      tags: ' recently-added ',
                    },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Object({})))),
            },
          },
          description: 'Successful operation',
          headers: {
            Link: {
              description:
                'A comma-separated list of first, last, prev, and next relative links used for subsequent paginated requests.',
              schema: { type: 'string' },
            },
          },
        },
      },
      summary: 'List the devices in an organization',
      tags: ['Devices'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          perPage: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          startingAfter: Type.Optional(Type.String()),
          endingBefore: Type.Optional(Type.String()),
          configurationUpdatedAfter: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/insight/monitoredMediaServers',
    describeRoute({
      description:
        'List the monitored media servers for this organization. Only valid for organizations with Meraki Insight.',
      operationId: 'getOrganizationInsightMonitoredMediaServers',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    { address: '123.123.123.1', id: '1284392014819', name: 'Sample VoIP Provider' },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Object({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the monitored media servers for this organization',
      tags: ['Monitored media servers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/insight/monitoredMediaServers',
    describeRoute({
      description:
        'Add a media server to be monitored for this organization. Only valid for organizations with Meraki Insight.',
      operationId: 'createOrganizationInsightMonitoredMediaServer',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    address: '123.123.123.1',
                    id: '1284392014819',
                    name: 'Sample VoIP Provider',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Add a media server to be monitored for this organization',
      tags: ['Monitored media servers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            address: Type.String({
              description: 'The IP address (IPv4 only) or hostname of the media server to monitor',
            }),
            name: Type.String({ description: 'The name of the VoIP provider' }),
          },
          { examples: [{ address: '123.123.123.1', name: 'Sample VoIP Provider' }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/insight/monitoredMediaServers/:monitoredMediaServerId',
    describeRoute({
      description:
        'Return a monitored media server for this organization. Only valid for organizations with Meraki Insight.',
      operationId: 'getOrganizationInsightMonitoredMediaServer',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    address: '123.123.123.1',
                    id: '1284392014819',
                    name: 'Sample VoIP Provider',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return a monitored media server for this organization',
      tags: ['Monitored media servers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ organizationId: Type.String(), monitoredMediaServerId: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/insight/monitoredMediaServers/:monitoredMediaServerId',
    describeRoute({
      description:
        'Update a monitored media server for this organization. Only valid for organizations with Meraki Insight.',
      operationId: 'updateOrganizationInsightMonitoredMediaServer',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    address: '123.123.123.1',
                    id: '1284392014819',
                    name: 'Sample VoIP Provider',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update a monitored media server for this organization',
      tags: ['Monitored media servers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ organizationId: Type.String(), monitoredMediaServerId: Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            address: Type.Optional(
              Type.String({
                description:
                  'The IP address (IPv4 only) or hostname of the media server to monitor',
              }),
            ),
            name: Type.Optional(Type.String({ description: 'The name of the VoIP provider' })),
          },
          { examples: [{ address: '123.123.123.1', name: 'Sample VoIP Provider' }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/insight/monitoredMediaServers/:monitoredMediaServerId',
    describeRoute({
      description:
        'Delete a monitored media server from this organization. Only valid for organizations with Meraki Insight.',
      operationId: 'deleteOrganizationInsightMonitoredMediaServer',
      responses: { '204': { description: 'Successful operation' } },
      summary: 'Delete a monitored media server from this organization',
      tags: ['Monitored media servers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ organizationId: Type.String(), monitoredMediaServerId: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/inventory',
    describeRoute({
      description: 'Return the inventory for an organization',
      operationId: 'getOrganizationInventory',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      claimedAt: 1518365681,
                      mac: '00:11:22:33:44:55',
                      model: 'MR34',
                      name: 'My AP',
                      networkId: 'N_24329156',
                      publicIp: '123.123.123.1',
                      serial: 'Q234-ABCD-5678',
                    },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Object({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return the inventory for an organization',
      tags: ['Organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includeLicenseInfo: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/licenseState',
    describeRoute({
      description: 'Return an overview of the license state for an organization',
      operationId: 'getOrganizationLicenseState',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    expirationDate: 'Feb 8, 2020 UTC',
                    licensedDeviceCounts: { MS: 100 },
                    status: 'OK',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return an overview of the license state for an organization',
      tags: ['Licenses'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/licenses',
    describeRoute({
      description: 'List the licenses for an organization',
      operationId: 'getOrganizationLicenses',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      activationDate: '2019-09-01T15:01:46Z',
                      claimDate: '2019-08-29T12:40:10Z',
                      deviceSerial: 'Q234-ABCD-5678',
                      durationInDays: 365,
                      expirationDate: '2020-10-30T15:01:46Z',
                      headLicenseId: '1234',
                      id: '1234',
                      licenseKey: 'Z21234567890',
                      licenseType: 'MX64-ENT',
                      networkId: 'N_24329156',
                      orderNumber: '4C1234567',
                      permanentlyQueuedLicenses: [
                        {
                          durationInDays: 60,
                          id: '5678',
                          licenseKey: 'Z21234567890',
                          licenseType: 'MX64-ENT',
                          orderNumber: '4C1234567',
                        },
                      ],
                      seatCount: null,
                      state: 'active',
                      totalDurationInDays: 425,
                    },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Object({})))),
            },
          },
          description: 'Successful operation',
          headers: {
            Link: {
              description:
                'A comma-separated list of first, last, prev, and next relative links used for subsequent paginated requests.',
              schema: { type: 'string' },
            },
          },
        },
      },
      summary: 'List the licenses for an organization',
      tags: ['Licenses'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          perPage: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          startingAfter: Type.Optional(Type.String()),
          endingBefore: Type.Optional(Type.String()),
          deviceSerial: Type.Optional(Type.String()),
          networkId: Type.Optional(Type.String()),
          state: Type.Optional(
            Type.Union([
              Type.Literal('active'),
              Type.Literal('expired'),
              Type.Literal('expiring'),
              Type.Literal('recentlyQueued'),
              Type.Literal('unused'),
              Type.Literal('unusedActive'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licenses/assignSeats',
    describeRoute({
      description:
        'Assign SM seats to a network. This will increase the managed SM device limit of the network',
      operationId: 'assignOrganizationLicensesSeats',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    resultingLicenses: [
                      {
                        activationDate: '2019-09-01T15:01:46Z',
                        claimDate: '2019-08-29T12:40:10Z',
                        deviceSerial: null,
                        durationInDays: 365,
                        expirationDate: '2020-08-31T15:01:46Z',
                        headLicenseId: '1234',
                        id: '1234',
                        licenseKey: 'Z21234567890',
                        licenseType: 'SME',
                        networkId: 'N_24329156',
                        orderNumber: '4C1234567',
                        permanentlyQueuedLicenses: [],
                        seatCount: 25,
                        state: 'active',
                        totalDurationInDays: 365,
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Assign SM seats to a network',
      tags: ['Licenses'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            licenseId: Type.String({
              description: 'The ID of the SM license to assign seats from',
            }),
            networkId: Type.String({
              description: 'The ID of the SM network to assign the seats to',
            }),
            seatCount: Type.Integer({
              description:
                'The number of seats to assign to the SM network. Must be less than or equal to the total number of seats of the license',
            }),
          },
          { examples: [{ licenseId: '1234', networkId: 'N_24329156', seatCount: 20 }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licenses/moveSeats',
    describeRoute({
      description: 'Move SM seats to another organization',
      operationId: 'moveOrganizationLicensesSeats',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { destOrganizationId: '2930418', licenseId: '1234', seatCount: 20 },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Move SM seats to another organization',
      tags: ['Licenses'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            destOrganizationId: Type.String({
              description: 'The ID of the organization to move the SM seats to',
            }),
            licenseId: Type.String({
              description: 'The ID of the SM license to move the seats from',
            }),
            seatCount: Type.Integer({
              description:
                'The number of seats to move to the new organization. Must be less than or equal to the total number of seats of the license',
            }),
          },
          { examples: [{ destOrganizationId: '2930418', licenseId: '1234', seatCount: 20 }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licenses/renewSeats',
    describeRoute({
      description:
        'Renew SM seats of a license. This will extend the license expiration date of managed SM devices covered by this license',
      operationId: 'renewOrganizationLicensesSeats',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    resultingLicenses: [
                      {
                        activationDate: '2019-09-01T15:01:46Z',
                        claimDate: '2019-08-29T12:40:10Z',
                        deviceSerial: null,
                        durationInDays: 365,
                        expirationDate: '2020-08-31T15:01:46Z',
                        headLicenseId: '1234',
                        id: '1234',
                        licenseKey: 'Z21234567890',
                        licenseType: 'SME',
                        networkId: 'N_24329156',
                        orderNumber: '4C1234567',
                        permanentlyQueuedLicenses: [],
                        seatCount: 25,
                        state: 'active',
                        totalDurationInDays: 365,
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Renew SM seats of a license',
      tags: ['Licenses'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            licenseIdToRenew: Type.String({
              description:
                'The ID of the SM license to renew. This license must already be assigned to an SM network',
            }),
            unusedLicenseId: Type.String({
              description:
                "The SM license to use to renew the seats on 'licenseIdToRenew'. This license must have at least as many seats available as there are seats on 'licenseIdToRenew'",
            }),
          },
          { examples: [{ licenseIdToRenew: '123', unusedLicenseId: '1234' }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/licenses/:licenseId',
    describeRoute({
      description: 'Display a license',
      operationId: 'getOrganizationLicense',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    activationDate: '2019-09-01T15:01:46Z',
                    claimDate: '2019-08-29T12:40:10Z',
                    deviceSerial: 'Q234-ABCD-5678',
                    durationInDays: 365,
                    expirationDate: '2020-10-30T15:01:46Z',
                    headLicenseId: '1234',
                    id: '1234',
                    licenseKey: 'Z21234567890',
                    licenseType: 'MX64-ENT',
                    networkId: 'N_24329156',
                    orderNumber: '4C1234567',
                    permanentlyQueuedLicenses: [
                      {
                        durationInDays: 60,
                        id: '5678',
                        licenseKey: 'Z21234567890',
                        licenseType: 'MX64-ENT',
                        orderNumber: '4C1234567',
                      },
                    ],
                    seatCount: null,
                    state: 'active',
                    totalDurationInDays: 425,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Display a license',
      tags: ['Licenses'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ organizationId: Type.String(), licenseId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/networks',
    describeRoute({
      description: 'List the networks in an organization',
      operationId: 'getOrganizationNetworks',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      disableMyMerakiCom: false,
                      enrollmentString: 'my-enrollment-string',
                      id: 'N_24329156',
                      name: 'Main Office',
                      organizationId: '2930418',
                      productTypes: ['appliance', 'switch', 'wireless'],
                      tags: ' tag1 tag2 ',
                      timeZone: 'America/Los_Angeles',
                      type: 'combined',
                    },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Object({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the networks in an organization',
      tags: ['Networks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ configTemplateId: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/networks',
    describeRoute({
      description: 'Create a network',
      operationId: 'createOrganizationNetwork',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    disableMyMerakiCom: false,
                    enrollmentString: 'my-enrollment-string',
                    id: 'N_24329156',
                    name: 'Main Office',
                    organizationId: '2930418',
                    productTypes: ['appliance', 'switch', 'wireless'],
                    tags: ' tag1 tag2 ',
                    timeZone: 'America/Los_Angeles',
                    type: 'combined',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Create a network',
      tags: ['Networks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            copyFromNetworkId: Type.Optional(
              Type.String({
                description:
                  "The ID of the network to copy configuration from. Other provided parameters will override the copied configuration, except type which must match this network's type exactly.",
              }),
            ),
            disableMyMerakiCom: Type.Optional(
              Type.Boolean({
                description:
                  "Disables the local device status pages (<a target='_blank' href='http://my.meraki.com/'>my.meraki.com, </a><a target='_blank' href='http://ap.meraki.com/'>ap.meraki.com, </a><a target='_blank' href='http://switch.meraki.com/'>switch.meraki.com, </a><a target='_blank' href='http://wired.meraki.com/'>wired.meraki.com</a>). Optional (defaults to false)",
              }),
            ),
            disableRemoteStatusPage: Type.Optional(
              Type.Boolean({
                description:
                  "Disables access to the device status page (<a target='_blank'>http://[device's LAN IP])</a>. Optional. Can only be set if disableMyMerakiCom is set to false",
              }),
            ),
            name: Type.String({ description: 'The name of the new network' }),
            tags: Type.Optional(
              Type.String({
                description: 'A space-separated list of tags to be applied to the network',
              }),
            ),
            timeZone: Type.Optional(
              Type.String({
                description:
                  "The timezone of the network. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article.</a>",
              }),
            ),
            type: Type.String({
              description:
                'The type of the new network. Valid types are wireless, appliance, switch, systemsManager, camera, cellularGateway, environmental, or a space-separated list of those for a combined network.',
            }),
          },
          {
            examples: [
              {
                disableMyMerakiCom: false,
                name: 'Main Office',
                tags: ' tag1 tag2 ',
                timeZone: 'America/Los_Angeles',
                type: 'appliance switch camera',
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/networks/combine',
    describeRoute({
      description: 'Combine multiple networks into a single network',
      operationId: 'combineOrganizationNetworks',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    resultingNetwork: {
                      disableMyMerakiCom: false,
                      enrollmentString: 'my-enrollment-string',
                      id: 'N_24329156',
                      name: 'Main Office',
                      organizationId: '2930418',
                      productTypes: ['appliance', 'switch', 'wireless'],
                      tags: ' tag1 tag2 ',
                      timeZone: 'America/Los_Angeles',
                      type: 'combined',
                    },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Combine multiple networks into a single network',
      tags: ['Networks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            enrollmentString: Type.Optional(
              Type.String({
                description:
                  "A unique identifier which can be used for device enrollment or easy access through the Meraki SM Registration page or the Self Service Portal. Please note that changing this field may cause existing bookmarks to break. All networks that are part of this combined network will have their enrollment string appended by '-network_type'. If left empty, all exisitng enrollment strings will be deleted.",
              }),
            ),
            name: Type.String({ description: 'The name of the combined network' }),
            networkIds: Type.Array(Type.String(), {
              description:
                'A list of the network IDs that will be combined. If an ID of a combined network is included in this list, the other networks in the list will be grouped into that network',
            }),
          },
          { examples: [{ name: 'Long Island Office', networkIds: ['N_1234', 'N_5678'] }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/openapiSpec',
    describeRoute({
      description:
        "Return the OpenAPI 2.0 Specification of the organization's API documentation in JSON",
      operationId: 'getOrganizationOpenapiSpec',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    info: {
                      description:
                        'This collection of API calls provides an easy way to interact with a Cisco Meraki network',
                      title: 'Meraki Dashboard API',
                      version: 'v0',
                    },
                    paths: {
                      '/organizations': {
                        get: {
                          description: 'List the organizations that the user has privileges on',
                          operationId: 'getOrganizations',
                          responses: {
                            '200': {
                              description: 'Successful operation',
                              examples: {
                                'application/json': [{ id: '2930418', name: 'My organization' }],
                              },
                            },
                          },
                        },
                      },
                    },
                    swagger: '2.0',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary:
        "Return the OpenAPI 2.0 Specification of the organization's API documentation in JSON",
      tags: ['OpenAPI Spec'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/samlRoles',
    describeRoute({
      description: 'List the SAML roles for this organization',
      operationId: 'getOrganizationSamlRoles',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      id: '1284392014819',
                      networks: [{ access: 'full', id: 'N_24329156' }],
                      orgAccess: 'none',
                      role: 'myrole',
                      tags: [{ access: 'read-only', tag: 'west' }],
                    },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Object({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the SAML roles for this organization',
      tags: ['SAML roles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/samlRoles',
    describeRoute({
      description: 'Create a SAML role',
      operationId: 'createOrganizationSamlRole',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: '1284392014819',
                    networks: [{ access: 'full', id: 'N_24329156' }],
                    orgAccess: 'none',
                    role: 'myrole',
                    tags: [{ access: 'read-only', tag: 'west' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Create a SAML role',
      tags: ['SAML roles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            networks: Type.Optional(
              Type.Array(
                Type.Object({
                  access: Type.String({
                    description: 'The privilege of the SAML administrator on the network',
                  }),
                  id: Type.String({ description: 'The network ID' }),
                }),
                {
                  description: 'The list of networks that the SAML administrator has privileges on',
                },
              ),
            ),
            orgAccess: Type.String({
              description: 'The privilege of the SAML administrator on the organization',
            }),
            role: Type.String({ description: 'The role of the SAML administrator' }),
            tags: Type.Optional(
              Type.Array(
                Type.Object({
                  access: Type.String({
                    description: 'The privilege of the SAML administrator on the tag',
                  }),
                  tag: Type.String({ description: 'The name of the tag' }),
                }),
                { description: 'The list of tags that the SAML administrator has privleges on' },
              ),
            ),
          },
          {
            examples: [
              {
                networks: [{ access: 'full', id: 'N_24329156' }],
                orgAccess: 'none',
                role: 'myrole',
                tags: [{ access: 'read-only', tag: 'west' }],
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/samlRoles/:samlRoleId',
    describeRoute({
      description: 'Return a SAML role',
      operationId: 'getOrganizationSamlRole',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: '1284392014819',
                    networks: [{ access: 'full', id: 'N_24329156' }],
                    orgAccess: 'none',
                    role: 'myrole',
                    tags: [{ access: 'read-only', tag: 'west' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return a SAML role',
      tags: ['SAML roles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ organizationId: Type.String(), samlRoleId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/samlRoles/:samlRoleId',
    describeRoute({
      description: 'Update a SAML role',
      operationId: 'updateOrganizationSamlRole',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: '1284392014819',
                    networks: [{ access: 'full', id: 'N_24329156' }],
                    orgAccess: 'none',
                    role: 'myrole',
                    tags: [{ access: 'read-only', tag: 'west' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update a SAML role',
      tags: ['SAML roles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ organizationId: Type.String(), samlRoleId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            networks: Type.Optional(
              Type.Array(
                Type.Object({
                  access: Type.String({
                    description: 'The privilege of the SAML administrator on the network',
                  }),
                  id: Type.String({ description: 'The network ID' }),
                }),
                {
                  description: 'The list of networks that the SAML administrator has privileges on',
                },
              ),
            ),
            orgAccess: Type.Optional(
              Type.String({
                description: 'The privilege of the SAML administrator on the organization',
              }),
            ),
            role: Type.Optional(Type.String({ description: 'The role of the SAML administrator' })),
            tags: Type.Optional(
              Type.Array(
                Type.Object({
                  access: Type.String({
                    description: 'The privilege of the SAML administrator on the tag',
                  }),
                  tag: Type.String({ description: 'The name of the tag' }),
                }),
                { description: 'The list of tags that the SAML administrator has privleges on' },
              ),
            ),
          },
          {
            examples: [
              {
                networks: [{ access: 'full', id: 'N_24329156' }],
                orgAccess: 'none',
                tags: [{ access: 'read-only', tag: 'west' }],
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/security/intrusionSettings',
    describeRoute({
      description: 'Returns all supported intrusion settings for an organization',
      operationId: 'getOrganizationSecurityIntrusionSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    whitelistedRules: [
                      {
                        message: 'SQL sa login failed',
                        ruleId: 'meraki:intrusion/snort/GID/01/SID/688',
                      },
                      {
                        message:
                          'MALWARE-OTHER Trackware myway speedbar runtime detection - switch engines',
                        ruleId: 'meraki:intrusion/snort/GID/01/SID/5805',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Returns all supported intrusion settings for an organization',
      tags: ['Intrusion settings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/security/intrusionSettings',
    describeRoute({
      description: 'Sets supported intrusion settings for an organization',
      operationId: 'updateOrganizationSecurityIntrusionSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    whitelistedRules: [
                      {
                        message: 'SQL sa login failed',
                        ruleId: 'meraki:intrusion/snort/GID/01/SID/688',
                      },
                      {
                        message:
                          'MALWARE-OTHER Trackware myway speedbar runtime detection - switch engines',
                        ruleId: 'meraki:intrusion/snort/GID/01/SID/5805',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Sets supported intrusion settings for an organization',
      tags: ['Intrusion settings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            whitelistedRules: Type.Array(
              Type.Object({
                message: Type.Optional(
                  Type.String({
                    description:
                      'Message is optional and is ignored on a PUT call. It is allowed in order for PUT to be compatible with GET',
                  }),
                ),
                ruleId: Type.String({
                  description:
                    'A rule identifier of the format meraki:intrusion/snort/GID/<gid>/SID/<sid>. gid and sid can be obtained from either https://www.snort.org/rule-docs or as ruleIds from the security events in /organization/[orgId]/securityEvents',
                }),
              }),
              { description: 'Sets a list of specific SNORT signatures to allow' },
            ),
          },
          {
            examples: [
              {
                whitelistedRules: [
                  {
                    message: 'SQL sa login failed',
                    ruleId: 'meraki:intrusion/snort/GID/01/SID/688',
                  },
                  {
                    message:
                      'MALWARE-OTHER Trackware myway speedbar runtime detection - switch engines',
                    ruleId: 'meraki:intrusion/snort/GID/01/SID/5805',
                  },
                ],
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/securityEvents',
    describeRoute({
      description: 'List the security events (intrusion detection only) for an organization',
      operationId: 'getOrganizationSecurityEvents',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      blocked: true,
                      classification: '4',
                      clientMac: 'A1:B2:C3:D4:E5:F6',
                      destIp: '10.20.30.40:80',
                      deviceMac: '00:18:0a:01:02:03',
                      message: 'SERVER-WEBAPP JBoss JMX console access attempt',
                      priority: '2',
                      protocol: 'tcp/ip',
                      ruleId: 'meraki:intrusion/snort/GID/1/SID/26267',
                      sigSource: '',
                      signature: '1:21516:9',
                      srcIp: '1.2.3.4:34195',
                      ts: 1547683314.270398,
                    },
                    {
                      blocked: true,
                      classification: '33',
                      clientMac: 'A1:B2:C3:D4:E5:F6',
                      destIp: '10.20.30.40:80',
                      deviceMac: '00:18:0a:01:02:03',
                      message: 'POLICY-OTHER Adobe ColdFusion admin interface access attempt',
                      priority: '1',
                      protocol: 'tcp/ip',
                      ruleId: 'meraki:intrusion/snort/GID/1/SID/26267',
                      sigSource: '',
                      signature: '1:25975:2',
                      srcIp: '1.2.3.4:56023',
                      ts: 1547683827.723265,
                    },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Object({})))),
            },
          },
          description: 'Successful operation',
          headers: {
            Link: {
              description:
                'A comma-separated list of first, last, prev, and next relative links used for subsequent paginated requests.',
              schema: { type: 'string' },
            },
          },
        },
      },
      summary: 'List the security events (intrusion detection only) for an organization',
      tags: ['Security events'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          t0: Type.Optional(Type.String()),
          t1: Type.Optional(Type.String()),
          timespan: Type.Optional(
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
          perPage: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          startingAfter: Type.Optional(Type.String()),
          endingBefore: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/snmp',
    describeRoute({
      description: 'Return the SNMP settings for an organization',
      operationId: 'getOrganizationSnmp',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    hostname: 'snmp.meraki.com',
                    peerIps: '123.123.123.1',
                    port: 443,
                    v2cEnabled: false,
                    v3AuthMode: 'SHA',
                    v3Enabled: true,
                    v3PrivMode: 'AES128',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return the SNMP settings for an organization',
      tags: ['SNMP settings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/thirdPartyVPNPeers',
    describeRoute({
      description: 'Return the third party VPN peers for an organization',
      operationId: 'getOrganizationThirdPartyVPNPeers',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      ikeVersion: '2',
                      ipsecPolicies: {
                        childAuthAlgo: ['sha1'],
                        childCipherAlgo: ['aes128'],
                        childLifetime: 28800,
                        childPfsGroup: ['disabled'],
                        ikeAuthAlgo: ['sha1'],
                        ikeCipherAlgo: ['tripledes'],
                        ikeDiffieHellmanGroup: ['group2'],
                        ikeLifetime: 28800,
                        ikePrfAlgo: ['prfsha1'],
                      },
                      name: 'My peer 1',
                      networkTags: ['all'],
                      privateSubnets: ['192.168.1.0/24', '192.168.128.0/24'],
                      publicIp: '123.123.123.1',
                      secret: 'asdf1234',
                    },
                    {
                      ikeVersion: '1',
                      ipsecPoliciesPreset: 'default',
                      name: 'My peer 2',
                      networkTags: ['none'],
                      privateSubnets: ['192.168.2.0/24', '192.168.129.0/24'],
                      publicIp: '123.123.123.2',
                      remoteId: 'miles@meraki.com',
                      secret: 'asdf56785678567856785678',
                    },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Object({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return the third party VPN peers for an organization',
      tags: ['Organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/thirdPartyVPNPeers',
    describeRoute({
      description: 'Update the third party VPN peers for an organization',
      operationId: 'updateOrganizationThirdPartyVPNPeers',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      ikeVersion: '2',
                      ipsecPolicies: {
                        childAuthAlgo: ['sha1'],
                        childCipherAlgo: ['aes128'],
                        childLifetime: 28800,
                        childPfsGroup: ['disabled'],
                        ikeAuthAlgo: ['sha1'],
                        ikeCipherAlgo: ['tripledes'],
                        ikeDiffieHellmanGroup: ['group2'],
                        ikeLifetime: 28800,
                        ikePrfAlgo: ['prfsha1'],
                      },
                      name: 'My peer 1',
                      networkTags: ['all'],
                      privateSubnets: ['192.168.1.0/24', '192.168.128.0/24'],
                      publicIp: '123.123.123.1',
                      secret: 'asdf1234',
                    },
                    {
                      ikeVersion: '1',
                      ipsecPoliciesPreset: 'default',
                      name: 'My peer 2',
                      networkTags: ['none'],
                      privateSubnets: ['192.168.2.0/24', '192.168.129.0/24'],
                      publicIp: '123.123.123.2',
                      remoteId: 'miles@meraki.com',
                      secret: 'asdf56785678567856785678',
                    },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Object({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update the third party VPN peers for an organization',
      tags: ['Organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            peers: Type.Array(
              Type.Object({
                ikeVersion: Type.Optional(
                  Type.Union([Type.Literal('1'), Type.Literal('2')], {
                    description:
                      "[optional] The IKE version to be used for the IPsec VPN peer configuration. Defaults to '1' when omitted.",
                    default: '1',
                  }),
                ),
                ipsecPolicies: Type.Optional(
                  Type.Object(
                    {
                      childAuthAlgo: Type.Optional(
                        Type.Array(Type.String(), {
                          description:
                            "This is the authentication algorithms to be used in Phase 2. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
                        }),
                      ),
                      childCipherAlgo: Type.Optional(
                        Type.Array(Type.String(), {
                          description:
                            "This is the cipher algorithms to be used in Phase 2. The value should be an array with one or more of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des', 'null'",
                        }),
                      ),
                      childLifetime: Type.Optional(
                        Type.Integer({ description: 'The lifetime of the Phase 2 SA in seconds.' }),
                      ),
                      childPfsGroup: Type.Optional(
                        Type.Array(Type.String(), {
                          description:
                            "This is the Diffie-Hellman group to be used for Perfect Forward Secrecy in Phase 2. The value should be an array with one of the following values: 'disabled','group14', 'group5', 'group2', 'group1'",
                        }),
                      ),
                      ikeAuthAlgo: Type.Optional(
                        Type.Array(Type.String(), {
                          description:
                            "This is the authentication algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
                        }),
                      ),
                      ikeCipherAlgo: Type.Optional(
                        Type.Array(Type.String(), {
                          description:
                            "This is the cipher algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des'",
                        }),
                      ),
                      ikeDiffieHellmanGroup: Type.Optional(
                        Type.Array(Type.String(), {
                          description:
                            "This is the Diffie-Hellman group to be used in Phase 1. The value should be an array with one of the following algorithms: 'group14', 'group5', 'group2', 'group1'",
                        }),
                      ),
                      ikeLifetime: Type.Optional(
                        Type.Integer({ description: 'The lifetime of the Phase 1 SA in seconds.' }),
                      ),
                      ikePrfAlgo: Type.Optional(
                        Type.Array(
                          Type.Union([
                            Type.Literal('default'),
                            Type.Literal('prfmd5'),
                            Type.Literal('prfsha1'),
                            Type.Literal('prfsha256'),
                          ]),
                          {
                            description:
                              "[optional] This is the pseudo-random function to be used in IKE_SA. The value should be an array with one of the following algorithms: 'prfsha256', 'prfsha1', 'prfmd5', 'default'. The 'default' option can be used to default to the Authentication algorithm.",
                          },
                        ),
                      ),
                    },
                    {
                      description:
                        'Custom IPSec policies for the VPN peer. If not included and a preset has not been chosen, the default preset for IPSec policies will be used.',
                    },
                  ),
                ),
                ipsecPoliciesPreset: Type.Optional(
                  Type.String({
                    description:
                      "One of the following available presets: 'default', 'aws', 'azure'. If this is provided, the 'ipsecPolicies' parameter is ignored.",
                  }),
                ),
                name: Type.String({ description: 'The name of the VPN peer' }),
                networkTags: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      "A list of network tags that will connect with this peer. Use ['all'] for all networks. Use ['none'] for no networks. If not included, the default is ['all'].",
                  }),
                ),
                privateSubnets: Type.Array(Type.String(), {
                  description: 'The list of the private subnets of the VPN peer',
                }),
                publicIp: Type.String({ description: 'The public IP of the VPN peer' }),
                remoteId: Type.Optional(
                  Type.String({
                    description:
                      '[optional] The remote ID is used to identify the connecting VPN peer. This can either be a valid IPv4 Address, FQDN or User FQDN.',
                  }),
                ),
                secret: Type.String({ description: 'The shared secret with the VPN peer' }),
              }),
              { description: 'The list of VPN peers' },
            ),
          },
          {
            examples: [
              {
                peers: [
                  {
                    ikeVersion: '2',
                    ipsecPolicies: {
                      childAuthAlgo: ['sha1'],
                      childCipherAlgo: ['aes128'],
                      childLifetime: 28800,
                      childPfsGroup: ['disabled'],
                      ikeAuthAlgo: ['sha1'],
                      ikeCipherAlgo: ['tripledes'],
                      ikeDiffieHellmanGroup: ['group2'],
                      ikeLifetime: 28800,
                      ikePrfAlgo: ['prfsha1'],
                    },
                    name: 'My peer 1',
                    networkTags: ['all'],
                    privateSubnets: ['192.168.1.0/24', '192.168.128.0/24'],
                    publicIp: '123.123.123.1',
                    secret: 'asdf1234',
                  },
                  {
                    ikeVersion: '1',
                    ipsecPoliciesPreset: 'default',
                    name: 'My peer 2',
                    networkTags: ['none'],
                    privateSubnets: ['192.168.2.0/24', '192.168.129.0/24'],
                    publicIp: '123.123.123.2',
                    remoteId: 'miles@meraki.com',
                    secret: 'asdf56785678567856785678',
                  },
                ],
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/uplinksLossAndLatency',
    describeRoute({
      description:
        'Return the uplink loss and latency for every MX in the organization from at latest 2 minutes ago',
      operationId: 'getOrganizationUplinksLossAndLatency',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      ip: '8.8.8.8',
                      networkId: 'N_12345',
                      serial: 'Q2AB-CDEF-GHIJ',
                      timeSeries: [
                        { latencyMs: 194.9, lossPercent: 5.3, ts: '2019-01-31T18:46:13Z' },
                      ],
                      uplink: 'wan1',
                    },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Object({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary:
        'Return the uplink loss and latency for every MX in the organization from at latest 2 minutes ago',
      tags: ['Organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          t0: Type.Optional(Type.String()),
          t1: Type.Optional(Type.String()),
          timespan: Type.Optional(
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
          uplink: Type.Optional(
            Type.Union([Type.Literal('cellular'), Type.Literal('wan1'), Type.Literal('wan2')]),
          ),
          ip: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/vpnFirewallRules',
    describeRoute({
      description: "Return the firewall rules for an organization's site-to-site VPN",
      operationId: 'getOrganizationVpnFirewallRules',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      comment: 'Allow TCP traffic to subnet with HTTP servers.',
                      destCidr: '192.168.1.0/24',
                      destPort: '443',
                      policy: 'allow',
                      protocol: 'tcp',
                      srcCidr: 'Any',
                      srcPort: 'Any',
                      syslogEnabled: false,
                    },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Object({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: "Return the firewall rules for an organization's site-to-site VPN",
      tags: ['MX VPN firewall'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/vpnFirewallRules',
    describeRoute({
      description: "Update the firewall rules of an organization's site-to-site VPN",
      operationId: 'updateOrganizationVpnFirewallRules',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      comment: 'Allow TCP traffic to subnet with HTTP servers.',
                      destCidr: '192.168.1.0/24',
                      destPort: '443',
                      policy: 'allow',
                      protocol: 'tcp',
                      srcCidr: 'Any',
                      srcPort: 'Any',
                      syslogEnabled: false,
                    },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Object({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: "Update the firewall rules of an organization's site-to-site VPN",
      tags: ['MX VPN firewall'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            rules: Type.Optional(
              Type.Array(
                Type.Object({
                  comment: Type.Optional(
                    Type.String({ description: 'Description of the rule (optional)' }),
                  ),
                  destCidr: Type.String({
                    description:
                      "Comma-separated list of destination IP address(es) (in IP or CIDR notation) or 'any' (FQDN not supported)",
                  }),
                  destPort: Type.Optional(
                    Type.String({
                      description:
                        "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                    }),
                  ),
                  policy: Type.Union([Type.Literal('allow'), Type.Literal('deny')], {
                    description: "'allow' or 'deny' traffic specified by this rule",
                  }),
                  protocol: Type.Union(
                    [
                      Type.Literal('any'),
                      Type.Literal('icmp'),
                      Type.Literal('icmp6'),
                      Type.Literal('tcp'),
                      Type.Literal('udp'),
                    ],
                    {
                      description:
                        "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                    },
                  ),
                  srcCidr: Type.String({
                    description:
                      "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (FQDN not supported)",
                  }),
                  srcPort: Type.Optional(
                    Type.String({
                      description:
                        "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                    }),
                  ),
                  syslogEnabled: Type.Optional(
                    Type.Boolean({
                      description:
                        'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
                    }),
                  ),
                }),
                {
                  description:
                    'An ordered array of the firewall rules (not including the default rule)',
                },
              ),
            ),
            syslogDefaultRule: Type.Optional(
              Type.Boolean({
                description:
                  "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
              }),
            ),
          },
          {
            examples: [
              {
                rules: [
                  {
                    comment: 'Allow TCP traffic to subnet with HTTP servers.',
                    destCidr: '192.168.1.0/24',
                    destPort: '443',
                    policy: 'allow',
                    protocol: 'tcp',
                    srcCidr: 'Any',
                    srcPort: 'Any',
                    syslogEnabled: false,
                  },
                ],
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
