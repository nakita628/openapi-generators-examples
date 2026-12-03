import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type({
                  checks: type(
                    type({
                      'completedAt?': 'number',
                      'conclusion?':
                        "'canceled' | 'failed' | 'neutral' | 'succeeded' | 'skipped' | 'stale'",
                      createdAt: 'number',
                      'detailsUrl?': 'string',
                      id: 'string',
                      integrationId: 'string',
                      name: 'string',
                      'output?': type({
                        'metrics?': type({
                          CLS: type({
                            'previousValue?': 'number',
                            source: "'web-vitals'",
                            value: 'number | null',
                          }),
                          FCP: type({
                            'previousValue?': 'number',
                            source: "'web-vitals'",
                            value: 'number | null',
                          }),
                          LCP: type({
                            'previousValue?': 'number',
                            source: "'web-vitals'",
                            value: 'number | null',
                          }),
                          TBT: type({
                            'previousValue?': 'number',
                            source: "'web-vitals'",
                            value: 'number | null',
                          }),
                          'virtualExperienceScore?': type({
                            'previousValue?': 'number',
                            source: "'web-vitals'",
                            value: 'number | null',
                          }),
                        }),
                      }),
                      'path?': 'string',
                      rerequestable: 'boolean',
                      'startedAt?': 'number',
                      status: "'registered' | 'running' | 'completed'",
                      updatedAt: 'number',
                    }),
                  ).array(),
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
      type({ deploymentId: type('string').describe('The deployment to get all checks for') }),
    ),
    validator('query', type({ 'teamId?': 'string' })),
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
                type({
                  blocking: 'boolean',
                  'completedAt?': 'number',
                  'conclusion?':
                    "'canceled' | 'failed' | 'neutral' | 'succeeded' | 'skipped' | 'stale'",
                  createdAt: 'number',
                  deploymentId: 'string',
                  'detailsUrl?': 'string',
                  'externalId?': 'string',
                  id: 'string',
                  integrationId: 'string',
                  name: 'string',
                  'output?': type({
                    'metrics?': type({
                      CLS: type({
                        'previousValue?': 'number',
                        source: "'web-vitals'",
                        value: 'number | null',
                      }),
                      FCP: type({
                        'previousValue?': 'number',
                        source: "'web-vitals'",
                        value: 'number | null',
                      }),
                      LCP: type({
                        'previousValue?': 'number',
                        source: "'web-vitals'",
                        value: 'number | null',
                      }),
                      TBT: type({
                        'previousValue?': 'number',
                        source: "'web-vitals'",
                        value: 'number | null',
                      }),
                      'virtualExperienceScore?': type({
                        'previousValue?': 'number',
                        source: "'web-vitals'",
                        value: 'number | null',
                      }),
                    }),
                  }),
                  'path?': 'string',
                  'rerequestable?': 'boolean',
                  'startedAt?': 'number',
                  status: "'registered' | 'running' | 'completed'",
                  updatedAt: 'number',
                }).describe('From T, pick a set of properties whose keys are in the union K'),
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
      type({ deploymentId: type('string').describe('The deployment to create the check for.') }),
    ),
    validator('query', type({ 'teamId?': 'string' })),
    validator(
      'json',
      type({
        blocking: type('boolean').describe(
          'Whether the check should block a deployment from succeeding',
        ),
        'detailsUrl?': type('string').describe('URL to display for further details'),
        'externalId?': type('string').describe(
          'An identifier that can be used as an external reference',
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name of the check being created'),
        'path?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Path of the page that is being checked'),
        'rerequestable?': type('boolean').describe(
          'Whether a user should be able to request for the check to be rerun if it fails',
        ),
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
                type({
                  'createdAt?': 'number | null',
                  creator: 'string',
                  domain: 'string',
                  id: 'string',
                  name: 'string',
                  recordType:
                    "'A' | 'AAAA' | 'ALIAS' | 'CAA' | 'CNAME' | 'MX' | 'SRV' | 'TXT' | 'NS'",
                  'ttl?': 'number',
                  type: "'record' | 'record-sys'",
                  value: 'string',
                }).describe('From T, pick a set of properties whose keys are in the union K'),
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
      type({
        deploymentId: type('string').describe('The deployment to get the check for.'),
        checkId: type('string').describe('The check to fetch'),
      }),
    ),
    validator('query', type({ 'teamId?': 'string' })),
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
                type({
                  blocking: 'boolean',
                  'completedAt?': 'number',
                  'conclusion?':
                    "'canceled' | 'failed' | 'neutral' | 'succeeded' | 'skipped' | 'stale'",
                  createdAt: 'number',
                  deploymentId: 'string',
                  'detailsUrl?': 'string',
                  'externalId?': 'string',
                  id: 'string',
                  integrationId: 'string',
                  name: 'string',
                  'output?': type({
                    'metrics?': type({
                      CLS: type({
                        'previousValue?': 'number',
                        source: "'web-vitals'",
                        value: 'number | null',
                      }),
                      FCP: type({
                        'previousValue?': 'number',
                        source: "'web-vitals'",
                        value: 'number | null',
                      }),
                      LCP: type({
                        'previousValue?': 'number',
                        source: "'web-vitals'",
                        value: 'number | null',
                      }),
                      TBT: type({
                        'previousValue?': 'number',
                        source: "'web-vitals'",
                        value: 'number | null',
                      }),
                      'virtualExperienceScore?': type({
                        'previousValue?': 'number',
                        source: "'web-vitals'",
                        value: 'number | null',
                      }),
                    }),
                  }),
                  'path?': 'string',
                  'rerequestable?': 'boolean',
                  'startedAt?': 'number',
                  status: "'registered' | 'running' | 'completed'",
                  updatedAt: 'number',
                }).describe('From T, pick a set of properties whose keys are in the union K'),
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
      type({
        deploymentId: type('string').describe('The deployment to update the check for.'),
        checkId: type('string').describe('The check being updated'),
      }),
    ),
    validator('query', type({ 'teamId?': 'string' })),
    validator(
      'json',
      type({
        'conclusion?': type("'canceled' | 'failed' | 'neutral' | 'succeeded' | 'skipped'").describe(
          'The result of the check being run',
        ),
        'detailsUrl?': type('string').describe(
          'A URL a user may visit to see more information about the check',
        ),
        'externalId?': type('string').describe(
          'An identifier that can be used as an external reference',
        ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name of the check being created'),
        'output?': type({
          'metrics?': type({
            CLS: type({
              'previousValue?': type('number').describe(
                'Previous Cumulative Layout Shift value to display a delta',
              ),
              source: "'web-vitals'",
              value: type('number | null').describe('Cumulative Layout Shift value'),
            }),
            FCP: type({
              'previousValue?': type('number').describe(
                'Previous First Contentful Paint value to display a delta',
              ),
              source: "'web-vitals'",
              value: type('number | null').describe('First Contentful Paint value'),
            }),
            LCP: type({
              'previousValue?': type('number').describe(
                'Previous Largest Contentful Paint value to display a delta',
              ),
              source: "'web-vitals'",
              value: type('number | null').describe('Largest Contentful Paint value'),
            }),
            TBT: type({
              'previousValue?': type('number').describe(
                'Previous Total Blocking Time value to display a delta',
              ),
              source: "'web-vitals'",
              value: type('number | null').describe('Total Blocking Time value'),
            }),
            'virtualExperienceScore?': type({
              'previousValue?': type('number.integer >= 0 & number.integer <= 100').describe(
                'A previous Virtual Experience Score value to display a delta, between 0 and 100',
              ),
              source: "'web-vitals'",
              value: type('number.integer >= 0 & number.integer <= 100 | null').describe(
                'The calculated Virtual Experience Score value, between 0 and 100',
              ),
            }),
            '+': 'reject',
          }).describe('Metrics about the page'),
        }).describe('The results of the check Run'),
        'path?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Path of the page that is being checked'),
        'status?': type("'running' | 'completed'").describe('The current status of the check'),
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
        '200': { content: { 'application/json': { schema: resolver(type({})) } }, description: '' },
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
      type({
        deploymentId: type('string').describe('The deployment to rerun the check for.'),
        checkId: type('string').describe('The check to rerun'),
      }),
    ),
    validator('query', type({ 'teamId?': 'string' })),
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
                type({
                  'createdAt?': 'number | null',
                  creator: 'string',
                  domain: 'string',
                  id: 'string',
                  name: 'string',
                  recordType:
                    "'A' | 'AAAA' | 'ALIAS' | 'CAA' | 'CNAME' | 'MX' | 'SRV' | 'TXT' | 'NS'",
                  'ttl?': 'number',
                  type: "'record' | 'record-sys'",
                  value: 'string',
                }).describe('From T, pick a set of properties whose keys are in the union K'),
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
    validator('param', type({ recordId: type('string').describe('The id of the DNS record') })),
    validator('query', type({ 'teamId?': 'string' })),
    validator(
      'json',
      type({
        'mxPriority?': type('number.integer | null').describe(
          'The MX priority value of the DNS record',
        ),
        'name?': type('string | null').describe('The name of the DNS record'),
        'srv?': type(
          type({
            port: type('number.integer | null').describe(''),
            priority: type('number.integer | null').describe(''),
            target: type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            )
              .or('null')
              .describe(''),
            weight: type('number.integer | null').describe(''),
            '+': 'reject',
          }),
        ).or('null'),
        'ttl?': type('number.integer >= 60 & number.integer <= 2147483647 | null').describe(
          'The Time to live (TTL) value of the DNS record',
        ),
        'type?': type(
          "'A' | 'AAAA' | 'ALIAS' | 'CAA' | 'CNAME' | 'MX' | 'SRV' | 'TXT' | 'NS' | null",
        ).describe('The type of the DNS record'),
        'value?': type('string | null').describe('The value of the DNS record'),
        '+': 'reject',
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
                type(
                  type({
                    'completedAt?': type('number').describe(
                      'A timestamp that tells you when the configuration was installed successfully',
                    ),
                    createdAt: type('number').describe(
                      'A timestamp that tells you when the configuration was created',
                    ),
                    'deletedAt?': type('number | null').describe(
                      'A timestamp that tells you when the configuration was updated.',
                    ),
                    'disabledAt?': type('number').describe(
                      "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
                    ),
                    id: type('string').describe('The unique identifier of the configuration'),
                    integrationId: type('string').describe(
                      'The unique identifier of the app the configuration was created for',
                    ),
                    'oauthConfiguration?': type('boolean').describe(
                      'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
                    ),
                    ownerId: type('string').describe(
                      'The user or team ID that owns the configuration',
                    ),
                    'projects?': type('string[]').describe(
                      'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
                    ),
                    'removedLogDrainsAt?': 'number',
                    'removedProjectEnvsAt?': 'number',
                    'removedTokensAt?': 'number',
                    'removedWebhooksAt?': 'number',
                    scopes: type('string[]').describe(
                      'The resources that are allowed to be accessed by the configuration.',
                    ),
                    'scopesQueue?': type(
                      type({
                        'confirmedAt?': 'number',
                        note: 'string',
                        requestedAt: 'number',
                        scopes: type({
                          added: type(
                            type.enumerated(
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
                            ),
                          ).array(),
                          upgraded: type(
                            type.enumerated(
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
                            ),
                          ).array(),
                        }),
                      }),
                    ).array(),
                    slug: type('string').describe(
                      'The slug of the integration the configuration is created for.',
                    ),
                    'source?': type(
                      "'marketplace' | 'deploy-button' | 'oauth' | 'external'",
                    ).describe(
                      'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
                    ),
                    'teamId?': type('string | null').describe(
                      'When the configuration was created for a team, this will show the ID of the team.',
                    ),
                    type: "'integration-configuration'",
                    updatedAt: type('number').describe(
                      'A timestamp that tells you when the configuration was updated.',
                    ),
                    userId: type('string').describe(
                      'The ID of the user that created the configuration.',
                    ),
                  }).describe('Make all properties in T optional'),
                ).or(
                  type({
                    'canConfigureOpenTelemetry?': 'boolean',
                    'completedAt?': type('number').describe(
                      'A timestamp that tells you when the configuration was installed successfully',
                    ),
                    createdAt: type('number').describe(
                      'A timestamp that tells you when the configuration was created',
                    ),
                    'disabledAt?': type('number').describe(
                      "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
                    ),
                    id: type('string').describe('The unique identifier of the configuration'),
                    integrationId: type('string').describe(
                      'The unique identifier of the app the configuration was created for',
                    ),
                    'oauthConfiguration?': type('boolean').describe(
                      'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
                    ),
                    ownerId: type('string').describe(
                      'The user or team ID that owns the configuration',
                    ),
                    projectSelection: type("'selected' | 'all'").describe(
                      'A string representing the permission for projects. Possible values are `all` or `selected`.',
                    ),
                    'projects?': type('string[]').describe(
                      'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
                    ),
                    scopes: type('string[]').describe(
                      'The resources that are allowed to be accessed by the configuration.',
                    ),
                    slug: type('string').describe(
                      'The slug of the integration the configuration is created for.',
                    ),
                    'source?': type(
                      "'marketplace' | 'deploy-button' | 'oauth' | 'external'",
                    ).describe(
                      'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
                    ),
                    'teamId?': type('string | null').describe(
                      'When the configuration was created for a team, this will show the ID of the team.',
                    ),
                    updatedAt: type('number').describe(
                      'A timestamp that tells you when the configuration was updated.',
                    ),
                    userId: type('string').describe(
                      'The ID of the user that created the configuration.',
                    ),
                  }),
                ),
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
    validator('param', type({ id: type('string').describe('ID of the configuration to check') })),
    validator('query', type({ 'teamId?': 'string' })),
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
    validator('param', type({ id: 'string' })),
    validator('query', type({ 'teamId?': 'string' })),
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
                type(
                  type(
                    type({
                      'completedAt?': type('number').describe(
                        'A timestamp that tells you when the configuration was installed successfully',
                      ),
                      createdAt: type('number').describe(
                        'A timestamp that tells you when the configuration was created',
                      ),
                      'deletedAt?': type('number | null').describe(
                        'A timestamp that tells you when the configuration was updated.',
                      ),
                      'disabledAt?': type('number').describe(
                        "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
                      ),
                      id: type('string').describe('The unique identifier of the configuration'),
                      integrationId: type('string').describe(
                        'The unique identifier of the app the configuration was created for',
                      ),
                      'oauthConfiguration?': type('boolean').describe(
                        'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
                      ),
                      ownerId: type('string').describe(
                        'The user or team ID that owns the configuration',
                      ),
                      'projects?': type('string[]').describe(
                        'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
                      ),
                      'removedLogDrainsAt?': 'number',
                      'removedProjectEnvsAt?': 'number',
                      'removedTokensAt?': 'number',
                      'removedWebhooksAt?': 'number',
                      scopes: type('string[]').describe(
                        'The resources that are allowed to be accessed by the configuration.',
                      ),
                      'scopesQueue?': type(
                        type({
                          'confirmedAt?': 'number',
                          note: 'string',
                          requestedAt: 'number',
                          scopes: type({
                            added: type(
                              type.enumerated(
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
                              ),
                            ).array(),
                            upgraded: type(
                              type.enumerated(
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
                              ),
                            ).array(),
                          }),
                        }),
                      ).array(),
                      slug: type('string').describe(
                        'The slug of the integration the configuration is created for.',
                      ),
                      'source?': type(
                        "'marketplace' | 'deploy-button' | 'oauth' | 'external'",
                      ).describe(
                        'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
                      ),
                      'teamId?': type('string | null').describe(
                        'When the configuration was created for a team, this will show the ID of the team.',
                      ),
                      type: "'integration-configuration'",
                      updatedAt: type('number').describe(
                        'A timestamp that tells you when the configuration was updated.',
                      ),
                      userId: type('string').describe(
                        'The ID of the user that created the configuration.',
                      ),
                    }).describe('Make all properties in T optional'),
                  ).array(),
                ).or(
                  type(
                    type({
                      'completedAt?': type('number').describe(
                        'A timestamp that tells you when the configuration was installed successfully',
                      ),
                      createdAt: type('number').describe(
                        'A timestamp that tells you when the configuration was created',
                      ),
                      'deletedAt?': type('number | null').describe(
                        'A timestamp that tells you when the configuration was updated.',
                      ),
                      'disabledAt?': type('number').describe(
                        "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
                      ),
                      id: type('string').describe('The unique identifier of the configuration'),
                      integration: type({
                        'assignedBetaLabelAt?': 'number',
                        category: 'string',
                        'flags?': 'string[]',
                        icon: 'string',
                        isLegacy: 'boolean',
                        name: 'string',
                      }),
                      integrationId: type('string').describe(
                        'The unique identifier of the app the configuration was created for',
                      ),
                      'oauthConfiguration?': type('boolean').describe(
                        'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
                      ),
                      ownerId: type('string').describe(
                        'The user or team ID that owns the configuration',
                      ),
                      'projects?': type('string[]').describe(
                        'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
                      ),
                      'removedLogDrainsAt?': 'number',
                      'removedProjectEnvsAt?': 'number',
                      'removedTokensAt?': 'number',
                      'removedWebhooksAt?': 'number',
                      scopes: type('string[]').describe(
                        'The resources that are allowed to be accessed by the configuration.',
                      ),
                      'scopesQueue?': type(
                        type({
                          'confirmedAt?': 'number',
                          note: 'string',
                          requestedAt: 'number',
                          scopes: type({
                            added: type(
                              type.enumerated(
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
                              ),
                            ).array(),
                            upgraded: type(
                              type.enumerated(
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
                              ),
                            ).array(),
                          }),
                        }),
                      ).array(),
                      slug: type('string').describe(
                        'The slug of the integration the configuration is created for.',
                      ),
                      'source?': type(
                        "'marketplace' | 'deploy-button' | 'oauth' | 'external'",
                      ).describe(
                        'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
                      ),
                      'teamId?': type('string | null').describe(
                        'When the configuration was created for a team, this will show the ID of the team.',
                      ),
                      type: "'integration-configuration'",
                      updatedAt: type('number').describe(
                        'A timestamp that tells you when the configuration was updated.',
                      ),
                      userId: type('string').describe(
                        'The ID of the user that created the configuration.',
                      ),
                    }),
                  ).array(),
                ),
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
    validator('query', type({ view: "'account' | 'project'", 'teamId?': 'string' })),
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
                type(
                  type({
                    id: 'string | number',
                    'name?': 'string',
                    ownerType: 'string',
                    provider: 'string',
                    slug: 'string',
                  }),
                ).array(),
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
      type({ 'provider?': "'github' | 'gitlab' | 'bitbucket'", 'teamId?': 'string' }),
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
    validator('param', type({ id: type('string').describe('ID of the log drain to be deleted') })),
    validator('query', type({ 'teamId?': 'string' })),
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
                type({
                  gitAccount: type({
                    namespaceId: 'string | number | null',
                    provider: "'github' | 'gitlab' | 'bitbucket'",
                  }),
                  repos: type(
                    type({
                      defaultBranch: 'string',
                      id: 'string | number',
                      name: 'string',
                      namespace: 'string',
                      ownerType: "'team' | 'user'",
                      private: 'boolean',
                      slug: 'string',
                      updatedAt: 'number',
                      url: 'string',
                    }),
                  ).array(),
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
      type({
        'query?': 'string',
        'namespaceId?': type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              type('string'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
        'provider?': "'github' | 'gitlab' | 'bitbucket'",
        'installationId?': 'string',
        'teamId?': 'string',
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
                type(
                  type({
                    'branch?': type('string').describe('The branch to filter logs by'),
                    'configurationId?': type('string').describe(
                      'The ID of the related integration configuration',
                    ),
                    createdAt: type('number').describe(
                      'A number containing the date when the log-drain was created in in milliseconds',
                    ),
                    deliveryFormat: type("'json' | 'ndjson' | 'syslog'").describe(
                      'The log-drain defined delivery format',
                    ),
                    'environment?': type("'preview' | 'production'").describe(
                      'The environment to filter logs by',
                    ),
                    'headers?': type({ '[string]': 'string' }).describe(
                      'Construct a type with a set of properties K of type T',
                    ),
                    id: type('string').describe('The log-drain id'),
                    ownerId: type('string').describe(
                      'The unique ID of the team the deployment belongs to',
                    ),
                    'projectIds?': type('string[]').describe(
                      'The ID of the projects the deployment is associated with',
                    ),
                    'sources?': type(
                      type("'static' | 'lambda' | 'build' | 'edge' | 'external'").describe(
                        'The log-drain defined sources',
                      ),
                    )
                      .array()
                      .describe('The log-drain defined sources'),
                    type: type("'json' | 'ndjson' | 'syslog'").describe(
                      'The log-drain defined delivery format',
                    ),
                    url: type('string').describe('A string with the URL of the log-drain'),
                  }),
                ).array(),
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
      type({ 'projectId?': type('string').and(/^[a-zA-z0-9_]+$/), 'teamId?': 'string' }),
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
                type({
                  'branch?': type('string').describe('The branch to filter logs by'),
                  'configurationId?': type('string').describe(
                    'The ID of the related integration configuration',
                  ),
                  createdAt: type('number').describe(
                    'A number containing the date when the log-drain was created in in milliseconds',
                  ),
                  deliveryFormat: type("'json' | 'ndjson' | 'syslog'").describe(
                    'The log-drain defined delivery format',
                  ),
                  'environment?': type("'preview' | 'production'").describe(
                    'The environment to filter logs by',
                  ),
                  'headers?': type({ '[string]': 'string' }).describe(
                    'The key/value pairs that will be sent as headers to the log-drain',
                  ),
                  id: type('string').describe('The log-drain id'),
                  ownerId: type('string').describe(
                    'The unique ID of the team the deployment belongs to',
                  ),
                  'projectIds?': type('string[]').describe(
                    'The ID of the projects the deployment is associated with',
                  ),
                  'secret?': type('string').describe(
                    'The secret to validate the log-drain payload',
                  ),
                  'sources?': type(
                    type("'static' | 'lambda' | 'build' | 'edge' | 'external'").describe(
                      'The log-drain defined sources',
                    ),
                  )
                    .array()
                    .describe('The log-drain defined sources'),
                  type: type("'json' | 'ndjson' | 'syslog'").describe(
                    'The log-drain defined delivery format',
                  ),
                  url: type('string').describe('A string with the URL of the log-drain'),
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
    validator('query', type({ 'teamId?': 'string' })),
    validator(
      'json',
      type({
        'branch?': type('string').describe('The branch regexp of log drain'),
        deliveryFormat: type("'json' | 'ndjson'").describe('The delivery log format'),
        'environment?': type("'preview' | 'production'").describe('The environment of log drain'),
        'headers?': type({ '[string]': 'string' }).describe(
          'Headers to be sent together with the request',
        ),
        'projectIds?': type(type(type('string').and(/^[a-zA-z0-9_]+$/)).array()).and(
          type('1 <= unknown[] <= 50'),
        ),
        sources: type(type("'static' | 'lambda' | 'build' | 'edge' | 'external'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        url: type('string.url')
          .and(/^(http|https)?:\/\//)
          .describe('The log drain url'),
        '+': 'reject',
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
                type({
                  'branch?': type('string').describe('The branch to filter logs by'),
                  'configurationId?': type('string').describe(
                    'The ID of the related integration configuration',
                  ),
                  createdAt: type('number').describe(
                    'A number containing the date when the log-drain was created in in milliseconds',
                  ),
                  deliveryFormat: type("'json' | 'ndjson' | 'syslog'").describe(
                    'The log-drain defined delivery format',
                  ),
                  'environment?': type("'preview' | 'production'").describe(
                    'The environment to filter logs by',
                  ),
                  'headers?': type({ '[string]': 'string' }).describe(
                    'Construct a type with a set of properties K of type T',
                  ),
                  id: type('string').describe('The log-drain id'),
                  ownerId: type('string').describe(
                    'The unique ID of the team the deployment belongs to',
                  ),
                  'projectIds?': type('string[]').describe(
                    'The ID of the projects the deployment is associated with',
                  ),
                  'sources?': type(
                    type("'static' | 'lambda' | 'build' | 'edge' | 'external'").describe(
                      'The log-drain defined sources',
                    ),
                  )
                    .array()
                    .describe('The log-drain defined sources'),
                  type: type("'json' | 'ndjson' | 'syslog'").describe(
                    'The log-drain defined delivery format',
                  ),
                  url: type('string').describe('A string with the URL of the log-drain'),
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
    validator('param', type({ id: 'string' })),
    validator('query', type({ 'teamId?': 'string' })),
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
    validator('param', type({ id: 'string' })),
    validator('query', type({ 'teamId?': 'string' })),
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
                type({
                  'configurationId?': 'string | null',
                  'createdAt?': 'number',
                  'createdBy?': 'string | null',
                  'decrypted?': type('boolean').describe('Whether `value` is decrypted.'),
                  'edgeConfigId?': 'string | null',
                  'edgeConfigTokenId?': 'string | null',
                  'gitBranch?': 'string',
                  'id?': 'string',
                  key: 'string',
                  'target?': type(
                    type(
                      "'production' | 'preview' | 'development' | 'preview' | 'development'",
                    ).array(),
                  ).or("'production' | 'preview' | 'development' | 'preview' | 'development'"),
                  type: "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
                  'updatedAt?': 'number',
                  'updatedBy?': 'string | null',
                  value: 'string',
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
      type({
        idOrName: type('string').describe('The unique project identifier or the project name'),
        id: type('string').describe(
          'The unique ID for the environment variable to get the decrypted value.',
        ),
      }),
    ),
    validator('query', type({ 'teamId?': 'string' })),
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
                type({ id: type('string').describe('Id of the created team') }).describe(
                  'The team was created successfuly',
                ),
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
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'The desired name for the Team. It will be generated from the provided slug if nothing is provided',
          ),
        slug: type('string')
          .narrow((data, ctx) => [...data].length <= 48 || ctx.mustBe('at most 48 characters'))
          .describe('The desired slug for the Team'),
        '+': 'reject',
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
                type({ id: type('string').describe('The ID of the deleted Team') }).describe(
                  'The Team was successfuly deleted',
                ),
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
    validator('param', type({ teamId: 'string' })),
    validator(
      'json',
      type({
        'reasons?': type(
          type({
            description: type('string').describe(
              'Description of the reason why the team is being deleted.',
            ),
            slug: type('string').describe(
              'Idenitifier slug of the reason why the team is being deleted.',
            ),
            '+': 'reject',
          }).describe('An object describing the reason why the team is being deleted.'),
        )
          .array()
          .describe(
            'Optional array of objects that describe the reason why the team is being deleted.',
          ),
        '+': 'reject',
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
              schema: resolver(type({ id: type('string').describe('ID of the team.') })),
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
      type({ inviteId: type('string').describe('The Team invite code ID.'), teamId: 'string' }),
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
                type({
                  email: type('string').describe('The email of the invited user'),
                  role: type('string').describe('The role used for the invitation'),
                  uid: type('string').describe('The ID of the invited user'),
                  username: type('string').describe('The username of the invited user'),
                }).describe('The member was successfully added to the team'),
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
    validator('param', type({ teamId: 'string' })),
    validator(
      'json',
      type({
        'email?': type('string.email').describe('The email address of the user to invite'),
        'role?': 'unknown',
        'uid?': type('string').describe('The id of the user to invite'),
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
                type({
                  from: type('string').describe('The origin of how the user joined.'),
                  name: type('string').describe('The name of the team the user joined.'),
                  slug: type('string').describe('The slug of the team the user joined.'),
                  teamId: type('string').describe('The ID of the team the user joined.'),
                }).describe('Successfully joined a team.'),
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
    validator('param', type({ teamId: 'string' })),
    validator(
      'json',
      type({
        'inviteCode?': type('string').describe('The invite code to join the team.'),
        'teamId?': type('string').describe('The team ID.'),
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
              schema: resolver(type({ id: type('string').describe('ID of the team.') })),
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
      type({ uid: type('string').describe('The user ID of the member.'), teamId: 'string' }),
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
              schema: resolver(type({ id: type('string').describe('ID of the team.') })),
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
      type({ uid: type('string').describe('The ID of the member.'), teamId: 'string' }),
    ),
    validator(
      'json',
      type({
        'confirmed?': type('true').describe('Accept a user who requested access to the team.'),
        'joinedFrom?': type({ 'ssoUserId?': 'null', '+': 'reject' }),
        'role?': type('string').describe('The role in the team of the member.'),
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
                type({
                  'accessRequestedAt?': 'number',
                  bitbucket: type(type({ 'login?': 'string' })).or('null'),
                  'confirmed?': 'boolean',
                  github: type(type({ 'login?': 'string' })).or('null'),
                  gitlab: type(type({ 'login?': 'string' })).or('null'),
                  'joinedFrom?': type({
                    'commitId?': 'string',
                    'dsyncConnectedAt?': 'number',
                    'dsyncUserId?': 'string',
                    'gitUserId?': 'string | number',
                    'gitUserLogin?': 'string',
                    'idpUserId?': 'string',
                    origin:
                      "'import' | 'teams' | 'github' | 'gitlab' | 'bitbucket' | 'feedback' | 'mail' | 'link' | 'saml' | 'dsync'",
                    'repoId?': 'string',
                    'repoPath?': 'string',
                    'ssoConnectedAt?': 'number',
                    'ssoUserId?': 'string',
                  }),
                  teamName: 'string',
                  teamSlug: 'string',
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
    validator('param', type({ teamId: 'string' })),
    validator(
      'json',
      type({
        joinedFrom: type({
          'commitId?': type('string').describe('The commit sha if the origin is a git provider.'),
          'gitUserId?': type('string | number').describe(
            'The ID of the Git account of the user who requests access.',
          ),
          'gitUserLogin?': type('string').describe(
            'The login name for the Git account of the user who requests access.',
          ),
          origin: type(
            "'import' | 'teams' | 'github' | 'gitlab' | 'bitbucket' | 'feedback'",
          ).describe('The origin of the request.'),
          'repoId?': type('string').describe(
            'The ID of the repository for the given Git provider.',
          ),
          'repoPath?': type('string').describe(
            'The path to the repository for the given Git provider.',
          ),
          '+': 'reject',
        }),
        '+': 'reject',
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
                type({
                  accessRequestedAt: type('number').describe(
                    'Timestamp in milliseconds when the user requested access to the team.',
                  ),
                  bitbucket: type(type({ 'login?': 'string' }))
                    .or('null')
                    .describe('Map of the connected Bitbucket account.'),
                  confirmed: type('boolean').describe(
                    "Current status of the membership. Will be `true` if confirmed, if pending it'll be `false`.",
                  ),
                  github: type(type({ 'login?': 'string' }))
                    .or('null')
                    .describe('Map of the connected GitHub account.'),
                  gitlab: type(type({ 'login?': 'string' }))
                    .or('null')
                    .describe('Map of the connected GitLab account.'),
                  joinedFrom: type({
                    'commitId?': 'string',
                    'dsyncConnectedAt?': 'number',
                    'dsyncUserId?': 'string',
                    'gitUserId?': 'string | number',
                    'gitUserLogin?': 'string',
                    'idpUserId?': 'string',
                    origin:
                      "'import' | 'mail' | 'link' | 'teams' | 'github' | 'gitlab' | 'bitbucket' | 'saml' | 'dsync' | 'feedback'",
                    'repoId?': 'string',
                    'repoPath?': 'string',
                    'ssoConnectedAt?': 'number',
                    'ssoUserId?': 'string',
                  }).describe('A map that describes the origin from where the user joined.'),
                  teamName: type('string').describe('The name of the team.'),
                  teamSlug: type('string').describe('The slug of the team.'),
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
    validator('param', type({ userId: 'string', teamId: 'string' })),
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
                type({
                  email: type('string').describe(
                    'Email address of the User who has initiated deletion.',
                  ),
                  id: type('string').describe(
                    'Unique identifier of the User who has initiated deletion.',
                  ),
                  message: type('string').describe('User deletion progress status.'),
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
      type({
        'reasons?': type(
          type({
            description: type('string').describe(
              'Description of the reason why the User account is being deleted.',
            ),
            slug: type('string').describe(
              'Idenitifier slug of the reason why the User account is being deleted.',
            ),
            '+': 'reject',
          }).describe('An object describing the reason why the User account is being deleted.'),
        )
          .array()
          .describe(
            'Optional array of objects that describe the reason why the User account is being deleted.',
          ),
        '+': 'reject',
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
                type(
                  type(
                    type({
                      createdAt: type('number').describe(
                        'A number containing the date when the webhook was created in in milliseconds',
                      ),
                      events: type(
                        type
                          .enumerated(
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
                          )
                          .describe('The webhooks events'),
                      )
                        .array()
                        .describe('The webhooks events'),
                      id: type('string').describe('The webhook id'),
                      ownerId: type('string').describe(
                        'The unique ID of the team the webhook belongs to',
                      ),
                      'projectIds?': type('string[]').describe(
                        'The ID of the projects the webhook is associated with',
                      ),
                      projectsMetadata: type(
                        type(
                          type({
                            'framework?': type(
                              type.enumerated(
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
                              ),
                            ).or('null'),
                            id: 'string',
                            'latestDeployment?': 'string',
                            name: 'string',
                          }),
                        ).array(),
                      ).or('null'),
                      updatedAt: type('number').describe(
                        'A number containing the date when the webhook was updated in in milliseconds',
                      ),
                      url: type('string').describe('A string with the URL of the webhook'),
                    }),
                  ).array(),
                ).or(
                  type(
                    type({
                      createdAt: type('number').describe(
                        'A number containing the date when the webhook was created in in milliseconds',
                      ),
                      events: type(
                        type
                          .enumerated(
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
                          )
                          .describe('The webhooks events'),
                      )
                        .array()
                        .describe('The webhooks events'),
                      id: type('string').describe('The webhook id'),
                      ownerId: type('string').describe(
                        'The unique ID of the team the webhook belongs to',
                      ),
                      'projectIds?': type('string[]').describe(
                        'The ID of the projects the webhook is associated with',
                      ),
                      updatedAt: type('number').describe(
                        'A number containing the date when the webhook was updated in in milliseconds',
                      ),
                      url: type('string').describe('A string with the URL of the webhook'),
                    }),
                  ).array(),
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
      summary: 'Get a list of webhooks',
      tags: ['webhooks'],
    }),
    validator(
      'query',
      type({ 'projectId?': type('string').and(/^[a-zA-z0-9_]+$/), 'teamId?': 'string' }),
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
                type({
                  createdAt: type('number').describe(
                    'A number containing the date when the webhook was created in in milliseconds',
                  ),
                  events: type(
                    type
                      .enumerated(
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
                      )
                      .describe('The webhooks events'),
                  )
                    .array()
                    .describe('The webhooks events'),
                  id: type('string').describe('The webhook id'),
                  ownerId: type('string').describe(
                    'The unique ID of the team the webhook belongs to',
                  ),
                  'projectIds?': type('string[]').describe(
                    'The ID of the projects the webhook is associated with',
                  ),
                  secret: type('string').describe('The webhook secret used to sign the payload'),
                  updatedAt: type('number').describe(
                    'A number containing the date when the webhook was updated in in milliseconds',
                  ),
                  url: type('string').describe('A string with the URL of the webhook'),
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
    validator('query', type({ 'teamId?': 'string' })),
    validator(
      'json',
      type({
        events: type(
          type(
            type.enumerated(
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
            ),
          ).array(),
        ).and(type('unknown[] >= 1')),
        'projectIds?': type(type(type('string').and(/^[a-zA-z0-9_]+$/)).array()).and(
          type('1 <= unknown[] <= 50'),
        ),
        url: type('string.url').and(/^https?:\/\//),
        '+': 'reject',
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
                type({
                  createdAt: type('number').describe(
                    'A number containing the date when the webhook was created in in milliseconds',
                  ),
                  events: type(
                    type
                      .enumerated(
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
                      )
                      .describe('The webhooks events'),
                  )
                    .array()
                    .describe('The webhooks events'),
                  id: type('string').describe('The webhook id'),
                  ownerId: type('string').describe(
                    'The unique ID of the team the webhook belongs to',
                  ),
                  'projectIds?': type('string[]').describe(
                    'The ID of the projects the webhook is associated with',
                  ),
                  updatedAt: type('number').describe(
                    'A number containing the date when the webhook was updated in in milliseconds',
                  ),
                  url: type('string').describe('A string with the URL of the webhook'),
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
    validator('param', type({ id: 'string' })),
    validator('query', type({ 'teamId?': 'string' })),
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
    validator('param', type({ id: 'string' })),
    validator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
