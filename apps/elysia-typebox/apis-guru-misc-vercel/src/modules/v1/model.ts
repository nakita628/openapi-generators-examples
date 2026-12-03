import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  getAllChecksParams: t.Object({
    deploymentId: t.String({
      examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
      description: 'The deployment to get all checks for',
    }),
  }),
  getAllChecksQuery: t.Object({ teamId: t.Optional(t.String()) }),
  getAllChecksResponse200: t.Object({
    checks: t.Array(
      t.Object({
        completedAt: t.Optional(t.Number()),
        conclusion: t.Optional(
          t.UnionEnum(['canceled', 'failed', 'neutral', 'succeeded', 'skipped', 'stale'], {
            default: undefined,
          }),
        ),
        createdAt: t.Number(),
        detailsUrl: t.Optional(t.String()),
        id: t.String(),
        integrationId: t.String(),
        name: t.String(),
        output: t.Optional(
          t.Object({
            metrics: t.Optional(
              t.Object({
                CLS: t.Object({
                  previousValue: t.Optional(t.Number()),
                  source: t.Literal('web-vitals'),
                  value: t.Union([t.Number(), t.Null()]),
                }),
                FCP: t.Object({
                  previousValue: t.Optional(t.Number()),
                  source: t.Literal('web-vitals'),
                  value: t.Union([t.Number(), t.Null()]),
                }),
                LCP: t.Object({
                  previousValue: t.Optional(t.Number()),
                  source: t.Literal('web-vitals'),
                  value: t.Union([t.Number(), t.Null()]),
                }),
                TBT: t.Object({
                  previousValue: t.Optional(t.Number()),
                  source: t.Literal('web-vitals'),
                  value: t.Union([t.Number(), t.Null()]),
                }),
                virtualExperienceScore: t.Optional(
                  t.Object({
                    previousValue: t.Optional(t.Number()),
                    source: t.Literal('web-vitals'),
                    value: t.Union([t.Number(), t.Null()]),
                  }),
                ),
              }),
            ),
          }),
        ),
        path: t.Optional(t.String()),
        rerequestable: t.Boolean(),
        startedAt: t.Optional(t.Number()),
        status: t.UnionEnum(['registered', 'running', 'completed'], { default: undefined }),
        updatedAt: t.Number(),
      }),
    ),
  }),
  createCheckParams: t.Object({
    deploymentId: t.String({
      examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
      description: 'The deployment to create the check for.',
    }),
  }),
  createCheckQuery: t.Object({ teamId: t.Optional(t.String()) }),
  createCheckBody: t.Object({
    blocking: t.Boolean({
      examples: [true],
      description: 'Whether the check should block a deployment from succeeding',
    }),
    detailsUrl: t.Optional(
      t.String({
        examples: ['http://example.com'],
        description: 'URL to display for further details',
      }),
    ),
    externalId: t.Optional(
      t.String({
        examples: ['1234abc'],
        description: 'An identifier that can be used as an external reference',
      }),
    ),
    name: t.String({
      maxLength: 100,
      examples: ['Performance Check'],
      description: 'The name of the check being created',
    }),
    path: t.Optional(
      t.String({
        maxLength: 255,
        examples: ['/'],
        description: 'Path of the page that is being checked',
      }),
    ),
    rerequestable: t.Optional(
      t.Boolean({
        examples: [true],
        description:
          'Whether a user should be able to request for the check to be rerun if it fails',
      }),
    ),
  }),
  createCheckResponse200: t.Object(
    {
      blocking: t.Boolean(),
      completedAt: t.Optional(t.Number()),
      conclusion: t.Optional(
        t.UnionEnum(['canceled', 'failed', 'neutral', 'succeeded', 'skipped', 'stale'], {
          default: undefined,
        }),
      ),
      createdAt: t.Number(),
      deploymentId: t.String(),
      detailsUrl: t.Optional(t.String()),
      externalId: t.Optional(t.String()),
      id: t.String(),
      integrationId: t.String(),
      name: t.String(),
      output: t.Optional(
        t.Object({
          metrics: t.Optional(
            t.Object({
              CLS: t.Object({
                previousValue: t.Optional(t.Number()),
                source: t.Literal('web-vitals'),
                value: t.Union([t.Number(), t.Null()]),
              }),
              FCP: t.Object({
                previousValue: t.Optional(t.Number()),
                source: t.Literal('web-vitals'),
                value: t.Union([t.Number(), t.Null()]),
              }),
              LCP: t.Object({
                previousValue: t.Optional(t.Number()),
                source: t.Literal('web-vitals'),
                value: t.Union([t.Number(), t.Null()]),
              }),
              TBT: t.Object({
                previousValue: t.Optional(t.Number()),
                source: t.Literal('web-vitals'),
                value: t.Union([t.Number(), t.Null()]),
              }),
              virtualExperienceScore: t.Optional(
                t.Object({
                  previousValue: t.Optional(t.Number()),
                  source: t.Literal('web-vitals'),
                  value: t.Union([t.Number(), t.Null()]),
                }),
              ),
            }),
          ),
        }),
      ),
      path: t.Optional(t.String()),
      rerequestable: t.Optional(t.Boolean()),
      startedAt: t.Optional(t.Number()),
      status: t.UnionEnum(['registered', 'running', 'completed'], { default: undefined }),
      updatedAt: t.Number(),
    },
    { description: 'From T, pick a set of properties whose keys are in the union K' },
  ),
  getCheckParams: t.Object({
    deploymentId: t.String({
      examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
      description: 'The deployment to get the check for.',
    }),
    checkId: t.String({
      examples: ['check_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
      description: 'The check to fetch',
    }),
  }),
  getCheckQuery: t.Object({ teamId: t.Optional(t.String()) }),
  getCheckResponse200: t.Object(
    {
      createdAt: t.Optional(t.Union([t.Number(), t.Null()])),
      creator: t.String(),
      domain: t.String(),
      id: t.String(),
      name: t.String(),
      recordType: t.UnionEnum(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS'], {
        default: undefined,
      }),
      ttl: t.Optional(t.Number()),
      type: t.UnionEnum(['record', 'record-sys'], { default: undefined }),
      value: t.String(),
    },
    { description: 'From T, pick a set of properties whose keys are in the union K' },
  ),
  updateCheckParams: t.Object({
    deploymentId: t.String({
      examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
      description: 'The deployment to update the check for.',
    }),
    checkId: t.String({
      examples: ['check_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
      description: 'The check being updated',
    }),
  }),
  updateCheckQuery: t.Object({ teamId: t.Optional(t.String()) }),
  updateCheckBody: t.Object({
    conclusion: t.Optional(
      t.UnionEnum(['canceled', 'failed', 'neutral', 'succeeded', 'skipped'], {
        description: 'The result of the check being run',
        default: undefined,
      }),
    ),
    detailsUrl: t.Optional(
      t.String({
        examples: ['https://example.com/check/run/1234abc'],
        description: 'A URL a user may visit to see more information about the check',
      }),
    ),
    externalId: t.Optional(
      t.String({
        examples: ['1234abc'],
        description: 'An identifier that can be used as an external reference',
      }),
    ),
    name: t.Optional(
      t.String({
        maxLength: 100,
        examples: ['Performance Check'],
        description: 'The name of the check being created',
      }),
    ),
    output: t.Optional(
      t.Object(
        {
          metrics: t.Optional(
            t.Object(
              {
                CLS: t.Object({
                  previousValue: t.Optional(
                    t.Number({
                      examples: [2],
                      description: 'Previous Cumulative Layout Shift value to display a delta',
                    }),
                  ),
                  source: t.Literal('web-vitals'),
                  value: t.Union([
                    t.Number({ examples: [4], description: 'Cumulative Layout Shift value' }),
                    t.Null(),
                  ]),
                }),
                FCP: t.Object({
                  previousValue: t.Optional(
                    t.Number({
                      examples: [900],
                      description: 'Previous First Contentful Paint value to display a delta',
                    }),
                  ),
                  source: t.Literal('web-vitals'),
                  value: t.Union([
                    t.Number({ examples: [1200], description: 'First Contentful Paint value' }),
                    t.Null(),
                  ]),
                }),
                LCP: t.Object({
                  previousValue: t.Optional(
                    t.Number({
                      examples: [1000],
                      description: 'Previous Largest Contentful Paint value to display a delta',
                    }),
                  ),
                  source: t.Literal('web-vitals'),
                  value: t.Union([
                    t.Number({ examples: [1200], description: 'Largest Contentful Paint value' }),
                    t.Null(),
                  ]),
                }),
                TBT: t.Object({
                  previousValue: t.Optional(
                    t.Number({
                      examples: [3500],
                      description: 'Previous Total Blocking Time value to display a delta',
                    }),
                  ),
                  source: t.Literal('web-vitals'),
                  value: t.Union([
                    t.Number({ examples: [3000], description: 'Total Blocking Time value' }),
                    t.Null(),
                  ]),
                }),
                virtualExperienceScore: t.Optional(
                  t.Object({
                    previousValue: t.Optional(
                      t.Integer({
                        minimum: 0,
                        maximum: 100,
                        examples: [35],
                        description:
                          'A previous Virtual Experience Score value to display a delta, between 0 and 100',
                      }),
                    ),
                    source: t.Literal('web-vitals'),
                    value: t.Union([
                      t.Integer({
                        minimum: 0,
                        maximum: 100,
                        examples: [30],
                        description:
                          'The calculated Virtual Experience Score value, between 0 and 100',
                      }),
                      t.Null(),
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
    path: t.Optional(
      t.String({
        maxLength: 255,
        examples: ['/'],
        description: 'Path of the page that is being checked',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['running', 'completed'], {
        description: 'The current status of the check',
        default: undefined,
      }),
    ),
  }),
  updateCheckResponse200: t.Object(
    {
      blocking: t.Boolean(),
      completedAt: t.Optional(t.Number()),
      conclusion: t.Optional(
        t.UnionEnum(['canceled', 'failed', 'neutral', 'succeeded', 'skipped', 'stale'], {
          default: undefined,
        }),
      ),
      createdAt: t.Number(),
      deploymentId: t.String(),
      detailsUrl: t.Optional(t.String()),
      externalId: t.Optional(t.String()),
      id: t.String(),
      integrationId: t.String(),
      name: t.String(),
      output: t.Optional(
        t.Object({
          metrics: t.Optional(
            t.Object({
              CLS: t.Object({
                previousValue: t.Optional(t.Number()),
                source: t.Literal('web-vitals'),
                value: t.Union([t.Number(), t.Null()]),
              }),
              FCP: t.Object({
                previousValue: t.Optional(t.Number()),
                source: t.Literal('web-vitals'),
                value: t.Union([t.Number(), t.Null()]),
              }),
              LCP: t.Object({
                previousValue: t.Optional(t.Number()),
                source: t.Literal('web-vitals'),
                value: t.Union([t.Number(), t.Null()]),
              }),
              TBT: t.Object({
                previousValue: t.Optional(t.Number()),
                source: t.Literal('web-vitals'),
                value: t.Union([t.Number(), t.Null()]),
              }),
              virtualExperienceScore: t.Optional(
                t.Object({
                  previousValue: t.Optional(t.Number()),
                  source: t.Literal('web-vitals'),
                  value: t.Union([t.Number(), t.Null()]),
                }),
              ),
            }),
          ),
        }),
      ),
      path: t.Optional(t.String()),
      rerequestable: t.Optional(t.Boolean()),
      startedAt: t.Optional(t.Number()),
      status: t.UnionEnum(['registered', 'running', 'completed'], { default: undefined }),
      updatedAt: t.Number(),
    },
    { description: 'From T, pick a set of properties whose keys are in the union K' },
  ),
  rerequestCheckParams: t.Object({
    deploymentId: t.String({
      examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
      description: 'The deployment to rerun the check for.',
    }),
    checkId: t.String({
      examples: ['check_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
      description: 'The check to rerun',
    }),
  }),
  rerequestCheckQuery: t.Object({ teamId: t.Optional(t.String()) }),
  rerequestCheckResponse200: t.Object({}),
  updateRecordParams: t.Object({
    recordId: t.String({
      examples: ['rec_2qn7pzrx89yxy34vezpd31y9'],
      description: 'The id of the DNS record',
    }),
  }),
  updateRecordQuery: t.Object({ teamId: t.Optional(t.String()) }),
  updateRecordBody: t.Object(
    {
      mxPriority: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'The MX priority value of the DNS record',
          }),
          t.Null(),
        ]),
      ),
      name: t.Optional(
        t.Union([
          t.String({ examples: ['example-1'], description: 'The name of the DNS record' }),
          t.Null(),
        ]),
      ),
      srv: t.Optional(
        t.Union([
          t.Object(
            {
              port: t.Union([t.Integer({ maximum: 9007199254740991, description: '' }), t.Null()]),
              priority: t.Union([
                t.Integer({ maximum: 9007199254740991, description: '' }),
                t.Null(),
              ]),
              target: t.Union([
                t.String({ maxLength: 255, examples: ['example2.com.'], description: '' }),
                t.Null(),
              ]),
              weight: t.Union([
                t.Integer({ maximum: 9007199254740991, description: '' }),
                t.Null(),
              ]),
            },
            { additionalProperties: false },
          ),
          t.Null(),
        ]),
      ),
      ttl: t.Optional(
        t.Union([
          t.Integer({
            minimum: 60,
            maximum: 2147483647,
            examples: ['60'],
            description: 'The Time to live (TTL) value of the DNS record',
          }),
          t.Null(),
        ]),
      ),
      type: t.Optional(
        t.Union([
          t.UnionEnum(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS'], {
            examples: ['A'],
            description: 'The type of the DNS record',
            default: undefined,
          }),
          t.Null(),
        ]),
      ),
      value: t.Optional(
        t.Union([
          t.String({ examples: ['google.com'], description: 'The value of the DNS record' }),
          t.Null(),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
  updateRecordResponse200: t.Object(
    {
      createdAt: t.Optional(t.Union([t.Number(), t.Null()])),
      creator: t.String(),
      domain: t.String(),
      id: t.String(),
      name: t.String(),
      recordType: t.UnionEnum(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS'], {
        default: undefined,
      }),
      ttl: t.Optional(t.Number()),
      type: t.UnionEnum(['record', 'record-sys'], { default: undefined }),
      value: t.String(),
    },
    { description: 'From T, pick a set of properties whose keys are in the union K' },
  ),
  getConfigurationParams: t.Object({
    id: t.String({
      examples: ['icfg_cuwj0AdCdH3BwWT4LPijCC7t'],
      description: 'ID of the configuration to check',
    }),
  }),
  getConfigurationQuery: t.Object({ teamId: t.Optional(t.String()) }),
  getConfigurationResponse200: t.Union([
    t.Object(
      {
        completedAt: t.Optional(
          t.Number({
            examples: [1558531915505],
            description:
              'A timestamp that tells you when the configuration was installed successfully',
          }),
        ),
        createdAt: t.Number({
          examples: [1558531915505],
          description: 'A timestamp that tells you when the configuration was created',
        }),
        deletedAt: t.Optional(
          t.Union([
            t.Number({
              examples: [1558531915505],
              description: 'A timestamp that tells you when the configuration was updated.',
            }),
            t.Null(),
          ]),
        ),
        disabledAt: t.Optional(
          t.Number({
            examples: [1558531915505],
            description:
              "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
          }),
        ),
        id: t.String({
          examples: ['icfg_3bwCLgxL8qt5kjRLcv2Dit7F'],
          description: 'The unique identifier of the configuration',
        }),
        integrationId: t.String({
          examples: ['oac_xzpVzcUOgcB1nrVlirtKhbWV'],
          description: 'The unique identifier of the app the configuration was created for',
        }),
        oauthConfiguration: t.Optional(
          t.Boolean({
            examples: [false],
            description:
              'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
          }),
        ),
        ownerId: t.String({
          examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
          description: 'The user or team ID that owns the configuration',
        }),
        projects: t.Optional(
          t.Array(t.String(), {
            examples: [['prj_xQxbutw1HpL6HLYPAzt5h75m8NjO']],
            description:
              'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
          }),
        ),
        removedLogDrainsAt: t.Optional(t.Number()),
        removedProjectEnvsAt: t.Optional(t.Number()),
        removedTokensAt: t.Optional(t.Number()),
        removedWebhooksAt: t.Optional(t.Number()),
        scopes: t.Array(t.String(), {
          examples: [['read:project', 'read-write:log-drain']],
          description: 'The resources that are allowed to be accessed by the configuration.',
        }),
        scopesQueue: t.Optional(
          t.Array(
            t.Object({
              confirmedAt: t.Optional(t.Number()),
              note: t.String(),
              requestedAt: t.Number(),
              scopes: t.Object({
                added: t.Array(
                  t.UnionEnum(
                    [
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
                    ],
                    { default: undefined },
                  ),
                ),
                upgraded: t.Array(
                  t.UnionEnum(
                    [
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
                    ],
                    { default: undefined },
                  ),
                ),
              }),
            }),
          ),
        ),
        slug: t.String({
          examples: ['slack'],
          description: 'The slug of the integration the configuration is created for.',
        }),
        source: t.Optional(
          t.UnionEnum(['marketplace', 'deploy-button', 'oauth', 'external'], {
            examples: ['marketplace'],
            description:
              'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
            default: undefined,
          }),
        ),
        teamId: t.Optional(
          t.Union([
            t.String({
              examples: ['team_nLlpyC6RE1qxydlFKbrxDlud'],
              description:
                'When the configuration was created for a team, this will show the ID of the team.',
            }),
            t.Null(),
          ]),
        ),
        type: t.Literal('integration-configuration'),
        updatedAt: t.Number({
          examples: [1558531915505],
          description: 'A timestamp that tells you when the configuration was updated.',
        }),
        userId: t.String({
          examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
          description: 'The ID of the user that created the configuration.',
        }),
      },
      { description: 'Make all properties in T optional' },
    ),
    t.Object({
      canConfigureOpenTelemetry: t.Optional(t.Boolean()),
      completedAt: t.Optional(
        t.Number({
          examples: [1558531915505],
          description:
            'A timestamp that tells you when the configuration was installed successfully',
        }),
      ),
      createdAt: t.Number({
        examples: [1558531915505],
        description: 'A timestamp that tells you when the configuration was created',
      }),
      disabledAt: t.Optional(
        t.Number({
          examples: [1558531915505],
          description:
            "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
        }),
      ),
      id: t.String({
        examples: ['icfg_3bwCLgxL8qt5kjRLcv2Dit7F'],
        description: 'The unique identifier of the configuration',
      }),
      integrationId: t.String({
        examples: ['oac_xzpVzcUOgcB1nrVlirtKhbWV'],
        description: 'The unique identifier of the app the configuration was created for',
      }),
      oauthConfiguration: t.Optional(
        t.Boolean({
          examples: [false],
          description:
            'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
        }),
      ),
      ownerId: t.String({
        examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
        description: 'The user or team ID that owns the configuration',
      }),
      projectSelection: t.UnionEnum(['selected', 'all'], {
        examples: ['all'],
        description:
          'A string representing the permission for projects. Possible values are `all` or `selected`.',
        default: undefined,
      }),
      projects: t.Optional(
        t.Array(t.String(), {
          examples: [['prj_xQxbutw1HpL6HLYPAzt5h75m8NjO']],
          description:
            'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
        }),
      ),
      scopes: t.Array(t.String(), {
        examples: [['read:project', 'read-write:log-drain']],
        description: 'The resources that are allowed to be accessed by the configuration.',
      }),
      slug: t.String({
        examples: ['slack'],
        description: 'The slug of the integration the configuration is created for.',
      }),
      source: t.Optional(
        t.UnionEnum(['marketplace', 'deploy-button', 'oauth', 'external'], {
          examples: ['marketplace'],
          description:
            'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
          default: undefined,
        }),
      ),
      teamId: t.Optional(
        t.Union([
          t.String({
            examples: ['team_nLlpyC6RE1qxydlFKbrxDlud'],
            description:
              'When the configuration was created for a team, this will show the ID of the team.',
          }),
          t.Null(),
        ]),
      ),
      updatedAt: t.Number({
        examples: [1558531915505],
        description: 'A timestamp that tells you when the configuration was updated.',
      }),
      userId: t.String({
        examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
        description: 'The ID of the user that created the configuration.',
      }),
    }),
  ]),
  deleteConfigurationParams: t.Object({ id: t.String() }),
  deleteConfigurationQuery: t.Object({ teamId: t.Optional(t.String()) }),
  getConfigurationsQuery: t.Object({
    view: t.UnionEnum(['account', 'project'], { default: undefined }),
    teamId: t.Optional(t.String()),
  }),
  getConfigurationsResponse200: t.Union([
    t.Array(
      t.Object(
        {
          completedAt: t.Optional(
            t.Number({
              examples: [1558531915505],
              description:
                'A timestamp that tells you when the configuration was installed successfully',
            }),
          ),
          createdAt: t.Number({
            examples: [1558531915505],
            description: 'A timestamp that tells you when the configuration was created',
          }),
          deletedAt: t.Optional(
            t.Union([
              t.Number({
                examples: [1558531915505],
                description: 'A timestamp that tells you when the configuration was updated.',
              }),
              t.Null(),
            ]),
          ),
          disabledAt: t.Optional(
            t.Number({
              examples: [1558531915505],
              description:
                "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
            }),
          ),
          id: t.String({
            examples: ['icfg_3bwCLgxL8qt5kjRLcv2Dit7F'],
            description: 'The unique identifier of the configuration',
          }),
          integrationId: t.String({
            examples: ['oac_xzpVzcUOgcB1nrVlirtKhbWV'],
            description: 'The unique identifier of the app the configuration was created for',
          }),
          oauthConfiguration: t.Optional(
            t.Boolean({
              examples: [false],
              description:
                'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
            }),
          ),
          ownerId: t.String({
            examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
            description: 'The user or team ID that owns the configuration',
          }),
          projects: t.Optional(
            t.Array(t.String(), {
              examples: [['prj_xQxbutw1HpL6HLYPAzt5h75m8NjO']],
              description:
                'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
            }),
          ),
          removedLogDrainsAt: t.Optional(t.Number()),
          removedProjectEnvsAt: t.Optional(t.Number()),
          removedTokensAt: t.Optional(t.Number()),
          removedWebhooksAt: t.Optional(t.Number()),
          scopes: t.Array(t.String(), {
            examples: [['read:project', 'read-write:log-drain']],
            description: 'The resources that are allowed to be accessed by the configuration.',
          }),
          scopesQueue: t.Optional(
            t.Array(
              t.Object({
                confirmedAt: t.Optional(t.Number()),
                note: t.String(),
                requestedAt: t.Number(),
                scopes: t.Object({
                  added: t.Array(
                    t.UnionEnum(
                      [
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
                      ],
                      { default: undefined },
                    ),
                  ),
                  upgraded: t.Array(
                    t.UnionEnum(
                      [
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
                      ],
                      { default: undefined },
                    ),
                  ),
                }),
              }),
            ),
          ),
          slug: t.String({
            examples: ['slack'],
            description: 'The slug of the integration the configuration is created for.',
          }),
          source: t.Optional(
            t.UnionEnum(['marketplace', 'deploy-button', 'oauth', 'external'], {
              examples: ['marketplace'],
              description:
                'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
              default: undefined,
            }),
          ),
          teamId: t.Optional(
            t.Union([
              t.String({
                examples: ['team_nLlpyC6RE1qxydlFKbrxDlud'],
                description:
                  'When the configuration was created for a team, this will show the ID of the team.',
              }),
              t.Null(),
            ]),
          ),
          type: t.Literal('integration-configuration'),
          updatedAt: t.Number({
            examples: [1558531915505],
            description: 'A timestamp that tells you when the configuration was updated.',
          }),
          userId: t.String({
            examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
            description: 'The ID of the user that created the configuration.',
          }),
        },
        { description: 'Make all properties in T optional' },
      ),
    ),
    t.Array(
      t.Object({
        completedAt: t.Optional(
          t.Number({
            examples: [1558531915505],
            description:
              'A timestamp that tells you when the configuration was installed successfully',
          }),
        ),
        createdAt: t.Number({
          examples: [1558531915505],
          description: 'A timestamp that tells you when the configuration was created',
        }),
        deletedAt: t.Optional(
          t.Union([
            t.Number({
              examples: [1558531915505],
              description: 'A timestamp that tells you when the configuration was updated.',
            }),
            t.Null(),
          ]),
        ),
        disabledAt: t.Optional(
          t.Number({
            examples: [1558531915505],
            description:
              "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
          }),
        ),
        id: t.String({
          examples: ['icfg_3bwCLgxL8qt5kjRLcv2Dit7F'],
          description: 'The unique identifier of the configuration',
        }),
        integration: t.Object({
          assignedBetaLabelAt: t.Optional(t.Number()),
          category: t.String(),
          flags: t.Optional(t.Array(t.String())),
          icon: t.String(),
          isLegacy: t.Boolean(),
          name: t.String(),
        }),
        integrationId: t.String({
          examples: ['oac_xzpVzcUOgcB1nrVlirtKhbWV'],
          description: 'The unique identifier of the app the configuration was created for',
        }),
        oauthConfiguration: t.Optional(
          t.Boolean({
            examples: [false],
            description:
              'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
          }),
        ),
        ownerId: t.String({
          examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
          description: 'The user or team ID that owns the configuration',
        }),
        projects: t.Optional(
          t.Array(t.String(), {
            examples: [['prj_xQxbutw1HpL6HLYPAzt5h75m8NjO']],
            description:
              'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
          }),
        ),
        removedLogDrainsAt: t.Optional(t.Number()),
        removedProjectEnvsAt: t.Optional(t.Number()),
        removedTokensAt: t.Optional(t.Number()),
        removedWebhooksAt: t.Optional(t.Number()),
        scopes: t.Array(t.String(), {
          examples: [['read:project', 'read-write:log-drain']],
          description: 'The resources that are allowed to be accessed by the configuration.',
        }),
        scopesQueue: t.Optional(
          t.Array(
            t.Object({
              confirmedAt: t.Optional(t.Number()),
              note: t.String(),
              requestedAt: t.Number(),
              scopes: t.Object({
                added: t.Array(
                  t.UnionEnum(
                    [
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
                    ],
                    { default: undefined },
                  ),
                ),
                upgraded: t.Array(
                  t.UnionEnum(
                    [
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
                    ],
                    { default: undefined },
                  ),
                ),
              }),
            }),
          ),
        ),
        slug: t.String({
          examples: ['slack'],
          description: 'The slug of the integration the configuration is created for.',
        }),
        source: t.Optional(
          t.UnionEnum(['marketplace', 'deploy-button', 'oauth', 'external'], {
            examples: ['marketplace'],
            description:
              'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
            default: undefined,
          }),
        ),
        teamId: t.Optional(
          t.Union([
            t.String({
              examples: ['team_nLlpyC6RE1qxydlFKbrxDlud'],
              description:
                'When the configuration was created for a team, this will show the ID of the team.',
            }),
            t.Null(),
          ]),
        ),
        type: t.Literal('integration-configuration'),
        updatedAt: t.Number({
          examples: [1558531915505],
          description: 'A timestamp that tells you when the configuration was updated.',
        }),
        userId: t.String({
          examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
          description: 'The ID of the user that created the configuration.',
        }),
      }),
    ),
  ]),
  gitNamespacesQuery: t.Object({
    provider: t.Optional(t.UnionEnum(['github', 'gitlab', 'bitbucket'], { default: undefined })),
    teamId: t.Optional(t.String()),
  }),
  gitNamespacesResponse200: t.Array(
    t.Object({
      id: t.Union([t.String(), t.Number()]),
      name: t.Optional(t.String()),
      ownerType: t.String(),
      provider: t.String(),
      slug: t.String(),
    }),
  ),
  deleteIntegrationLogDrainParams: t.Object({
    id: t.String({ description: 'ID of the log drain to be deleted' }),
  }),
  deleteIntegrationLogDrainQuery: t.Object({ teamId: t.Optional(t.String()) }),
  getV1IntegrationsSearchRepoQuery: t.Object({
    query: t.Optional(t.String()),
    namespaceId: t.Optional(t.Union([t.Union([t.String(), t.Number()]), t.Null()])),
    provider: t.Optional(t.UnionEnum(['github', 'gitlab', 'bitbucket'], { default: undefined })),
    installationId: t.Optional(t.String()),
    teamId: t.Optional(t.String()),
  }),
  getV1IntegrationsSearchRepoResponse200: t.Object({
    gitAccount: t.Object({
      namespaceId: t.Union([t.String(), t.Number()]),
      provider: t.UnionEnum(['github', 'gitlab', 'bitbucket'], { default: undefined }),
    }),
    repos: t.Array(
      t.Object({
        defaultBranch: t.String(),
        id: t.Union([t.String(), t.Number()]),
        name: t.String(),
        namespace: t.String(),
        ownerType: t.UnionEnum(['team', 'user'], { default: undefined }),
        private: t.Boolean(),
        slug: t.String(),
        updatedAt: t.Number(),
        url: t.String(),
      }),
    ),
  }),
  getConfigurableLogDrainsQuery: t.Object({
    projectId: t.Optional(t.String({ pattern: '^[a-zA-z0-9_]+$' })),
    teamId: t.Optional(t.String()),
  }),
  getConfigurableLogDrainsResponse200: t.Array(
    t.Object({
      branch: t.Optional(
        t.String({ examples: ['main'], description: 'The branch to filter logs by' }),
      ),
      configurationId: t.Optional(
        t.String({ description: 'The ID of the related integration configuration' }),
      ),
      createdAt: t.Number({
        examples: [1567024758130],
        description:
          'A number containing the date when the log-drain was created in in milliseconds',
      }),
      deliveryFormat: t.UnionEnum(['json', 'ndjson', 'syslog'], {
        examples: [['lambda', 'build']],
        description: 'The log-drain defined delivery format',
        default: undefined,
      }),
      environment: t.Optional(
        t.UnionEnum(['preview', 'production'], {
          examples: ['production'],
          description: 'The environment to filter logs by',
          default: undefined,
        }),
      ),
      headers: t.Optional(
        t.Record(t.String(), t.String(), {
          examples: [{ foo: 'bar' }],
          description: 'Construct a type with a set of properties K of type T',
        }),
      ),
      id: t.String({ examples: ['ld_GflD6EYyo7F4ViYS'], description: 'The log-drain id' }),
      ownerId: t.String({
        examples: ['team_ZspSRT4ljIEEmMHgoDwKWDei'],
        description: 'The unique ID of the team the deployment belongs to',
      }),
      projectIds: t.Optional(
        t.Array(t.String(), {
          examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']],
          description: 'The ID of the projects the deployment is associated with',
        }),
      ),
      sources: t.Optional(
        t.Array(
          t.UnionEnum(['static', 'lambda', 'build', 'edge', 'external'], {
            examples: [['lambda', 'build']],
            description: 'The log-drain defined sources',
            default: undefined,
          }),
          { examples: [['lambda', 'build']], description: 'The log-drain defined sources' },
        ),
      ),
      type: t.UnionEnum(['json', 'ndjson', 'syslog'], {
        examples: [['lambda', 'build']],
        description: 'The log-drain defined delivery format',
        default: undefined,
      }),
      url: t.String({
        examples: ['https://my-log-drain.com'],
        description: 'A string with the URL of the log-drain',
      }),
    }),
  ),
  createConfigurableLogDrainQuery: t.Object({ teamId: t.Optional(t.String()) }),
  createConfigurableLogDrainBody: t.Object(
    {
      branch: t.Optional(
        t.String({ examples: ['feature/*'], description: 'The branch regexp of log drain' }),
      ),
      deliveryFormat: t.UnionEnum(['json', 'ndjson'], {
        examples: ['json'],
        description: 'The delivery log format',
        default: undefined,
      }),
      environment: t.Optional(
        t.UnionEnum(['preview', 'production'], {
          examples: ['production'],
          description: 'The environment of log drain',
          default: undefined,
        }),
      ),
      headers: t.Optional(
        t.Record(t.String(), t.String(), {
          description: 'Headers to be sent together with the request',
        }),
      ),
      projectIds: t.Optional(
        t.Array(t.String({ pattern: '^[a-zA-z0-9_]+$' }), { minItems: 1, maxItems: 50 }),
      ),
      sources: t.Array(
        t.UnionEnum(['static', 'lambda', 'build', 'edge', 'external'], { default: undefined }),
        { minItems: 1, uniqueItems: true },
      ),
      url: t.String({
        format: 'uri',
        pattern: '^(http|https)?://',
        description: 'The log drain url',
      }),
    },
    { additionalProperties: false },
  ),
  createConfigurableLogDrainResponse200: t.Object({
    branch: t.Optional(
      t.String({ examples: ['main'], description: 'The branch to filter logs by' }),
    ),
    configurationId: t.Optional(
      t.String({ description: 'The ID of the related integration configuration' }),
    ),
    createdAt: t.Number({
      examples: [1567024758130],
      description: 'A number containing the date when the log-drain was created in in milliseconds',
    }),
    deliveryFormat: t.UnionEnum(['json', 'ndjson', 'syslog'], {
      examples: [['lambda', 'build']],
      description: 'The log-drain defined delivery format',
      default: undefined,
    }),
    environment: t.Optional(
      t.UnionEnum(['preview', 'production'], {
        examples: ['production'],
        description: 'The environment to filter logs by',
        default: undefined,
      }),
    ),
    headers: t.Optional(
      t.Record(t.String(), t.String(), {
        examples: [{ foo: 'bar' }],
        description: 'The key/value pairs that will be sent as headers to the log-drain',
      }),
    ),
    id: t.String({ examples: ['ld_GflD6EYyo7F4ViYS'], description: 'The log-drain id' }),
    ownerId: t.String({
      examples: ['team_ZspSRT4ljIEEmMHgoDwKWDei'],
      description: 'The unique ID of the team the deployment belongs to',
    }),
    projectIds: t.Optional(
      t.Array(t.String(), {
        examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']],
        description: 'The ID of the projects the deployment is associated with',
      }),
    ),
    secret: t.Optional(t.String({ description: 'The secret to validate the log-drain payload' })),
    sources: t.Optional(
      t.Array(
        t.UnionEnum(['static', 'lambda', 'build', 'edge', 'external'], {
          examples: [['lambda', 'build']],
          description: 'The log-drain defined sources',
          default: undefined,
        }),
        { examples: [['lambda', 'build']], description: 'The log-drain defined sources' },
      ),
    ),
    type: t.UnionEnum(['json', 'ndjson', 'syslog'], {
      examples: [['lambda', 'build']],
      description: 'The log-drain defined delivery format',
      default: undefined,
    }),
    url: t.String({
      examples: ['https://my-log-drain.com'],
      description: 'A string with the URL of the log-drain',
    }),
  }),
  getConfigurableLogDrainParams: t.Object({ id: t.String() }),
  getConfigurableLogDrainQuery: t.Object({ teamId: t.Optional(t.String()) }),
  getConfigurableLogDrainResponse200: t.Object({
    branch: t.Optional(
      t.String({ examples: ['main'], description: 'The branch to filter logs by' }),
    ),
    configurationId: t.Optional(
      t.String({ description: 'The ID of the related integration configuration' }),
    ),
    createdAt: t.Number({
      examples: [1567024758130],
      description: 'A number containing the date when the log-drain was created in in milliseconds',
    }),
    deliveryFormat: t.UnionEnum(['json', 'ndjson', 'syslog'], {
      examples: [['lambda', 'build']],
      description: 'The log-drain defined delivery format',
      default: undefined,
    }),
    environment: t.Optional(
      t.UnionEnum(['preview', 'production'], {
        examples: ['production'],
        description: 'The environment to filter logs by',
        default: undefined,
      }),
    ),
    headers: t.Optional(
      t.Record(t.String(), t.String(), {
        examples: [{ foo: 'bar' }],
        description: 'Construct a type with a set of properties K of type T',
      }),
    ),
    id: t.String({ examples: ['ld_GflD6EYyo7F4ViYS'], description: 'The log-drain id' }),
    ownerId: t.String({
      examples: ['team_ZspSRT4ljIEEmMHgoDwKWDei'],
      description: 'The unique ID of the team the deployment belongs to',
    }),
    projectIds: t.Optional(
      t.Array(t.String(), {
        examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']],
        description: 'The ID of the projects the deployment is associated with',
      }),
    ),
    sources: t.Optional(
      t.Array(
        t.UnionEnum(['static', 'lambda', 'build', 'edge', 'external'], {
          examples: [['lambda', 'build']],
          description: 'The log-drain defined sources',
          default: undefined,
        }),
        { examples: [['lambda', 'build']], description: 'The log-drain defined sources' },
      ),
    ),
    type: t.UnionEnum(['json', 'ndjson', 'syslog'], {
      examples: [['lambda', 'build']],
      description: 'The log-drain defined delivery format',
      default: undefined,
    }),
    url: t.String({
      examples: ['https://my-log-drain.com'],
      description: 'A string with the URL of the log-drain',
    }),
  }),
  deleteConfigurableLogDrainParams: t.Object({ id: t.String() }),
  deleteConfigurableLogDrainQuery: t.Object({ teamId: t.Optional(t.String()) }),
  getProjectEnvParams: t.Object({
    idOrName: t.String({
      examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
      description: 'The unique project identifier or the project name',
    }),
    id: t.String({
      description: 'The unique ID for the environment variable to get the decrypted value.',
    }),
  }),
  getProjectEnvQuery: t.Object({ teamId: t.Optional(t.String()) }),
  getProjectEnvResponse200: t.Object({
    configurationId: t.Optional(t.Union([t.String(), t.Null()])),
    createdAt: t.Optional(t.Number()),
    createdBy: t.Optional(t.Union([t.String(), t.Null()])),
    decrypted: t.Optional(t.Boolean({ description: 'Whether `value` is decrypted.' })),
    edgeConfigId: t.Optional(t.Union([t.String(), t.Null()])),
    edgeConfigTokenId: t.Optional(t.Union([t.String(), t.Null()])),
    gitBranch: t.Optional(t.String()),
    id: t.Optional(t.String()),
    key: t.String(),
    target: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(['production', 'preview', 'development', 'preview', 'development'], {
            default: undefined,
          }),
        ),
        t.UnionEnum(['production', 'preview', 'development', 'preview', 'development'], {
          default: undefined,
        }),
      ]),
    ),
    type: t.UnionEnum(['secret', 'system', 'encrypted', 'plain', 'sensitive'], {
      default: undefined,
    }),
    updatedAt: t.Optional(t.Number()),
    updatedBy: t.Optional(t.Union([t.String(), t.Null()])),
    value: t.String(),
  }),
  createTeamBody: t.Object(
    {
      name: t.Optional(
        t.String({
          maxLength: 256,
          examples: ['A Random Team'],
          description:
            'The desired name for the Team. It will be generated from the provided slug if nothing is provided',
        }),
      ),
      slug: t.String({
        maxLength: 48,
        examples: ['a-random-team'],
        description: 'The desired slug for the Team',
      }),
    },
    { additionalProperties: false },
  ),
  createTeamResponse200: t.Object(
    {
      id: t.String({
        examples: ['team_nLlpyC6RE1qxqglFKbrMxlud'],
        description: 'Id of the created team',
      }),
    },
    { description: 'The team was created successfuly' },
  ),
  deleteTeamParams: t.Object({ teamId: t.String() }),
  deleteTeamBody: t.Object(
    {
      reasons: t.Optional(
        t.Array(
          t.Object(
            {
              description: t.String({
                description: 'Description of the reason why the team is being deleted.',
              }),
              slug: t.String({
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
  deleteTeamResponse200: t.Object(
    {
      id: t.String({
        examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'],
        description: 'The ID of the deleted Team',
      }),
    },
    { description: 'The Team was successfuly deleted' },
  ),
  deleteTeamInviteCodeParams: t.Object({
    inviteId: t.String({
      examples: ['2wn2hudbr4chb1ecywo9dvzo7g9sscs6mzcz8htdde0txyom4l'],
      description: 'The Team invite code ID.',
    }),
    teamId: t.String(),
  }),
  deleteTeamInviteCodeResponse200: t.Object({ id: t.String({ description: 'ID of the team.' }) }),
  inviteUserToTeamParams: t.Object({ teamId: t.String() }),
  inviteUserToTeamBody: t.Object({
    email: t.Optional(
      t.String({
        format: 'email',
        examples: ['john@example.com'],
        description: 'The email address of the user to invite',
      }),
    ),
    role: t.Optional(t.Unknown()),
    uid: t.Optional(
      t.String({
        examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
        description: 'The id of the user to invite',
      }),
    ),
  }),
  inviteUserToTeamResponse200: t.Object(
    {
      email: t.String({ examples: ['john@user.co'], description: 'The email of the invited user' }),
      role: t.String({ examples: ['MEMBER'], description: 'The role used for the invitation' }),
      uid: t.String({
        examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
        description: 'The ID of the invited user',
      }),
      username: t.String({
        examples: ['john-doe'],
        description: 'The username of the invited user',
      }),
    },
    { description: 'The member was successfully added to the team' },
  ),
  joinTeamParams: t.Object({ teamId: t.String() }),
  joinTeamBody: t.Object({
    inviteCode: t.Optional(
      t.String({
        examples: ['fisdh38aejkeivn34nslfore9vjtn4ls'],
        description: 'The invite code to join the team.',
      }),
    ),
    teamId: t.Optional(
      t.String({ examples: ['team_3oNwMKqLHqEBh02CTPsrbNbe'], description: 'The team ID.' }),
    ),
  }),
  joinTeamResponse200: t.Object(
    {
      from: t.String({ examples: ['email'], description: 'The origin of how the user joined.' }),
      name: t.String({
        examples: ['My Team'],
        description: 'The name of the team the user joined.',
      }),
      slug: t.String({
        examples: ['my-team'],
        description: 'The slug of the team the user joined.',
      }),
      teamId: t.String({
        examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'],
        description: 'The ID of the team the user joined.',
      }),
    },
    { description: 'Successfully joined a team.' },
  ),
  removeTeamMemberParams: t.Object({
    uid: t.String({
      examples: ['ndlgr43fadlPyCtREAqxxdyFK'],
      description: 'The user ID of the member.',
    }),
    teamId: t.String(),
  }),
  removeTeamMemberResponse200: t.Object({ id: t.String({ description: 'ID of the team.' }) }),
  updateTeamMemberParams: t.Object({
    uid: t.String({ examples: ['ndfasllgPyCtREAqxxdyFKb'], description: 'The ID of the member.' }),
    teamId: t.String(),
  }),
  updateTeamMemberBody: t.Object({
    confirmed: t.Optional(
      t.Literal(true, {
        examples: [true],
        description: 'Accept a user who requested access to the team.',
      }),
    ),
    joinedFrom: t.Optional(
      t.Object({ ssoUserId: t.Optional(t.Null()) }, { additionalProperties: false }),
    ),
    role: t.Optional(
      t.String({
        examples: [['MEMBER', 'VIEWER']],
        description: 'The role in the team of the member.',
        default: ['MEMBER', 'VIEWER'],
      }),
    ),
  }),
  updateTeamMemberResponse200: t.Object({ id: t.String({ description: 'ID of the team.' }) }),
  requestAccessToTeamParams: t.Object({ teamId: t.String() }),
  requestAccessToTeamBody: t.Object(
    {
      joinedFrom: t.Object(
        {
          commitId: t.Optional(
            t.String({
              examples: ['f498d25d8bd654b578716203be73084b31130cd7'],
              description: 'The commit sha if the origin is a git provider.',
            }),
          ),
          gitUserId: t.Optional(
            t.Union([t.String(), t.Number()], {
              examples: [103053343],
              description: 'The ID of the Git account of the user who requests access.',
            }),
          ),
          gitUserLogin: t.Optional(
            t.String({
              examples: ['jane-doe'],
              description: 'The login name for the Git account of the user who requests access.',
            }),
          ),
          origin: t.UnionEnum(['import', 'teams', 'github', 'gitlab', 'bitbucket', 'feedback'], {
            examples: ['github'],
            description: 'The origin of the request.',
            default: undefined,
          }),
          repoId: t.Optional(
            t.String({
              examples: ['67753070'],
              description: 'The ID of the repository for the given Git provider.',
            }),
          ),
          repoPath: t.Optional(
            t.String({
              examples: ['jane-doe/example'],
              description: 'The path to the repository for the given Git provider.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    },
    { additionalProperties: false },
  ),
  requestAccessToTeamResponse200: t.Object({
    accessRequestedAt: t.Optional(t.Number()),
    bitbucket: t.Union([t.Object({ login: t.Optional(t.String()) }), t.Null()]),
    confirmed: t.Optional(t.Boolean()),
    github: t.Union([t.Object({ login: t.Optional(t.String()) }), t.Null()]),
    gitlab: t.Union([t.Object({ login: t.Optional(t.String()) }), t.Null()]),
    joinedFrom: t.Optional(
      t.Object({
        commitId: t.Optional(t.String()),
        dsyncConnectedAt: t.Optional(t.Number()),
        dsyncUserId: t.Optional(t.String()),
        gitUserId: t.Optional(t.Union([t.String(), t.Number()])),
        gitUserLogin: t.Optional(t.String()),
        idpUserId: t.Optional(t.String()),
        origin: t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        repoId: t.Optional(t.String()),
        repoPath: t.Optional(t.String()),
        ssoConnectedAt: t.Optional(t.Number()),
        ssoUserId: t.Optional(t.String()),
      }),
    ),
    teamName: t.String(),
    teamSlug: t.String(),
  }),
  getTeamAccessRequestParams: t.Object({ userId: t.String(), teamId: t.String() }),
  getTeamAccessRequestResponse200: t.Object({
    accessRequestedAt: t.Number({
      examples: [1588720733602],
      description: 'Timestamp in milliseconds when the user requested access to the team.',
    }),
    bitbucket: t.Union([
      t.Object(
        { login: t.Optional(t.String()) },
        { description: 'Map of the connected Bitbucket account.' },
      ),
      t.Null(),
    ]),
    confirmed: t.Boolean({
      examples: [false],
      description:
        "Current status of the membership. Will be `true` if confirmed, if pending it'll be `false`.",
    }),
    github: t.Union([
      t.Object(
        { login: t.Optional(t.String()) },
        { description: 'Map of the connected GitHub account.' },
      ),
      t.Null(),
    ]),
    gitlab: t.Union([
      t.Object(
        { login: t.Optional(t.String()) },
        { description: 'Map of the connected GitLab account.' },
      ),
      t.Null(),
    ]),
    joinedFrom: t.Object(
      {
        commitId: t.Optional(t.String()),
        dsyncConnectedAt: t.Optional(t.Number()),
        dsyncUserId: t.Optional(t.String()),
        gitUserId: t.Optional(t.Union([t.String(), t.Number()])),
        gitUserLogin: t.Optional(t.String()),
        idpUserId: t.Optional(t.String()),
        origin: t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        repoId: t.Optional(t.String()),
        repoPath: t.Optional(t.String()),
        ssoConnectedAt: t.Optional(t.Number()),
        ssoUserId: t.Optional(t.String()),
      },
      { description: 'A map that describes the origin from where the user joined.' },
    ),
    teamName: t.String({ examples: ['My Team'], description: 'The name of the team.' }),
    teamSlug: t.String({ examples: ['my-team'], description: 'The slug of the team.' }),
  }),
  requestDeleteBody: t.Object(
    {
      reasons: t.Optional(
        t.Array(
          t.Object(
            {
              description: t.String({
                description: 'Description of the reason why the User account is being deleted.',
              }),
              slug: t.String({
                description:
                  'Idenitifier slug of the reason why the User account is being deleted.',
              }),
            },
            {
              additionalProperties: false,
              description: 'An object describing the reason why the User account is being deleted.',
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
  requestDeleteResponse202: t.Object({
    email: t.String({ description: 'Email address of the User who has initiated deletion.' }),
    id: t.String({ description: 'Unique identifier of the User who has initiated deletion.' }),
    message: t.String({
      examples: ['Verification email sent'],
      description: 'User deletion progress status.',
    }),
  }),
  getWebhooksQuery: t.Object({
    projectId: t.Optional(t.String({ pattern: '^[a-zA-z0-9_]+$' })),
    teamId: t.Optional(t.String()),
  }),
  getWebhooksResponse200: t.Union([
    t.Array(
      t.Object({
        createdAt: t.Number({
          examples: [1567024758130],
          description:
            'A number containing the date when the webhook was created in in milliseconds',
        }),
        events: t.Array(
          t.UnionEnum(
            [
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
            ],
            {
              examples: ['deployment.created'],
              description: 'The webhooks events',
              default: undefined,
            },
          ),
          { examples: ['deployment.created'], description: 'The webhooks events' },
        ),
        id: t.String({
          examples: ['account_hook_GflD6EYyo7F4ViYS'],
          description: 'The webhook id',
        }),
        ownerId: t.String({
          examples: ['ZspSRT4ljIEEmMHgoDwKWDei'],
          description: 'The unique ID of the team the webhook belongs to',
        }),
        projectIds: t.Optional(
          t.Array(t.String(), {
            examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']],
            description: 'The ID of the projects the webhook is associated with',
          }),
        ),
        projectsMetadata: t.Union([
          t.Array(
            t.Object({
              framework: t.Optional(
                t.Union([
                  t.UnionEnum(
                    [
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
                    ],
                    { default: undefined },
                  ),
                  t.Null(),
                ]),
              ),
              id: t.String(),
              latestDeployment: t.Optional(t.String()),
              name: t.String(),
            }),
          ),
          t.Null(),
        ]),
        updatedAt: t.Number({
          examples: [1567024758130],
          description:
            'A number containing the date when the webhook was updated in in milliseconds',
        }),
        url: t.String({
          examples: ['https://my-webhook.com'],
          description: 'A string with the URL of the webhook',
        }),
      }),
    ),
    t.Array(
      t.Object({
        createdAt: t.Number({
          examples: [1567024758130],
          description:
            'A number containing the date when the webhook was created in in milliseconds',
        }),
        events: t.Array(
          t.UnionEnum(
            [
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
            ],
            {
              examples: ['deployment.created'],
              description: 'The webhooks events',
              default: undefined,
            },
          ),
          { examples: ['deployment.created'], description: 'The webhooks events' },
        ),
        id: t.String({
          examples: ['account_hook_GflD6EYyo7F4ViYS'],
          description: 'The webhook id',
        }),
        ownerId: t.String({
          examples: ['ZspSRT4ljIEEmMHgoDwKWDei'],
          description: 'The unique ID of the team the webhook belongs to',
        }),
        projectIds: t.Optional(
          t.Array(t.String(), {
            examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']],
            description: 'The ID of the projects the webhook is associated with',
          }),
        ),
        updatedAt: t.Number({
          examples: [1567024758130],
          description:
            'A number containing the date when the webhook was updated in in milliseconds',
        }),
        url: t.String({
          examples: ['https://my-webhook.com'],
          description: 'A string with the URL of the webhook',
        }),
      }),
    ),
  ]),
  createWebhookQuery: t.Object({ teamId: t.Optional(t.String()) }),
  createWebhookBody: t.Object(
    {
      events: t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        { minItems: 1 },
      ),
      projectIds: t.Optional(
        t.Array(t.String({ pattern: '^[a-zA-z0-9_]+$' }), { minItems: 1, maxItems: 50 }),
      ),
      url: t.String({ format: 'uri', pattern: '^https?://' }),
    },
    { additionalProperties: false },
  ),
  createWebhookResponse200: t.Object({
    createdAt: t.Number({
      examples: [1567024758130],
      description: 'A number containing the date when the webhook was created in in milliseconds',
    }),
    events: t.Array(
      t.UnionEnum(
        [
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
        ],
        {
          examples: ['deployment.created'],
          description: 'The webhooks events',
          default: undefined,
        },
      ),
      { examples: ['deployment.created'], description: 'The webhooks events' },
    ),
    id: t.String({ examples: ['account_hook_GflD6EYyo7F4ViYS'], description: 'The webhook id' }),
    ownerId: t.String({
      examples: ['ZspSRT4ljIEEmMHgoDwKWDei'],
      description: 'The unique ID of the team the webhook belongs to',
    }),
    projectIds: t.Optional(
      t.Array(t.String(), {
        examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']],
        description: 'The ID of the projects the webhook is associated with',
      }),
    ),
    secret: t.String({ description: 'The webhook secret used to sign the payload' }),
    updatedAt: t.Number({
      examples: [1567024758130],
      description: 'A number containing the date when the webhook was updated in in milliseconds',
    }),
    url: t.String({
      examples: ['https://my-webhook.com'],
      description: 'A string with the URL of the webhook',
    }),
  }),
  getWebhookParams: t.Object({ id: t.String() }),
  getWebhookQuery: t.Object({ teamId: t.Optional(t.String()) }),
  getWebhookResponse200: t.Object({
    createdAt: t.Number({
      examples: [1567024758130],
      description: 'A number containing the date when the webhook was created in in milliseconds',
    }),
    events: t.Array(
      t.UnionEnum(
        [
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
        ],
        {
          examples: ['deployment.created'],
          description: 'The webhooks events',
          default: undefined,
        },
      ),
      { examples: ['deployment.created'], description: 'The webhooks events' },
    ),
    id: t.String({ examples: ['account_hook_GflD6EYyo7F4ViYS'], description: 'The webhook id' }),
    ownerId: t.String({
      examples: ['ZspSRT4ljIEEmMHgoDwKWDei'],
      description: 'The unique ID of the team the webhook belongs to',
    }),
    projectIds: t.Optional(
      t.Array(t.String(), {
        examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']],
        description: 'The ID of the projects the webhook is associated with',
      }),
    ),
    updatedAt: t.Number({
      examples: [1567024758130],
      description: 'A number containing the date when the webhook was updated in in milliseconds',
    }),
    url: t.String({
      examples: ['https://my-webhook.com'],
      description: 'A string with the URL of the webhook',
    }),
  }),
  deleteWebhookParams: t.Object({ id: t.String() }),
  deleteWebhookQuery: t.Object({ teamId: t.Optional(t.String()) }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
