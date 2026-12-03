import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              schema: resolver(z.array(z.object({}))),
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
              schema: resolver(z.object({})),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return an organization',
      tags: ['Organizations'],
    }),
    validator('param', z.object({ organizationId: z.string() })),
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
              schema: resolver(z.array(z.object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return the list of action batches in the organization',
      tags: ['Action batches'],
    }),
    validator('param', z.object({ organizationId: z.string() })),
    validator(
      'query',
      z.object({ status: z.enum(['completed', 'failed', 'pending']).exactOptional() }),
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
              schema: resolver(z.object({})),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Create an action batch',
      tags: ['Action batches'],
    }),
    validator('param', z.object({ organizationId: z.string() })),
    validator(
      'json',
      z
        .object({
          actions: z
            .array(
              z.object({
                body: z
                  .object({})
                  .default({})
                  .meta({ description: 'The body of the action' })
                  .exactOptional(),
                operation: z.string().meta({ description: 'The operation to be used' }),
                resource: z
                  .string()
                  .meta({ description: 'Unique identifier for the resource to be acted on' }),
              }),
            )
            .meta({
              description:
                "A set of changes to make as part of this action (<a href='https://developer.cisco.com/meraki/api/#/rest/guides/action-batches/'>more details</a>)",
            }),
          confirmed: z
            .boolean()
            .meta({
              description:
                'Set to true for immediate execution. Set to false if the action should be previewed before executing. This property cannot be unset once it is true. Defaults to false.',
            })
            .exactOptional(),
          synchronous: z
            .boolean()
            .meta({
              description:
                'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch. Defaults to false.',
            })
            .exactOptional(),
        })
        .meta({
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
        }),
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
              schema: resolver(z.object({})),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update an action batch',
      tags: ['Action batches'],
    }),
    validator('param', z.object({ organizationId: z.string(), actionBatchId: z.string() })),
    validator(
      'json',
      z
        .object({
          confirmed: z
            .boolean()
            .meta({
              description:
                'A boolean representing whether or not the batch has been confirmed. This property cannot be unset once it is true.',
            })
            .exactOptional(),
          synchronous: z
            .boolean()
            .meta({
              description:
                'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch.',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ confirmed: true, synchronous: false }] }),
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
    validator('param', z.object({ organizationId: z.string(), actionBatchId: z.string() })),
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
              schema: resolver(z.array(z.object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the dashboard administrators in this organization',
      tags: ['Admins'],
    }),
    validator('param', z.object({ organizationId: z.string() })),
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
              schema: resolver(z.object({})),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Create a new dashboard administrator',
      tags: ['Admins'],
    }),
    validator('param', z.object({ organizationId: z.string() })),
    validator(
      'json',
      z
        .object({
          authenticationMethod: z
            .enum(['Cisco SecureX Sign-On', 'Email'])
            .meta({
              description:
                "The method of authentication the user will use to sign in to the Meraki dashboard. Can be one of 'Email' or 'Cisco SecureX Sign-On'. The default is Email authentication",
            })
            .exactOptional(),
          email: z
            .string()
            .meta({
              description:
                'The email of the dashboard administrator. This attribute can not be updated.',
            }),
          name: z.string().meta({ description: 'The name of the dashboard administrator' }),
          networks: z
            .array(
              z.object({
                access: z
                  .string()
                  .meta({
                    description: 'The privilege of the dashboard administrator on the network',
                  }),
                id: z.string().meta({ description: 'The network ID' }),
              }),
            )
            .meta({
              description:
                'The list of networks that the dashboard administrator has privileges on',
            })
            .exactOptional(),
          orgAccess: z
            .enum(['enterprise', 'full', 'none', 'read-only'])
            .meta({
              description:
                "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
            }),
          tags: z
            .array(
              z.object({
                access: z
                  .string()
                  .meta({ description: 'The privilege of the dashboard administrator on the tag' }),
                tag: z.string().meta({ description: 'The name of the tag' }),
              }),
            )
            .meta({
              description: 'The list of tags that the dashboard administrator has privileges on',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              email: 'miles@meraki.com',
              name: 'Miles Meraki',
              orgAccess: 'none',
              tags: [{ access: 'read-only', tag: 'west' }],
            },
          ],
        }),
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
              schema: resolver(z.object({})),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update an administrator',
      tags: ['Admins'],
    }),
    validator('param', z.object({ organizationId: z.string(), adminId: z.string() })),
    validator(
      'json',
      z
        .object({
          name: z
            .string()
            .meta({ description: 'The name of the dashboard administrator' })
            .exactOptional(),
          networks: z
            .array(
              z.object({
                access: z
                  .string()
                  .meta({
                    description: 'The privilege of the dashboard administrator on the network',
                  }),
                id: z.string().meta({ description: 'The network ID' }),
              }),
            )
            .meta({
              description:
                'The list of networks that the dashboard administrator has privileges on',
            })
            .exactOptional(),
          orgAccess: z
            .enum(['enterprise', 'full', 'none', 'read-only'])
            .meta({
              description:
                "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
            })
            .exactOptional(),
          tags: z
            .array(
              z.object({
                access: z
                  .string()
                  .meta({ description: 'The privilege of the dashboard administrator on the tag' }),
                tag: z.string().meta({ description: 'The name of the tag' }),
              }),
            )
            .meta({
              description: 'The list of tags that the dashboard administrator has privileges on',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'Miles Meraki',
              orgAccess: 'none',
              tags: [{ access: 'read-only', tag: 'west' }],
            },
          ],
        }),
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
    validator('param', z.object({ organizationId: z.string(), adminId: z.string() })),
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
              schema: resolver(z.array(z.object({}))),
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
    validator('param', z.object({ organizationId: z.string() })),
    validator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        adminId: z.string().exactOptional(),
        path: z.string().exactOptional(),
        method: z.string().exactOptional(),
        responseCode: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sourceIp: z.string().exactOptional(),
      }),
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
              schema: resolver(z.object({})),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return an aggregated overview of API requests data',
      tags: ['API usage'],
    }),
    validator('param', z.object({ organizationId: z.string() })),
    validator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
      }),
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
              schema: resolver(z.object({})),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Claim a list of devices, licenses, and/or orders into an organization',
      tags: ['Organizations'],
    }),
    validator('param', z.object({ organizationId: z.string() })),
    validator(
      'json',
      z
        .object({
          licenses: z
            .array(
              z.object({
                key: z.string().meta({ description: 'The key of the license' }),
                mode: z
                  .enum(['addDevices', 'renew'])
                  .meta({
                    description:
                      "Either 'renew' or 'addDevices'. 'addDevices' will increase the license limit, while 'renew' will extend the amount of time until expiration. Defaults to 'addDevices'. All licenses must be claimed with the same mode, and at most one renewal can be claimed at a time. This parameter is legacy and does not apply to organizations with per-device licensing enabled.",
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'The licenses that should be claimed' })
            .exactOptional(),
          orders: z
            .array(z.string())
            .meta({ description: 'The numbers of the orders that should be claimed' })
            .exactOptional(),
          serials: z
            .array(z.string())
            .meta({ description: 'The serials of the devices that should be claimed' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              licenses: [{ key: 'Z2XXXXXXXXXX', mode: 'addDevices' }],
              orders: ['4CXXXXXXX'],
              serials: ['Q234-ABCD-5678'],
            },
          ],
        }),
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
              schema: resolver(z.object({})),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Create a new organization by cloning the addressed organization',
      tags: ['Organizations'],
    }),
    validator('param', z.object({ organizationId: z.string() })),
    validator(
      'json',
      z
        .object({ name: z.string().meta({ description: 'The name of the new organization' }) })
        .meta({ examples: [{ name: 'My organization' }] }),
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
              schema: resolver(z.array(z.object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the configuration templates for this organization',
      tags: ['Config templates'],
    }),
    validator('param', z.object({ organizationId: z.string() })),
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
    validator('param', z.object({ organizationId: z.string(), configTemplateId: z.string() })),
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
              schema: resolver(z.array(z.object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the switch profiles for your switch template configuration',
      tags: ['Switch profiles'],
    }),
    validator('param', z.object({ organizationId: z.string(), configTemplateId: z.string() })),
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
              schema: resolver(z.array(z.object({}))),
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
    validator('param', z.object({ organizationId: z.string() })),
    validator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        networkId: z.string().exactOptional(),
        adminId: z.string().exactOptional(),
      }),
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
              schema: resolver(z.array(z.object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the status of every Meraki device in the organization',
      tags: ['Organizations'],
    }),
    validator('param', z.object({ organizationId: z.string() })),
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
              schema: resolver(z.array(z.object({}))),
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
    validator('param', z.object({ organizationId: z.string() })),
    validator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        configurationUpdatedAfter: z.string().exactOptional(),
      }),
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
              schema: resolver(z.array(z.object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the monitored media servers for this organization',
      tags: ['Monitored media servers'],
    }),
    validator('param', z.object({ organizationId: z.string() })),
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
              schema: resolver(z.object({})),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Add a media server to be monitored for this organization',
      tags: ['Monitored media servers'],
    }),
    validator('param', z.object({ organizationId: z.string() })),
    validator(
      'json',
      z
        .object({
          address: z
            .string()
            .meta({
              description: 'The IP address (IPv4 only) or hostname of the media server to monitor',
            }),
          name: z.string().meta({ description: 'The name of the VoIP provider' }),
        })
        .meta({ examples: [{ address: '123.123.123.1', name: 'Sample VoIP Provider' }] }),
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
              schema: resolver(z.object({})),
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
      z.object({ organizationId: z.string(), monitoredMediaServerId: z.string() }),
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
              schema: resolver(z.object({})),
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
      z.object({ organizationId: z.string(), monitoredMediaServerId: z.string() }),
    ),
    validator(
      'json',
      z
        .object({
          address: z
            .string()
            .meta({
              description: 'The IP address (IPv4 only) or hostname of the media server to monitor',
            })
            .exactOptional(),
          name: z.string().meta({ description: 'The name of the VoIP provider' }).exactOptional(),
        })
        .meta({ examples: [{ address: '123.123.123.1', name: 'Sample VoIP Provider' }] }),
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
      z.object({ organizationId: z.string(), monitoredMediaServerId: z.string() }),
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
              schema: resolver(z.array(z.object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return the inventory for an organization',
      tags: ['Organizations'],
    }),
    validator('param', z.object({ organizationId: z.string() })),
    validator('query', z.object({ includeLicenseInfo: z.stringbool().exactOptional() })),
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
              schema: resolver(z.object({})),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return an overview of the license state for an organization',
      tags: ['Licenses'],
    }),
    validator('param', z.object({ organizationId: z.string() })),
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
              schema: resolver(z.array(z.object({}))),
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
    validator('param', z.object({ organizationId: z.string() })),
    validator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        deviceSerial: z.string().exactOptional(),
        networkId: z.string().exactOptional(),
        state: z
          .enum(['active', 'expired', 'expiring', 'recentlyQueued', 'unused', 'unusedActive'])
          .exactOptional(),
      }),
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
              schema: resolver(z.object({})),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Assign SM seats to a network',
      tags: ['Licenses'],
    }),
    validator('param', z.object({ organizationId: z.string() })),
    validator(
      'json',
      z
        .object({
          licenseId: z
            .string()
            .meta({ description: 'The ID of the SM license to assign seats from' }),
          networkId: z
            .string()
            .meta({ description: 'The ID of the SM network to assign the seats to' }),
          seatCount: z
            .int()
            .meta({
              description:
                'The number of seats to assign to the SM network. Must be less than or equal to the total number of seats of the license',
            }),
        })
        .meta({ examples: [{ licenseId: '1234', networkId: 'N_24329156', seatCount: 20 }] }),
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
              schema: resolver(z.object({})),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Move SM seats to another organization',
      tags: ['Licenses'],
    }),
    validator('param', z.object({ organizationId: z.string() })),
    validator(
      'json',
      z
        .object({
          destOrganizationId: z
            .string()
            .meta({ description: 'The ID of the organization to move the SM seats to' }),
          licenseId: z
            .string()
            .meta({ description: 'The ID of the SM license to move the seats from' }),
          seatCount: z
            .int()
            .meta({
              description:
                'The number of seats to move to the new organization. Must be less than or equal to the total number of seats of the license',
            }),
        })
        .meta({ examples: [{ destOrganizationId: '2930418', licenseId: '1234', seatCount: 20 }] }),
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
              schema: resolver(z.object({})),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Renew SM seats of a license',
      tags: ['Licenses'],
    }),
    validator('param', z.object({ organizationId: z.string() })),
    validator(
      'json',
      z
        .object({
          licenseIdToRenew: z
            .string()
            .meta({
              description:
                'The ID of the SM license to renew. This license must already be assigned to an SM network',
            }),
          unusedLicenseId: z
            .string()
            .meta({
              description:
                "The SM license to use to renew the seats on 'licenseIdToRenew'. This license must have at least as many seats available as there are seats on 'licenseIdToRenew'",
            }),
        })
        .meta({ examples: [{ licenseIdToRenew: '123', unusedLicenseId: '1234' }] }),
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
              schema: resolver(z.object({})),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Display a license',
      tags: ['Licenses'],
    }),
    validator('param', z.object({ organizationId: z.string(), licenseId: z.string() })),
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
              schema: resolver(z.array(z.object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the networks in an organization',
      tags: ['Networks'],
    }),
    validator('param', z.object({ organizationId: z.string() })),
    validator('query', z.object({ configTemplateId: z.string().exactOptional() })),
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
              schema: resolver(z.object({})),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Create a network',
      tags: ['Networks'],
    }),
    validator('param', z.object({ organizationId: z.string() })),
    validator(
      'json',
      z
        .object({
          copyFromNetworkId: z
            .string()
            .meta({
              description:
                "The ID of the network to copy configuration from. Other provided parameters will override the copied configuration, except type which must match this network's type exactly.",
            })
            .exactOptional(),
          disableMyMerakiCom: z
            .boolean()
            .meta({
              description:
                "Disables the local device status pages (<a target='_blank' href='http://my.meraki.com/'>my.meraki.com, </a><a target='_blank' href='http://ap.meraki.com/'>ap.meraki.com, </a><a target='_blank' href='http://switch.meraki.com/'>switch.meraki.com, </a><a target='_blank' href='http://wired.meraki.com/'>wired.meraki.com</a>). Optional (defaults to false)",
            })
            .exactOptional(),
          disableRemoteStatusPage: z
            .boolean()
            .meta({
              description:
                "Disables access to the device status page (<a target='_blank'>http://[device's LAN IP])</a>. Optional. Can only be set if disableMyMerakiCom is set to false",
            })
            .exactOptional(),
          name: z.string().meta({ description: 'The name of the new network' }),
          tags: z
            .string()
            .meta({ description: 'A space-separated list of tags to be applied to the network' })
            .exactOptional(),
          timeZone: z
            .string()
            .meta({
              description:
                "The timezone of the network. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article.</a>",
            })
            .exactOptional(),
          type: z
            .string()
            .meta({
              description:
                'The type of the new network. Valid types are wireless, appliance, switch, systemsManager, camera, cellularGateway, environmental, or a space-separated list of those for a combined network.',
            }),
        })
        .meta({
          examples: [
            {
              disableMyMerakiCom: false,
              name: 'Main Office',
              tags: ' tag1 tag2 ',
              timeZone: 'America/Los_Angeles',
              type: 'appliance switch camera',
            },
          ],
        }),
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
              schema: resolver(z.object({})),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Combine multiple networks into a single network',
      tags: ['Networks'],
    }),
    validator('param', z.object({ organizationId: z.string() })),
    validator(
      'json',
      z
        .object({
          enrollmentString: z
            .string()
            .meta({
              description:
                "A unique identifier which can be used for device enrollment or easy access through the Meraki SM Registration page or the Self Service Portal. Please note that changing this field may cause existing bookmarks to break. All networks that are part of this combined network will have their enrollment string appended by '-network_type'. If left empty, all exisitng enrollment strings will be deleted.",
            })
            .exactOptional(),
          name: z.string().meta({ description: 'The name of the combined network' }),
          networkIds: z
            .array(z.string())
            .meta({
              description:
                'A list of the network IDs that will be combined. If an ID of a combined network is included in this list, the other networks in the list will be grouped into that network',
            }),
        })
        .meta({ examples: [{ name: 'Long Island Office', networkIds: ['N_1234', 'N_5678'] }] }),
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
              schema: resolver(z.object({})),
            },
          },
          description: 'Successful operation',
        },
      },
      summary:
        "Return the OpenAPI 2.0 Specification of the organization's API documentation in JSON",
      tags: ['OpenAPI Spec'],
    }),
    validator('param', z.object({ organizationId: z.string() })),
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
              schema: resolver(z.array(z.object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the SAML roles for this organization',
      tags: ['SAML roles'],
    }),
    validator('param', z.object({ organizationId: z.string() })),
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
              schema: resolver(z.object({})),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Create a SAML role',
      tags: ['SAML roles'],
    }),
    validator('param', z.object({ organizationId: z.string() })),
    validator(
      'json',
      z
        .object({
          networks: z
            .array(
              z.object({
                access: z
                  .string()
                  .meta({ description: 'The privilege of the SAML administrator on the network' }),
                id: z.string().meta({ description: 'The network ID' }),
              }),
            )
            .meta({
              description: 'The list of networks that the SAML administrator has privileges on',
            })
            .exactOptional(),
          orgAccess: z
            .string()
            .meta({ description: 'The privilege of the SAML administrator on the organization' }),
          role: z.string().meta({ description: 'The role of the SAML administrator' }),
          tags: z
            .array(
              z.object({
                access: z
                  .string()
                  .meta({ description: 'The privilege of the SAML administrator on the tag' }),
                tag: z.string().meta({ description: 'The name of the tag' }),
              }),
            )
            .meta({ description: 'The list of tags that the SAML administrator has privleges on' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              networks: [{ access: 'full', id: 'N_24329156' }],
              orgAccess: 'none',
              role: 'myrole',
              tags: [{ access: 'read-only', tag: 'west' }],
            },
          ],
        }),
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
              schema: resolver(z.object({})),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return a SAML role',
      tags: ['SAML roles'],
    }),
    validator('param', z.object({ organizationId: z.string(), samlRoleId: z.string() })),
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
              schema: resolver(z.object({})),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update a SAML role',
      tags: ['SAML roles'],
    }),
    validator('param', z.object({ organizationId: z.string(), samlRoleId: z.string() })),
    validator(
      'json',
      z
        .object({
          networks: z
            .array(
              z.object({
                access: z
                  .string()
                  .meta({ description: 'The privilege of the SAML administrator on the network' }),
                id: z.string().meta({ description: 'The network ID' }),
              }),
            )
            .meta({
              description: 'The list of networks that the SAML administrator has privileges on',
            })
            .exactOptional(),
          orgAccess: z
            .string()
            .meta({ description: 'The privilege of the SAML administrator on the organization' })
            .exactOptional(),
          role: z
            .string()
            .meta({ description: 'The role of the SAML administrator' })
            .exactOptional(),
          tags: z
            .array(
              z.object({
                access: z
                  .string()
                  .meta({ description: 'The privilege of the SAML administrator on the tag' }),
                tag: z.string().meta({ description: 'The name of the tag' }),
              }),
            )
            .meta({ description: 'The list of tags that the SAML administrator has privleges on' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              networks: [{ access: 'full', id: 'N_24329156' }],
              orgAccess: 'none',
              tags: [{ access: 'read-only', tag: 'west' }],
            },
          ],
        }),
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
              schema: resolver(z.object({})),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Returns all supported intrusion settings for an organization',
      tags: ['Intrusion settings'],
    }),
    validator('param', z.object({ organizationId: z.string() })),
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
              schema: resolver(z.object({})),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Sets supported intrusion settings for an organization',
      tags: ['Intrusion settings'],
    }),
    validator('param', z.object({ organizationId: z.string() })),
    validator(
      'json',
      z
        .object({
          whitelistedRules: z
            .array(
              z.object({
                message: z
                  .string()
                  .meta({
                    description:
                      'Message is optional and is ignored on a PUT call. It is allowed in order for PUT to be compatible with GET',
                  })
                  .exactOptional(),
                ruleId: z
                  .string()
                  .meta({
                    description:
                      'A rule identifier of the format meraki:intrusion/snort/GID/<gid>/SID/<sid>. gid and sid can be obtained from either https://www.snort.org/rule-docs or as ruleIds from the security events in /organization/[orgId]/securityEvents',
                  }),
              }),
            )
            .meta({ description: 'Sets a list of specific SNORT signatures to allow' }),
        })
        .meta({
          examples: [
            {
              whitelistedRules: [
                { message: 'SQL sa login failed', ruleId: 'meraki:intrusion/snort/GID/01/SID/688' },
                {
                  message:
                    'MALWARE-OTHER Trackware myway speedbar runtime detection - switch engines',
                  ruleId: 'meraki:intrusion/snort/GID/01/SID/5805',
                },
              ],
            },
          ],
        }),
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
              schema: resolver(z.array(z.object({}))),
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
    validator('param', z.object({ organizationId: z.string() })),
    validator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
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
              schema: resolver(z.object({})),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return the SNMP settings for an organization',
      tags: ['SNMP settings'],
    }),
    validator('param', z.object({ organizationId: z.string() })),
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
              schema: resolver(z.array(z.object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return the third party VPN peers for an organization',
      tags: ['Organizations'],
    }),
    validator('param', z.object({ organizationId: z.string() })),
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
              schema: resolver(z.array(z.object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update the third party VPN peers for an organization',
      tags: ['Organizations'],
    }),
    validator('param', z.object({ organizationId: z.string() })),
    validator(
      'json',
      z
        .object({
          peers: z
            .array(
              z.object({
                ikeVersion: z
                  .enum(['1', '2'])
                  .default('1')
                  .meta({
                    description:
                      "[optional] The IKE version to be used for the IPsec VPN peer configuration. Defaults to '1' when omitted.",
                  })
                  .exactOptional(),
                ipsecPolicies: z
                  .object({
                    childAuthAlgo: z
                      .array(z.string())
                      .meta({
                        description:
                          "This is the authentication algorithms to be used in Phase 2. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
                      })
                      .exactOptional(),
                    childCipherAlgo: z
                      .array(z.string())
                      .meta({
                        description:
                          "This is the cipher algorithms to be used in Phase 2. The value should be an array with one or more of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des', 'null'",
                      })
                      .exactOptional(),
                    childLifetime: z
                      .int()
                      .meta({ description: 'The lifetime of the Phase 2 SA in seconds.' })
                      .exactOptional(),
                    childPfsGroup: z
                      .array(z.string())
                      .meta({
                        description:
                          "This is the Diffie-Hellman group to be used for Perfect Forward Secrecy in Phase 2. The value should be an array with one of the following values: 'disabled','group14', 'group5', 'group2', 'group1'",
                      })
                      .exactOptional(),
                    ikeAuthAlgo: z
                      .array(z.string())
                      .meta({
                        description:
                          "This is the authentication algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
                      })
                      .exactOptional(),
                    ikeCipherAlgo: z
                      .array(z.string())
                      .meta({
                        description:
                          "This is the cipher algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des'",
                      })
                      .exactOptional(),
                    ikeDiffieHellmanGroup: z
                      .array(z.string())
                      .meta({
                        description:
                          "This is the Diffie-Hellman group to be used in Phase 1. The value should be an array with one of the following algorithms: 'group14', 'group5', 'group2', 'group1'",
                      })
                      .exactOptional(),
                    ikeLifetime: z
                      .int()
                      .meta({ description: 'The lifetime of the Phase 1 SA in seconds.' })
                      .exactOptional(),
                    ikePrfAlgo: z
                      .array(z.enum(['default', 'prfmd5', 'prfsha1', 'prfsha256']))
                      .meta({
                        description:
                          "[optional] This is the pseudo-random function to be used in IKE_SA. The value should be an array with one of the following algorithms: 'prfsha256', 'prfsha1', 'prfmd5', 'default'. The 'default' option can be used to default to the Authentication algorithm.",
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Custom IPSec policies for the VPN peer. If not included and a preset has not been chosen, the default preset for IPSec policies will be used.',
                  })
                  .exactOptional(),
                ipsecPoliciesPreset: z
                  .string()
                  .meta({
                    description:
                      "One of the following available presets: 'default', 'aws', 'azure'. If this is provided, the 'ipsecPolicies' parameter is ignored.",
                  })
                  .exactOptional(),
                name: z.string().meta({ description: 'The name of the VPN peer' }),
                networkTags: z
                  .array(z.string())
                  .meta({
                    description:
                      "A list of network tags that will connect with this peer. Use ['all'] for all networks. Use ['none'] for no networks. If not included, the default is ['all'].",
                  })
                  .exactOptional(),
                privateSubnets: z
                  .array(z.string())
                  .meta({ description: 'The list of the private subnets of the VPN peer' }),
                publicIp: z.string().meta({ description: 'The public IP of the VPN peer' }),
                remoteId: z
                  .string()
                  .meta({
                    description:
                      '[optional] The remote ID is used to identify the connecting VPN peer. This can either be a valid IPv4 Address, FQDN or User FQDN.',
                  })
                  .exactOptional(),
                secret: z.string().meta({ description: 'The shared secret with the VPN peer' }),
              }),
            )
            .meta({ description: 'The list of VPN peers' }),
        })
        .meta({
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
        }),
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
              schema: resolver(z.array(z.object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary:
        'Return the uplink loss and latency for every MX in the organization from at latest 2 minutes ago',
      tags: ['Organizations'],
    }),
    validator('param', z.object({ organizationId: z.string() })),
    validator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        uplink: z.enum(['cellular', 'wan1', 'wan2']).exactOptional(),
        ip: z.string().exactOptional(),
      }),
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
              schema: resolver(z.array(z.object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: "Return the firewall rules for an organization's site-to-site VPN",
      tags: ['MX VPN firewall'],
    }),
    validator('param', z.object({ organizationId: z.string() })),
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
              schema: resolver(z.array(z.object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: "Update the firewall rules of an organization's site-to-site VPN",
      tags: ['MX VPN firewall'],
    }),
    validator('param', z.object({ organizationId: z.string() })),
    validator(
      'json',
      z
        .object({
          rules: z
            .array(
              z.object({
                comment: z
                  .string()
                  .meta({ description: 'Description of the rule (optional)' })
                  .exactOptional(),
                destCidr: z
                  .string()
                  .meta({
                    description:
                      "Comma-separated list of destination IP address(es) (in IP or CIDR notation) or 'any' (FQDN not supported)",
                  }),
                destPort: z
                  .string()
                  .meta({
                    description:
                      "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                  })
                  .exactOptional(),
                policy: z
                  .enum(['allow', 'deny'])
                  .meta({ description: "'allow' or 'deny' traffic specified by this rule" }),
                protocol: z
                  .enum(['any', 'icmp', 'icmp6', 'tcp', 'udp'])
                  .meta({
                    description:
                      "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                  }),
                srcCidr: z
                  .string()
                  .meta({
                    description:
                      "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (FQDN not supported)",
                  }),
                srcPort: z
                  .string()
                  .meta({
                    description:
                      "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                  })
                  .exactOptional(),
                syslogEnabled: z
                  .boolean()
                  .meta({
                    description:
                      'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'An ordered array of the firewall rules (not including the default rule)',
            })
            .exactOptional(),
          syslogDefaultRule: z
            .boolean()
            .meta({
              description:
                "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
            })
            .exactOptional(),
        })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
