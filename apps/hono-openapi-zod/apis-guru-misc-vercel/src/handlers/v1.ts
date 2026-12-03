import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const v1Handler = new Hono()
  .get(
    '/v1/deployments/:deploymentId/checks',
    describeRoute({
      description: 'List all of the checks created for a deployment.',
      operationId: 'getAllChecks',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  checks: z.array(
                    z.object({
                      completedAt: z.number().exactOptional(),
                      conclusion: z
                        .enum(['canceled', 'failed', 'neutral', 'succeeded', 'skipped', 'stale'])
                        .exactOptional(),
                      createdAt: z.number(),
                      detailsUrl: z.string().exactOptional(),
                      id: z.string(),
                      integrationId: z.string(),
                      name: z.string(),
                      output: z
                        .object({
                          metrics: z
                            .object({
                              CLS: z.object({
                                previousValue: z.number().exactOptional(),
                                source: z.literal('web-vitals'),
                                value: z.number().nullable(),
                              }),
                              FCP: z.object({
                                previousValue: z.number().exactOptional(),
                                source: z.literal('web-vitals'),
                                value: z.number().nullable(),
                              }),
                              LCP: z.object({
                                previousValue: z.number().exactOptional(),
                                source: z.literal('web-vitals'),
                                value: z.number().nullable(),
                              }),
                              TBT: z.object({
                                previousValue: z.number().exactOptional(),
                                source: z.literal('web-vitals'),
                                value: z.number().nullable(),
                              }),
                              virtualExperienceScore: z
                                .object({
                                  previousValue: z.number().exactOptional(),
                                  source: z.literal('web-vitals'),
                                  value: z.number().nullable(),
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      path: z.string().exactOptional(),
                      rerequestable: z.boolean(),
                      startedAt: z.number().exactOptional(),
                      status: z.enum(['registered', 'running', 'completed']),
                      updatedAt: z.number(),
                    }),
                  ),
                }),
              ),
            },
          },
          description: '',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: 'The deployment was not found' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Retrieve a list of all checks',
      tags: ['checks'],
    }),
    validator(
      'param',
      z.object({
        deploymentId: z
          .string()
          .meta({
            description: 'The deployment to get all checks for',
            examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
          }),
      }),
    ),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/deployments/:deploymentId/checks',
    describeRoute({
      description:
        'Creates a new check. This endpoint must be called with an OAuth2 or it will produce a 400 error.',
      operationId: 'createCheck',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    blocking: z.boolean(),
                    completedAt: z.number().exactOptional(),
                    conclusion: z
                      .enum(['canceled', 'failed', 'neutral', 'succeeded', 'skipped', 'stale'])
                      .exactOptional(),
                    createdAt: z.number(),
                    deploymentId: z.string(),
                    detailsUrl: z.string().exactOptional(),
                    externalId: z.string().exactOptional(),
                    id: z.string(),
                    integrationId: z.string(),
                    name: z.string(),
                    output: z
                      .object({
                        metrics: z
                          .object({
                            CLS: z.object({
                              previousValue: z.number().exactOptional(),
                              source: z.literal('web-vitals'),
                              value: z.number().nullable(),
                            }),
                            FCP: z.object({
                              previousValue: z.number().exactOptional(),
                              source: z.literal('web-vitals'),
                              value: z.number().nullable(),
                            }),
                            LCP: z.object({
                              previousValue: z.number().exactOptional(),
                              source: z.literal('web-vitals'),
                              value: z.number().nullable(),
                            }),
                            TBT: z.object({
                              previousValue: z.number().exactOptional(),
                              source: z.literal('web-vitals'),
                              value: z.number().nullable(),
                            }),
                            virtualExperienceScore: z
                              .object({
                                previousValue: z.number().exactOptional(),
                                source: z.literal('web-vitals'),
                                value: z.number().nullable(),
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    path: z.string().exactOptional(),
                    rerequestable: z.boolean().exactOptional(),
                    startedAt: z.number().exactOptional(),
                    status: z.enum(['registered', 'running', 'completed']),
                    updatedAt: z.number(),
                  })
                  .meta({
                    description: 'From T, pick a set of properties whose keys are in the union K',
                  }),
              ),
            },
          },
          description: '',
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.\nCannot create check for finished deployment\nThe provided token is not from an OAuth2 Client',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: 'The deployment was not found' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Creates a new Check',
      tags: ['checks'],
    }),
    validator(
      'param',
      z.object({
        deploymentId: z
          .string()
          .meta({
            description: 'The deployment to create the check for.',
            examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
          }),
      }),
    ),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    validator(
      'json',
      z.object({
        blocking: z
          .boolean()
          .meta({
            description: 'Whether the check should block a deployment from succeeding',
            examples: [true],
          }),
        detailsUrl: z
          .string()
          .meta({
            description: 'URL to display for further details',
            examples: ['http://example.com'],
          })
          .exactOptional(),
        externalId: z
          .string()
          .meta({
            description: 'An identifier that can be used as an external reference',
            examples: ['1234abc'],
          })
          .exactOptional(),
        name: z
          .string()
          .max(100)
          .meta({
            description: 'The name of the check being created',
            examples: ['Performance Check'],
          }),
        path: z
          .string()
          .max(255)
          .meta({ description: 'Path of the page that is being checked', examples: ['/'] })
          .exactOptional(),
        rerequestable: z
          .boolean()
          .meta({
            description:
              'Whether a user should be able to request for the check to be rerun if it fails',
            examples: [true],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/deployments/:deploymentId/checks/:checkId',
    describeRoute({
      description: 'Return a detailed response for a single check.',
      operationId: 'getCheck',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    createdAt: z.number().nullable().exactOptional(),
                    creator: z.string(),
                    domain: z.string(),
                    id: z.string(),
                    name: z.string(),
                    recordType: z.enum([
                      'A',
                      'AAAA',
                      'ALIAS',
                      'CAA',
                      'CNAME',
                      'MX',
                      'SRV',
                      'TXT',
                      'NS',
                    ]),
                    ttl: z.number().exactOptional(),
                    type: z.enum(['record', 'record-sys']),
                    value: z.string(),
                  })
                  .meta({
                    description: 'From T, pick a set of properties whose keys are in the union K',
                  }),
              ),
            },
          },
          description: '',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': {
          description:
            'You do not have permission to access this resource.\nThe provided token is not from an OAuth2 Client that created the Check',
        },
        '404': { description: 'Check was not found\nThe deployment was not found' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Get a single check',
      tags: ['checks'],
    }),
    validator(
      'param',
      z.object({
        deploymentId: z
          .string()
          .meta({
            description: 'The deployment to get the check for.',
            examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
          }),
        checkId: z
          .string()
          .meta({
            description: 'The check to fetch',
            examples: ['check_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
          }),
      }),
    ),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/deployments/:deploymentId/checks/:checkId',
    describeRoute({
      description:
        'Update an existing check. This endpoint must be called with an OAuth2 or it will produce a 400 error.',
      operationId: 'updateCheck',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    blocking: z.boolean(),
                    completedAt: z.number().exactOptional(),
                    conclusion: z
                      .enum(['canceled', 'failed', 'neutral', 'succeeded', 'skipped', 'stale'])
                      .exactOptional(),
                    createdAt: z.number(),
                    deploymentId: z.string(),
                    detailsUrl: z.string().exactOptional(),
                    externalId: z.string().exactOptional(),
                    id: z.string(),
                    integrationId: z.string(),
                    name: z.string(),
                    output: z
                      .object({
                        metrics: z
                          .object({
                            CLS: z.object({
                              previousValue: z.number().exactOptional(),
                              source: z.literal('web-vitals'),
                              value: z.number().nullable(),
                            }),
                            FCP: z.object({
                              previousValue: z.number().exactOptional(),
                              source: z.literal('web-vitals'),
                              value: z.number().nullable(),
                            }),
                            LCP: z.object({
                              previousValue: z.number().exactOptional(),
                              source: z.literal('web-vitals'),
                              value: z.number().nullable(),
                            }),
                            TBT: z.object({
                              previousValue: z.number().exactOptional(),
                              source: z.literal('web-vitals'),
                              value: z.number().nullable(),
                            }),
                            virtualExperienceScore: z
                              .object({
                                previousValue: z.number().exactOptional(),
                                source: z.literal('web-vitals'),
                                value: z.number().nullable(),
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    path: z.string().exactOptional(),
                    rerequestable: z.boolean().exactOptional(),
                    startedAt: z.number().exactOptional(),
                    status: z.enum(['registered', 'running', 'completed']),
                    updatedAt: z.number(),
                  })
                  .meta({
                    description: 'From T, pick a set of properties whose keys are in the union K',
                  }),
              ),
            },
          },
          description: '',
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.\nThe provided token is not from an OAuth2 Client',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: 'Check was not found\nThe deployment was not found' },
        '413': { description: 'The output provided is too large' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Update a check',
      tags: ['checks'],
    }),
    validator(
      'param',
      z.object({
        deploymentId: z
          .string()
          .meta({
            description: 'The deployment to update the check for.',
            examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
          }),
        checkId: z
          .string()
          .meta({
            description: 'The check being updated',
            examples: ['check_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
          }),
      }),
    ),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    validator(
      'json',
      z.object({
        conclusion: z
          .enum(['canceled', 'failed', 'neutral', 'succeeded', 'skipped'])
          .meta({ description: 'The result of the check being run' })
          .exactOptional(),
        detailsUrl: z
          .string()
          .meta({
            description: 'A URL a user may visit to see more information about the check',
            examples: ['https://example.com/check/run/1234abc'],
          })
          .exactOptional(),
        externalId: z
          .string()
          .meta({
            description: 'An identifier that can be used as an external reference',
            examples: ['1234abc'],
          })
          .exactOptional(),
        name: z
          .string()
          .max(100)
          .meta({
            description: 'The name of the check being created',
            examples: ['Performance Check'],
          })
          .exactOptional(),
        output: z
          .object({
            metrics: z
              .strictObject({
                CLS: z.object({
                  previousValue: z
                    .number()
                    .meta({
                      description: 'Previous Cumulative Layout Shift value to display a delta',
                      examples: [2],
                    })
                    .exactOptional(),
                  source: z.literal('web-vitals'),
                  value: z
                    .number()
                    .nullable()
                    .meta({ description: 'Cumulative Layout Shift value', examples: [4] }),
                }),
                FCP: z.object({
                  previousValue: z
                    .number()
                    .meta({
                      description: 'Previous First Contentful Paint value to display a delta',
                      examples: [900],
                    })
                    .exactOptional(),
                  source: z.literal('web-vitals'),
                  value: z
                    .number()
                    .nullable()
                    .meta({ description: 'First Contentful Paint value', examples: [1200] }),
                }),
                LCP: z.object({
                  previousValue: z
                    .number()
                    .meta({
                      description: 'Previous Largest Contentful Paint value to display a delta',
                      examples: [1000],
                    })
                    .exactOptional(),
                  source: z.literal('web-vitals'),
                  value: z
                    .number()
                    .nullable()
                    .meta({ description: 'Largest Contentful Paint value', examples: [1200] }),
                }),
                TBT: z.object({
                  previousValue: z
                    .number()
                    .meta({
                      description: 'Previous Total Blocking Time value to display a delta',
                      examples: [3500],
                    })
                    .exactOptional(),
                  source: z.literal('web-vitals'),
                  value: z
                    .number()
                    .nullable()
                    .meta({ description: 'Total Blocking Time value', examples: [3000] }),
                }),
                virtualExperienceScore: z
                  .object({
                    previousValue: z
                      .int()
                      .min(0)
                      .max(100)
                      .meta({
                        description:
                          'A previous Virtual Experience Score value to display a delta, between 0 and 100',
                        examples: [35],
                      })
                      .exactOptional(),
                    source: z.literal('web-vitals'),
                    value: z
                      .int()
                      .min(0)
                      .max(100)
                      .nullable()
                      .meta({
                        description:
                          'The calculated Virtual Experience Score value, between 0 and 100',
                        examples: [30],
                      }),
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Metrics about the page' })
              .exactOptional(),
          })
          .meta({ description: 'The results of the check Run' })
          .exactOptional(),
        path: z
          .string()
          .max(255)
          .meta({ description: 'Path of the page that is being checked', examples: ['/'] })
          .exactOptional(),
        status: z
          .enum(['running', 'completed'])
          .meta({ description: 'The current status of the check' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/deployments/:deploymentId/checks/:checkId/rerequest',
    describeRoute({
      description: 'Rerequest a selected check that has failed.',
      operationId: 'rerequestCheck',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.object({})) } },
          description: '',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: 'The deployment was not found\nCheck was not found' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Rerequest a check',
      tags: ['checks'],
    }),
    validator(
      'param',
      z.object({
        deploymentId: z
          .string()
          .meta({
            description: 'The deployment to rerun the check for.',
            examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
          }),
        checkId: z
          .string()
          .meta({
            description: 'The check to rerun',
            examples: ['check_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
          }),
      }),
    ),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/domains/records/:recordId',
    describeRoute({
      description: 'Updates an existing DNS record for a domain name.',
      operationId: 'updateRecord',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    createdAt: z.number().nullable().exactOptional(),
                    creator: z.string(),
                    domain: z.string(),
                    id: z.string(),
                    name: z.string(),
                    recordType: z.enum([
                      'A',
                      'AAAA',
                      'ALIAS',
                      'CAA',
                      'CNAME',
                      'MX',
                      'SRV',
                      'TXT',
                      'NS',
                    ]),
                    ttl: z.number().exactOptional(),
                    type: z.enum(['record', 'record-sys']),
                    value: z.string(),
                  })
                  .meta({
                    description: 'From T, pick a set of properties whose keys are in the union K',
                  }),
              ),
            },
          },
          description: '',
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '401': { description: '' },
        '402': {
          description:
            'The account was soft-blocked for an unhandled reason.\nThe account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '409': { description: '' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Update an existing DNS record',
      tags: ['dns'],
    }),
    validator(
      'param',
      z.object({
        recordId: z
          .string()
          .meta({
            description: 'The id of the DNS record',
            examples: ['rec_2qn7pzrx89yxy34vezpd31y9'],
          }),
      }),
    ),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    validator(
      'json',
      z.strictObject({
        mxPriority: z
          .int()
          .nullable()
          .meta({ description: 'The MX priority value of the DNS record' })
          .exactOptional(),
        name: z
          .string()
          .nullable()
          .meta({ description: 'The name of the DNS record', examples: ['example-1'] })
          .exactOptional(),
        srv: z
          .strictObject({
            port: z.int().nullable().meta({ description: '' }),
            priority: z.int().nullable().meta({ description: '' }),
            target: z
              .string()
              .max(255)
              .nullable()
              .meta({ description: '', examples: ['example2.com.'] }),
            weight: z.int().nullable().meta({ description: '' }),
          })
          .nullable()
          .exactOptional(),
        ttl: z
          .int()
          .min(60)
          .max(2147483647)
          .nullable()
          .meta({ description: 'The Time to live (TTL) value of the DNS record', examples: ['60'] })
          .exactOptional(),
        type: z
          .enum(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS'])
          .nullable()
          .meta({ description: 'The type of the DNS record', examples: ['A'] })
          .exactOptional(),
        value: z
          .string()
          .nullable()
          .meta({ description: 'The value of the DNS record', examples: ['google.com'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/integrations/configuration/:id',
    describeRoute({
      description:
        'Allows to retrieve a the configuration with the provided id in case it exists. The authenticated user or team must be the owner of the config in order to access it.',
      operationId: 'getConfiguration',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z
                    .object({
                      completedAt: z
                        .number()
                        .meta({
                          description:
                            'A timestamp that tells you when the configuration was installed successfully',
                          examples: [1558531915505],
                        })
                        .exactOptional(),
                      createdAt: z
                        .number()
                        .meta({
                          description:
                            'A timestamp that tells you when the configuration was created',
                          examples: [1558531915505],
                        }),
                      deletedAt: z
                        .number()
                        .nullable()
                        .meta({
                          description:
                            'A timestamp that tells you when the configuration was updated.',
                          examples: [1558531915505],
                        })
                        .exactOptional(),
                      disabledAt: z
                        .number()
                        .meta({
                          description:
                            "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
                          examples: [1558531915505],
                        })
                        .exactOptional(),
                      id: z
                        .string()
                        .meta({
                          description: 'The unique identifier of the configuration',
                          examples: ['icfg_3bwCLgxL8qt5kjRLcv2Dit7F'],
                        }),
                      integrationId: z
                        .string()
                        .meta({
                          description:
                            'The unique identifier of the app the configuration was created for',
                          examples: ['oac_xzpVzcUOgcB1nrVlirtKhbWV'],
                        }),
                      oauthConfiguration: z
                        .boolean()
                        .meta({
                          description:
                            'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
                          examples: [false],
                        })
                        .exactOptional(),
                      ownerId: z
                        .string()
                        .meta({
                          description: 'The user or team ID that owns the configuration',
                          examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
                        }),
                      projects: z
                        .array(z.string())
                        .meta({
                          description:
                            'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
                          examples: [['prj_xQxbutw1HpL6HLYPAzt5h75m8NjO']],
                        })
                        .exactOptional(),
                      removedLogDrainsAt: z.number().exactOptional(),
                      removedProjectEnvsAt: z.number().exactOptional(),
                      removedTokensAt: z.number().exactOptional(),
                      removedWebhooksAt: z.number().exactOptional(),
                      scopes: z
                        .array(z.string())
                        .meta({
                          description:
                            'The resources that are allowed to be accessed by the configuration.',
                          examples: [['read:project', 'read-write:log-drain']],
                        }),
                      scopesQueue: z
                        .array(
                          z.object({
                            confirmedAt: z.number().exactOptional(),
                            note: z.string(),
                            requestedAt: z.number(),
                            scopes: z.object({
                              added: z.array(
                                z.enum([
                                  'read:integration-configuration',
                                  'read-write:integration-configuration',
                                  'read:deployment',
                                  'read-write:deployment',
                                  'read-write:deployment-check',
                                  'read:project',
                                  'read-write:project',
                                  'read-write:project-env-vars',
                                  'read-write:global-project-env-vars',
                                  'read:team',
                                  'read:user',
                                  'read-write:log-drain',
                                  'read:domain',
                                  'read-write:domain',
                                  'read-write:edge-config',
                                  'read-write:otel-endpoint',
                                  'read:monitoring',
                                ]),
                              ),
                              upgraded: z.array(
                                z.enum([
                                  'read:integration-configuration',
                                  'read-write:integration-configuration',
                                  'read:deployment',
                                  'read-write:deployment',
                                  'read-write:deployment-check',
                                  'read:project',
                                  'read-write:project',
                                  'read-write:project-env-vars',
                                  'read-write:global-project-env-vars',
                                  'read:team',
                                  'read:user',
                                  'read-write:log-drain',
                                  'read:domain',
                                  'read-write:domain',
                                  'read-write:edge-config',
                                  'read-write:otel-endpoint',
                                  'read:monitoring',
                                ]),
                              ),
                            }),
                          }),
                        )
                        .exactOptional(),
                      slug: z
                        .string()
                        .meta({
                          description:
                            'The slug of the integration the configuration is created for.',
                          examples: ['slack'],
                        }),
                      source: z
                        .enum(['marketplace', 'deploy-button', 'oauth', 'external'])
                        .meta({
                          description:
                            'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
                          examples: ['marketplace'],
                        })
                        .exactOptional(),
                      teamId: z
                        .string()
                        .nullable()
                        .meta({
                          description:
                            'When the configuration was created for a team, this will show the ID of the team.',
                          examples: ['team_nLlpyC6RE1qxydlFKbrxDlud'],
                        })
                        .exactOptional(),
                      type: z.literal('integration-configuration'),
                      updatedAt: z
                        .number()
                        .meta({
                          description:
                            'A timestamp that tells you when the configuration was updated.',
                          examples: [1558531915505],
                        }),
                      userId: z
                        .string()
                        .meta({
                          description: 'The ID of the user that created the configuration.',
                          examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
                        }),
                    })
                    .meta({ description: 'Make all properties in T optional' }),
                  z.object({
                    canConfigureOpenTelemetry: z.boolean().exactOptional(),
                    completedAt: z
                      .number()
                      .meta({
                        description:
                          'A timestamp that tells you when the configuration was installed successfully',
                        examples: [1558531915505],
                      })
                      .exactOptional(),
                    createdAt: z
                      .number()
                      .meta({
                        description:
                          'A timestamp that tells you when the configuration was created',
                        examples: [1558531915505],
                      }),
                    disabledAt: z
                      .number()
                      .meta({
                        description:
                          "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
                        examples: [1558531915505],
                      })
                      .exactOptional(),
                    id: z
                      .string()
                      .meta({
                        description: 'The unique identifier of the configuration',
                        examples: ['icfg_3bwCLgxL8qt5kjRLcv2Dit7F'],
                      }),
                    integrationId: z
                      .string()
                      .meta({
                        description:
                          'The unique identifier of the app the configuration was created for',
                        examples: ['oac_xzpVzcUOgcB1nrVlirtKhbWV'],
                      }),
                    oauthConfiguration: z
                      .boolean()
                      .meta({
                        description:
                          'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
                        examples: [false],
                      })
                      .exactOptional(),
                    ownerId: z
                      .string()
                      .meta({
                        description: 'The user or team ID that owns the configuration',
                        examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
                      }),
                    projectSelection: z
                      .enum(['selected', 'all'])
                      .meta({
                        description:
                          'A string representing the permission for projects. Possible values are `all` or `selected`.',
                        examples: ['all'],
                      }),
                    projects: z
                      .array(z.string())
                      .meta({
                        description:
                          'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
                        examples: [['prj_xQxbutw1HpL6HLYPAzt5h75m8NjO']],
                      })
                      .exactOptional(),
                    scopes: z
                      .array(z.string())
                      .meta({
                        description:
                          'The resources that are allowed to be accessed by the configuration.',
                        examples: [['read:project', 'read-write:log-drain']],
                      }),
                    slug: z
                      .string()
                      .meta({
                        description:
                          'The slug of the integration the configuration is created for.',
                        examples: ['slack'],
                      }),
                    source: z
                      .enum(['marketplace', 'deploy-button', 'oauth', 'external'])
                      .meta({
                        description:
                          'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
                        examples: ['marketplace'],
                      })
                      .exactOptional(),
                    teamId: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'When the configuration was created for a team, this will show the ID of the team.',
                        examples: ['team_nLlpyC6RE1qxydlFKbrxDlud'],
                      })
                      .exactOptional(),
                    updatedAt: z
                      .number()
                      .meta({
                        description:
                          'A timestamp that tells you when the configuration was updated.',
                        examples: [1558531915505],
                      }),
                    userId: z
                      .string()
                      .meta({
                        description: 'The ID of the user that created the configuration.',
                        examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
                      }),
                  }),
                ]),
              ),
            },
          },
          description: '',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: 'The configuration was not found' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Retrieve an integration configuration',
      tags: ['integrations'],
    }),
    validator(
      'param',
      z.object({
        id: z
          .string()
          .meta({
            description: 'ID of the configuration to check',
            examples: ['icfg_cuwj0AdCdH3BwWT4LPijCC7t'],
          }),
      }),
    ),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/integrations/configuration/:id',
    describeRoute({
      description:
        'Allows to remove the configuration with the `id` provided in the parameters. The configuration and all of its resources will be removed. This includes Webhooks, LogDrains and Project Env variables.',
      operationId: 'deleteConfiguration',
      responses: {
        '204': { description: 'The configuration was successfully removed' },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: 'The configuration was not found' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Delete an integration configuration',
      tags: ['integrations'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/integrations/configurations',
    describeRoute({
      description:
        'Allows to retrieve all configurations for an authenticated integration. When the `project` view is used, configurations generated for the authorization flow will be filtered out of the results.',
      operationId: 'getConfigurations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.array(
                    z
                      .object({
                        completedAt: z
                          .number()
                          .meta({
                            description:
                              'A timestamp that tells you when the configuration was installed successfully',
                            examples: [1558531915505],
                          })
                          .exactOptional(),
                        createdAt: z
                          .number()
                          .meta({
                            description:
                              'A timestamp that tells you when the configuration was created',
                            examples: [1558531915505],
                          }),
                        deletedAt: z
                          .number()
                          .nullable()
                          .meta({
                            description:
                              'A timestamp that tells you when the configuration was updated.',
                            examples: [1558531915505],
                          })
                          .exactOptional(),
                        disabledAt: z
                          .number()
                          .meta({
                            description:
                              "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
                            examples: [1558531915505],
                          })
                          .exactOptional(),
                        id: z
                          .string()
                          .meta({
                            description: 'The unique identifier of the configuration',
                            examples: ['icfg_3bwCLgxL8qt5kjRLcv2Dit7F'],
                          }),
                        integrationId: z
                          .string()
                          .meta({
                            description:
                              'The unique identifier of the app the configuration was created for',
                            examples: ['oac_xzpVzcUOgcB1nrVlirtKhbWV'],
                          }),
                        oauthConfiguration: z
                          .boolean()
                          .meta({
                            description:
                              'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
                            examples: [false],
                          })
                          .exactOptional(),
                        ownerId: z
                          .string()
                          .meta({
                            description: 'The user or team ID that owns the configuration',
                            examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
                          }),
                        projects: z
                          .array(z.string())
                          .meta({
                            description:
                              'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
                            examples: [['prj_xQxbutw1HpL6HLYPAzt5h75m8NjO']],
                          })
                          .exactOptional(),
                        removedLogDrainsAt: z.number().exactOptional(),
                        removedProjectEnvsAt: z.number().exactOptional(),
                        removedTokensAt: z.number().exactOptional(),
                        removedWebhooksAt: z.number().exactOptional(),
                        scopes: z
                          .array(z.string())
                          .meta({
                            description:
                              'The resources that are allowed to be accessed by the configuration.',
                            examples: [['read:project', 'read-write:log-drain']],
                          }),
                        scopesQueue: z
                          .array(
                            z.object({
                              confirmedAt: z.number().exactOptional(),
                              note: z.string(),
                              requestedAt: z.number(),
                              scopes: z.object({
                                added: z.array(
                                  z.enum([
                                    'read:integration-configuration',
                                    'read-write:integration-configuration',
                                    'read:deployment',
                                    'read-write:deployment',
                                    'read-write:deployment-check',
                                    'read:project',
                                    'read-write:project',
                                    'read-write:project-env-vars',
                                    'read-write:global-project-env-vars',
                                    'read:team',
                                    'read:user',
                                    'read-write:log-drain',
                                    'read:domain',
                                    'read-write:domain',
                                    'read-write:edge-config',
                                    'read-write:otel-endpoint',
                                    'read:monitoring',
                                  ]),
                                ),
                                upgraded: z.array(
                                  z.enum([
                                    'read:integration-configuration',
                                    'read-write:integration-configuration',
                                    'read:deployment',
                                    'read-write:deployment',
                                    'read-write:deployment-check',
                                    'read:project',
                                    'read-write:project',
                                    'read-write:project-env-vars',
                                    'read-write:global-project-env-vars',
                                    'read:team',
                                    'read:user',
                                    'read-write:log-drain',
                                    'read:domain',
                                    'read-write:domain',
                                    'read-write:edge-config',
                                    'read-write:otel-endpoint',
                                    'read:monitoring',
                                  ]),
                                ),
                              }),
                            }),
                          )
                          .exactOptional(),
                        slug: z
                          .string()
                          .meta({
                            description:
                              'The slug of the integration the configuration is created for.',
                            examples: ['slack'],
                          }),
                        source: z
                          .enum(['marketplace', 'deploy-button', 'oauth', 'external'])
                          .meta({
                            description:
                              'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
                            examples: ['marketplace'],
                          })
                          .exactOptional(),
                        teamId: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              'When the configuration was created for a team, this will show the ID of the team.',
                            examples: ['team_nLlpyC6RE1qxydlFKbrxDlud'],
                          })
                          .exactOptional(),
                        type: z.literal('integration-configuration'),
                        updatedAt: z
                          .number()
                          .meta({
                            description:
                              'A timestamp that tells you when the configuration was updated.',
                            examples: [1558531915505],
                          }),
                        userId: z
                          .string()
                          .meta({
                            description: 'The ID of the user that created the configuration.',
                            examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
                          }),
                      })
                      .meta({ description: 'Make all properties in T optional' }),
                  ),
                  z.array(
                    z.object({
                      completedAt: z
                        .number()
                        .meta({
                          description:
                            'A timestamp that tells you when the configuration was installed successfully',
                          examples: [1558531915505],
                        })
                        .exactOptional(),
                      createdAt: z
                        .number()
                        .meta({
                          description:
                            'A timestamp that tells you when the configuration was created',
                          examples: [1558531915505],
                        }),
                      deletedAt: z
                        .number()
                        .nullable()
                        .meta({
                          description:
                            'A timestamp that tells you when the configuration was updated.',
                          examples: [1558531915505],
                        })
                        .exactOptional(),
                      disabledAt: z
                        .number()
                        .meta({
                          description:
                            "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
                          examples: [1558531915505],
                        })
                        .exactOptional(),
                      id: z
                        .string()
                        .meta({
                          description: 'The unique identifier of the configuration',
                          examples: ['icfg_3bwCLgxL8qt5kjRLcv2Dit7F'],
                        }),
                      integration: z.object({
                        assignedBetaLabelAt: z.number().exactOptional(),
                        category: z.string(),
                        flags: z.array(z.string()).exactOptional(),
                        icon: z.string(),
                        isLegacy: z.boolean(),
                        name: z.string(),
                      }),
                      integrationId: z
                        .string()
                        .meta({
                          description:
                            'The unique identifier of the app the configuration was created for',
                          examples: ['oac_xzpVzcUOgcB1nrVlirtKhbWV'],
                        }),
                      oauthConfiguration: z
                        .boolean()
                        .meta({
                          description:
                            'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
                          examples: [false],
                        })
                        .exactOptional(),
                      ownerId: z
                        .string()
                        .meta({
                          description: 'The user or team ID that owns the configuration',
                          examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
                        }),
                      projects: z
                        .array(z.string())
                        .meta({
                          description:
                            'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
                          examples: [['prj_xQxbutw1HpL6HLYPAzt5h75m8NjO']],
                        })
                        .exactOptional(),
                      removedLogDrainsAt: z.number().exactOptional(),
                      removedProjectEnvsAt: z.number().exactOptional(),
                      removedTokensAt: z.number().exactOptional(),
                      removedWebhooksAt: z.number().exactOptional(),
                      scopes: z
                        .array(z.string())
                        .meta({
                          description:
                            'The resources that are allowed to be accessed by the configuration.',
                          examples: [['read:project', 'read-write:log-drain']],
                        }),
                      scopesQueue: z
                        .array(
                          z.object({
                            confirmedAt: z.number().exactOptional(),
                            note: z.string(),
                            requestedAt: z.number(),
                            scopes: z.object({
                              added: z.array(
                                z.enum([
                                  'read:integration-configuration',
                                  'read-write:integration-configuration',
                                  'read:deployment',
                                  'read-write:deployment',
                                  'read-write:deployment-check',
                                  'read:project',
                                  'read-write:project',
                                  'read-write:project-env-vars',
                                  'read-write:global-project-env-vars',
                                  'read:team',
                                  'read:user',
                                  'read-write:log-drain',
                                  'read:domain',
                                  'read-write:domain',
                                  'read-write:edge-config',
                                  'read-write:otel-endpoint',
                                  'read:monitoring',
                                ]),
                              ),
                              upgraded: z.array(
                                z.enum([
                                  'read:integration-configuration',
                                  'read-write:integration-configuration',
                                  'read:deployment',
                                  'read-write:deployment',
                                  'read-write:deployment-check',
                                  'read:project',
                                  'read-write:project',
                                  'read-write:project-env-vars',
                                  'read-write:global-project-env-vars',
                                  'read:team',
                                  'read:user',
                                  'read-write:log-drain',
                                  'read:domain',
                                  'read-write:domain',
                                  'read-write:edge-config',
                                  'read-write:otel-endpoint',
                                  'read:monitoring',
                                ]),
                              ),
                            }),
                          }),
                        )
                        .exactOptional(),
                      slug: z
                        .string()
                        .meta({
                          description:
                            'The slug of the integration the configuration is created for.',
                          examples: ['slack'],
                        }),
                      source: z
                        .enum(['marketplace', 'deploy-button', 'oauth', 'external'])
                        .meta({
                          description:
                            'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
                          examples: ['marketplace'],
                        })
                        .exactOptional(),
                      teamId: z
                        .string()
                        .nullable()
                        .meta({
                          description:
                            'When the configuration was created for a team, this will show the ID of the team.',
                          examples: ['team_nLlpyC6RE1qxydlFKbrxDlud'],
                        })
                        .exactOptional(),
                      type: z.literal('integration-configuration'),
                      updatedAt: z
                        .number()
                        .meta({
                          description:
                            'A timestamp that tells you when the configuration was updated.',
                          examples: [1558531915505],
                        }),
                      userId: z
                        .string()
                        .meta({
                          description: 'The ID of the user that created the configuration.',
                          examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
                        }),
                    }),
                  ),
                ]),
              ),
            },
          },
          description: 'The list of configurations for the authenticated user',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Get configurations for the authenticated user or team',
      tags: ['integrations'],
    }),
    validator(
      'query',
      z.object({ view: z.enum(['account', 'project']), teamId: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/integrations/git-namespaces',
    describeRoute({
      description:
        'Lists git namespaces for a supported provider. Supported providers are `github`, `gitlab` and `bitbucket`. If the provider is not provided, it will try to obtain it from the user that authenticated the request.',
      operationId: 'gitNamespaces',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    id: z.xor([z.string(), z.number()]),
                    name: z.string().exactOptional(),
                    ownerType: z.string(),
                    provider: z.string(),
                    slug: z.string(),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
      },
      security: [{ bearerToken: [] }],
      summary: 'List git namespaces by provider',
      tags: ['integrations'],
    }),
    validator(
      'query',
      z.object({
        provider: z.enum(['github', 'gitlab', 'bitbucket']).exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/integrations/log-drains/:id',
    describeRoute({
      description:
        'Deletes the Integration log drain with the provided `id`. When using an OAuth2 Token, the log drain can be deleted only if the integration owns it.',
      operationId: 'deleteIntegrationLogDrain',
      responses: {
        '204': { description: 'The log drain was successfully deleted' },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: 'The log drain was not found' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Deletes the Integration log drain with the provided `id`',
      tags: ['logDrains'],
    }),
    validator(
      'param',
      z.object({ id: z.string().meta({ description: 'ID of the log drain to be deleted' }) }),
    ),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/integrations/search-repo',
    describeRoute({
      description:
        'Lists git repositories linked to a namespace `id` for a supported provider. A specific namespace `id` can be obtained via the `git-namespaces`  endpoint. Supported providers are `github`, `gitlab` and `bitbucket`. If the provider or namespace is not provided, it will try to obtain it from the user that authenticated the request.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  gitAccount: z.object({
                    namespaceId: z.xor([z.string(), z.number()]).nullable(),
                    provider: z.enum(['github', 'gitlab', 'bitbucket']),
                  }),
                  repos: z.array(
                    z.object({
                      defaultBranch: z.string(),
                      id: z.xor([z.string(), z.number()]),
                      name: z.string(),
                      namespace: z.string(),
                      ownerType: z.enum(['team', 'user']),
                      private: z.boolean(),
                      slug: z.string(),
                      updatedAt: z.number(),
                      url: z.string(),
                    }),
                  ),
                }),
              ),
            },
          },
          description: '',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
      },
      security: [{ bearerToken: [] }],
      summary: 'List git repositories linked to namespace by provider',
      tags: ['integrations'],
    }),
    validator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        namespaceId: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.string(),
          ])
          .nullable()
          .exactOptional(),
        provider: z.enum(['github', 'gitlab', 'bitbucket']).exactOptional(),
        installationId: z.string().exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/log-drains',
    describeRoute({
      description:
        'Retrieves a list of Configurable Log Drains. This endpoint must be called with a team AccessToken (integration OAuth2 clients are not allowed). Only log drains owned by the authenticated team can be accessed.',
      operationId: 'getConfigurableLogDrains',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    branch: z
                      .string()
                      .meta({ description: 'The branch to filter logs by', examples: ['main'] })
                      .exactOptional(),
                    configurationId: z
                      .string()
                      .meta({ description: 'The ID of the related integration configuration' })
                      .exactOptional(),
                    createdAt: z
                      .number()
                      .meta({
                        description:
                          'A number containing the date when the log-drain was created in in milliseconds',
                        examples: [1567024758130],
                      }),
                    deliveryFormat: z
                      .enum(['json', 'ndjson', 'syslog'])
                      .meta({
                        description: 'The log-drain defined delivery format',
                        examples: [['lambda', 'build']],
                      }),
                    environment: z
                      .enum(['preview', 'production'])
                      .meta({
                        description: 'The environment to filter logs by',
                        examples: ['production'],
                      })
                      .exactOptional(),
                    headers: z
                      .record(z.string(), z.string())
                      .meta({
                        description: 'Construct a type with a set of properties K of type T',
                        examples: [{ foo: 'bar' }],
                      })
                      .exactOptional(),
                    id: z
                      .string()
                      .meta({ description: 'The log-drain id', examples: ['ld_GflD6EYyo7F4ViYS'] }),
                    ownerId: z
                      .string()
                      .meta({
                        description: 'The unique ID of the team the deployment belongs to',
                        examples: ['team_ZspSRT4ljIEEmMHgoDwKWDei'],
                      }),
                    projectIds: z
                      .array(z.string())
                      .meta({
                        description: 'The ID of the projects the deployment is associated with',
                        examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']],
                      })
                      .exactOptional(),
                    sources: z
                      .array(
                        z
                          .enum(['static', 'lambda', 'build', 'edge', 'external'])
                          .meta({
                            description: 'The log-drain defined sources',
                            examples: [['lambda', 'build']],
                          }),
                      )
                      .meta({
                        description: 'The log-drain defined sources',
                        examples: [['lambda', 'build']],
                      })
                      .exactOptional(),
                    type: z
                      .enum(['json', 'ndjson', 'syslog'])
                      .meta({
                        description: 'The log-drain defined delivery format',
                        examples: [['lambda', 'build']],
                      }),
                    url: z
                      .string()
                      .meta({
                        description: 'A string with the URL of the log-drain',
                        examples: ['https://my-log-drain.com'],
                      }),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Retrieves a list of Configurable Log Drains',
      tags: ['logDrains'],
    }),
    validator(
      'query',
      z.object({
        projectId: z
          .string()
          .regex(/^[a-zA-z0-9_]+$/)
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/log-drains',
    describeRoute({
      description:
        'Creates a configurable log drain. This endpoint must be called with a team AccessToken (integration OAuth2 clients are not allowed)',
      operationId: 'createConfigurableLogDrain',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  branch: z
                    .string()
                    .meta({ description: 'The branch to filter logs by', examples: ['main'] })
                    .exactOptional(),
                  configurationId: z
                    .string()
                    .meta({ description: 'The ID of the related integration configuration' })
                    .exactOptional(),
                  createdAt: z
                    .number()
                    .meta({
                      description:
                        'A number containing the date when the log-drain was created in in milliseconds',
                      examples: [1567024758130],
                    }),
                  deliveryFormat: z
                    .enum(['json', 'ndjson', 'syslog'])
                    .meta({
                      description: 'The log-drain defined delivery format',
                      examples: [['lambda', 'build']],
                    }),
                  environment: z
                    .enum(['preview', 'production'])
                    .meta({
                      description: 'The environment to filter logs by',
                      examples: ['production'],
                    })
                    .exactOptional(),
                  headers: z
                    .record(z.string(), z.string())
                    .meta({
                      description:
                        'The key/value pairs that will be sent as headers to the log-drain',
                      examples: [{ foo: 'bar' }],
                    })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({ description: 'The log-drain id', examples: ['ld_GflD6EYyo7F4ViYS'] }),
                  ownerId: z
                    .string()
                    .meta({
                      description: 'The unique ID of the team the deployment belongs to',
                      examples: ['team_ZspSRT4ljIEEmMHgoDwKWDei'],
                    }),
                  projectIds: z
                    .array(z.string())
                    .meta({
                      description: 'The ID of the projects the deployment is associated with',
                      examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']],
                    })
                    .exactOptional(),
                  secret: z
                    .string()
                    .meta({ description: 'The secret to validate the log-drain payload' })
                    .exactOptional(),
                  sources: z
                    .array(
                      z
                        .enum(['static', 'lambda', 'build', 'edge', 'external'])
                        .meta({
                          description: 'The log-drain defined sources',
                          examples: [['lambda', 'build']],
                        }),
                    )
                    .meta({
                      description: 'The log-drain defined sources',
                      examples: [['lambda', 'build']],
                    })
                    .exactOptional(),
                  type: z
                    .enum(['json', 'ndjson', 'syslog'])
                    .meta({
                      description: 'The log-drain defined delivery format',
                      examples: [['lambda', 'build']],
                    }),
                  url: z
                    .string()
                    .meta({
                      description: 'A string with the URL of the log-drain',
                      examples: ['https://my-log-drain.com'],
                    }),
                }),
              ),
            },
          },
          description: '',
        },
        '400': { description: 'One of the provided values in the request body is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Creates a Configurable Log Drain',
      tags: ['logDrains'],
    }),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    validator(
      'json',
      z.strictObject({
        branch: z
          .string()
          .meta({ description: 'The branch regexp of log drain', examples: ['feature/*'] })
          .exactOptional(),
        deliveryFormat: z
          .enum(['json', 'ndjson'])
          .meta({ description: 'The delivery log format', examples: ['json'] }),
        environment: z
          .enum(['preview', 'production'])
          .meta({ description: 'The environment of log drain', examples: ['production'] })
          .exactOptional(),
        headers: z
          .record(z.string(), z.string())
          .meta({ description: 'Headers to be sent together with the request' })
          .exactOptional(),
        projectIds: z
          .array(z.string().regex(/^[a-zA-z0-9_]+$/))
          .min(1)
          .max(50)
          .exactOptional(),
        sources: z
          .array(z.enum(['static', 'lambda', 'build', 'edge', 'external']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        url: z
          .url()
          .regex(/^(http|https)?:\/\//)
          .meta({ description: 'The log drain url' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/log-drains/:id',
    describeRoute({
      description:
        'Retrieves a Configurable Log Drain. This endpoint must be called with a team AccessToken (integration OAuth2 clients are not allowed). Only log drains owned by the authenticated team can be accessed.',
      operationId: 'getConfigurableLogDrain',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  branch: z
                    .string()
                    .meta({ description: 'The branch to filter logs by', examples: ['main'] })
                    .exactOptional(),
                  configurationId: z
                    .string()
                    .meta({ description: 'The ID of the related integration configuration' })
                    .exactOptional(),
                  createdAt: z
                    .number()
                    .meta({
                      description:
                        'A number containing the date when the log-drain was created in in milliseconds',
                      examples: [1567024758130],
                    }),
                  deliveryFormat: z
                    .enum(['json', 'ndjson', 'syslog'])
                    .meta({
                      description: 'The log-drain defined delivery format',
                      examples: [['lambda', 'build']],
                    }),
                  environment: z
                    .enum(['preview', 'production'])
                    .meta({
                      description: 'The environment to filter logs by',
                      examples: ['production'],
                    })
                    .exactOptional(),
                  headers: z
                    .record(z.string(), z.string())
                    .meta({
                      description: 'Construct a type with a set of properties K of type T',
                      examples: [{ foo: 'bar' }],
                    })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({ description: 'The log-drain id', examples: ['ld_GflD6EYyo7F4ViYS'] }),
                  ownerId: z
                    .string()
                    .meta({
                      description: 'The unique ID of the team the deployment belongs to',
                      examples: ['team_ZspSRT4ljIEEmMHgoDwKWDei'],
                    }),
                  projectIds: z
                    .array(z.string())
                    .meta({
                      description: 'The ID of the projects the deployment is associated with',
                      examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']],
                    })
                    .exactOptional(),
                  sources: z
                    .array(
                      z
                        .enum(['static', 'lambda', 'build', 'edge', 'external'])
                        .meta({
                          description: 'The log-drain defined sources',
                          examples: [['lambda', 'build']],
                        }),
                    )
                    .meta({
                      description: 'The log-drain defined sources',
                      examples: [['lambda', 'build']],
                    })
                    .exactOptional(),
                  type: z
                    .enum(['json', 'ndjson', 'syslog'])
                    .meta({
                      description: 'The log-drain defined delivery format',
                      examples: [['lambda', 'build']],
                    }),
                  url: z
                    .string()
                    .meta({
                      description: 'A string with the URL of the log-drain',
                      examples: ['https://my-log-drain.com'],
                    }),
                }),
              ),
            },
          },
          description: '',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Retrieves a Configurable Log Drain',
      tags: ['logDrains'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/log-drains/:id',
    describeRoute({
      description:
        'Deletes a Configurable Log Drain. This endpoint must be called with a team AccessToken (integration OAuth2 clients are not allowed). Only log drains owned by the authenticated team can be deleted.',
      operationId: 'deleteConfigurableLogDrain',
      responses: {
        '204': { description: '' },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Deletes a Configurable Log Drain',
      tags: ['logDrains'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:idOrName/env/:id',
    describeRoute({
      description: 'Retrieve the environment variable for a given project.',
      operationId: 'getProjectEnv',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  configurationId: z.string().nullable().exactOptional(),
                  createdAt: z.number().exactOptional(),
                  createdBy: z.string().nullable().exactOptional(),
                  decrypted: z
                    .boolean()
                    .meta({ description: 'Whether `value` is decrypted.' })
                    .exactOptional(),
                  edgeConfigId: z.string().nullable().exactOptional(),
                  edgeConfigTokenId: z.string().nullable().exactOptional(),
                  gitBranch: z.string().exactOptional(),
                  id: z.string().exactOptional(),
                  key: z.string(),
                  target: z
                    .xor([
                      z.array(
                        z.enum(['production', 'preview', 'development', 'preview', 'development']),
                      ),
                      z.enum(['production', 'preview', 'development', 'preview', 'development']),
                    ])
                    .exactOptional(),
                  type: z.enum(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
                  updatedAt: z.number().exactOptional(),
                  updatedBy: z.string().nullable().exactOptional(),
                  value: z.string(),
                }),
              ),
            },
          },
          description: '',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: 'The project could not be found' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Retrieve the decrypted value of an environment variable of a project by id',
      tags: ['projects'],
    }),
    validator(
      'param',
      z.object({
        idOrName: z
          .string()
          .meta({
            description: 'The unique project identifier or the project name',
            examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
          }),
        id: z
          .string()
          .meta({
            description: 'The unique ID for the environment variable to get the decrypted value.',
          }),
      }),
    ),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/teams',
    describeRoute({
      description:
        'Create a new Team under your account. You need to send a POST request with the desired Team slug, and optionally the Team name.',
      operationId: 'createTeam',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    id: z
                      .string()
                      .meta({
                        description: 'Id of the created team',
                        examples: ['team_nLlpyC6RE1qxqglFKbrMxlud'],
                      }),
                  })
                  .meta({ description: 'The team was created successfuly' }),
              ),
            },
          },
          description: 'The team was created successfuly',
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nThe slug is already in use',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Create a Team',
      tags: ['teams'],
    }),
    validator(
      'json',
      z.strictObject({
        name: z
          .string()
          .max(256)
          .meta({
            description:
              'The desired name for the Team. It will be generated from the provided slug if nothing is provided',
            examples: ['A Random Team'],
          })
          .exactOptional(),
        slug: z
          .string()
          .max(48)
          .meta({ description: 'The desired slug for the Team', examples: ['a-random-team'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/teams/:teamId',
    describeRoute({
      description:
        'Delete a team under your account. You need to send a `DELETE` request with the desired team `id`. An optional array of reasons for deletion may also be sent.',
      operationId: 'deleteTeam',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    id: z
                      .string()
                      .meta({
                        description: 'The ID of the deleted Team',
                        examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'],
                      }),
                  })
                  .meta({ description: 'The Team was successfuly deleted' }),
              ),
            },
          },
          description: 'The Team was successfuly deleted',
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '402': { description: '' },
        '403': {
          description:
            "You do not have permission to access this resource.\nThe authenticated user can't access the team",
        },
        '404': { description: 'The team was not found' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Delete a Team',
      tags: ['teams'],
    }),
    validator('param', z.object({ teamId: z.string() })),
    validator(
      'json',
      z.strictObject({
        reasons: z
          .array(
            z
              .strictObject({
                description: z
                  .string()
                  .meta({
                    description: 'Description of the reason why the team is being deleted.',
                  }),
                slug: z
                  .string()
                  .meta({
                    description: 'Idenitifier slug of the reason why the team is being deleted.',
                  }),
              })
              .meta({
                description: 'An object describing the reason why the team is being deleted.',
              }),
          )
          .meta({
            description:
              'Optional array of objects that describe the reason why the team is being deleted.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/teams/:teamId/invites/:inviteId',
    describeRoute({
      description: 'Delete an active Team invite code.',
      operationId: 'deleteTeamInviteCode',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({ id: z.string().meta({ description: 'ID of the team.' }) }),
              ),
            },
          },
          description: 'Successfully deleted Team invite code.',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': {
          description:
            'You do not have permission to access this resource.\nInvite managed by directory sync\nNot authorized to access this team.',
        },
        '404': { description: 'Team invite code not found.\nNo team found.' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Delete a Team invite code',
      tags: ['teams'],
    }),
    validator(
      'param',
      z.object({
        inviteId: z
          .string()
          .meta({
            description: 'The Team invite code ID.',
            examples: ['2wn2hudbr4chb1ecywo9dvzo7g9sscs6mzcz8htdde0txyom4l'],
          }),
        teamId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/teams/:teamId/members',
    describeRoute({
      description:
        'Invite a user to join the team specified in the URL. The authenticated user needs to be an `OWNER` in order to successfully invoke this endpoint. The user can be specified with an email or an ID. If both email and ID are provided, ID will take priority.',
      operationId: 'inviteUserToTeam',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    email: z
                      .string()
                      .meta({
                        description: 'The email of the invited user',
                        examples: ['john@user.co'],
                      }),
                    role: z
                      .string()
                      .meta({
                        description: 'The role used for the invitation',
                        examples: ['MEMBER'],
                      }),
                    uid: z
                      .string()
                      .meta({
                        description: 'The ID of the invited user',
                        examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
                      }),
                    username: z
                      .string()
                      .meta({
                        description: 'The username of the invited user',
                        examples: ['john-doe'],
                      }),
                  })
                  .meta({ description: 'The member was successfully added to the team' }),
              ),
            },
          },
          description: 'The member was successfully added to the team',
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.\nThe user is already a team member\nThe user already requested access to the team\nHobby teams are not allowed to add seats.\nThe team reached the maximum allowed amount of members',
        },
        '403': {
          description:
            'You do not have permission to access this resource.\nThe authenticated user must be a team owner to perform the action',
        },
        '404': { description: 'The team was not found' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Invite a user',
      tags: ['teams'],
    }),
    validator('param', z.object({ teamId: z.string() })),
    validator(
      'json',
      z.object({
        email: z
          .email()
          .meta({
            description: 'The email address of the user to invite',
            examples: ['john@example.com'],
          })
          .exactOptional(),
        role: z.any().exactOptional(),
        uid: z
          .string()
          .meta({
            description: 'The id of the user to invite',
            examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/teams/:teamId/members/teams/join',
    describeRoute({
      description: 'Join a team with a provided invite code or team ID.',
      operationId: 'joinTeam',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    from: z
                      .string()
                      .meta({
                        description: 'The origin of how the user joined.',
                        examples: ['email'],
                      }),
                    name: z
                      .string()
                      .meta({
                        description: 'The name of the team the user joined.',
                        examples: ['My Team'],
                      }),
                    slug: z
                      .string()
                      .meta({
                        description: 'The slug of the team the user joined.',
                        examples: ['my-team'],
                      }),
                    teamId: z
                      .string()
                      .meta({
                        description: 'The ID of the team the user joined.',
                        examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'],
                      }),
                  })
                  .meta({ description: 'Successfully joined a team.' }),
              ),
            },
          },
          description: 'Successfully joined a team.',
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nReached the max. amount of team members.',
        },
        '401': { description: '' },
        '402': { description: '' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: 'Team not found.' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Join a team',
      tags: ['teams'],
    }),
    validator('param', z.object({ teamId: z.string() })),
    validator(
      'json',
      z.object({
        inviteCode: z
          .string()
          .meta({
            description: 'The invite code to join the team.',
            examples: ['fisdh38aejkeivn34nslfore9vjtn4ls'],
          })
          .exactOptional(),
        teamId: z
          .string()
          .meta({ description: 'The team ID.', examples: ['team_3oNwMKqLHqEBh02CTPsrbNbe'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/teams/:teamId/members/:uid',
    describeRoute({
      description:
        'Remove a Team Member from the Team, or dismiss a user that requested access, or leave a team.',
      operationId: 'removeTeamMember',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({ id: z.string().meta({ description: 'ID of the team.' }) }),
              ),
            },
          },
          description: 'Successfully removed a member of the team.',
        },
        '400': {
          description:
            'One of the provided values in the request query is invalid.\nCannot leave the team as the only owner.',
        },
        '403': {
          description:
            'You do not have permission to access this resource.\nNot authorized to update the team.',
        },
        '404': { description: 'A user with the specified ID does not exist.\nNo team found.' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Remove a Team Member',
      tags: ['teams'],
    }),
    validator(
      'param',
      z.object({
        uid: z
          .string()
          .meta({
            description: 'The user ID of the member.',
            examples: ['ndlgr43fadlPyCtREAqxxdyFK'],
          }),
        teamId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/teams/:teamId/members/:uid',
    describeRoute({
      description:
        'Update the membership of a Team Member on the Team specified by `teamId`, such as changing the _role_ of the member, or confirming a request to join the Team for an unconfirmed member. The authenticated user must be an `OWNER` of the Team.',
      operationId: 'updateTeamMember',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({ id: z.string().meta({ description: 'ID of the team.' }) }),
              ),
            },
          },
          description: 'Successfully updated the membership.',
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.\nCannot disconnect SSO from a Team member that does not have a SSO connection.\nCannot confirm a member that is already confirmed.\nCannot confirm a member that did not request access.',
        },
        '401': {
          description:
            'Team members can only be updated by an owner, or by the authenticated user if they are only disconnecting their SAML connection to the Team.',
        },
        '402': { description: '' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': {
          description:
            'The provided user is not part of this team.\nA user with the specified ID does not exist.\nTeam not found.',
        },
      },
      security: [{ bearerToken: [] }],
      summary: 'Update a Team Member',
      tags: ['teams'],
    }),
    validator(
      'param',
      z.object({
        uid: z
          .string()
          .meta({ description: 'The ID of the member.', examples: ['ndfasllgPyCtREAqxxdyFKb'] }),
        teamId: z.string(),
      }),
    ),
    validator(
      'json',
      z.object({
        confirmed: z
          .literal(true)
          .meta({
            description: 'Accept a user who requested access to the team.',
            examples: [true],
          })
          .exactOptional(),
        joinedFrom: z.strictObject({ ssoUserId: z.null().exactOptional() }).exactOptional(),
        role: z
          .string()
          .meta({
            description: 'The role in the team of the member.',
            examples: [['MEMBER', 'VIEWER']],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/teams/:teamId/request',
    describeRoute({
      description:
        'Request access to a team as a member. An owner has to approve the request. Only 10 users can request access to a team at the same time.',
      operationId: 'requestAccessToTeam',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  accessRequestedAt: z.number().exactOptional(),
                  bitbucket: z.object({ login: z.string().exactOptional() }).nullable(),
                  confirmed: z.boolean().exactOptional(),
                  github: z.object({ login: z.string().exactOptional() }).nullable(),
                  gitlab: z.object({ login: z.string().exactOptional() }).nullable(),
                  joinedFrom: z
                    .object({
                      commitId: z.string().exactOptional(),
                      dsyncConnectedAt: z.number().exactOptional(),
                      dsyncUserId: z.string().exactOptional(),
                      gitUserId: z.xor([z.string(), z.number()]).exactOptional(),
                      gitUserLogin: z.string().exactOptional(),
                      idpUserId: z.string().exactOptional(),
                      origin: z.enum([
                        'import',
                        'teams',
                        'github',
                        'gitlab',
                        'bitbucket',
                        'feedback',
                        'mail',
                        'link',
                        'saml',
                        'dsync',
                      ]),
                      repoId: z.string().exactOptional(),
                      repoPath: z.string().exactOptional(),
                      ssoConnectedAt: z.number().exactOptional(),
                      ssoUserId: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  teamName: z.string(),
                  teamSlug: z.string(),
                }),
              ),
            },
          },
          description: 'Successfuly requested access to the team.',
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '401': { description: '' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: 'The team was not found.' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Request access to a team',
      tags: ['teams'],
    }),
    validator('param', z.object({ teamId: z.string() })),
    validator(
      'json',
      z.strictObject({
        joinedFrom: z.strictObject({
          commitId: z
            .string()
            .meta({
              description: 'The commit sha if the origin is a git provider.',
              examples: ['f498d25d8bd654b578716203be73084b31130cd7'],
            })
            .exactOptional(),
          gitUserId: z
            .xor([z.string(), z.number()])
            .meta({
              description: 'The ID of the Git account of the user who requests access.',
              examples: [103053343],
            })
            .exactOptional(),
          gitUserLogin: z
            .string()
            .meta({
              description: 'The login name for the Git account of the user who requests access.',
              examples: ['jane-doe'],
            })
            .exactOptional(),
          origin: z
            .enum(['import', 'teams', 'github', 'gitlab', 'bitbucket', 'feedback'])
            .meta({ description: 'The origin of the request.', examples: ['github'] }),
          repoId: z
            .string()
            .meta({
              description: 'The ID of the repository for the given Git provider.',
              examples: ['67753070'],
            })
            .exactOptional(),
          repoPath: z
            .string()
            .meta({
              description: 'The path to the repository for the given Git provider.',
              examples: ['jane-doe/example'],
            })
            .exactOptional(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/teams/:teamId/request/:userId',
    describeRoute({
      description:
        "Check the status of a join request. It'll respond with a 404 if the request has been declined. If no `userId` path segment was provided, this endpoint will instead return the status of the authenticated user.",
      operationId: 'getTeamAccessRequest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  accessRequestedAt: z
                    .number()
                    .meta({
                      description:
                        'Timestamp in milliseconds when the user requested access to the team.',
                      examples: [1588720733602],
                    }),
                  bitbucket: z
                    .object({ login: z.string().exactOptional() })
                    .nullable()
                    .meta({ description: 'Map of the connected Bitbucket account.' }),
                  confirmed: z
                    .boolean()
                    .meta({
                      description:
                        "Current status of the membership. Will be `true` if confirmed, if pending it'll be `false`.",
                      examples: [false],
                    }),
                  github: z
                    .object({ login: z.string().exactOptional() })
                    .nullable()
                    .meta({ description: 'Map of the connected GitHub account.' }),
                  gitlab: z
                    .object({ login: z.string().exactOptional() })
                    .nullable()
                    .meta({ description: 'Map of the connected GitLab account.' }),
                  joinedFrom: z
                    .object({
                      commitId: z.string().exactOptional(),
                      dsyncConnectedAt: z.number().exactOptional(),
                      dsyncUserId: z.string().exactOptional(),
                      gitUserId: z.xor([z.string(), z.number()]).exactOptional(),
                      gitUserLogin: z.string().exactOptional(),
                      idpUserId: z.string().exactOptional(),
                      origin: z.enum([
                        'import',
                        'mail',
                        'link',
                        'teams',
                        'github',
                        'gitlab',
                        'bitbucket',
                        'saml',
                        'dsync',
                        'feedback',
                      ]),
                      repoId: z.string().exactOptional(),
                      repoPath: z.string().exactOptional(),
                      ssoConnectedAt: z.number().exactOptional(),
                      ssoUserId: z.string().exactOptional(),
                    })
                    .meta({
                      description: 'A map that describes the origin from where the user joined.',
                    }),
                  teamName: z
                    .string()
                    .meta({ description: 'The name of the team.', examples: ['My Team'] }),
                  teamSlug: z
                    .string()
                    .meta({ description: 'The slug of the team.', examples: ['my-team'] }),
                }),
              ),
            },
          },
          description: 'Successfully',
        },
        '400': {
          description:
            'One of the provided values in the request query is invalid.\nUser is already a confirmed member of the team and did not request access. Only visible when the authenticated user does have access to the team.',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: "The provided user doesn't have a membership.\nTeam was not found." },
      },
      security: [{ bearerToken: [] }],
      summary: 'Get access request status',
      tags: ['teams'],
    }),
    validator('param', z.object({ userId: z.string(), teamId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/user',
    describeRoute({
      description:
        'Initiates the deletion process for the currently authenticated User, by sending a deletion confirmation email. The email contains a link that the user needs to visit in order to proceed with the deletion process.',
      operationId: 'requestDelete',
      responses: {
        '202': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  email: z
                    .string()
                    .meta({ description: 'Email address of the User who has initiated deletion.' }),
                  id: z
                    .string()
                    .meta({
                      description: 'Unique identifier of the User who has initiated deletion.',
                    }),
                  message: z
                    .string()
                    .meta({
                      description: 'User deletion progress status.',
                      examples: ['Verification email sent'],
                    }),
                }),
              ),
            },
          },
          description:
            'Response indicating that the User deletion process has been initiated, and a confirmation email has been sent.',
        },
        '400': { description: 'One of the provided values in the request body is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Delete User Account',
      tags: ['user'],
    }),
    validator(
      'json',
      z.strictObject({
        reasons: z
          .array(
            z
              .strictObject({
                description: z
                  .string()
                  .meta({
                    description: 'Description of the reason why the User account is being deleted.',
                  }),
                slug: z
                  .string()
                  .meta({
                    description:
                      'Idenitifier slug of the reason why the User account is being deleted.',
                  }),
              })
              .meta({
                description:
                  'An object describing the reason why the User account is being deleted.',
              }),
          )
          .meta({
            description:
              'Optional array of objects that describe the reason why the User account is being deleted.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks',
    describeRoute({
      description: 'Get a list of webhooks',
      operationId: 'getWebhooks',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.array(
                    z.object({
                      createdAt: z
                        .number()
                        .meta({
                          description:
                            'A number containing the date when the webhook was created in in milliseconds',
                          examples: [1567024758130],
                        }),
                      events: z
                        .array(
                          z
                            .enum([
                              'domain.created',
                              'deployment.created',
                              'deployment.error',
                              'deployment.canceled',
                              'deployment.succeeded',
                              'deployment.ready',
                              'deployment.check-rerequested',
                              'integration-configuration.permission-upgraded',
                              'integration-configuration.removed',
                              'integration-configuration.scope-change-confirmed',
                              'project.created',
                              'project.removed',
                              'deployment-checks-completed',
                              'deployment-ready',
                              'deployment-prepared',
                              'deployment-error',
                              'deployment-check-rerequested',
                              'deployment-canceled',
                              'project-created',
                              'project-removed',
                              'domain-created',
                              'deployment',
                              'integration-configuration-permission-updated',
                              'integration-configuration-removed',
                              'integration-configuration-scope-change-confirmed',
                            ])
                            .meta({
                              description: 'The webhooks events',
                              examples: ['deployment.created'],
                            }),
                        )
                        .meta({
                          description: 'The webhooks events',
                          examples: ['deployment.created'],
                        }),
                      id: z
                        .string()
                        .meta({
                          description: 'The webhook id',
                          examples: ['account_hook_GflD6EYyo7F4ViYS'],
                        }),
                      ownerId: z
                        .string()
                        .meta({
                          description: 'The unique ID of the team the webhook belongs to',
                          examples: ['ZspSRT4ljIEEmMHgoDwKWDei'],
                        }),
                      projectIds: z
                        .array(z.string())
                        .meta({
                          description: 'The ID of the projects the webhook is associated with',
                          examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']],
                        })
                        .exactOptional(),
                      projectsMetadata: z
                        .array(
                          z.object({
                            framework: z
                              .enum([
                                'blitzjs',
                                'nextjs',
                                'gatsby',
                                'remix',
                                'astro',
                                'hexo',
                                'eleventy',
                                'docusaurus-2',
                                'docusaurus',
                                'preact',
                                'solidstart',
                                'dojo',
                                'ember',
                                'vue',
                                'scully',
                                'ionic-angular',
                                'angular',
                                'polymer',
                                'svelte',
                                'sveltekit',
                                'sveltekit-1',
                                'ionic-react',
                                'create-react-app',
                                'gridsome',
                                'umijs',
                                'sapper',
                                'saber',
                                'stencil',
                                'nuxtjs',
                                'redwoodjs',
                                'hugo',
                                'jekyll',
                                'brunch',
                                'middleman',
                                'zola',
                                'hydrogen',
                                'vite',
                                'vitepress',
                                'vuepress',
                                'parcel',
                                'sanity',
                              ])
                              .nullable()
                              .exactOptional(),
                            id: z.string(),
                            latestDeployment: z.string().exactOptional(),
                            name: z.string(),
                          }),
                        )
                        .nullable(),
                      updatedAt: z
                        .number()
                        .meta({
                          description:
                            'A number containing the date when the webhook was updated in in milliseconds',
                          examples: [1567024758130],
                        }),
                      url: z
                        .string()
                        .meta({
                          description: 'A string with the URL of the webhook',
                          examples: ['https://my-webhook.com'],
                        }),
                    }),
                  ),
                  z.array(
                    z.object({
                      createdAt: z
                        .number()
                        .meta({
                          description:
                            'A number containing the date when the webhook was created in in milliseconds',
                          examples: [1567024758130],
                        }),
                      events: z
                        .array(
                          z
                            .enum([
                              'domain.created',
                              'deployment.created',
                              'deployment.error',
                              'deployment.canceled',
                              'deployment.succeeded',
                              'deployment.ready',
                              'deployment.check-rerequested',
                              'integration-configuration.permission-upgraded',
                              'integration-configuration.removed',
                              'integration-configuration.scope-change-confirmed',
                              'project.created',
                              'project.removed',
                              'deployment-checks-completed',
                              'deployment-ready',
                              'deployment-prepared',
                              'deployment-error',
                              'deployment-check-rerequested',
                              'deployment-canceled',
                              'project-created',
                              'project-removed',
                              'domain-created',
                              'deployment',
                              'integration-configuration-permission-updated',
                              'integration-configuration-removed',
                              'integration-configuration-scope-change-confirmed',
                            ])
                            .meta({
                              description: 'The webhooks events',
                              examples: ['deployment.created'],
                            }),
                        )
                        .meta({
                          description: 'The webhooks events',
                          examples: ['deployment.created'],
                        }),
                      id: z
                        .string()
                        .meta({
                          description: 'The webhook id',
                          examples: ['account_hook_GflD6EYyo7F4ViYS'],
                        }),
                      ownerId: z
                        .string()
                        .meta({
                          description: 'The unique ID of the team the webhook belongs to',
                          examples: ['ZspSRT4ljIEEmMHgoDwKWDei'],
                        }),
                      projectIds: z
                        .array(z.string())
                        .meta({
                          description: 'The ID of the projects the webhook is associated with',
                          examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']],
                        })
                        .exactOptional(),
                      updatedAt: z
                        .number()
                        .meta({
                          description:
                            'A number containing the date when the webhook was updated in in milliseconds',
                          examples: [1567024758130],
                        }),
                      url: z
                        .string()
                        .meta({
                          description: 'A string with the URL of the webhook',
                          examples: ['https://my-webhook.com'],
                        }),
                    }),
                  ),
                ]),
              ),
            },
          },
          description: '',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Get a list of webhooks',
      tags: ['webhooks'],
    }),
    validator(
      'query',
      z.object({
        projectId: z
          .string()
          .regex(/^[a-zA-z0-9_]+$/)
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/webhooks',
    describeRoute({
      description: 'Creates a webhook',
      operationId: 'createWebhook',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  createdAt: z
                    .number()
                    .meta({
                      description:
                        'A number containing the date when the webhook was created in in milliseconds',
                      examples: [1567024758130],
                    }),
                  events: z
                    .array(
                      z
                        .enum([
                          'domain.created',
                          'deployment.created',
                          'deployment.error',
                          'deployment.canceled',
                          'deployment.succeeded',
                          'deployment.ready',
                          'deployment.check-rerequested',
                          'integration-configuration.permission-upgraded',
                          'integration-configuration.removed',
                          'integration-configuration.scope-change-confirmed',
                          'project.created',
                          'project.removed',
                          'deployment-checks-completed',
                          'deployment-ready',
                          'deployment-prepared',
                          'deployment-error',
                          'deployment-check-rerequested',
                          'deployment-canceled',
                          'project-created',
                          'project-removed',
                          'domain-created',
                          'deployment',
                          'integration-configuration-permission-updated',
                          'integration-configuration-removed',
                          'integration-configuration-scope-change-confirmed',
                        ])
                        .meta({
                          description: 'The webhooks events',
                          examples: ['deployment.created'],
                        }),
                    )
                    .meta({ description: 'The webhooks events', examples: ['deployment.created'] }),
                  id: z
                    .string()
                    .meta({
                      description: 'The webhook id',
                      examples: ['account_hook_GflD6EYyo7F4ViYS'],
                    }),
                  ownerId: z
                    .string()
                    .meta({
                      description: 'The unique ID of the team the webhook belongs to',
                      examples: ['ZspSRT4ljIEEmMHgoDwKWDei'],
                    }),
                  projectIds: z
                    .array(z.string())
                    .meta({
                      description: 'The ID of the projects the webhook is associated with',
                      examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']],
                    })
                    .exactOptional(),
                  secret: z
                    .string()
                    .meta({ description: 'The webhook secret used to sign the payload' }),
                  updatedAt: z
                    .number()
                    .meta({
                      description:
                        'A number containing the date when the webhook was updated in in milliseconds',
                      examples: [1567024758130],
                    }),
                  url: z
                    .string()
                    .meta({
                      description: 'A string with the URL of the webhook',
                      examples: ['https://my-webhook.com'],
                    }),
                }),
              ),
            },
          },
          description: '',
        },
        '400': { description: 'One of the provided values in the request body is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Creates a webhook',
      tags: ['webhooks'],
    }),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    validator(
      'json',
      z.strictObject({
        events: z
          .array(
            z.enum([
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DomainCreate',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DeploymentCreate',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DeploymentErro',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DeploymentCancele',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DeploymentSucceede',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DeploymentRead',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DeploymentCheckRerequeste',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.IntegrationConfigurationPermissionUpgrade',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.IntegrationConfigurationRemove',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.IntegrationConfigurationScopeChangeConfirme',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.ProjectCreate',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.ProjectRemove',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymentChecksComplete',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymentRead',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymentPrepare',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymentErro',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymentCheckRerequeste',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymentCancele',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyProjectCreate',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyProjectRemove',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDomainCreate',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymen',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyIntegrationConfigurationPermissionUpdate',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyIntegrationConfigurationRemove',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyIntegrationConfigurationScopeChangeConfirme',
            ]),
          )
          .min(1),
        projectIds: z
          .array(z.string().regex(/^[a-zA-z0-9_]+$/))
          .min(1)
          .max(50)
          .exactOptional(),
        url: z.url().regex(/^https?:\/\//),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks/:id',
    describeRoute({
      description: 'Get a webhook',
      operationId: 'getWebhook',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  createdAt: z
                    .number()
                    .meta({
                      description:
                        'A number containing the date when the webhook was created in in milliseconds',
                      examples: [1567024758130],
                    }),
                  events: z
                    .array(
                      z
                        .enum([
                          'domain.created',
                          'deployment.created',
                          'deployment.error',
                          'deployment.canceled',
                          'deployment.succeeded',
                          'deployment.ready',
                          'deployment.check-rerequested',
                          'integration-configuration.permission-upgraded',
                          'integration-configuration.removed',
                          'integration-configuration.scope-change-confirmed',
                          'project.created',
                          'project.removed',
                          'deployment-checks-completed',
                          'deployment-ready',
                          'deployment-prepared',
                          'deployment-error',
                          'deployment-check-rerequested',
                          'deployment-canceled',
                          'project-created',
                          'project-removed',
                          'domain-created',
                          'deployment',
                          'integration-configuration-permission-updated',
                          'integration-configuration-removed',
                          'integration-configuration-scope-change-confirmed',
                        ])
                        .meta({
                          description: 'The webhooks events',
                          examples: ['deployment.created'],
                        }),
                    )
                    .meta({ description: 'The webhooks events', examples: ['deployment.created'] }),
                  id: z
                    .string()
                    .meta({
                      description: 'The webhook id',
                      examples: ['account_hook_GflD6EYyo7F4ViYS'],
                    }),
                  ownerId: z
                    .string()
                    .meta({
                      description: 'The unique ID of the team the webhook belongs to',
                      examples: ['ZspSRT4ljIEEmMHgoDwKWDei'],
                    }),
                  projectIds: z
                    .array(z.string())
                    .meta({
                      description: 'The ID of the projects the webhook is associated with',
                      examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']],
                    })
                    .exactOptional(),
                  updatedAt: z
                    .number()
                    .meta({
                      description:
                        'A number containing the date when the webhook was updated in in milliseconds',
                      examples: [1567024758130],
                    }),
                  url: z
                    .string()
                    .meta({
                      description: 'A string with the URL of the webhook',
                      examples: ['https://my-webhook.com'],
                    }),
                }),
              ),
            },
          },
          description: '',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Get a webhook',
      tags: ['webhooks'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/webhooks/:id',
    describeRoute({
      description: 'Deletes a webhook',
      operationId: 'deleteWebhook',
      responses: {
        '204': { description: '' },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Deletes a webhook',
      tags: ['webhooks'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
