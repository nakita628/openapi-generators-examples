import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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
                toStandardSchemaV1(
                  Type.Object({
                    checks: Type.Array(
                      Type.Object({
                        completedAt: Type.Optional(Type.Number()),
                        conclusion: Type.Optional(
                          Type.Union([
                            Type.Literal('canceled'),
                            Type.Literal('failed'),
                            Type.Literal('neutral'),
                            Type.Literal('succeeded'),
                            Type.Literal('skipped'),
                            Type.Literal('stale'),
                          ]),
                        ),
                        createdAt: Type.Number(),
                        detailsUrl: Type.Optional(Type.String()),
                        id: Type.String(),
                        integrationId: Type.String(),
                        name: Type.String(),
                        output: Type.Optional(
                          Type.Object({
                            metrics: Type.Optional(
                              Type.Object({
                                CLS: Type.Object({
                                  previousValue: Type.Optional(Type.Number()),
                                  source: Type.Literal('web-vitals'),
                                  value: Type.Union([Type.Number(), Type.Null()]),
                                }),
                                FCP: Type.Object({
                                  previousValue: Type.Optional(Type.Number()),
                                  source: Type.Literal('web-vitals'),
                                  value: Type.Union([Type.Number(), Type.Null()]),
                                }),
                                LCP: Type.Object({
                                  previousValue: Type.Optional(Type.Number()),
                                  source: Type.Literal('web-vitals'),
                                  value: Type.Union([Type.Number(), Type.Null()]),
                                }),
                                TBT: Type.Object({
                                  previousValue: Type.Optional(Type.Number()),
                                  source: Type.Literal('web-vitals'),
                                  value: Type.Union([Type.Number(), Type.Null()]),
                                }),
                                virtualExperienceScore: Type.Optional(
                                  Type.Object({
                                    previousValue: Type.Optional(Type.Number()),
                                    source: Type.Literal('web-vitals'),
                                    value: Type.Union([Type.Number(), Type.Null()]),
                                  }),
                                ),
                              }),
                            ),
                          }),
                        ),
                        path: Type.Optional(Type.String()),
                        rerequestable: Type.Boolean(),
                        startedAt: Type.Optional(Type.Number()),
                        status: Type.Union([
                          Type.Literal('registered'),
                          Type.Literal('running'),
                          Type.Literal('completed'),
                        ]),
                        updatedAt: Type.Number(),
                      }),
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
        '404': { description: 'The deployment was not found' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Retrieve a list of all checks',
      tags: ['checks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          deploymentId: Type.String({
            description: 'The deployment to get all checks for',
            examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
          }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      blocking: Type.Boolean(),
                      completedAt: Type.Optional(Type.Number()),
                      conclusion: Type.Optional(
                        Type.Union([
                          Type.Literal('canceled'),
                          Type.Literal('failed'),
                          Type.Literal('neutral'),
                          Type.Literal('succeeded'),
                          Type.Literal('skipped'),
                          Type.Literal('stale'),
                        ]),
                      ),
                      createdAt: Type.Number(),
                      deploymentId: Type.String(),
                      detailsUrl: Type.Optional(Type.String()),
                      externalId: Type.Optional(Type.String()),
                      id: Type.String(),
                      integrationId: Type.String(),
                      name: Type.String(),
                      output: Type.Optional(
                        Type.Object({
                          metrics: Type.Optional(
                            Type.Object({
                              CLS: Type.Object({
                                previousValue: Type.Optional(Type.Number()),
                                source: Type.Literal('web-vitals'),
                                value: Type.Union([Type.Number(), Type.Null()]),
                              }),
                              FCP: Type.Object({
                                previousValue: Type.Optional(Type.Number()),
                                source: Type.Literal('web-vitals'),
                                value: Type.Union([Type.Number(), Type.Null()]),
                              }),
                              LCP: Type.Object({
                                previousValue: Type.Optional(Type.Number()),
                                source: Type.Literal('web-vitals'),
                                value: Type.Union([Type.Number(), Type.Null()]),
                              }),
                              TBT: Type.Object({
                                previousValue: Type.Optional(Type.Number()),
                                source: Type.Literal('web-vitals'),
                                value: Type.Union([Type.Number(), Type.Null()]),
                              }),
                              virtualExperienceScore: Type.Optional(
                                Type.Object({
                                  previousValue: Type.Optional(Type.Number()),
                                  source: Type.Literal('web-vitals'),
                                  value: Type.Union([Type.Number(), Type.Null()]),
                                }),
                              ),
                            }),
                          ),
                        }),
                      ),
                      path: Type.Optional(Type.String()),
                      rerequestable: Type.Optional(Type.Boolean()),
                      startedAt: Type.Optional(Type.Number()),
                      status: Type.Union([
                        Type.Literal('registered'),
                        Type.Literal('running'),
                        Type.Literal('completed'),
                      ]),
                      updatedAt: Type.Number(),
                    },
                    {
                      description: 'From T, pick a set of properties whose keys are in the union K',
                    },
                  ),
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
      toStandardSchemaV1(
        Type.Object({
          deploymentId: Type.String({
            description: 'The deployment to create the check for.',
            examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
          }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          blocking: Type.Boolean({
            description: 'Whether the check should block a deployment from succeeding',
            examples: [true],
          }),
          detailsUrl: Type.Optional(
            Type.String({
              description: 'URL to display for further details',
              examples: ['http://example.com'],
            }),
          ),
          externalId: Type.Optional(
            Type.String({
              description: 'An identifier that can be used as an external reference',
              examples: ['1234abc'],
            }),
          ),
          name: Type.String({
            maxLength: 100,
            description: 'The name of the check being created',
            examples: ['Performance Check'],
          }),
          path: Type.Optional(
            Type.String({
              maxLength: 255,
              description: 'Path of the page that is being checked',
              examples: ['/'],
            }),
          ),
          rerequestable: Type.Optional(
            Type.Boolean({
              description:
                'Whether a user should be able to request for the check to be rerun if it fails',
              examples: [true],
            }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      createdAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                      creator: Type.String(),
                      domain: Type.String(),
                      id: Type.String(),
                      name: Type.String(),
                      recordType: Type.Union([
                        Type.Literal('A'),
                        Type.Literal('AAAA'),
                        Type.Literal('ALIAS'),
                        Type.Literal('CAA'),
                        Type.Literal('CNAME'),
                        Type.Literal('MX'),
                        Type.Literal('SRV'),
                        Type.Literal('TXT'),
                        Type.Literal('NS'),
                      ]),
                      ttl: Type.Optional(Type.Number()),
                      type: Type.Union([Type.Literal('record'), Type.Literal('record-sys')]),
                      value: Type.String(),
                    },
                    {
                      description: 'From T, pick a set of properties whose keys are in the union K',
                    },
                  ),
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
      toStandardSchemaV1(
        Type.Object({
          deploymentId: Type.String({
            description: 'The deployment to get the check for.',
            examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
          }),
          checkId: Type.String({
            description: 'The check to fetch',
            examples: ['check_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
          }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      blocking: Type.Boolean(),
                      completedAt: Type.Optional(Type.Number()),
                      conclusion: Type.Optional(
                        Type.Union([
                          Type.Literal('canceled'),
                          Type.Literal('failed'),
                          Type.Literal('neutral'),
                          Type.Literal('succeeded'),
                          Type.Literal('skipped'),
                          Type.Literal('stale'),
                        ]),
                      ),
                      createdAt: Type.Number(),
                      deploymentId: Type.String(),
                      detailsUrl: Type.Optional(Type.String()),
                      externalId: Type.Optional(Type.String()),
                      id: Type.String(),
                      integrationId: Type.String(),
                      name: Type.String(),
                      output: Type.Optional(
                        Type.Object({
                          metrics: Type.Optional(
                            Type.Object({
                              CLS: Type.Object({
                                previousValue: Type.Optional(Type.Number()),
                                source: Type.Literal('web-vitals'),
                                value: Type.Union([Type.Number(), Type.Null()]),
                              }),
                              FCP: Type.Object({
                                previousValue: Type.Optional(Type.Number()),
                                source: Type.Literal('web-vitals'),
                                value: Type.Union([Type.Number(), Type.Null()]),
                              }),
                              LCP: Type.Object({
                                previousValue: Type.Optional(Type.Number()),
                                source: Type.Literal('web-vitals'),
                                value: Type.Union([Type.Number(), Type.Null()]),
                              }),
                              TBT: Type.Object({
                                previousValue: Type.Optional(Type.Number()),
                                source: Type.Literal('web-vitals'),
                                value: Type.Union([Type.Number(), Type.Null()]),
                              }),
                              virtualExperienceScore: Type.Optional(
                                Type.Object({
                                  previousValue: Type.Optional(Type.Number()),
                                  source: Type.Literal('web-vitals'),
                                  value: Type.Union([Type.Number(), Type.Null()]),
                                }),
                              ),
                            }),
                          ),
                        }),
                      ),
                      path: Type.Optional(Type.String()),
                      rerequestable: Type.Optional(Type.Boolean()),
                      startedAt: Type.Optional(Type.Number()),
                      status: Type.Union([
                        Type.Literal('registered'),
                        Type.Literal('running'),
                        Type.Literal('completed'),
                      ]),
                      updatedAt: Type.Number(),
                    },
                    {
                      description: 'From T, pick a set of properties whose keys are in the union K',
                    },
                  ),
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
      toStandardSchemaV1(
        Type.Object({
          deploymentId: Type.String({
            description: 'The deployment to update the check for.',
            examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
          }),
          checkId: Type.String({
            description: 'The check being updated',
            examples: ['check_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
          }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          conclusion: Type.Optional(
            Type.Union(
              [
                Type.Literal('canceled'),
                Type.Literal('failed'),
                Type.Literal('neutral'),
                Type.Literal('succeeded'),
                Type.Literal('skipped'),
              ],
              { description: 'The result of the check being run' },
            ),
          ),
          detailsUrl: Type.Optional(
            Type.String({
              description: 'A URL a user may visit to see more information about the check',
              examples: ['https://example.com/check/run/1234abc'],
            }),
          ),
          externalId: Type.Optional(
            Type.String({
              description: 'An identifier that can be used as an external reference',
              examples: ['1234abc'],
            }),
          ),
          name: Type.Optional(
            Type.String({
              maxLength: 100,
              description: 'The name of the check being created',
              examples: ['Performance Check'],
            }),
          ),
          output: Type.Optional(
            Type.Object(
              {
                metrics: Type.Optional(
                  Type.Object(
                    {
                      CLS: Type.Object({
                        previousValue: Type.Optional(
                          Type.Number({
                            description:
                              'Previous Cumulative Layout Shift value to display a delta',
                            examples: [2],
                          }),
                        ),
                        source: Type.Literal('web-vitals'),
                        value: Type.Union([
                          Type.Number({
                            description: 'Cumulative Layout Shift value',
                            examples: [4],
                          }),
                          Type.Null(),
                        ]),
                      }),
                      FCP: Type.Object({
                        previousValue: Type.Optional(
                          Type.Number({
                            description: 'Previous First Contentful Paint value to display a delta',
                            examples: [900],
                          }),
                        ),
                        source: Type.Literal('web-vitals'),
                        value: Type.Union([
                          Type.Number({
                            description: 'First Contentful Paint value',
                            examples: [1200],
                          }),
                          Type.Null(),
                        ]),
                      }),
                      LCP: Type.Object({
                        previousValue: Type.Optional(
                          Type.Number({
                            description:
                              'Previous Largest Contentful Paint value to display a delta',
                            examples: [1000],
                          }),
                        ),
                        source: Type.Literal('web-vitals'),
                        value: Type.Union([
                          Type.Number({
                            description: 'Largest Contentful Paint value',
                            examples: [1200],
                          }),
                          Type.Null(),
                        ]),
                      }),
                      TBT: Type.Object({
                        previousValue: Type.Optional(
                          Type.Number({
                            description: 'Previous Total Blocking Time value to display a delta',
                            examples: [3500],
                          }),
                        ),
                        source: Type.Literal('web-vitals'),
                        value: Type.Union([
                          Type.Number({
                            description: 'Total Blocking Time value',
                            examples: [3000],
                          }),
                          Type.Null(),
                        ]),
                      }),
                      virtualExperienceScore: Type.Optional(
                        Type.Object({
                          previousValue: Type.Optional(
                            Type.Integer({
                              minimum: 0,
                              maximum: 100,
                              description:
                                'A previous Virtual Experience Score value to display a delta, between 0 and 100',
                              examples: [35],
                            }),
                          ),
                          source: Type.Literal('web-vitals'),
                          value: Type.Union([
                            Type.Integer({
                              minimum: 0,
                              maximum: 100,
                              description:
                                'The calculated Virtual Experience Score value, between 0 and 100',
                              examples: [30],
                            }),
                            Type.Null(),
                          ]),
                        }),
                      ),
                    },
                    { additionalProperties: false, description: 'Metrics about the page' },
                  ),
                ),
              },
              { description: 'The results of the check Run' },
            ),
          ),
          path: Type.Optional(
            Type.String({
              maxLength: 255,
              description: 'Path of the page that is being checked',
              examples: ['/'],
            }),
          ),
          status: Type.Optional(
            Type.Union([Type.Literal('running'), Type.Literal('completed')], {
              description: 'The current status of the check',
            }),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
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
      toStandardSchemaV1(
        Type.Object({
          deploymentId: Type.String({
            description: 'The deployment to rerun the check for.',
            examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
          }),
          checkId: Type.String({
            description: 'The check to rerun',
            examples: ['check_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
          }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      createdAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                      creator: Type.String(),
                      domain: Type.String(),
                      id: Type.String(),
                      name: Type.String(),
                      recordType: Type.Union([
                        Type.Literal('A'),
                        Type.Literal('AAAA'),
                        Type.Literal('ALIAS'),
                        Type.Literal('CAA'),
                        Type.Literal('CNAME'),
                        Type.Literal('MX'),
                        Type.Literal('SRV'),
                        Type.Literal('TXT'),
                        Type.Literal('NS'),
                      ]),
                      ttl: Type.Optional(Type.Number()),
                      type: Type.Union([Type.Literal('record'), Type.Literal('record-sys')]),
                      value: Type.String(),
                    },
                    {
                      description: 'From T, pick a set of properties whose keys are in the union K',
                    },
                  ),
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
      toStandardSchemaV1(
        Type.Object({
          recordId: Type.String({
            description: 'The id of the DNS record',
            examples: ['rec_2qn7pzrx89yxy34vezpd31y9'],
          }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            mxPriority: Type.Optional(
              Type.Union([
                Type.Integer({ description: 'The MX priority value of the DNS record' }),
                Type.Null(),
              ]),
            ),
            name: Type.Optional(
              Type.Union([
                Type.String({ description: 'The name of the DNS record', examples: ['example-1'] }),
                Type.Null(),
              ]),
            ),
            srv: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    port: Type.Union([Type.Integer({ description: '' }), Type.Null()]),
                    priority: Type.Union([Type.Integer({ description: '' }), Type.Null()]),
                    target: Type.Union([
                      Type.String({ maxLength: 255, description: '', examples: ['example2.com.'] }),
                      Type.Null(),
                    ]),
                    weight: Type.Union([Type.Integer({ description: '' }), Type.Null()]),
                  },
                  { additionalProperties: false },
                ),
                Type.Null(),
              ]),
            ),
            ttl: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 60,
                  maximum: 2147483647,
                  description: 'The Time to live (TTL) value of the DNS record',
                  examples: ['60'],
                }),
                Type.Null(),
              ]),
            ),
            type: Type.Optional(
              Type.Union([
                Type.Union(
                  [
                    Type.Literal('A'),
                    Type.Literal('AAAA'),
                    Type.Literal('ALIAS'),
                    Type.Literal('CAA'),
                    Type.Literal('CNAME'),
                    Type.Literal('MX'),
                    Type.Literal('SRV'),
                    Type.Literal('TXT'),
                    Type.Literal('NS'),
                  ],
                  { description: 'The type of the DNS record', examples: ['A'] },
                ),
                Type.Null(),
              ]),
            ),
            value: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'The value of the DNS record',
                  examples: ['google.com'],
                }),
                Type.Null(),
              ]),
            ),
          },
          { additionalProperties: false },
        ),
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
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object(
                      {
                        completedAt: Type.Optional(
                          Type.Number({
                            description:
                              'A timestamp that tells you when the configuration was installed successfully',
                            examples: [1558531915505],
                          }),
                        ),
                        createdAt: Type.Number({
                          description:
                            'A timestamp that tells you when the configuration was created',
                          examples: [1558531915505],
                        }),
                        deletedAt: Type.Optional(
                          Type.Union([
                            Type.Number({
                              description:
                                'A timestamp that tells you when the configuration was updated.',
                              examples: [1558531915505],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        disabledAt: Type.Optional(
                          Type.Number({
                            description:
                              "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
                            examples: [1558531915505],
                          }),
                        ),
                        id: Type.String({
                          description: 'The unique identifier of the configuration',
                          examples: ['icfg_3bwCLgxL8qt5kjRLcv2Dit7F'],
                        }),
                        integrationId: Type.String({
                          description:
                            'The unique identifier of the app the configuration was created for',
                          examples: ['oac_xzpVzcUOgcB1nrVlirtKhbWV'],
                        }),
                        oauthConfiguration: Type.Optional(
                          Type.Boolean({
                            description:
                              'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
                            examples: [false],
                          }),
                        ),
                        ownerId: Type.String({
                          description: 'The user or team ID that owns the configuration',
                          examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
                        }),
                        projects: Type.Optional(
                          Type.Array(Type.String(), {
                            description:
                              'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
                            examples: [['prj_xQxbutw1HpL6HLYPAzt5h75m8NjO']],
                          }),
                        ),
                        removedLogDrainsAt: Type.Optional(Type.Number()),
                        removedProjectEnvsAt: Type.Optional(Type.Number()),
                        removedTokensAt: Type.Optional(Type.Number()),
                        removedWebhooksAt: Type.Optional(Type.Number()),
                        scopes: Type.Array(Type.String(), {
                          description:
                            'The resources that are allowed to be accessed by the configuration.',
                          examples: [['read:project', 'read-write:log-drain']],
                        }),
                        scopesQueue: Type.Optional(
                          Type.Array(
                            Type.Object({
                              confirmedAt: Type.Optional(Type.Number()),
                              note: Type.String(),
                              requestedAt: Type.Number(),
                              scopes: Type.Object({
                                added: Type.Array(
                                  Type.Union([
                                    Type.Literal('read:integration-configuration'),
                                    Type.Literal('read-write:integration-configuration'),
                                    Type.Literal('read:deployment'),
                                    Type.Literal('read-write:deployment'),
                                    Type.Literal('read-write:deployment-check'),
                                    Type.Literal('read:project'),
                                    Type.Literal('read-write:project'),
                                    Type.Literal('read-write:project-env-vars'),
                                    Type.Literal('read-write:global-project-env-vars'),
                                    Type.Literal('read:team'),
                                    Type.Literal('read:user'),
                                    Type.Literal('read-write:log-drain'),
                                    Type.Literal('read:domain'),
                                    Type.Literal('read-write:domain'),
                                    Type.Literal('read-write:edge-config'),
                                    Type.Literal('read-write:otel-endpoint'),
                                    Type.Literal('read:monitoring'),
                                  ]),
                                ),
                                upgraded: Type.Array(
                                  Type.Union([
                                    Type.Literal('read:integration-configuration'),
                                    Type.Literal('read-write:integration-configuration'),
                                    Type.Literal('read:deployment'),
                                    Type.Literal('read-write:deployment'),
                                    Type.Literal('read-write:deployment-check'),
                                    Type.Literal('read:project'),
                                    Type.Literal('read-write:project'),
                                    Type.Literal('read-write:project-env-vars'),
                                    Type.Literal('read-write:global-project-env-vars'),
                                    Type.Literal('read:team'),
                                    Type.Literal('read:user'),
                                    Type.Literal('read-write:log-drain'),
                                    Type.Literal('read:domain'),
                                    Type.Literal('read-write:domain'),
                                    Type.Literal('read-write:edge-config'),
                                    Type.Literal('read-write:otel-endpoint'),
                                    Type.Literal('read:monitoring'),
                                  ]),
                                ),
                              }),
                            }),
                          ),
                        ),
                        slug: Type.String({
                          description:
                            'The slug of the integration the configuration is created for.',
                          examples: ['slack'],
                        }),
                        source: Type.Optional(
                          Type.Union(
                            [
                              Type.Literal('marketplace'),
                              Type.Literal('deploy-button'),
                              Type.Literal('oauth'),
                              Type.Literal('external'),
                            ],
                            {
                              description:
                                'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
                              examples: ['marketplace'],
                            },
                          ),
                        ),
                        teamId: Type.Optional(
                          Type.Union([
                            Type.String({
                              description:
                                'When the configuration was created for a team, this will show the ID of the team.',
                              examples: ['team_nLlpyC6RE1qxydlFKbrxDlud'],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        type: Type.Literal('integration-configuration'),
                        updatedAt: Type.Number({
                          description:
                            'A timestamp that tells you when the configuration was updated.',
                          examples: [1558531915505],
                        }),
                        userId: Type.String({
                          description: 'The ID of the user that created the configuration.',
                          examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
                        }),
                      },
                      { description: 'Make all properties in T optional' },
                    ),
                    Type.Object({
                      canConfigureOpenTelemetry: Type.Optional(Type.Boolean()),
                      completedAt: Type.Optional(
                        Type.Number({
                          description:
                            'A timestamp that tells you when the configuration was installed successfully',
                          examples: [1558531915505],
                        }),
                      ),
                      createdAt: Type.Number({
                        description:
                          'A timestamp that tells you when the configuration was created',
                        examples: [1558531915505],
                      }),
                      disabledAt: Type.Optional(
                        Type.Number({
                          description:
                            "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
                          examples: [1558531915505],
                        }),
                      ),
                      id: Type.String({
                        description: 'The unique identifier of the configuration',
                        examples: ['icfg_3bwCLgxL8qt5kjRLcv2Dit7F'],
                      }),
                      integrationId: Type.String({
                        description:
                          'The unique identifier of the app the configuration was created for',
                        examples: ['oac_xzpVzcUOgcB1nrVlirtKhbWV'],
                      }),
                      oauthConfiguration: Type.Optional(
                        Type.Boolean({
                          description:
                            'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
                          examples: [false],
                        }),
                      ),
                      ownerId: Type.String({
                        description: 'The user or team ID that owns the configuration',
                        examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
                      }),
                      projectSelection: Type.Union(
                        [Type.Literal('selected'), Type.Literal('all')],
                        {
                          description:
                            'A string representing the permission for projects. Possible values are `all` or `selected`.',
                          examples: ['all'],
                        },
                      ),
                      projects: Type.Optional(
                        Type.Array(Type.String(), {
                          description:
                            'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
                          examples: [['prj_xQxbutw1HpL6HLYPAzt5h75m8NjO']],
                        }),
                      ),
                      scopes: Type.Array(Type.String(), {
                        description:
                          'The resources that are allowed to be accessed by the configuration.',
                        examples: [['read:project', 'read-write:log-drain']],
                      }),
                      slug: Type.String({
                        description:
                          'The slug of the integration the configuration is created for.',
                        examples: ['slack'],
                      }),
                      source: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('marketplace'),
                            Type.Literal('deploy-button'),
                            Type.Literal('oauth'),
                            Type.Literal('external'),
                          ],
                          {
                            description:
                              'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
                            examples: ['marketplace'],
                          },
                        ),
                      ),
                      teamId: Type.Optional(
                        Type.Union([
                          Type.String({
                            description:
                              'When the configuration was created for a team, this will show the ID of the team.',
                            examples: ['team_nLlpyC6RE1qxydlFKbrxDlud'],
                          }),
                          Type.Null(),
                        ]),
                      ),
                      updatedAt: Type.Number({
                        description:
                          'A timestamp that tells you when the configuration was updated.',
                        examples: [1558531915505],
                      }),
                      userId: Type.String({
                        description: 'The ID of the user that created the configuration.',
                        examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
                      }),
                    }),
                  ]),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            description: 'ID of the configuration to check',
            examples: ['icfg_cuwj0AdCdH3BwWT4LPijCC7t'],
          }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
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
                toStandardSchemaV1(
                  Type.Union([
                    Type.Array(
                      Type.Object(
                        {
                          completedAt: Type.Optional(
                            Type.Number({
                              description:
                                'A timestamp that tells you when the configuration was installed successfully',
                              examples: [1558531915505],
                            }),
                          ),
                          createdAt: Type.Number({
                            description:
                              'A timestamp that tells you when the configuration was created',
                            examples: [1558531915505],
                          }),
                          deletedAt: Type.Optional(
                            Type.Union([
                              Type.Number({
                                description:
                                  'A timestamp that tells you when the configuration was updated.',
                                examples: [1558531915505],
                              }),
                              Type.Null(),
                            ]),
                          ),
                          disabledAt: Type.Optional(
                            Type.Number({
                              description:
                                "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
                              examples: [1558531915505],
                            }),
                          ),
                          id: Type.String({
                            description: 'The unique identifier of the configuration',
                            examples: ['icfg_3bwCLgxL8qt5kjRLcv2Dit7F'],
                          }),
                          integrationId: Type.String({
                            description:
                              'The unique identifier of the app the configuration was created for',
                            examples: ['oac_xzpVzcUOgcB1nrVlirtKhbWV'],
                          }),
                          oauthConfiguration: Type.Optional(
                            Type.Boolean({
                              description:
                                'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
                              examples: [false],
                            }),
                          ),
                          ownerId: Type.String({
                            description: 'The user or team ID that owns the configuration',
                            examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
                          }),
                          projects: Type.Optional(
                            Type.Array(Type.String(), {
                              description:
                                'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
                              examples: [['prj_xQxbutw1HpL6HLYPAzt5h75m8NjO']],
                            }),
                          ),
                          removedLogDrainsAt: Type.Optional(Type.Number()),
                          removedProjectEnvsAt: Type.Optional(Type.Number()),
                          removedTokensAt: Type.Optional(Type.Number()),
                          removedWebhooksAt: Type.Optional(Type.Number()),
                          scopes: Type.Array(Type.String(), {
                            description:
                              'The resources that are allowed to be accessed by the configuration.',
                            examples: [['read:project', 'read-write:log-drain']],
                          }),
                          scopesQueue: Type.Optional(
                            Type.Array(
                              Type.Object({
                                confirmedAt: Type.Optional(Type.Number()),
                                note: Type.String(),
                                requestedAt: Type.Number(),
                                scopes: Type.Object({
                                  added: Type.Array(
                                    Type.Union([
                                      Type.Literal('read:integration-configuration'),
                                      Type.Literal('read-write:integration-configuration'),
                                      Type.Literal('read:deployment'),
                                      Type.Literal('read-write:deployment'),
                                      Type.Literal('read-write:deployment-check'),
                                      Type.Literal('read:project'),
                                      Type.Literal('read-write:project'),
                                      Type.Literal('read-write:project-env-vars'),
                                      Type.Literal('read-write:global-project-env-vars'),
                                      Type.Literal('read:team'),
                                      Type.Literal('read:user'),
                                      Type.Literal('read-write:log-drain'),
                                      Type.Literal('read:domain'),
                                      Type.Literal('read-write:domain'),
                                      Type.Literal('read-write:edge-config'),
                                      Type.Literal('read-write:otel-endpoint'),
                                      Type.Literal('read:monitoring'),
                                    ]),
                                  ),
                                  upgraded: Type.Array(
                                    Type.Union([
                                      Type.Literal('read:integration-configuration'),
                                      Type.Literal('read-write:integration-configuration'),
                                      Type.Literal('read:deployment'),
                                      Type.Literal('read-write:deployment'),
                                      Type.Literal('read-write:deployment-check'),
                                      Type.Literal('read:project'),
                                      Type.Literal('read-write:project'),
                                      Type.Literal('read-write:project-env-vars'),
                                      Type.Literal('read-write:global-project-env-vars'),
                                      Type.Literal('read:team'),
                                      Type.Literal('read:user'),
                                      Type.Literal('read-write:log-drain'),
                                      Type.Literal('read:domain'),
                                      Type.Literal('read-write:domain'),
                                      Type.Literal('read-write:edge-config'),
                                      Type.Literal('read-write:otel-endpoint'),
                                      Type.Literal('read:monitoring'),
                                    ]),
                                  ),
                                }),
                              }),
                            ),
                          ),
                          slug: Type.String({
                            description:
                              'The slug of the integration the configuration is created for.',
                            examples: ['slack'],
                          }),
                          source: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('marketplace'),
                                Type.Literal('deploy-button'),
                                Type.Literal('oauth'),
                                Type.Literal('external'),
                              ],
                              {
                                description:
                                  'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
                                examples: ['marketplace'],
                              },
                            ),
                          ),
                          teamId: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'When the configuration was created for a team, this will show the ID of the team.',
                                examples: ['team_nLlpyC6RE1qxydlFKbrxDlud'],
                              }),
                              Type.Null(),
                            ]),
                          ),
                          type: Type.Literal('integration-configuration'),
                          updatedAt: Type.Number({
                            description:
                              'A timestamp that tells you when the configuration was updated.',
                            examples: [1558531915505],
                          }),
                          userId: Type.String({
                            description: 'The ID of the user that created the configuration.',
                            examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
                          }),
                        },
                        { description: 'Make all properties in T optional' },
                      ),
                    ),
                    Type.Array(
                      Type.Object({
                        completedAt: Type.Optional(
                          Type.Number({
                            description:
                              'A timestamp that tells you when the configuration was installed successfully',
                            examples: [1558531915505],
                          }),
                        ),
                        createdAt: Type.Number({
                          description:
                            'A timestamp that tells you when the configuration was created',
                          examples: [1558531915505],
                        }),
                        deletedAt: Type.Optional(
                          Type.Union([
                            Type.Number({
                              description:
                                'A timestamp that tells you when the configuration was updated.',
                              examples: [1558531915505],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        disabledAt: Type.Optional(
                          Type.Number({
                            description:
                              "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
                            examples: [1558531915505],
                          }),
                        ),
                        id: Type.String({
                          description: 'The unique identifier of the configuration',
                          examples: ['icfg_3bwCLgxL8qt5kjRLcv2Dit7F'],
                        }),
                        integration: Type.Object({
                          assignedBetaLabelAt: Type.Optional(Type.Number()),
                          category: Type.String(),
                          flags: Type.Optional(Type.Array(Type.String())),
                          icon: Type.String(),
                          isLegacy: Type.Boolean(),
                          name: Type.String(),
                        }),
                        integrationId: Type.String({
                          description:
                            'The unique identifier of the app the configuration was created for',
                          examples: ['oac_xzpVzcUOgcB1nrVlirtKhbWV'],
                        }),
                        oauthConfiguration: Type.Optional(
                          Type.Boolean({
                            description:
                              'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
                            examples: [false],
                          }),
                        ),
                        ownerId: Type.String({
                          description: 'The user or team ID that owns the configuration',
                          examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
                        }),
                        projects: Type.Optional(
                          Type.Array(Type.String(), {
                            description:
                              'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
                            examples: [['prj_xQxbutw1HpL6HLYPAzt5h75m8NjO']],
                          }),
                        ),
                        removedLogDrainsAt: Type.Optional(Type.Number()),
                        removedProjectEnvsAt: Type.Optional(Type.Number()),
                        removedTokensAt: Type.Optional(Type.Number()),
                        removedWebhooksAt: Type.Optional(Type.Number()),
                        scopes: Type.Array(Type.String(), {
                          description:
                            'The resources that are allowed to be accessed by the configuration.',
                          examples: [['read:project', 'read-write:log-drain']],
                        }),
                        scopesQueue: Type.Optional(
                          Type.Array(
                            Type.Object({
                              confirmedAt: Type.Optional(Type.Number()),
                              note: Type.String(),
                              requestedAt: Type.Number(),
                              scopes: Type.Object({
                                added: Type.Array(
                                  Type.Union([
                                    Type.Literal('read:integration-configuration'),
                                    Type.Literal('read-write:integration-configuration'),
                                    Type.Literal('read:deployment'),
                                    Type.Literal('read-write:deployment'),
                                    Type.Literal('read-write:deployment-check'),
                                    Type.Literal('read:project'),
                                    Type.Literal('read-write:project'),
                                    Type.Literal('read-write:project-env-vars'),
                                    Type.Literal('read-write:global-project-env-vars'),
                                    Type.Literal('read:team'),
                                    Type.Literal('read:user'),
                                    Type.Literal('read-write:log-drain'),
                                    Type.Literal('read:domain'),
                                    Type.Literal('read-write:domain'),
                                    Type.Literal('read-write:edge-config'),
                                    Type.Literal('read-write:otel-endpoint'),
                                    Type.Literal('read:monitoring'),
                                  ]),
                                ),
                                upgraded: Type.Array(
                                  Type.Union([
                                    Type.Literal('read:integration-configuration'),
                                    Type.Literal('read-write:integration-configuration'),
                                    Type.Literal('read:deployment'),
                                    Type.Literal('read-write:deployment'),
                                    Type.Literal('read-write:deployment-check'),
                                    Type.Literal('read:project'),
                                    Type.Literal('read-write:project'),
                                    Type.Literal('read-write:project-env-vars'),
                                    Type.Literal('read-write:global-project-env-vars'),
                                    Type.Literal('read:team'),
                                    Type.Literal('read:user'),
                                    Type.Literal('read-write:log-drain'),
                                    Type.Literal('read:domain'),
                                    Type.Literal('read-write:domain'),
                                    Type.Literal('read-write:edge-config'),
                                    Type.Literal('read-write:otel-endpoint'),
                                    Type.Literal('read:monitoring'),
                                  ]),
                                ),
                              }),
                            }),
                          ),
                        ),
                        slug: Type.String({
                          description:
                            'The slug of the integration the configuration is created for.',
                          examples: ['slack'],
                        }),
                        source: Type.Optional(
                          Type.Union(
                            [
                              Type.Literal('marketplace'),
                              Type.Literal('deploy-button'),
                              Type.Literal('oauth'),
                              Type.Literal('external'),
                            ],
                            {
                              description:
                                'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
                              examples: ['marketplace'],
                            },
                          ),
                        ),
                        teamId: Type.Optional(
                          Type.Union([
                            Type.String({
                              description:
                                'When the configuration was created for a team, this will show the ID of the team.',
                              examples: ['team_nLlpyC6RE1qxydlFKbrxDlud'],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        type: Type.Literal('integration-configuration'),
                        updatedAt: Type.Number({
                          description:
                            'A timestamp that tells you when the configuration was updated.',
                          examples: [1558531915505],
                        }),
                        userId: Type.String({
                          description: 'The ID of the user that created the configuration.',
                          examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
                        }),
                      }),
                    ),
                  ]),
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          view: Type.Union([Type.Literal('account'), Type.Literal('project')]),
          teamId: Type.Optional(Type.String()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      id: Type.Union([Type.String(), Type.Number()]),
                      name: Type.Optional(Type.String()),
                      ownerType: Type.String(),
                      provider: Type.String(),
                      slug: Type.String(),
                    }),
                  ),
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
      toStandardSchemaV1(
        Type.Object({
          provider: Type.Optional(
            Type.Union([Type.Literal('github'), Type.Literal('gitlab'), Type.Literal('bitbucket')]),
          ),
          teamId: Type.Optional(Type.String()),
        }),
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
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ description: 'ID of the log drain to be deleted' }) }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    gitAccount: Type.Object({
                      namespaceId: Type.Union([
                        Type.Union([Type.String(), Type.Number()]),
                        Type.Null(),
                      ]),
                      provider: Type.Union([
                        Type.Literal('github'),
                        Type.Literal('gitlab'),
                        Type.Literal('bitbucket'),
                      ]),
                    }),
                    repos: Type.Array(
                      Type.Object({
                        defaultBranch: Type.String(),
                        id: Type.Union([Type.String(), Type.Number()]),
                        name: Type.String(),
                        namespace: Type.String(),
                        ownerType: Type.Union([Type.Literal('team'), Type.Literal('user')]),
                        private: Type.Boolean(),
                        slug: Type.String(),
                        updatedAt: Type.Number(),
                        url: Type.String(),
                      }),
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
      summary: 'List git repositories linked to namespace by provider',
      tags: ['integrations'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query: Type.Optional(Type.String()),
          namespaceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          provider: Type.Optional(
            Type.Union([Type.Literal('github'), Type.Literal('gitlab'), Type.Literal('bitbucket')]),
          ),
          installationId: Type.Optional(Type.String()),
          teamId: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      branch: Type.Optional(
                        Type.String({
                          description: 'The branch to filter logs by',
                          examples: ['main'],
                        }),
                      ),
                      configurationId: Type.Optional(
                        Type.String({
                          description: 'The ID of the related integration configuration',
                        }),
                      ),
                      createdAt: Type.Number({
                        description:
                          'A number containing the date when the log-drain was created in in milliseconds',
                        examples: [1567024758130],
                      }),
                      deliveryFormat: Type.Union(
                        [Type.Literal('json'), Type.Literal('ndjson'), Type.Literal('syslog')],
                        {
                          description: 'The log-drain defined delivery format',
                          examples: [['lambda', 'build']],
                        },
                      ),
                      environment: Type.Optional(
                        Type.Union([Type.Literal('preview'), Type.Literal('production')], {
                          description: 'The environment to filter logs by',
                          examples: ['production'],
                        }),
                      ),
                      headers: Type.Optional(
                        Type.Record(Type.String(), Type.String(), {
                          description: 'Construct a type with a set of properties K of type T',
                          examples: [{ foo: 'bar' }],
                        }),
                      ),
                      id: Type.String({
                        description: 'The log-drain id',
                        examples: ['ld_GflD6EYyo7F4ViYS'],
                      }),
                      ownerId: Type.String({
                        description: 'The unique ID of the team the deployment belongs to',
                        examples: ['team_ZspSRT4ljIEEmMHgoDwKWDei'],
                      }),
                      projectIds: Type.Optional(
                        Type.Array(Type.String(), {
                          description: 'The ID of the projects the deployment is associated with',
                          examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']],
                        }),
                      ),
                      sources: Type.Optional(
                        Type.Array(
                          Type.Union(
                            [
                              Type.Literal('static'),
                              Type.Literal('lambda'),
                              Type.Literal('build'),
                              Type.Literal('edge'),
                              Type.Literal('external'),
                            ],
                            {
                              description: 'The log-drain defined sources',
                              examples: [['lambda', 'build']],
                            },
                          ),
                          {
                            description: 'The log-drain defined sources',
                            examples: [['lambda', 'build']],
                          },
                        ),
                      ),
                      type: Type.Union(
                        [Type.Literal('json'), Type.Literal('ndjson'), Type.Literal('syslog')],
                        {
                          description: 'The log-drain defined delivery format',
                          examples: [['lambda', 'build']],
                        },
                      ),
                      url: Type.String({
                        description: 'A string with the URL of the log-drain',
                        examples: ['https://my-log-drain.com'],
                      }),
                    }),
                  ),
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
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.Optional(Type.String({ pattern: '^[a-zA-z0-9_]+$' })),
          teamId: Type.Optional(Type.String()),
        }),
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
                toStandardSchemaV1(
                  Type.Object({
                    branch: Type.Optional(
                      Type.String({
                        description: 'The branch to filter logs by',
                        examples: ['main'],
                      }),
                    ),
                    configurationId: Type.Optional(
                      Type.String({
                        description: 'The ID of the related integration configuration',
                      }),
                    ),
                    createdAt: Type.Number({
                      description:
                        'A number containing the date when the log-drain was created in in milliseconds',
                      examples: [1567024758130],
                    }),
                    deliveryFormat: Type.Union(
                      [Type.Literal('json'), Type.Literal('ndjson'), Type.Literal('syslog')],
                      {
                        description: 'The log-drain defined delivery format',
                        examples: [['lambda', 'build']],
                      },
                    ),
                    environment: Type.Optional(
                      Type.Union([Type.Literal('preview'), Type.Literal('production')], {
                        description: 'The environment to filter logs by',
                        examples: ['production'],
                      }),
                    ),
                    headers: Type.Optional(
                      Type.Record(Type.String(), Type.String(), {
                        description:
                          'The key/value pairs that will be sent as headers to the log-drain',
                        examples: [{ foo: 'bar' }],
                      }),
                    ),
                    id: Type.String({
                      description: 'The log-drain id',
                      examples: ['ld_GflD6EYyo7F4ViYS'],
                    }),
                    ownerId: Type.String({
                      description: 'The unique ID of the team the deployment belongs to',
                      examples: ['team_ZspSRT4ljIEEmMHgoDwKWDei'],
                    }),
                    projectIds: Type.Optional(
                      Type.Array(Type.String(), {
                        description: 'The ID of the projects the deployment is associated with',
                        examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']],
                      }),
                    ),
                    secret: Type.Optional(
                      Type.String({ description: 'The secret to validate the log-drain payload' }),
                    ),
                    sources: Type.Optional(
                      Type.Array(
                        Type.Union(
                          [
                            Type.Literal('static'),
                            Type.Literal('lambda'),
                            Type.Literal('build'),
                            Type.Literal('edge'),
                            Type.Literal('external'),
                          ],
                          {
                            description: 'The log-drain defined sources',
                            examples: [['lambda', 'build']],
                          },
                        ),
                        {
                          description: 'The log-drain defined sources',
                          examples: [['lambda', 'build']],
                        },
                      ),
                    ),
                    type: Type.Union(
                      [Type.Literal('json'), Type.Literal('ndjson'), Type.Literal('syslog')],
                      {
                        description: 'The log-drain defined delivery format',
                        examples: [['lambda', 'build']],
                      },
                    ),
                    url: Type.String({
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
        '400': { description: 'One of the provided values in the request body is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Creates a Configurable Log Drain',
      tags: ['logDrains'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            branch: Type.Optional(
              Type.String({
                description: 'The branch regexp of log drain',
                examples: ['feature/*'],
              }),
            ),
            deliveryFormat: Type.Union([Type.Literal('json'), Type.Literal('ndjson')], {
              description: 'The delivery log format',
              examples: ['json'],
            }),
            environment: Type.Optional(
              Type.Union([Type.Literal('preview'), Type.Literal('production')], {
                description: 'The environment of log drain',
                examples: ['production'],
              }),
            ),
            headers: Type.Optional(
              Type.Record(Type.String(), Type.String(), {
                description: 'Headers to be sent together with the request',
              }),
            ),
            projectIds: Type.Optional(
              Type.Array(Type.String({ pattern: '^[a-zA-z0-9_]+$' }), {
                minItems: 1,
                maxItems: 50,
              }),
            ),
            sources: Type.Array(
              Type.Union([
                Type.Literal('static'),
                Type.Literal('lambda'),
                Type.Literal('build'),
                Type.Literal('edge'),
                Type.Literal('external'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
            url: Type.String({
              format: 'uri',
              pattern: '^(http|https)?://',
              description: 'The log drain url',
            }),
          },
          { additionalProperties: false },
        ),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    branch: Type.Optional(
                      Type.String({
                        description: 'The branch to filter logs by',
                        examples: ['main'],
                      }),
                    ),
                    configurationId: Type.Optional(
                      Type.String({
                        description: 'The ID of the related integration configuration',
                      }),
                    ),
                    createdAt: Type.Number({
                      description:
                        'A number containing the date when the log-drain was created in in milliseconds',
                      examples: [1567024758130],
                    }),
                    deliveryFormat: Type.Union(
                      [Type.Literal('json'), Type.Literal('ndjson'), Type.Literal('syslog')],
                      {
                        description: 'The log-drain defined delivery format',
                        examples: [['lambda', 'build']],
                      },
                    ),
                    environment: Type.Optional(
                      Type.Union([Type.Literal('preview'), Type.Literal('production')], {
                        description: 'The environment to filter logs by',
                        examples: ['production'],
                      }),
                    ),
                    headers: Type.Optional(
                      Type.Record(Type.String(), Type.String(), {
                        description: 'Construct a type with a set of properties K of type T',
                        examples: [{ foo: 'bar' }],
                      }),
                    ),
                    id: Type.String({
                      description: 'The log-drain id',
                      examples: ['ld_GflD6EYyo7F4ViYS'],
                    }),
                    ownerId: Type.String({
                      description: 'The unique ID of the team the deployment belongs to',
                      examples: ['team_ZspSRT4ljIEEmMHgoDwKWDei'],
                    }),
                    projectIds: Type.Optional(
                      Type.Array(Type.String(), {
                        description: 'The ID of the projects the deployment is associated with',
                        examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']],
                      }),
                    ),
                    sources: Type.Optional(
                      Type.Array(
                        Type.Union(
                          [
                            Type.Literal('static'),
                            Type.Literal('lambda'),
                            Type.Literal('build'),
                            Type.Literal('edge'),
                            Type.Literal('external'),
                          ],
                          {
                            description: 'The log-drain defined sources',
                            examples: [['lambda', 'build']],
                          },
                        ),
                        {
                          description: 'The log-drain defined sources',
                          examples: [['lambda', 'build']],
                        },
                      ),
                    ),
                    type: Type.Union(
                      [Type.Literal('json'), Type.Literal('ndjson'), Type.Literal('syslog')],
                      {
                        description: 'The log-drain defined delivery format',
                        examples: [['lambda', 'build']],
                      },
                    ),
                    url: Type.String({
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
        '404': { description: '' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Retrieves a Configurable Log Drain',
      tags: ['logDrains'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    configurationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    createdAt: Type.Optional(Type.Number()),
                    createdBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    decrypted: Type.Optional(
                      Type.Boolean({ description: 'Whether `value` is decrypted.' }),
                    ),
                    edgeConfigId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    edgeConfigTokenId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    gitBranch: Type.Optional(Type.String()),
                    id: Type.Optional(Type.String()),
                    key: Type.String(),
                    target: Type.Optional(
                      Type.Union([
                        Type.Array(
                          Type.Union([
                            Type.Literal('production'),
                            Type.Literal('preview'),
                            Type.Literal('development'),
                            Type.Literal('preview'),
                            Type.Literal('development'),
                          ]),
                        ),
                        Type.Union([
                          Type.Literal('production'),
                          Type.Literal('preview'),
                          Type.Literal('development'),
                          Type.Literal('preview'),
                          Type.Literal('development'),
                        ]),
                      ]),
                    ),
                    type: Type.Union([
                      Type.Literal('secret'),
                      Type.Literal('system'),
                      Type.Literal('encrypted'),
                      Type.Literal('plain'),
                      Type.Literal('sensitive'),
                    ]),
                    updatedAt: Type.Optional(Type.Number()),
                    updatedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    value: Type.String(),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          idOrName: Type.String({
            description: 'The unique project identifier or the project name',
            examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
          }),
          id: Type.String({
            description: 'The unique ID for the environment variable to get the decrypted value.',
          }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      id: Type.String({
                        description: 'Id of the created team',
                        examples: ['team_nLlpyC6RE1qxqglFKbrMxlud'],
                      }),
                    },
                    { description: 'The team was created successfuly' },
                  ),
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
      toStandardSchemaV1(
        Type.Object(
          {
            name: Type.Optional(
              Type.String({
                maxLength: 256,
                description:
                  'The desired name for the Team. It will be generated from the provided slug if nothing is provided',
                examples: ['A Random Team'],
              }),
            ),
            slug: Type.String({
              maxLength: 48,
              description: 'The desired slug for the Team',
              examples: ['a-random-team'],
            }),
          },
          { additionalProperties: false },
        ),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      id: Type.String({
                        description: 'The ID of the deleted Team',
                        examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'],
                      }),
                    },
                    { description: 'The Team was successfuly deleted' },
                  ),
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
    validator('param', toStandardSchemaV1(Type.Object({ teamId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            reasons: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    description: Type.String({
                      description: 'Description of the reason why the team is being deleted.',
                    }),
                    slug: Type.String({
                      description: 'Idenitifier slug of the reason why the team is being deleted.',
                    }),
                  },
                  {
                    additionalProperties: false,
                    description: 'An object describing the reason why the team is being deleted.',
                  },
                ),
                {
                  description:
                    'Optional array of objects that describe the reason why the team is being deleted.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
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
                toStandardSchemaV1(
                  Type.Object({ id: Type.String({ description: 'ID of the team.' }) }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          inviteId: Type.String({
            description: 'The Team invite code ID.',
            examples: ['2wn2hudbr4chb1ecywo9dvzo7g9sscs6mzcz8htdde0txyom4l'],
          }),
          teamId: Type.String(),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      email: Type.String({
                        description: 'The email of the invited user',
                        examples: ['john@user.co'],
                      }),
                      role: Type.String({
                        description: 'The role used for the invitation',
                        examples: ['MEMBER'],
                      }),
                      uid: Type.String({
                        description: 'The ID of the invited user',
                        examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
                      }),
                      username: Type.String({
                        description: 'The username of the invited user',
                        examples: ['john-doe'],
                      }),
                    },
                    { description: 'The member was successfully added to the team' },
                  ),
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
    validator('param', toStandardSchemaV1(Type.Object({ teamId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          email: Type.Optional(
            Type.String({
              format: 'email',
              description: 'The email address of the user to invite',
              examples: ['john@example.com'],
            }),
          ),
          role: Type.Optional(Type.Any()),
          uid: Type.Optional(
            Type.String({
              description: 'The id of the user to invite',
              examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
            }),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      from: Type.String({
                        description: 'The origin of how the user joined.',
                        examples: ['email'],
                      }),
                      name: Type.String({
                        description: 'The name of the team the user joined.',
                        examples: ['My Team'],
                      }),
                      slug: Type.String({
                        description: 'The slug of the team the user joined.',
                        examples: ['my-team'],
                      }),
                      teamId: Type.String({
                        description: 'The ID of the team the user joined.',
                        examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'],
                      }),
                    },
                    { description: 'Successfully joined a team.' },
                  ),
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
    validator('param', toStandardSchemaV1(Type.Object({ teamId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          inviteCode: Type.Optional(
            Type.String({
              description: 'The invite code to join the team.',
              examples: ['fisdh38aejkeivn34nslfore9vjtn4ls'],
            }),
          ),
          teamId: Type.Optional(
            Type.String({
              description: 'The team ID.',
              examples: ['team_3oNwMKqLHqEBh02CTPsrbNbe'],
            }),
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
                toStandardSchemaV1(
                  Type.Object({ id: Type.String({ description: 'ID of the team.' }) }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          uid: Type.String({
            description: 'The user ID of the member.',
            examples: ['ndlgr43fadlPyCtREAqxxdyFK'],
          }),
          teamId: Type.String(),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({ id: Type.String({ description: 'ID of the team.' }) }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          uid: Type.String({
            description: 'The ID of the member.',
            examples: ['ndfasllgPyCtREAqxxdyFKb'],
          }),
          teamId: Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          confirmed: Type.Optional(
            Type.Literal(true, {
              description: 'Accept a user who requested access to the team.',
              examples: [true],
            }),
          ),
          joinedFrom: Type.Optional(
            Type.Object({ ssoUserId: Type.Optional(Type.Null()) }, { additionalProperties: false }),
          ),
          role: Type.Optional(
            Type.String({
              description: 'The role in the team of the member.',
              examples: [['MEMBER', 'VIEWER']],
            }),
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
                toStandardSchemaV1(
                  Type.Object({
                    accessRequestedAt: Type.Optional(Type.Number()),
                    bitbucket: Type.Union([
                      Type.Object({ login: Type.Optional(Type.String()) }),
                      Type.Null(),
                    ]),
                    confirmed: Type.Optional(Type.Boolean()),
                    github: Type.Union([
                      Type.Object({ login: Type.Optional(Type.String()) }),
                      Type.Null(),
                    ]),
                    gitlab: Type.Union([
                      Type.Object({ login: Type.Optional(Type.String()) }),
                      Type.Null(),
                    ]),
                    joinedFrom: Type.Optional(
                      Type.Object({
                        commitId: Type.Optional(Type.String()),
                        dsyncConnectedAt: Type.Optional(Type.Number()),
                        dsyncUserId: Type.Optional(Type.String()),
                        gitUserId: Type.Optional(Type.Union([Type.String(), Type.Number()])),
                        gitUserLogin: Type.Optional(Type.String()),
                        idpUserId: Type.Optional(Type.String()),
                        origin: Type.Union([
                          Type.Literal('import'),
                          Type.Literal('teams'),
                          Type.Literal('github'),
                          Type.Literal('gitlab'),
                          Type.Literal('bitbucket'),
                          Type.Literal('feedback'),
                          Type.Literal('mail'),
                          Type.Literal('link'),
                          Type.Literal('saml'),
                          Type.Literal('dsync'),
                        ]),
                        repoId: Type.Optional(Type.String()),
                        repoPath: Type.Optional(Type.String()),
                        ssoConnectedAt: Type.Optional(Type.Number()),
                        ssoUserId: Type.Optional(Type.String()),
                      }),
                    ),
                    teamName: Type.String(),
                    teamSlug: Type.String(),
                  }),
                ),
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
    validator('param', toStandardSchemaV1(Type.Object({ teamId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            joinedFrom: Type.Object(
              {
                commitId: Type.Optional(
                  Type.String({
                    description: 'The commit sha if the origin is a git provider.',
                    examples: ['f498d25d8bd654b578716203be73084b31130cd7'],
                  }),
                ),
                gitUserId: Type.Optional(
                  Type.Union([Type.String(), Type.Number()], {
                    description: 'The ID of the Git account of the user who requests access.',
                    examples: [103053343],
                  }),
                ),
                gitUserLogin: Type.Optional(
                  Type.String({
                    description:
                      'The login name for the Git account of the user who requests access.',
                    examples: ['jane-doe'],
                  }),
                ),
                origin: Type.Union(
                  [
                    Type.Literal('import'),
                    Type.Literal('teams'),
                    Type.Literal('github'),
                    Type.Literal('gitlab'),
                    Type.Literal('bitbucket'),
                    Type.Literal('feedback'),
                  ],
                  { description: 'The origin of the request.', examples: ['github'] },
                ),
                repoId: Type.Optional(
                  Type.String({
                    description: 'The ID of the repository for the given Git provider.',
                    examples: ['67753070'],
                  }),
                ),
                repoPath: Type.Optional(
                  Type.String({
                    description: 'The path to the repository for the given Git provider.',
                    examples: ['jane-doe/example'],
                  }),
                ),
              },
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false },
        ),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    accessRequestedAt: Type.Number({
                      description:
                        'Timestamp in milliseconds when the user requested access to the team.',
                      examples: [1588720733602],
                    }),
                    bitbucket: Type.Union([
                      Type.Object(
                        { login: Type.Optional(Type.String()) },
                        { description: 'Map of the connected Bitbucket account.' },
                      ),
                      Type.Null(),
                    ]),
                    confirmed: Type.Boolean({
                      description:
                        "Current status of the membership. Will be `true` if confirmed, if pending it'll be `false`.",
                      examples: [false],
                    }),
                    github: Type.Union([
                      Type.Object(
                        { login: Type.Optional(Type.String()) },
                        { description: 'Map of the connected GitHub account.' },
                      ),
                      Type.Null(),
                    ]),
                    gitlab: Type.Union([
                      Type.Object(
                        { login: Type.Optional(Type.String()) },
                        { description: 'Map of the connected GitLab account.' },
                      ),
                      Type.Null(),
                    ]),
                    joinedFrom: Type.Object(
                      {
                        commitId: Type.Optional(Type.String()),
                        dsyncConnectedAt: Type.Optional(Type.Number()),
                        dsyncUserId: Type.Optional(Type.String()),
                        gitUserId: Type.Optional(Type.Union([Type.String(), Type.Number()])),
                        gitUserLogin: Type.Optional(Type.String()),
                        idpUserId: Type.Optional(Type.String()),
                        origin: Type.Union([
                          Type.Literal('import'),
                          Type.Literal('mail'),
                          Type.Literal('link'),
                          Type.Literal('teams'),
                          Type.Literal('github'),
                          Type.Literal('gitlab'),
                          Type.Literal('bitbucket'),
                          Type.Literal('saml'),
                          Type.Literal('dsync'),
                          Type.Literal('feedback'),
                        ]),
                        repoId: Type.Optional(Type.String()),
                        repoPath: Type.Optional(Type.String()),
                        ssoConnectedAt: Type.Optional(Type.Number()),
                        ssoUserId: Type.Optional(Type.String()),
                      },
                      {
                        description: 'A map that describes the origin from where the user joined.',
                      },
                    ),
                    teamName: Type.String({
                      description: 'The name of the team.',
                      examples: ['My Team'],
                    }),
                    teamSlug: Type.String({
                      description: 'The slug of the team.',
                      examples: ['my-team'],
                    }),
                  }),
                ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ userId: Type.String(), teamId: Type.String() })),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    email: Type.String({
                      description: 'Email address of the User who has initiated deletion.',
                    }),
                    id: Type.String({
                      description: 'Unique identifier of the User who has initiated deletion.',
                    }),
                    message: Type.String({
                      description: 'User deletion progress status.',
                      examples: ['Verification email sent'],
                    }),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object(
          {
            reasons: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    description: Type.String({
                      description:
                        'Description of the reason why the User account is being deleted.',
                    }),
                    slug: Type.String({
                      description:
                        'Idenitifier slug of the reason why the User account is being deleted.',
                    }),
                  },
                  {
                    additionalProperties: false,
                    description:
                      'An object describing the reason why the User account is being deleted.',
                  },
                ),
                {
                  description:
                    'Optional array of objects that describe the reason why the User account is being deleted.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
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
                toStandardSchemaV1(
                  Type.Union([
                    Type.Array(
                      Type.Object({
                        createdAt: Type.Number({
                          description:
                            'A number containing the date when the webhook was created in in milliseconds',
                          examples: [1567024758130],
                        }),
                        events: Type.Array(
                          Type.Union(
                            [
                              Type.Literal('domain.created'),
                              Type.Literal('deployment.created'),
                              Type.Literal('deployment.error'),
                              Type.Literal('deployment.canceled'),
                              Type.Literal('deployment.succeeded'),
                              Type.Literal('deployment.ready'),
                              Type.Literal('deployment.check-rerequested'),
                              Type.Literal('integration-configuration.permission-upgraded'),
                              Type.Literal('integration-configuration.removed'),
                              Type.Literal('integration-configuration.scope-change-confirmed'),
                              Type.Literal('project.created'),
                              Type.Literal('project.removed'),
                              Type.Literal('deployment-checks-completed'),
                              Type.Literal('deployment-ready'),
                              Type.Literal('deployment-prepared'),
                              Type.Literal('deployment-error'),
                              Type.Literal('deployment-check-rerequested'),
                              Type.Literal('deployment-canceled'),
                              Type.Literal('project-created'),
                              Type.Literal('project-removed'),
                              Type.Literal('domain-created'),
                              Type.Literal('deployment'),
                              Type.Literal('integration-configuration-permission-updated'),
                              Type.Literal('integration-configuration-removed'),
                              Type.Literal('integration-configuration-scope-change-confirmed'),
                            ],
                            {
                              description: 'The webhooks events',
                              examples: ['deployment.created'],
                            },
                          ),
                          { description: 'The webhooks events', examples: ['deployment.created'] },
                        ),
                        id: Type.String({
                          description: 'The webhook id',
                          examples: ['account_hook_GflD6EYyo7F4ViYS'],
                        }),
                        ownerId: Type.String({
                          description: 'The unique ID of the team the webhook belongs to',
                          examples: ['ZspSRT4ljIEEmMHgoDwKWDei'],
                        }),
                        projectIds: Type.Optional(
                          Type.Array(Type.String(), {
                            description: 'The ID of the projects the webhook is associated with',
                            examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']],
                          }),
                        ),
                        projectsMetadata: Type.Union([
                          Type.Array(
                            Type.Object({
                              framework: Type.Optional(
                                Type.Union([
                                  Type.Union([
                                    Type.Literal('blitzjs'),
                                    Type.Literal('nextjs'),
                                    Type.Literal('gatsby'),
                                    Type.Literal('remix'),
                                    Type.Literal('astro'),
                                    Type.Literal('hexo'),
                                    Type.Literal('eleventy'),
                                    Type.Literal('docusaurus-2'),
                                    Type.Literal('docusaurus'),
                                    Type.Literal('preact'),
                                    Type.Literal('solidstart'),
                                    Type.Literal('dojo'),
                                    Type.Literal('ember'),
                                    Type.Literal('vue'),
                                    Type.Literal('scully'),
                                    Type.Literal('ionic-angular'),
                                    Type.Literal('angular'),
                                    Type.Literal('polymer'),
                                    Type.Literal('svelte'),
                                    Type.Literal('sveltekit'),
                                    Type.Literal('sveltekit-1'),
                                    Type.Literal('ionic-react'),
                                    Type.Literal('create-react-app'),
                                    Type.Literal('gridsome'),
                                    Type.Literal('umijs'),
                                    Type.Literal('sapper'),
                                    Type.Literal('saber'),
                                    Type.Literal('stencil'),
                                    Type.Literal('nuxtjs'),
                                    Type.Literal('redwoodjs'),
                                    Type.Literal('hugo'),
                                    Type.Literal('jekyll'),
                                    Type.Literal('brunch'),
                                    Type.Literal('middleman'),
                                    Type.Literal('zola'),
                                    Type.Literal('hydrogen'),
                                    Type.Literal('vite'),
                                    Type.Literal('vitepress'),
                                    Type.Literal('vuepress'),
                                    Type.Literal('parcel'),
                                    Type.Literal('sanity'),
                                  ]),
                                  Type.Null(),
                                ]),
                              ),
                              id: Type.String(),
                              latestDeployment: Type.Optional(Type.String()),
                              name: Type.String(),
                            }),
                          ),
                          Type.Null(),
                        ]),
                        updatedAt: Type.Number({
                          description:
                            'A number containing the date when the webhook was updated in in milliseconds',
                          examples: [1567024758130],
                        }),
                        url: Type.String({
                          description: 'A string with the URL of the webhook',
                          examples: ['https://my-webhook.com'],
                        }),
                      }),
                    ),
                    Type.Array(
                      Type.Object({
                        createdAt: Type.Number({
                          description:
                            'A number containing the date when the webhook was created in in milliseconds',
                          examples: [1567024758130],
                        }),
                        events: Type.Array(
                          Type.Union(
                            [
                              Type.Literal('domain.created'),
                              Type.Literal('deployment.created'),
                              Type.Literal('deployment.error'),
                              Type.Literal('deployment.canceled'),
                              Type.Literal('deployment.succeeded'),
                              Type.Literal('deployment.ready'),
                              Type.Literal('deployment.check-rerequested'),
                              Type.Literal('integration-configuration.permission-upgraded'),
                              Type.Literal('integration-configuration.removed'),
                              Type.Literal('integration-configuration.scope-change-confirmed'),
                              Type.Literal('project.created'),
                              Type.Literal('project.removed'),
                              Type.Literal('deployment-checks-completed'),
                              Type.Literal('deployment-ready'),
                              Type.Literal('deployment-prepared'),
                              Type.Literal('deployment-error'),
                              Type.Literal('deployment-check-rerequested'),
                              Type.Literal('deployment-canceled'),
                              Type.Literal('project-created'),
                              Type.Literal('project-removed'),
                              Type.Literal('domain-created'),
                              Type.Literal('deployment'),
                              Type.Literal('integration-configuration-permission-updated'),
                              Type.Literal('integration-configuration-removed'),
                              Type.Literal('integration-configuration-scope-change-confirmed'),
                            ],
                            {
                              description: 'The webhooks events',
                              examples: ['deployment.created'],
                            },
                          ),
                          { description: 'The webhooks events', examples: ['deployment.created'] },
                        ),
                        id: Type.String({
                          description: 'The webhook id',
                          examples: ['account_hook_GflD6EYyo7F4ViYS'],
                        }),
                        ownerId: Type.String({
                          description: 'The unique ID of the team the webhook belongs to',
                          examples: ['ZspSRT4ljIEEmMHgoDwKWDei'],
                        }),
                        projectIds: Type.Optional(
                          Type.Array(Type.String(), {
                            description: 'The ID of the projects the webhook is associated with',
                            examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']],
                          }),
                        ),
                        updatedAt: Type.Number({
                          description:
                            'A number containing the date when the webhook was updated in in milliseconds',
                          examples: [1567024758130],
                        }),
                        url: Type.String({
                          description: 'A string with the URL of the webhook',
                          examples: ['https://my-webhook.com'],
                        }),
                      }),
                    ),
                  ]),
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
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.Optional(Type.String({ pattern: '^[a-zA-z0-9_]+$' })),
          teamId: Type.Optional(Type.String()),
        }),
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
                toStandardSchemaV1(
                  Type.Object({
                    createdAt: Type.Number({
                      description:
                        'A number containing the date when the webhook was created in in milliseconds',
                      examples: [1567024758130],
                    }),
                    events: Type.Array(
                      Type.Union(
                        [
                          Type.Literal('domain.created'),
                          Type.Literal('deployment.created'),
                          Type.Literal('deployment.error'),
                          Type.Literal('deployment.canceled'),
                          Type.Literal('deployment.succeeded'),
                          Type.Literal('deployment.ready'),
                          Type.Literal('deployment.check-rerequested'),
                          Type.Literal('integration-configuration.permission-upgraded'),
                          Type.Literal('integration-configuration.removed'),
                          Type.Literal('integration-configuration.scope-change-confirmed'),
                          Type.Literal('project.created'),
                          Type.Literal('project.removed'),
                          Type.Literal('deployment-checks-completed'),
                          Type.Literal('deployment-ready'),
                          Type.Literal('deployment-prepared'),
                          Type.Literal('deployment-error'),
                          Type.Literal('deployment-check-rerequested'),
                          Type.Literal('deployment-canceled'),
                          Type.Literal('project-created'),
                          Type.Literal('project-removed'),
                          Type.Literal('domain-created'),
                          Type.Literal('deployment'),
                          Type.Literal('integration-configuration-permission-updated'),
                          Type.Literal('integration-configuration-removed'),
                          Type.Literal('integration-configuration-scope-change-confirmed'),
                        ],
                        { description: 'The webhooks events', examples: ['deployment.created'] },
                      ),
                      { description: 'The webhooks events', examples: ['deployment.created'] },
                    ),
                    id: Type.String({
                      description: 'The webhook id',
                      examples: ['account_hook_GflD6EYyo7F4ViYS'],
                    }),
                    ownerId: Type.String({
                      description: 'The unique ID of the team the webhook belongs to',
                      examples: ['ZspSRT4ljIEEmMHgoDwKWDei'],
                    }),
                    projectIds: Type.Optional(
                      Type.Array(Type.String(), {
                        description: 'The ID of the projects the webhook is associated with',
                        examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']],
                      }),
                    ),
                    secret: Type.String({
                      description: 'The webhook secret used to sign the payload',
                    }),
                    updatedAt: Type.Number({
                      description:
                        'A number containing the date when the webhook was updated in in milliseconds',
                      examples: [1567024758130],
                    }),
                    url: Type.String({
                      description: 'A string with the URL of the webhook',
                      examples: ['https://my-webhook.com'],
                    }),
                  }),
                ),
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
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            events: Type.Array(
              Type.Union([
                Type.Literal(
                  'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DomainCreate',
                ),
                Type.Literal(
                  'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DeploymentCreate',
                ),
                Type.Literal(
                  'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DeploymentErro',
                ),
                Type.Literal(
                  'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DeploymentCancele',
                ),
                Type.Literal(
                  'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DeploymentSucceede',
                ),
                Type.Literal(
                  'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DeploymentRead',
                ),
                Type.Literal(
                  'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DeploymentCheckRerequeste',
                ),
                Type.Literal(
                  'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.IntegrationConfigurationPermissionUpgrade',
                ),
                Type.Literal(
                  'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.IntegrationConfigurationRemove',
                ),
                Type.Literal(
                  'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.IntegrationConfigurationScopeChangeConfirme',
                ),
                Type.Literal(
                  'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.ProjectCreate',
                ),
                Type.Literal(
                  'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.ProjectRemove',
                ),
                Type.Literal(
                  'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymentChecksComplete',
                ),
                Type.Literal(
                  'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymentRead',
                ),
                Type.Literal(
                  'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymentPrepare',
                ),
                Type.Literal(
                  'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymentErro',
                ),
                Type.Literal(
                  'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymentCheckRerequeste',
                ),
                Type.Literal(
                  'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymentCancele',
                ),
                Type.Literal(
                  'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyProjectCreate',
                ),
                Type.Literal(
                  'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyProjectRemove',
                ),
                Type.Literal(
                  'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDomainCreate',
                ),
                Type.Literal(
                  'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymen',
                ),
                Type.Literal(
                  'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyIntegrationConfigurationPermissionUpdate',
                ),
                Type.Literal(
                  'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyIntegrationConfigurationRemove',
                ),
                Type.Literal(
                  'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyIntegrationConfigurationScopeChangeConfirme',
                ),
              ]),
              { minItems: 1 },
            ),
            projectIds: Type.Optional(
              Type.Array(Type.String({ pattern: '^[a-zA-z0-9_]+$' }), {
                minItems: 1,
                maxItems: 50,
              }),
            ),
            url: Type.String({ format: 'uri', pattern: '^https?://' }),
          },
          { additionalProperties: false },
        ),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    createdAt: Type.Number({
                      description:
                        'A number containing the date when the webhook was created in in milliseconds',
                      examples: [1567024758130],
                    }),
                    events: Type.Array(
                      Type.Union(
                        [
                          Type.Literal('domain.created'),
                          Type.Literal('deployment.created'),
                          Type.Literal('deployment.error'),
                          Type.Literal('deployment.canceled'),
                          Type.Literal('deployment.succeeded'),
                          Type.Literal('deployment.ready'),
                          Type.Literal('deployment.check-rerequested'),
                          Type.Literal('integration-configuration.permission-upgraded'),
                          Type.Literal('integration-configuration.removed'),
                          Type.Literal('integration-configuration.scope-change-confirmed'),
                          Type.Literal('project.created'),
                          Type.Literal('project.removed'),
                          Type.Literal('deployment-checks-completed'),
                          Type.Literal('deployment-ready'),
                          Type.Literal('deployment-prepared'),
                          Type.Literal('deployment-error'),
                          Type.Literal('deployment-check-rerequested'),
                          Type.Literal('deployment-canceled'),
                          Type.Literal('project-created'),
                          Type.Literal('project-removed'),
                          Type.Literal('domain-created'),
                          Type.Literal('deployment'),
                          Type.Literal('integration-configuration-permission-updated'),
                          Type.Literal('integration-configuration-removed'),
                          Type.Literal('integration-configuration-scope-change-confirmed'),
                        ],
                        { description: 'The webhooks events', examples: ['deployment.created'] },
                      ),
                      { description: 'The webhooks events', examples: ['deployment.created'] },
                    ),
                    id: Type.String({
                      description: 'The webhook id',
                      examples: ['account_hook_GflD6EYyo7F4ViYS'],
                    }),
                    ownerId: Type.String({
                      description: 'The unique ID of the team the webhook belongs to',
                      examples: ['ZspSRT4ljIEEmMHgoDwKWDei'],
                    }),
                    projectIds: Type.Optional(
                      Type.Array(Type.String(), {
                        description: 'The ID of the projects the webhook is associated with',
                        examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']],
                      }),
                    ),
                    updatedAt: Type.Number({
                      description:
                        'A number containing the date when the webhook was updated in in milliseconds',
                      examples: [1567024758130],
                    }),
                    url: Type.String({
                      description: 'A string with the URL of the webhook',
                      examples: ['https://my-webhook.com'],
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
        '404': { description: '' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Get a webhook',
      tags: ['webhooks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
