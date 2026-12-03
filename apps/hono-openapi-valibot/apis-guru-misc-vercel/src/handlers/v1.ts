import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.object({
                  checks: v.array(
                    v.object({
                      completedAt: v.optional(v.number()),
                      conclusion: v.optional(
                        v.picklist([
                          'canceled',
                          'failed',
                          'neutral',
                          'succeeded',
                          'skipped',
                          'stale',
                        ]),
                      ),
                      createdAt: v.number(),
                      detailsUrl: v.optional(v.string()),
                      id: v.string(),
                      integrationId: v.string(),
                      name: v.string(),
                      output: v.optional(
                        v.partial(
                          v.object({
                            metrics: v.object({
                              CLS: v.object({
                                previousValue: v.optional(v.number()),
                                source: v.literal('web-vitals'),
                                value: v.nullable(v.number()),
                              }),
                              FCP: v.object({
                                previousValue: v.optional(v.number()),
                                source: v.literal('web-vitals'),
                                value: v.nullable(v.number()),
                              }),
                              LCP: v.object({
                                previousValue: v.optional(v.number()),
                                source: v.literal('web-vitals'),
                                value: v.nullable(v.number()),
                              }),
                              TBT: v.object({
                                previousValue: v.optional(v.number()),
                                source: v.literal('web-vitals'),
                                value: v.nullable(v.number()),
                              }),
                              virtualExperienceScore: v.optional(
                                v.object({
                                  previousValue: v.optional(v.number()),
                                  source: v.literal('web-vitals'),
                                  value: v.nullable(v.number()),
                                }),
                              ),
                            }),
                          }),
                        ),
                      ),
                      path: v.optional(v.string()),
                      rerequestable: v.boolean(),
                      startedAt: v.optional(v.number()),
                      status: v.picklist(['registered', 'running', 'completed']),
                      updatedAt: v.number(),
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
      v.object({
        deploymentId: v.pipe(
          v.string(),
          v.description('The deployment to get all checks for'),
          v.metadata({ examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'] }),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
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
                v.pipe(
                  v.object({
                    blocking: v.boolean(),
                    completedAt: v.optional(v.number()),
                    conclusion: v.optional(
                      v.picklist([
                        'canceled',
                        'failed',
                        'neutral',
                        'succeeded',
                        'skipped',
                        'stale',
                      ]),
                    ),
                    createdAt: v.number(),
                    deploymentId: v.string(),
                    detailsUrl: v.optional(v.string()),
                    externalId: v.optional(v.string()),
                    id: v.string(),
                    integrationId: v.string(),
                    name: v.string(),
                    output: v.optional(
                      v.partial(
                        v.object({
                          metrics: v.object({
                            CLS: v.object({
                              previousValue: v.optional(v.number()),
                              source: v.literal('web-vitals'),
                              value: v.nullable(v.number()),
                            }),
                            FCP: v.object({
                              previousValue: v.optional(v.number()),
                              source: v.literal('web-vitals'),
                              value: v.nullable(v.number()),
                            }),
                            LCP: v.object({
                              previousValue: v.optional(v.number()),
                              source: v.literal('web-vitals'),
                              value: v.nullable(v.number()),
                            }),
                            TBT: v.object({
                              previousValue: v.optional(v.number()),
                              source: v.literal('web-vitals'),
                              value: v.nullable(v.number()),
                            }),
                            virtualExperienceScore: v.optional(
                              v.object({
                                previousValue: v.optional(v.number()),
                                source: v.literal('web-vitals'),
                                value: v.nullable(v.number()),
                              }),
                            ),
                          }),
                        }),
                      ),
                    ),
                    path: v.optional(v.string()),
                    rerequestable: v.optional(v.boolean()),
                    startedAt: v.optional(v.number()),
                    status: v.picklist(['registered', 'running', 'completed']),
                    updatedAt: v.number(),
                  }),
                  v.description('From T, pick a set of properties whose keys are in the union K'),
                ),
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
      v.object({
        deploymentId: v.pipe(
          v.string(),
          v.description('The deployment to create the check for.'),
          v.metadata({ examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'] }),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
    validator(
      'json',
      v.object({
        blocking: v.pipe(
          v.boolean(),
          v.description('Whether the check should block a deployment from succeeding'),
          v.metadata({ examples: [true] }),
        ),
        detailsUrl: v.optional(
          v.pipe(
            v.string(),
            v.description('URL to display for further details'),
            v.metadata({ examples: ['http://example.com'] }),
          ),
        ),
        externalId: v.optional(
          v.pipe(
            v.string(),
            v.description('An identifier that can be used as an external reference'),
            v.metadata({ examples: ['1234abc'] }),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The name of the check being created'),
          v.metadata({ examples: ['Performance Check'] }),
        ),
        path: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Path of the page that is being checked'),
            v.metadata({ examples: ['/'] }),
          ),
        ),
        rerequestable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether a user should be able to request for the check to be rerun if it fails',
            ),
            v.metadata({ examples: [true] }),
          ),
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
                v.pipe(
                  v.object({
                    createdAt: v.optional(v.nullable(v.number())),
                    creator: v.string(),
                    domain: v.string(),
                    id: v.string(),
                    name: v.string(),
                    recordType: v.picklist([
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
                    ttl: v.optional(v.number()),
                    type: v.picklist(['record', 'record-sys']),
                    value: v.string(),
                  }),
                  v.description('From T, pick a set of properties whose keys are in the union K'),
                ),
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
      v.object({
        deploymentId: v.pipe(
          v.string(),
          v.description('The deployment to get the check for.'),
          v.metadata({ examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'] }),
        ),
        checkId: v.pipe(
          v.string(),
          v.description('The check to fetch'),
          v.metadata({ examples: ['check_2qn7PZrx89yxY34vEZPD31Y9XVj6'] }),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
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
                v.pipe(
                  v.object({
                    blocking: v.boolean(),
                    completedAt: v.optional(v.number()),
                    conclusion: v.optional(
                      v.picklist([
                        'canceled',
                        'failed',
                        'neutral',
                        'succeeded',
                        'skipped',
                        'stale',
                      ]),
                    ),
                    createdAt: v.number(),
                    deploymentId: v.string(),
                    detailsUrl: v.optional(v.string()),
                    externalId: v.optional(v.string()),
                    id: v.string(),
                    integrationId: v.string(),
                    name: v.string(),
                    output: v.optional(
                      v.partial(
                        v.object({
                          metrics: v.object({
                            CLS: v.object({
                              previousValue: v.optional(v.number()),
                              source: v.literal('web-vitals'),
                              value: v.nullable(v.number()),
                            }),
                            FCP: v.object({
                              previousValue: v.optional(v.number()),
                              source: v.literal('web-vitals'),
                              value: v.nullable(v.number()),
                            }),
                            LCP: v.object({
                              previousValue: v.optional(v.number()),
                              source: v.literal('web-vitals'),
                              value: v.nullable(v.number()),
                            }),
                            TBT: v.object({
                              previousValue: v.optional(v.number()),
                              source: v.literal('web-vitals'),
                              value: v.nullable(v.number()),
                            }),
                            virtualExperienceScore: v.optional(
                              v.object({
                                previousValue: v.optional(v.number()),
                                source: v.literal('web-vitals'),
                                value: v.nullable(v.number()),
                              }),
                            ),
                          }),
                        }),
                      ),
                    ),
                    path: v.optional(v.string()),
                    rerequestable: v.optional(v.boolean()),
                    startedAt: v.optional(v.number()),
                    status: v.picklist(['registered', 'running', 'completed']),
                    updatedAt: v.number(),
                  }),
                  v.description('From T, pick a set of properties whose keys are in the union K'),
                ),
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
      v.object({
        deploymentId: v.pipe(
          v.string(),
          v.description('The deployment to update the check for.'),
          v.metadata({ examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'] }),
        ),
        checkId: v.pipe(
          v.string(),
          v.description('The check being updated'),
          v.metadata({ examples: ['check_2qn7PZrx89yxY34vEZPD31Y9XVj6'] }),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
    validator(
      'json',
      v.partial(
        v.object({
          conclusion: v.pipe(
            v.picklist(['canceled', 'failed', 'neutral', 'succeeded', 'skipped']),
            v.description('The result of the check being run'),
          ),
          detailsUrl: v.pipe(
            v.string(),
            v.description('A URL a user may visit to see more information about the check'),
            v.metadata({ examples: ['https://example.com/check/run/1234abc'] }),
          ),
          externalId: v.pipe(
            v.string(),
            v.description('An identifier that can be used as an external reference'),
            v.metadata({ examples: ['1234abc'] }),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('The name of the check being created'),
            v.metadata({ examples: ['Performance Check'] }),
          ),
          output: v.pipe(
            v.partial(
              v.object({
                metrics: v.pipe(
                  v.strictObject({
                    CLS: v.object({
                      previousValue: v.optional(
                        v.pipe(
                          v.number(),
                          v.description(
                            'Previous Cumulative Layout Shift value to display a delta',
                          ),
                          v.metadata({ examples: [2] }),
                        ),
                      ),
                      source: v.literal('web-vitals'),
                      value: v.pipe(
                        v.nullable(v.number()),
                        v.description('Cumulative Layout Shift value'),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                    FCP: v.object({
                      previousValue: v.optional(
                        v.pipe(
                          v.number(),
                          v.description('Previous First Contentful Paint value to display a delta'),
                          v.metadata({ examples: [900] }),
                        ),
                      ),
                      source: v.literal('web-vitals'),
                      value: v.pipe(
                        v.nullable(v.number()),
                        v.description('First Contentful Paint value'),
                        v.metadata({ examples: [1200] }),
                      ),
                    }),
                    LCP: v.object({
                      previousValue: v.optional(
                        v.pipe(
                          v.number(),
                          v.description(
                            'Previous Largest Contentful Paint value to display a delta',
                          ),
                          v.metadata({ examples: [1000] }),
                        ),
                      ),
                      source: v.literal('web-vitals'),
                      value: v.pipe(
                        v.nullable(v.number()),
                        v.description('Largest Contentful Paint value'),
                        v.metadata({ examples: [1200] }),
                      ),
                    }),
                    TBT: v.object({
                      previousValue: v.optional(
                        v.pipe(
                          v.number(),
                          v.description('Previous Total Blocking Time value to display a delta'),
                          v.metadata({ examples: [3500] }),
                        ),
                      ),
                      source: v.literal('web-vitals'),
                      value: v.pipe(
                        v.nullable(v.number()),
                        v.description('Total Blocking Time value'),
                        v.metadata({ examples: [3000] }),
                      ),
                    }),
                    virtualExperienceScore: v.optional(
                      v.object({
                        previousValue: v.optional(
                          v.pipe(
                            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
                            v.description(
                              'A previous Virtual Experience Score value to display a delta, between 0 and 100',
                            ),
                            v.metadata({ examples: [35] }),
                          ),
                        ),
                        source: v.literal('web-vitals'),
                        value: v.pipe(
                          v.nullable(
                            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
                          ),
                          v.description(
                            'The calculated Virtual Experience Score value, between 0 and 100',
                          ),
                          v.metadata({ examples: [30] }),
                        ),
                      }),
                    ),
                  }),
                  v.description('Metrics about the page'),
                ),
              }),
            ),
            v.description('The results of the check Run'),
          ),
          path: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Path of the page that is being checked'),
            v.metadata({ examples: ['/'] }),
          ),
          status: v.pipe(
            v.picklist(['running', 'completed']),
            v.description('The current status of the check'),
          ),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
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
      v.object({
        deploymentId: v.pipe(
          v.string(),
          v.description('The deployment to rerun the check for.'),
          v.metadata({ examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'] }),
        ),
        checkId: v.pipe(
          v.string(),
          v.description('The check to rerun'),
          v.metadata({ examples: ['check_2qn7PZrx89yxY34vEZPD31Y9XVj6'] }),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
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
                v.pipe(
                  v.object({
                    createdAt: v.optional(v.nullable(v.number())),
                    creator: v.string(),
                    domain: v.string(),
                    id: v.string(),
                    name: v.string(),
                    recordType: v.picklist([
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
                    ttl: v.optional(v.number()),
                    type: v.picklist(['record', 'record-sys']),
                    value: v.string(),
                  }),
                  v.description('From T, pick a set of properties whose keys are in the union K'),
                ),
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
      v.object({
        recordId: v.pipe(
          v.string(),
          v.description('The id of the DNS record'),
          v.metadata({ examples: ['rec_2qn7pzrx89yxy34vezpd31y9'] }),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
    validator(
      'json',
      v.partial(
        v.strictObject({
          mxPriority: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('The MX priority value of the DNS record'),
          ),
          name: v.pipe(
            v.nullable(v.string()),
            v.description('The name of the DNS record'),
            v.metadata({ examples: ['example-1'] }),
          ),
          srv: v.nullable(
            v.strictObject({
              port: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('')),
              priority: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('')),
              target: v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
                v.description(''),
                v.metadata({ examples: ['example2.com.'] }),
              ),
              weight: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('')),
            }),
          ),
          ttl: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(2147483647))),
            v.description('The Time to live (TTL) value of the DNS record'),
            v.metadata({ examples: ['60'] }),
          ),
          type: v.pipe(
            v.nullable(
              v.picklist(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS']),
            ),
            v.description('The type of the DNS record'),
            v.metadata({ examples: ['A'] }),
          ),
          value: v.pipe(
            v.nullable(v.string()),
            v.description('The value of the DNS record'),
            v.metadata({ examples: ['google.com'] }),
          ),
        }),
      ),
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
                v.union([
                  v.pipe(
                    v.object({
                      completedAt: v.optional(
                        v.pipe(
                          v.number(),
                          v.description(
                            'A timestamp that tells you when the configuration was installed successfully',
                          ),
                          v.metadata({ examples: [1558531915505] }),
                        ),
                      ),
                      createdAt: v.pipe(
                        v.number(),
                        v.description(
                          'A timestamp that tells you when the configuration was created',
                        ),
                        v.metadata({ examples: [1558531915505] }),
                      ),
                      deletedAt: v.optional(
                        v.pipe(
                          v.nullable(v.number()),
                          v.description(
                            'A timestamp that tells you when the configuration was updated.',
                          ),
                          v.metadata({ examples: [1558531915505] }),
                        ),
                      ),
                      disabledAt: v.optional(
                        v.pipe(
                          v.number(),
                          v.description(
                            "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
                          ),
                          v.metadata({ examples: [1558531915505] }),
                        ),
                      ),
                      id: v.pipe(
                        v.string(),
                        v.description('The unique identifier of the configuration'),
                        v.metadata({ examples: ['icfg_3bwCLgxL8qt5kjRLcv2Dit7F'] }),
                      ),
                      integrationId: v.pipe(
                        v.string(),
                        v.description(
                          'The unique identifier of the app the configuration was created for',
                        ),
                        v.metadata({ examples: ['oac_xzpVzcUOgcB1nrVlirtKhbWV'] }),
                      ),
                      oauthConfiguration: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
                          ),
                          v.metadata({ examples: [false] }),
                        ),
                      ),
                      ownerId: v.pipe(
                        v.string(),
                        v.description('The user or team ID that owns the configuration'),
                        v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'] }),
                      ),
                      projects: v.optional(
                        v.pipe(
                          v.array(v.string()),
                          v.description(
                            'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
                          ),
                          v.metadata({ examples: [['prj_xQxbutw1HpL6HLYPAzt5h75m8NjO']] }),
                        ),
                      ),
                      removedLogDrainsAt: v.optional(v.number()),
                      removedProjectEnvsAt: v.optional(v.number()),
                      removedTokensAt: v.optional(v.number()),
                      removedWebhooksAt: v.optional(v.number()),
                      scopes: v.pipe(
                        v.array(v.string()),
                        v.description(
                          'The resources that are allowed to be accessed by the configuration.',
                        ),
                        v.metadata({ examples: [['read:project', 'read-write:log-drain']] }),
                      ),
                      scopesQueue: v.optional(
                        v.array(
                          v.object({
                            confirmedAt: v.optional(v.number()),
                            note: v.string(),
                            requestedAt: v.number(),
                            scopes: v.object({
                              added: v.array(
                                v.picklist([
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
                              upgraded: v.array(
                                v.picklist([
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
                        ),
                      ),
                      slug: v.pipe(
                        v.string(),
                        v.description(
                          'The slug of the integration the configuration is created for.',
                        ),
                        v.metadata({ examples: ['slack'] }),
                      ),
                      source: v.optional(
                        v.pipe(
                          v.picklist(['marketplace', 'deploy-button', 'oauth', 'external']),
                          v.description(
                            'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
                          ),
                          v.metadata({ examples: ['marketplace'] }),
                        ),
                      ),
                      teamId: v.optional(
                        v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            'When the configuration was created for a team, this will show the ID of the team.',
                          ),
                          v.metadata({ examples: ['team_nLlpyC6RE1qxydlFKbrxDlud'] }),
                        ),
                      ),
                      type: v.literal('integration-configuration'),
                      updatedAt: v.pipe(
                        v.number(),
                        v.description(
                          'A timestamp that tells you when the configuration was updated.',
                        ),
                        v.metadata({ examples: [1558531915505] }),
                      ),
                      userId: v.pipe(
                        v.string(),
                        v.description('The ID of the user that created the configuration.'),
                        v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'] }),
                      ),
                    }),
                    v.description('Make all properties in T optional'),
                  ),
                  v.object({
                    canConfigureOpenTelemetry: v.optional(v.boolean()),
                    completedAt: v.optional(
                      v.pipe(
                        v.number(),
                        v.description(
                          'A timestamp that tells you when the configuration was installed successfully',
                        ),
                        v.metadata({ examples: [1558531915505] }),
                      ),
                    ),
                    createdAt: v.pipe(
                      v.number(),
                      v.description(
                        'A timestamp that tells you when the configuration was created',
                      ),
                      v.metadata({ examples: [1558531915505] }),
                    ),
                    disabledAt: v.optional(
                      v.pipe(
                        v.number(),
                        v.description(
                          "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
                        ),
                        v.metadata({ examples: [1558531915505] }),
                      ),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.description('The unique identifier of the configuration'),
                      v.metadata({ examples: ['icfg_3bwCLgxL8qt5kjRLcv2Dit7F'] }),
                    ),
                    integrationId: v.pipe(
                      v.string(),
                      v.description(
                        'The unique identifier of the app the configuration was created for',
                      ),
                      v.metadata({ examples: ['oac_xzpVzcUOgcB1nrVlirtKhbWV'] }),
                    ),
                    oauthConfiguration: v.optional(
                      v.pipe(
                        v.boolean(),
                        v.description(
                          'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
                        ),
                        v.metadata({ examples: [false] }),
                      ),
                    ),
                    ownerId: v.pipe(
                      v.string(),
                      v.description('The user or team ID that owns the configuration'),
                      v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'] }),
                    ),
                    projectSelection: v.pipe(
                      v.picklist(['selected', 'all']),
                      v.description(
                        'A string representing the permission for projects. Possible values are `all` or `selected`.',
                      ),
                      v.metadata({ examples: ['all'] }),
                    ),
                    projects: v.optional(
                      v.pipe(
                        v.array(v.string()),
                        v.description(
                          'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
                        ),
                        v.metadata({ examples: [['prj_xQxbutw1HpL6HLYPAzt5h75m8NjO']] }),
                      ),
                    ),
                    scopes: v.pipe(
                      v.array(v.string()),
                      v.description(
                        'The resources that are allowed to be accessed by the configuration.',
                      ),
                      v.metadata({ examples: [['read:project', 'read-write:log-drain']] }),
                    ),
                    slug: v.pipe(
                      v.string(),
                      v.description(
                        'The slug of the integration the configuration is created for.',
                      ),
                      v.metadata({ examples: ['slack'] }),
                    ),
                    source: v.optional(
                      v.pipe(
                        v.picklist(['marketplace', 'deploy-button', 'oauth', 'external']),
                        v.description(
                          'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
                        ),
                        v.metadata({ examples: ['marketplace'] }),
                      ),
                    ),
                    teamId: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'When the configuration was created for a team, this will show the ID of the team.',
                        ),
                        v.metadata({ examples: ['team_nLlpyC6RE1qxydlFKbrxDlud'] }),
                      ),
                    ),
                    updatedAt: v.pipe(
                      v.number(),
                      v.description(
                        'A timestamp that tells you when the configuration was updated.',
                      ),
                      v.metadata({ examples: [1558531915505] }),
                    ),
                    userId: v.pipe(
                      v.string(),
                      v.description('The ID of the user that created the configuration.'),
                      v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'] }),
                    ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.description('ID of the configuration to check'),
          v.metadata({ examples: ['icfg_cuwj0AdCdH3BwWT4LPijCC7t'] }),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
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
    validator('param', v.object({ id: v.string() })),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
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
                v.union([
                  v.array(
                    v.pipe(
                      v.object({
                        completedAt: v.optional(
                          v.pipe(
                            v.number(),
                            v.description(
                              'A timestamp that tells you when the configuration was installed successfully',
                            ),
                            v.metadata({ examples: [1558531915505] }),
                          ),
                        ),
                        createdAt: v.pipe(
                          v.number(),
                          v.description(
                            'A timestamp that tells you when the configuration was created',
                          ),
                          v.metadata({ examples: [1558531915505] }),
                        ),
                        deletedAt: v.optional(
                          v.pipe(
                            v.nullable(v.number()),
                            v.description(
                              'A timestamp that tells you when the configuration was updated.',
                            ),
                            v.metadata({ examples: [1558531915505] }),
                          ),
                        ),
                        disabledAt: v.optional(
                          v.pipe(
                            v.number(),
                            v.description(
                              "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
                            ),
                            v.metadata({ examples: [1558531915505] }),
                          ),
                        ),
                        id: v.pipe(
                          v.string(),
                          v.description('The unique identifier of the configuration'),
                          v.metadata({ examples: ['icfg_3bwCLgxL8qt5kjRLcv2Dit7F'] }),
                        ),
                        integrationId: v.pipe(
                          v.string(),
                          v.description(
                            'The unique identifier of the app the configuration was created for',
                          ),
                          v.metadata({ examples: ['oac_xzpVzcUOgcB1nrVlirtKhbWV'] }),
                        ),
                        oauthConfiguration: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
                            ),
                            v.metadata({ examples: [false] }),
                          ),
                        ),
                        ownerId: v.pipe(
                          v.string(),
                          v.description('The user or team ID that owns the configuration'),
                          v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'] }),
                        ),
                        projects: v.optional(
                          v.pipe(
                            v.array(v.string()),
                            v.description(
                              'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
                            ),
                            v.metadata({ examples: [['prj_xQxbutw1HpL6HLYPAzt5h75m8NjO']] }),
                          ),
                        ),
                        removedLogDrainsAt: v.optional(v.number()),
                        removedProjectEnvsAt: v.optional(v.number()),
                        removedTokensAt: v.optional(v.number()),
                        removedWebhooksAt: v.optional(v.number()),
                        scopes: v.pipe(
                          v.array(v.string()),
                          v.description(
                            'The resources that are allowed to be accessed by the configuration.',
                          ),
                          v.metadata({ examples: [['read:project', 'read-write:log-drain']] }),
                        ),
                        scopesQueue: v.optional(
                          v.array(
                            v.object({
                              confirmedAt: v.optional(v.number()),
                              note: v.string(),
                              requestedAt: v.number(),
                              scopes: v.object({
                                added: v.array(
                                  v.picklist([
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
                                upgraded: v.array(
                                  v.picklist([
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
                          ),
                        ),
                        slug: v.pipe(
                          v.string(),
                          v.description(
                            'The slug of the integration the configuration is created for.',
                          ),
                          v.metadata({ examples: ['slack'] }),
                        ),
                        source: v.optional(
                          v.pipe(
                            v.picklist(['marketplace', 'deploy-button', 'oauth', 'external']),
                            v.description(
                              'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
                            ),
                            v.metadata({ examples: ['marketplace'] }),
                          ),
                        ),
                        teamId: v.optional(
                          v.pipe(
                            v.nullable(v.string()),
                            v.description(
                              'When the configuration was created for a team, this will show the ID of the team.',
                            ),
                            v.metadata({ examples: ['team_nLlpyC6RE1qxydlFKbrxDlud'] }),
                          ),
                        ),
                        type: v.literal('integration-configuration'),
                        updatedAt: v.pipe(
                          v.number(),
                          v.description(
                            'A timestamp that tells you when the configuration was updated.',
                          ),
                          v.metadata({ examples: [1558531915505] }),
                        ),
                        userId: v.pipe(
                          v.string(),
                          v.description('The ID of the user that created the configuration.'),
                          v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'] }),
                        ),
                      }),
                      v.description('Make all properties in T optional'),
                    ),
                  ),
                  v.array(
                    v.object({
                      completedAt: v.optional(
                        v.pipe(
                          v.number(),
                          v.description(
                            'A timestamp that tells you when the configuration was installed successfully',
                          ),
                          v.metadata({ examples: [1558531915505] }),
                        ),
                      ),
                      createdAt: v.pipe(
                        v.number(),
                        v.description(
                          'A timestamp that tells you when the configuration was created',
                        ),
                        v.metadata({ examples: [1558531915505] }),
                      ),
                      deletedAt: v.optional(
                        v.pipe(
                          v.nullable(v.number()),
                          v.description(
                            'A timestamp that tells you when the configuration was updated.',
                          ),
                          v.metadata({ examples: [1558531915505] }),
                        ),
                      ),
                      disabledAt: v.optional(
                        v.pipe(
                          v.number(),
                          v.description(
                            "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
                          ),
                          v.metadata({ examples: [1558531915505] }),
                        ),
                      ),
                      id: v.pipe(
                        v.string(),
                        v.description('The unique identifier of the configuration'),
                        v.metadata({ examples: ['icfg_3bwCLgxL8qt5kjRLcv2Dit7F'] }),
                      ),
                      integration: v.object({
                        assignedBetaLabelAt: v.optional(v.number()),
                        category: v.string(),
                        flags: v.optional(v.array(v.string())),
                        icon: v.string(),
                        isLegacy: v.boolean(),
                        name: v.string(),
                      }),
                      integrationId: v.pipe(
                        v.string(),
                        v.description(
                          'The unique identifier of the app the configuration was created for',
                        ),
                        v.metadata({ examples: ['oac_xzpVzcUOgcB1nrVlirtKhbWV'] }),
                      ),
                      oauthConfiguration: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
                          ),
                          v.metadata({ examples: [false] }),
                        ),
                      ),
                      ownerId: v.pipe(
                        v.string(),
                        v.description('The user or team ID that owns the configuration'),
                        v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'] }),
                      ),
                      projects: v.optional(
                        v.pipe(
                          v.array(v.string()),
                          v.description(
                            'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
                          ),
                          v.metadata({ examples: [['prj_xQxbutw1HpL6HLYPAzt5h75m8NjO']] }),
                        ),
                      ),
                      removedLogDrainsAt: v.optional(v.number()),
                      removedProjectEnvsAt: v.optional(v.number()),
                      removedTokensAt: v.optional(v.number()),
                      removedWebhooksAt: v.optional(v.number()),
                      scopes: v.pipe(
                        v.array(v.string()),
                        v.description(
                          'The resources that are allowed to be accessed by the configuration.',
                        ),
                        v.metadata({ examples: [['read:project', 'read-write:log-drain']] }),
                      ),
                      scopesQueue: v.optional(
                        v.array(
                          v.object({
                            confirmedAt: v.optional(v.number()),
                            note: v.string(),
                            requestedAt: v.number(),
                            scopes: v.object({
                              added: v.array(
                                v.picklist([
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
                              upgraded: v.array(
                                v.picklist([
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
                        ),
                      ),
                      slug: v.pipe(
                        v.string(),
                        v.description(
                          'The slug of the integration the configuration is created for.',
                        ),
                        v.metadata({ examples: ['slack'] }),
                      ),
                      source: v.optional(
                        v.pipe(
                          v.picklist(['marketplace', 'deploy-button', 'oauth', 'external']),
                          v.description(
                            'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
                          ),
                          v.metadata({ examples: ['marketplace'] }),
                        ),
                      ),
                      teamId: v.optional(
                        v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            'When the configuration was created for a team, this will show the ID of the team.',
                          ),
                          v.metadata({ examples: ['team_nLlpyC6RE1qxydlFKbrxDlud'] }),
                        ),
                      ),
                      type: v.literal('integration-configuration'),
                      updatedAt: v.pipe(
                        v.number(),
                        v.description(
                          'A timestamp that tells you when the configuration was updated.',
                        ),
                        v.metadata({ examples: [1558531915505] }),
                      ),
                      userId: v.pipe(
                        v.string(),
                        v.description('The ID of the user that created the configuration.'),
                        v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'] }),
                      ),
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
      v.object({ view: v.picklist(['account', 'project']), teamId: v.optional(v.string()) }),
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
                v.array(
                  v.object({
                    id: v.union([v.string(), v.number()]),
                    name: v.optional(v.string()),
                    ownerType: v.string(),
                    provider: v.string(),
                    slug: v.string(),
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
      v.partial(
        v.object({ provider: v.picklist(['github', 'gitlab', 'bitbucket']), teamId: v.string() }),
      ),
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
      v.object({ id: v.pipe(v.string(), v.description('ID of the log drain to be deleted')) }),
    ),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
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
                v.object({
                  gitAccount: v.object({
                    namespaceId: v.nullable(v.union([v.string(), v.number()])),
                    provider: v.picklist(['github', 'gitlab', 'bitbucket']),
                  }),
                  repos: v.array(
                    v.object({
                      defaultBranch: v.string(),
                      id: v.union([v.string(), v.number()]),
                      name: v.string(),
                      namespace: v.string(),
                      ownerType: v.picklist(['team', 'user']),
                      private: v.boolean(),
                      slug: v.string(),
                      updatedAt: v.number(),
                      url: v.string(),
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
      v.partial(
        v.object({
          query: v.string(),
          namespaceId: v.nullable(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.string(),
            ]),
          ),
          provider: v.picklist(['github', 'gitlab', 'bitbucket']),
          installationId: v.string(),
          teamId: v.string(),
        }),
      ),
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
                v.array(
                  v.object({
                    branch: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('The branch to filter logs by'),
                        v.metadata({ examples: ['main'] }),
                      ),
                    ),
                    configurationId: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('The ID of the related integration configuration'),
                      ),
                    ),
                    createdAt: v.pipe(
                      v.number(),
                      v.description(
                        'A number containing the date when the log-drain was created in in milliseconds',
                      ),
                      v.metadata({ examples: [1567024758130] }),
                    ),
                    deliveryFormat: v.pipe(
                      v.picklist(['json', 'ndjson', 'syslog']),
                      v.description('The log-drain defined delivery format'),
                      v.metadata({ examples: [['lambda', 'build']] }),
                    ),
                    environment: v.optional(
                      v.pipe(
                        v.picklist(['preview', 'production']),
                        v.description('The environment to filter logs by'),
                        v.metadata({ examples: ['production'] }),
                      ),
                    ),
                    headers: v.optional(
                      v.pipe(
                        v.record(v.string(), v.string()),
                        v.description('Construct a type with a set of properties K of type T'),
                        v.metadata({ examples: [{ foo: 'bar' }] }),
                      ),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.description('The log-drain id'),
                      v.metadata({ examples: ['ld_GflD6EYyo7F4ViYS'] }),
                    ),
                    ownerId: v.pipe(
                      v.string(),
                      v.description('The unique ID of the team the deployment belongs to'),
                      v.metadata({ examples: ['team_ZspSRT4ljIEEmMHgoDwKWDei'] }),
                    ),
                    projectIds: v.optional(
                      v.pipe(
                        v.array(v.string()),
                        v.description('The ID of the projects the deployment is associated with'),
                        v.metadata({ examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']] }),
                      ),
                    ),
                    sources: v.optional(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.picklist(['static', 'lambda', 'build', 'edge', 'external']),
                            v.description('The log-drain defined sources'),
                            v.metadata({ examples: [['lambda', 'build']] }),
                          ),
                        ),
                        v.description('The log-drain defined sources'),
                        v.metadata({ examples: [['lambda', 'build']] }),
                      ),
                    ),
                    type: v.pipe(
                      v.picklist(['json', 'ndjson', 'syslog']),
                      v.description('The log-drain defined delivery format'),
                      v.metadata({ examples: [['lambda', 'build']] }),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description('A string with the URL of the log-drain'),
                      v.metadata({ examples: ['https://my-log-drain.com'] }),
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
      },
      security: [{ bearerToken: [] }],
      summary: 'Retrieves a list of Configurable Log Drains',
      tags: ['logDrains'],
    }),
    validator(
      'query',
      v.partial(
        v.object({ projectId: v.pipe(v.string(), v.regex(/^[a-zA-z0-9_]+$/)), teamId: v.string() }),
      ),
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
                v.object({
                  branch: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('The branch to filter logs by'),
                      v.metadata({ examples: ['main'] }),
                    ),
                  ),
                  configurationId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('The ID of the related integration configuration'),
                    ),
                  ),
                  createdAt: v.pipe(
                    v.number(),
                    v.description(
                      'A number containing the date when the log-drain was created in in milliseconds',
                    ),
                    v.metadata({ examples: [1567024758130] }),
                  ),
                  deliveryFormat: v.pipe(
                    v.picklist(['json', 'ndjson', 'syslog']),
                    v.description('The log-drain defined delivery format'),
                    v.metadata({ examples: [['lambda', 'build']] }),
                  ),
                  environment: v.optional(
                    v.pipe(
                      v.picklist(['preview', 'production']),
                      v.description('The environment to filter logs by'),
                      v.metadata({ examples: ['production'] }),
                    ),
                  ),
                  headers: v.optional(
                    v.pipe(
                      v.record(v.string(), v.string()),
                      v.description(
                        'The key/value pairs that will be sent as headers to the log-drain',
                      ),
                      v.metadata({ examples: [{ foo: 'bar' }] }),
                    ),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.description('The log-drain id'),
                    v.metadata({ examples: ['ld_GflD6EYyo7F4ViYS'] }),
                  ),
                  ownerId: v.pipe(
                    v.string(),
                    v.description('The unique ID of the team the deployment belongs to'),
                    v.metadata({ examples: ['team_ZspSRT4ljIEEmMHgoDwKWDei'] }),
                  ),
                  projectIds: v.optional(
                    v.pipe(
                      v.array(v.string()),
                      v.description('The ID of the projects the deployment is associated with'),
                      v.metadata({ examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']] }),
                    ),
                  ),
                  secret: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('The secret to validate the log-drain payload'),
                    ),
                  ),
                  sources: v.optional(
                    v.pipe(
                      v.array(
                        v.pipe(
                          v.picklist(['static', 'lambda', 'build', 'edge', 'external']),
                          v.description('The log-drain defined sources'),
                          v.metadata({ examples: [['lambda', 'build']] }),
                        ),
                      ),
                      v.description('The log-drain defined sources'),
                      v.metadata({ examples: [['lambda', 'build']] }),
                    ),
                  ),
                  type: v.pipe(
                    v.picklist(['json', 'ndjson', 'syslog']),
                    v.description('The log-drain defined delivery format'),
                    v.metadata({ examples: [['lambda', 'build']] }),
                  ),
                  url: v.pipe(
                    v.string(),
                    v.description('A string with the URL of the log-drain'),
                    v.metadata({ examples: ['https://my-log-drain.com'] }),
                  ),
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
    validator('query', v.partial(v.object({ teamId: v.string() }))),
    validator(
      'json',
      v.strictObject({
        branch: v.optional(
          v.pipe(
            v.string(),
            v.description('The branch regexp of log drain'),
            v.metadata({ examples: ['feature/*'] }),
          ),
        ),
        deliveryFormat: v.pipe(
          v.picklist(['json', 'ndjson']),
          v.description('The delivery log format'),
          v.metadata({ examples: ['json'] }),
        ),
        environment: v.optional(
          v.pipe(
            v.picklist(['preview', 'production']),
            v.description('The environment of log drain'),
            v.metadata({ examples: ['production'] }),
          ),
        ),
        headers: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Headers to be sent together with the request'),
          ),
        ),
        projectIds: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[a-zA-z0-9_]+$/))),
            v.minLength(1),
            v.maxLength(50),
          ),
        ),
        sources: v.pipe(
          v.array(v.picklist(['static', 'lambda', 'build', 'edge', 'external'])),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        url: v.pipe(
          v.pipe(v.string(), v.url(), v.regex(/^(http|https)?:\/\//)),
          v.description('The log drain url'),
        ),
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
                v.object({
                  branch: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('The branch to filter logs by'),
                      v.metadata({ examples: ['main'] }),
                    ),
                  ),
                  configurationId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('The ID of the related integration configuration'),
                    ),
                  ),
                  createdAt: v.pipe(
                    v.number(),
                    v.description(
                      'A number containing the date when the log-drain was created in in milliseconds',
                    ),
                    v.metadata({ examples: [1567024758130] }),
                  ),
                  deliveryFormat: v.pipe(
                    v.picklist(['json', 'ndjson', 'syslog']),
                    v.description('The log-drain defined delivery format'),
                    v.metadata({ examples: [['lambda', 'build']] }),
                  ),
                  environment: v.optional(
                    v.pipe(
                      v.picklist(['preview', 'production']),
                      v.description('The environment to filter logs by'),
                      v.metadata({ examples: ['production'] }),
                    ),
                  ),
                  headers: v.optional(
                    v.pipe(
                      v.record(v.string(), v.string()),
                      v.description('Construct a type with a set of properties K of type T'),
                      v.metadata({ examples: [{ foo: 'bar' }] }),
                    ),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.description('The log-drain id'),
                    v.metadata({ examples: ['ld_GflD6EYyo7F4ViYS'] }),
                  ),
                  ownerId: v.pipe(
                    v.string(),
                    v.description('The unique ID of the team the deployment belongs to'),
                    v.metadata({ examples: ['team_ZspSRT4ljIEEmMHgoDwKWDei'] }),
                  ),
                  projectIds: v.optional(
                    v.pipe(
                      v.array(v.string()),
                      v.description('The ID of the projects the deployment is associated with'),
                      v.metadata({ examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']] }),
                    ),
                  ),
                  sources: v.optional(
                    v.pipe(
                      v.array(
                        v.pipe(
                          v.picklist(['static', 'lambda', 'build', 'edge', 'external']),
                          v.description('The log-drain defined sources'),
                          v.metadata({ examples: [['lambda', 'build']] }),
                        ),
                      ),
                      v.description('The log-drain defined sources'),
                      v.metadata({ examples: [['lambda', 'build']] }),
                    ),
                  ),
                  type: v.pipe(
                    v.picklist(['json', 'ndjson', 'syslog']),
                    v.description('The log-drain defined delivery format'),
                    v.metadata({ examples: [['lambda', 'build']] }),
                  ),
                  url: v.pipe(
                    v.string(),
                    v.description('A string with the URL of the log-drain'),
                    v.metadata({ examples: ['https://my-log-drain.com'] }),
                  ),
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
    validator('param', v.object({ id: v.string() })),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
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
    validator('param', v.object({ id: v.string() })),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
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
                v.object({
                  configurationId: v.optional(v.nullable(v.string())),
                  createdAt: v.optional(v.number()),
                  createdBy: v.optional(v.nullable(v.string())),
                  decrypted: v.optional(
                    v.pipe(v.boolean(), v.description('Whether `value` is decrypted.')),
                  ),
                  edgeConfigId: v.optional(v.nullable(v.string())),
                  edgeConfigTokenId: v.optional(v.nullable(v.string())),
                  gitBranch: v.optional(v.string()),
                  id: v.optional(v.string()),
                  key: v.string(),
                  target: v.optional(
                    v.union([
                      v.array(
                        v.picklist([
                          'production',
                          'preview',
                          'development',
                          'preview',
                          'development',
                        ]),
                      ),
                      v.picklist([
                        'production',
                        'preview',
                        'development',
                        'preview',
                        'development',
                      ]),
                    ]),
                  ),
                  type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
                  updatedAt: v.optional(v.number()),
                  updatedBy: v.optional(v.nullable(v.string())),
                  value: v.string(),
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
      v.object({
        idOrName: v.pipe(
          v.string(),
          v.description('The unique project identifier or the project name'),
          v.metadata({ examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'] }),
        ),
        id: v.pipe(
          v.string(),
          v.description('The unique ID for the environment variable to get the decrypted value.'),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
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
                v.pipe(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description('Id of the created team'),
                      v.metadata({ examples: ['team_nLlpyC6RE1qxqglFKbrMxlud'] }),
                    ),
                  }),
                  v.description('The team was created successfuly'),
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
      v.strictObject({
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description(
              'The desired name for the Team. It will be generated from the provided slug if nothing is provided',
            ),
            v.metadata({ examples: ['A Random Team'] }),
          ),
        ),
        slug: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(48)),
          v.description('The desired slug for the Team'),
          v.metadata({ examples: ['a-random-team'] }),
        ),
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
                v.pipe(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description('The ID of the deleted Team'),
                      v.metadata({ examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'] }),
                    ),
                  }),
                  v.description('The Team was successfuly deleted'),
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
    validator('param', v.object({ teamId: v.string() })),
    validator(
      'json',
      v.partial(
        v.strictObject({
          reasons: v.pipe(
            v.array(
              v.pipe(
                v.strictObject({
                  description: v.pipe(
                    v.string(),
                    v.description('Description of the reason why the team is being deleted.'),
                  ),
                  slug: v.pipe(
                    v.string(),
                    v.description('Idenitifier slug of the reason why the team is being deleted.'),
                  ),
                }),
                v.description('An object describing the reason why the team is being deleted.'),
              ),
            ),
            v.description(
              'Optional array of objects that describe the reason why the team is being deleted.',
            ),
          ),
        }),
      ),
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
                v.object({ id: v.pipe(v.string(), v.description('ID of the team.')) }),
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
      v.object({
        inviteId: v.pipe(
          v.string(),
          v.description('The Team invite code ID.'),
          v.metadata({ examples: ['2wn2hudbr4chb1ecywo9dvzo7g9sscs6mzcz8htdde0txyom4l'] }),
        ),
        teamId: v.string(),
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
                v.pipe(
                  v.object({
                    email: v.pipe(
                      v.string(),
                      v.description('The email of the invited user'),
                      v.metadata({ examples: ['john@user.co'] }),
                    ),
                    role: v.pipe(
                      v.string(),
                      v.description('The role used for the invitation'),
                      v.metadata({ examples: ['MEMBER'] }),
                    ),
                    uid: v.pipe(
                      v.string(),
                      v.description('The ID of the invited user'),
                      v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'] }),
                    ),
                    username: v.pipe(
                      v.string(),
                      v.description('The username of the invited user'),
                      v.metadata({ examples: ['john-doe'] }),
                    ),
                  }),
                  v.description('The member was successfully added to the team'),
                ),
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
    validator('param', v.object({ teamId: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          email: v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('The email address of the user to invite'),
            v.metadata({ examples: ['john@example.com'] }),
          ),
          role: v.any(),
          uid: v.pipe(
            v.string(),
            v.description('The id of the user to invite'),
            v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'] }),
          ),
        }),
      ),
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
                v.pipe(
                  v.object({
                    from: v.pipe(
                      v.string(),
                      v.description('The origin of how the user joined.'),
                      v.metadata({ examples: ['email'] }),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('The name of the team the user joined.'),
                      v.metadata({ examples: ['My Team'] }),
                    ),
                    slug: v.pipe(
                      v.string(),
                      v.description('The slug of the team the user joined.'),
                      v.metadata({ examples: ['my-team'] }),
                    ),
                    teamId: v.pipe(
                      v.string(),
                      v.description('The ID of the team the user joined.'),
                      v.metadata({ examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'] }),
                    ),
                  }),
                  v.description('Successfully joined a team.'),
                ),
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
    validator('param', v.object({ teamId: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          inviteCode: v.pipe(
            v.string(),
            v.description('The invite code to join the team.'),
            v.metadata({ examples: ['fisdh38aejkeivn34nslfore9vjtn4ls'] }),
          ),
          teamId: v.pipe(
            v.string(),
            v.description('The team ID.'),
            v.metadata({ examples: ['team_3oNwMKqLHqEBh02CTPsrbNbe'] }),
          ),
        }),
      ),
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
                v.object({ id: v.pipe(v.string(), v.description('ID of the team.')) }),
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
      v.object({
        uid: v.pipe(
          v.string(),
          v.description('The user ID of the member.'),
          v.metadata({ examples: ['ndlgr43fadlPyCtREAqxxdyFK'] }),
        ),
        teamId: v.string(),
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
                v.object({ id: v.pipe(v.string(), v.description('ID of the team.')) }),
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
      v.object({
        uid: v.pipe(
          v.string(),
          v.description('The ID of the member.'),
          v.metadata({ examples: ['ndfasllgPyCtREAqxxdyFKb'] }),
        ),
        teamId: v.string(),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          confirmed: v.pipe(
            v.literal(true),
            v.description('Accept a user who requested access to the team.'),
            v.metadata({ examples: [true] }),
          ),
          joinedFrom: v.partial(v.strictObject({ ssoUserId: v.null() })),
          role: v.pipe(
            v.string(),
            v.description('The role in the team of the member.'),
            v.metadata({ examples: [['MEMBER', 'VIEWER']] }),
          ),
        }),
      ),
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
                v.object({
                  accessRequestedAt: v.optional(v.number()),
                  bitbucket: v.nullable(v.partial(v.object({ login: v.string() }))),
                  confirmed: v.optional(v.boolean()),
                  github: v.nullable(v.partial(v.object({ login: v.string() }))),
                  gitlab: v.nullable(v.partial(v.object({ login: v.string() }))),
                  joinedFrom: v.optional(
                    v.object({
                      commitId: v.optional(v.string()),
                      dsyncConnectedAt: v.optional(v.number()),
                      dsyncUserId: v.optional(v.string()),
                      gitUserId: v.optional(v.union([v.string(), v.number()])),
                      gitUserLogin: v.optional(v.string()),
                      idpUserId: v.optional(v.string()),
                      origin: v.picklist([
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
                      repoId: v.optional(v.string()),
                      repoPath: v.optional(v.string()),
                      ssoConnectedAt: v.optional(v.number()),
                      ssoUserId: v.optional(v.string()),
                    }),
                  ),
                  teamName: v.string(),
                  teamSlug: v.string(),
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
    validator('param', v.object({ teamId: v.string() })),
    validator(
      'json',
      v.strictObject({
        joinedFrom: v.strictObject({
          commitId: v.optional(
            v.pipe(
              v.string(),
              v.description('The commit sha if the origin is a git provider.'),
              v.metadata({ examples: ['f498d25d8bd654b578716203be73084b31130cd7'] }),
            ),
          ),
          gitUserId: v.optional(
            v.pipe(
              v.union([v.string(), v.number()]),
              v.description('The ID of the Git account of the user who requests access.'),
              v.metadata({ examples: [103053343] }),
            ),
          ),
          gitUserLogin: v.optional(
            v.pipe(
              v.string(),
              v.description('The login name for the Git account of the user who requests access.'),
              v.metadata({ examples: ['jane-doe'] }),
            ),
          ),
          origin: v.pipe(
            v.picklist(['import', 'teams', 'github', 'gitlab', 'bitbucket', 'feedback']),
            v.description('The origin of the request.'),
            v.metadata({ examples: ['github'] }),
          ),
          repoId: v.optional(
            v.pipe(
              v.string(),
              v.description('The ID of the repository for the given Git provider.'),
              v.metadata({ examples: ['67753070'] }),
            ),
          ),
          repoPath: v.optional(
            v.pipe(
              v.string(),
              v.description('The path to the repository for the given Git provider.'),
              v.metadata({ examples: ['jane-doe/example'] }),
            ),
          ),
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
                v.object({
                  accessRequestedAt: v.pipe(
                    v.number(),
                    v.description(
                      'Timestamp in milliseconds when the user requested access to the team.',
                    ),
                    v.metadata({ examples: [1588720733602] }),
                  ),
                  bitbucket: v.pipe(
                    v.nullable(v.partial(v.object({ login: v.string() }))),
                    v.description('Map of the connected Bitbucket account.'),
                  ),
                  confirmed: v.pipe(
                    v.boolean(),
                    v.description(
                      "Current status of the membership. Will be `true` if confirmed, if pending it'll be `false`.",
                    ),
                    v.metadata({ examples: [false] }),
                  ),
                  github: v.pipe(
                    v.nullable(v.partial(v.object({ login: v.string() }))),
                    v.description('Map of the connected GitHub account.'),
                  ),
                  gitlab: v.pipe(
                    v.nullable(v.partial(v.object({ login: v.string() }))),
                    v.description('Map of the connected GitLab account.'),
                  ),
                  joinedFrom: v.pipe(
                    v.object({
                      commitId: v.optional(v.string()),
                      dsyncConnectedAt: v.optional(v.number()),
                      dsyncUserId: v.optional(v.string()),
                      gitUserId: v.optional(v.union([v.string(), v.number()])),
                      gitUserLogin: v.optional(v.string()),
                      idpUserId: v.optional(v.string()),
                      origin: v.picklist([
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
                      repoId: v.optional(v.string()),
                      repoPath: v.optional(v.string()),
                      ssoConnectedAt: v.optional(v.number()),
                      ssoUserId: v.optional(v.string()),
                    }),
                    v.description('A map that describes the origin from where the user joined.'),
                  ),
                  teamName: v.pipe(
                    v.string(),
                    v.description('The name of the team.'),
                    v.metadata({ examples: ['My Team'] }),
                  ),
                  teamSlug: v.pipe(
                    v.string(),
                    v.description('The slug of the team.'),
                    v.metadata({ examples: ['my-team'] }),
                  ),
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
    validator('param', v.object({ userId: v.string(), teamId: v.string() })),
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
                v.object({
                  email: v.pipe(
                    v.string(),
                    v.description('Email address of the User who has initiated deletion.'),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.description('Unique identifier of the User who has initiated deletion.'),
                  ),
                  message: v.pipe(
                    v.string(),
                    v.description('User deletion progress status.'),
                    v.metadata({ examples: ['Verification email sent'] }),
                  ),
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
      v.partial(
        v.strictObject({
          reasons: v.pipe(
            v.array(
              v.pipe(
                v.strictObject({
                  description: v.pipe(
                    v.string(),
                    v.description(
                      'Description of the reason why the User account is being deleted.',
                    ),
                  ),
                  slug: v.pipe(
                    v.string(),
                    v.description(
                      'Idenitifier slug of the reason why the User account is being deleted.',
                    ),
                  ),
                }),
                v.description(
                  'An object describing the reason why the User account is being deleted.',
                ),
              ),
            ),
            v.description(
              'Optional array of objects that describe the reason why the User account is being deleted.',
            ),
          ),
        }),
      ),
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
                v.union([
                  v.array(
                    v.object({
                      createdAt: v.pipe(
                        v.number(),
                        v.description(
                          'A number containing the date when the webhook was created in in milliseconds',
                        ),
                        v.metadata({ examples: [1567024758130] }),
                      ),
                      events: v.pipe(
                        v.array(
                          v.pipe(
                            v.picklist([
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
                            ]),
                            v.description('The webhooks events'),
                            v.metadata({ examples: ['deployment.created'] }),
                          ),
                        ),
                        v.description('The webhooks events'),
                        v.metadata({ examples: ['deployment.created'] }),
                      ),
                      id: v.pipe(
                        v.string(),
                        v.description('The webhook id'),
                        v.metadata({ examples: ['account_hook_GflD6EYyo7F4ViYS'] }),
                      ),
                      ownerId: v.pipe(
                        v.string(),
                        v.description('The unique ID of the team the webhook belongs to'),
                        v.metadata({ examples: ['ZspSRT4ljIEEmMHgoDwKWDei'] }),
                      ),
                      projectIds: v.optional(
                        v.pipe(
                          v.array(v.string()),
                          v.description('The ID of the projects the webhook is associated with'),
                          v.metadata({ examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']] }),
                        ),
                      ),
                      projectsMetadata: v.nullable(
                        v.array(
                          v.object({
                            framework: v.optional(
                              v.nullable(
                                v.picklist([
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
                                ]),
                              ),
                            ),
                            id: v.string(),
                            latestDeployment: v.optional(v.string()),
                            name: v.string(),
                          }),
                        ),
                      ),
                      updatedAt: v.pipe(
                        v.number(),
                        v.description(
                          'A number containing the date when the webhook was updated in in milliseconds',
                        ),
                        v.metadata({ examples: [1567024758130] }),
                      ),
                      url: v.pipe(
                        v.string(),
                        v.description('A string with the URL of the webhook'),
                        v.metadata({ examples: ['https://my-webhook.com'] }),
                      ),
                    }),
                  ),
                  v.array(
                    v.object({
                      createdAt: v.pipe(
                        v.number(),
                        v.description(
                          'A number containing the date when the webhook was created in in milliseconds',
                        ),
                        v.metadata({ examples: [1567024758130] }),
                      ),
                      events: v.pipe(
                        v.array(
                          v.pipe(
                            v.picklist([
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
                            ]),
                            v.description('The webhooks events'),
                            v.metadata({ examples: ['deployment.created'] }),
                          ),
                        ),
                        v.description('The webhooks events'),
                        v.metadata({ examples: ['deployment.created'] }),
                      ),
                      id: v.pipe(
                        v.string(),
                        v.description('The webhook id'),
                        v.metadata({ examples: ['account_hook_GflD6EYyo7F4ViYS'] }),
                      ),
                      ownerId: v.pipe(
                        v.string(),
                        v.description('The unique ID of the team the webhook belongs to'),
                        v.metadata({ examples: ['ZspSRT4ljIEEmMHgoDwKWDei'] }),
                      ),
                      projectIds: v.optional(
                        v.pipe(
                          v.array(v.string()),
                          v.description('The ID of the projects the webhook is associated with'),
                          v.metadata({ examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']] }),
                        ),
                      ),
                      updatedAt: v.pipe(
                        v.number(),
                        v.description(
                          'A number containing the date when the webhook was updated in in milliseconds',
                        ),
                        v.metadata({ examples: [1567024758130] }),
                      ),
                      url: v.pipe(
                        v.string(),
                        v.description('A string with the URL of the webhook'),
                        v.metadata({ examples: ['https://my-webhook.com'] }),
                      ),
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
      v.partial(
        v.object({ projectId: v.pipe(v.string(), v.regex(/^[a-zA-z0-9_]+$/)), teamId: v.string() }),
      ),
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
                v.object({
                  createdAt: v.pipe(
                    v.number(),
                    v.description(
                      'A number containing the date when the webhook was created in in milliseconds',
                    ),
                    v.metadata({ examples: [1567024758130] }),
                  ),
                  events: v.pipe(
                    v.array(
                      v.pipe(
                        v.picklist([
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
                        ]),
                        v.description('The webhooks events'),
                        v.metadata({ examples: ['deployment.created'] }),
                      ),
                    ),
                    v.description('The webhooks events'),
                    v.metadata({ examples: ['deployment.created'] }),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.description('The webhook id'),
                    v.metadata({ examples: ['account_hook_GflD6EYyo7F4ViYS'] }),
                  ),
                  ownerId: v.pipe(
                    v.string(),
                    v.description('The unique ID of the team the webhook belongs to'),
                    v.metadata({ examples: ['ZspSRT4ljIEEmMHgoDwKWDei'] }),
                  ),
                  projectIds: v.optional(
                    v.pipe(
                      v.array(v.string()),
                      v.description('The ID of the projects the webhook is associated with'),
                      v.metadata({ examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']] }),
                    ),
                  ),
                  secret: v.pipe(
                    v.string(),
                    v.description('The webhook secret used to sign the payload'),
                  ),
                  updatedAt: v.pipe(
                    v.number(),
                    v.description(
                      'A number containing the date when the webhook was updated in in milliseconds',
                    ),
                    v.metadata({ examples: [1567024758130] }),
                  ),
                  url: v.pipe(
                    v.string(),
                    v.description('A string with the URL of the webhook'),
                    v.metadata({ examples: ['https://my-webhook.com'] }),
                  ),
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
    validator('query', v.partial(v.object({ teamId: v.string() }))),
    validator(
      'json',
      v.strictObject({
        events: v.pipe(
          v.array(
            v.picklist([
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
          ),
          v.minLength(1),
        ),
        projectIds: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[a-zA-z0-9_]+$/))),
            v.minLength(1),
            v.maxLength(50),
          ),
        ),
        url: v.pipe(v.string(), v.url(), v.regex(/^https?:\/\//)),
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
                v.object({
                  createdAt: v.pipe(
                    v.number(),
                    v.description(
                      'A number containing the date when the webhook was created in in milliseconds',
                    ),
                    v.metadata({ examples: [1567024758130] }),
                  ),
                  events: v.pipe(
                    v.array(
                      v.pipe(
                        v.picklist([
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
                        ]),
                        v.description('The webhooks events'),
                        v.metadata({ examples: ['deployment.created'] }),
                      ),
                    ),
                    v.description('The webhooks events'),
                    v.metadata({ examples: ['deployment.created'] }),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.description('The webhook id'),
                    v.metadata({ examples: ['account_hook_GflD6EYyo7F4ViYS'] }),
                  ),
                  ownerId: v.pipe(
                    v.string(),
                    v.description('The unique ID of the team the webhook belongs to'),
                    v.metadata({ examples: ['ZspSRT4ljIEEmMHgoDwKWDei'] }),
                  ),
                  projectIds: v.optional(
                    v.pipe(
                      v.array(v.string()),
                      v.description('The ID of the projects the webhook is associated with'),
                      v.metadata({ examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']] }),
                    ),
                  ),
                  updatedAt: v.pipe(
                    v.number(),
                    v.description(
                      'A number containing the date when the webhook was updated in in milliseconds',
                    ),
                    v.metadata({ examples: [1567024758130] }),
                  ),
                  url: v.pipe(
                    v.string(),
                    v.description('A string with the URL of the webhook'),
                    v.metadata({ examples: ['https://my-webhook.com'] }),
                  ),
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
    validator('param', v.object({ id: v.string() })),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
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
    validator('param', v.object({ id: v.string() })),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
