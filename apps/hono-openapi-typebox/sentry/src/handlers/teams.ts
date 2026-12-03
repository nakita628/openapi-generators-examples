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

export const teamsHandler = new Hono()
  .get(
    '/teams/:organization_id_or_slug/:team_id_or_slug/',
    describeRoute({
      operationId: 'getTeam',
      description: 'Return details on an individual team.',
      summary: 'Retrieve a Team',
      tags: ['Teams'],
      security: [{ auth_token: ['team:admin', 'team:read', 'team:write'] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.String({ pattern: '^[0-9]+$', description: 'Team ID' }),
                    slug: Type.String({
                      pattern: '^[-a-zA-Z0-9_]+$',
                      description: 'Team slug, unique within the organization',
                    }),
                    name: Type.String({ description: 'Display name of the team' }),
                    dateCreated: Type.Union([
                      Type.String({
                        format: 'date-time',
                        description: 'When the team was created (ISO 8601)',
                      }),
                      Type.Null(),
                    ]),
                    isMember: Type.Boolean({
                      description: 'Whether the requesting user is a member of the team',
                    }),
                    teamRole: Type.Union([
                      Type.String({ description: "The requesting user's role in the team" }),
                      Type.Null(),
                    ]),
                    flags: Type.Record(Type.String(), Type.Boolean(), {
                      description:
                        'Team flags. idp:provisioned is true when the team is managed by an identity provider through SCIM',
                    }),
                    access: Type.Array(Type.String(), {
                      description:
                        'Scopes the requesting user has on the team through their team role. Empty if the user has no access',
                    }),
                    hasAccess: Type.Boolean({
                      description:
                        'Whether the requesting user can access the team, as a member, through open membership or through an organization role with access to all teams',
                    }),
                    isPending: Type.Boolean({
                      description:
                        'Whether the requesting user has a pending request to join the team',
                    }),
                    memberCount: Type.Integer({ description: 'Number of members in the team' }),
                    avatar: Type.Object(
                      {
                        avatarType: Type.Optional(
                          Type.Union(
                            [
                              Type.Literal('letter_avatar'),
                              Type.Literal('upload'),
                              Type.Literal('gravatar'),
                            ],
                            { description: 'Avatar type' },
                          ),
                        ),
                        avatarUuid: Type.Optional(
                          Type.Union([
                            Type.String({
                              pattern: '^[0-9a-f]{32}$',
                              description: 'ID of the uploaded avatar image, or null',
                            }),
                            Type.Null(),
                          ]),
                        ),
                        avatarUrl: Type.Optional(
                          Type.Union([
                            Type.String({
                              description: 'URL of the avatar image, or null if none is set',
                            }),
                            Type.Null(),
                          ]),
                        ),
                      },
                      { description: 'Team avatar' },
                    ),
                    externalTeams: Type.Optional(
                      Type.Array(
                        Type.Object({
                          externalId: Type.Optional(
                            Type.String({ description: 'ID of the user or team in the provider' }),
                          ),
                          userId: Type.Optional(
                            Type.String({
                              description: 'ID of the Sentry user. Only set for user mappings',
                            }),
                          ),
                          teamId: Type.Optional(
                            Type.String({
                              description: 'ID of the Sentry team. Only set for team mappings',
                            }),
                          ),
                          id: Type.String({ description: 'ID of the external actor mapping' }),
                          provider: Type.String({
                            description: 'Provider of the external actor, such as github or slack',
                          }),
                          externalName: Type.String({
                            description:
                              'Name of the user or team in the provider, such as @octocat',
                          }),
                          integrationId: Type.String({
                            description: 'ID of the integration the mapping belongs to',
                          }),
                        }),
                        {
                          description:
                            'Teams in external providers, such as Slack or GitHub, that are linked to this team',
                        },
                      ),
                    ),
                    organization: Type.Optional(
                      Type.Object(
                        {
                          features: Type.Optional(
                            Type.Array(Type.String(), {
                              description: 'Features enabled for the organization',
                            }),
                          ),
                          extraOptions: Type.Optional(
                            Type.Record(Type.String(), Type.Record(Type.String(), Type.Any()), {
                              description: 'Server-wide options that the Sentry UI reads',
                            }),
                          ),
                          access: Type.Optional(
                            Type.Array(Type.String(), {
                              description: 'Scopes the requesting user has in the organization',
                            }),
                          ),
                          onboardingTasks: Type.Optional(
                            Type.Array(
                              Type.Object({
                                task: Type.Union([
                                  Type.String({
                                    description: 'Onboarding task key, such as create_project',
                                  }),
                                  Type.Null(),
                                ]),
                                status: Type.String({
                                  description: 'Task status: complete or skipped',
                                }),
                                completionSeen: Type.Union([
                                  Type.String({
                                    format: 'date-time',
                                    description:
                                      "When the task's completion was marked as seen, or null",
                                  }),
                                  Type.Null(),
                                ]),
                                dateCompleted: Type.String({
                                  format: 'date-time',
                                  description: 'When the task was completed or skipped',
                                }),
                                data: Type.Object(
                                  {
                                    invited_member_id: Type.Optional(
                                      Type.Integer({
                                        description:
                                          'ID of the member whose invite completed the invite_member task',
                                      }),
                                    ),
                                    platform: Type.Optional(
                                      Type.Union([
                                        Type.String({
                                          description:
                                            'Platform of the first event, for the first_event task',
                                        }),
                                        Type.Null(),
                                      ]),
                                    ),
                                    plugin: Type.Optional(
                                      Type.String({
                                        description: 'Slug of the plugin enabled for the task',
                                      }),
                                    ),
                                    providers: Type.Optional(
                                      Type.Array(Type.String(), {
                                        description:
                                          'Integration providers installed for the integrations task',
                                      }),
                                    ),
                                  },
                                  {
                                    description:
                                      "Data recorded for the task. Most tasks record none, so it's often empty",
                                  },
                                ),
                              }),
                              {
                                description:
                                  'Onboarding tasks the organization has completed or skipped',
                              },
                            ),
                          ),
                          id: Type.String({ pattern: '^[0-9]+$', description: 'Organization ID' }),
                          slug: Type.String({
                            pattern: '^[-a-zA-Z0-9_]+$',
                            description: 'Organization slug',
                          }),
                          status: Type.Object(
                            {
                              id: Type.String({
                                description:
                                  'Status ID: active, pending_deletion, deletion_in_progress or relocation_pending_approval',
                              }),
                              name: Type.String({
                                description: 'Status label, such as active or pending deletion',
                              }),
                            },
                            { description: 'Organization status' },
                          ),
                          name: Type.String({
                            description: 'Organization name, or its slug when it has no name',
                          }),
                          dateCreated: Type.String({
                            format: 'date-time',
                            description: 'When the organization was created (ISO 8601)',
                          }),
                          isEarlyAdopter: Type.Boolean({
                            description: 'Whether the organization is an early adopter',
                          }),
                          require2FA: Type.Boolean({
                            description: 'Whether members must use two-factor authentication',
                          }),
                          avatar: Type.Object(
                            {
                              avatarType: Type.Optional(
                                Type.Union(
                                  [
                                    Type.Literal('letter_avatar'),
                                    Type.Literal('upload'),
                                    Type.Literal('gravatar'),
                                  ],
                                  { description: 'Avatar type' },
                                ),
                              ),
                              avatarUuid: Type.Optional(
                                Type.Union([
                                  Type.String({
                                    pattern: '^[0-9a-f]{32}$',
                                    description: 'ID of the uploaded avatar image, or null',
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                              avatarUrl: Type.Optional(
                                Type.Union([
                                  Type.String({
                                    description: 'URL of the avatar image, or null if none is set',
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                            },
                            { description: 'Organization avatar' },
                          ),
                          links: Type.Object(
                            {
                              organizationUrl: Type.String({
                                description: 'Base URL of the organization',
                              }),
                              regionUrl: Type.String({
                                description: "Base URL of the API for the organization's region",
                              }),
                            },
                            { description: 'Organization and region URLs' },
                          ),
                          hasAuthProvider: Type.Boolean({
                            description: 'Whether SSO is configured for the organization',
                          }),
                          allowMemberInvite: Type.Boolean({
                            description: 'Whether members can invite other members',
                          }),
                          allowMemberProjectCreation: Type.Boolean({
                            description: 'Whether members can create projects',
                          }),
                          allowSuperuserAccess: Type.Boolean({
                            description: 'Whether Sentry superusers can access the organization',
                          }),
                        },
                        { description: 'Organization the team belongs to' },
                      ),
                    ),
                    projects: Type.Optional(
                      Type.Array(
                        Type.Object({
                          stats: Type.Optional(
                            Type.Union(
                              [
                                Type.Array(Type.Array(Type.Integer())),
                                Type.Record(Type.String(), Type.Integer()),
                              ],
                              {
                                description:
                                  'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
                              },
                            ),
                          ),
                          transactionStats: Type.Optional(
                            Type.Array(Type.Array(Type.Integer()), {
                              description:
                                'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
                            }),
                          ),
                          sessionStats: Type.Optional(
                            Type.Object(
                              {
                                currentCrashFreeRate: Type.Union([
                                  Type.Number({
                                    description:
                                      "Crash-free rate in the current period, as a percentage. Null when there's no session data",
                                  }),
                                  Type.Null(),
                                ]),
                                previousCrashFreeRate: Type.Union([
                                  Type.Number({
                                    description:
                                      "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
                                  }),
                                  Type.Null(),
                                ]),
                                hasHealthData: Type.Boolean({
                                  description:
                                    'Whether the project has release health (session) data',
                                }),
                              },
                              {
                                description:
                                  'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
                              },
                            ),
                          ),
                          id: Type.String({
                            pattern: '^[0-9]+$',
                            description: 'ID of the project',
                          }),
                          slug: Type.String({
                            pattern: '^[-a-zA-Z0-9_]+$',
                            description: 'Slug of the project',
                          }),
                          name: Type.String({ description: 'Name of the project' }),
                          platform: Type.Union([
                            Type.String({ description: 'Platform of the project' }),
                            Type.Null(),
                          ]),
                          dateCreated: Type.String({
                            format: 'date-time',
                            description: 'When the project was created (ISO 8601)',
                          }),
                          isBookmarked: Type.Boolean({
                            description: 'Whether the requesting user bookmarked the project',
                          }),
                          isMember: Type.Boolean({
                            description:
                              'Whether the requesting user is a member of a team with access to the project',
                          }),
                          features: Type.Array(Type.String(), {
                            description: 'Features enabled for the project',
                          }),
                          firstEvent: Type.Union([
                            Type.String({
                              format: 'date-time',
                              description: 'When the project received its first event (ISO 8601)',
                            }),
                            Type.Null(),
                          ]),
                          firstTransactionEvent: Type.Boolean({
                            description: 'Whether the project has sent transactions',
                          }),
                          access: Type.Array(Type.String(), {
                            description:
                              'Scopes the requesting user has on the project through team membership and organization role',
                          }),
                          hasAccess: Type.Boolean({
                            description: 'Whether the requesting user has access to the project',
                          }),
                          hasFeedbacks: Type.Boolean({
                            description: 'Whether the project has sent user feedback',
                          }),
                          hasFlags: Type.Boolean({
                            description: 'Whether the project has sent feature flags',
                          }),
                          hasMinifiedStackTrace: Type.Boolean({
                            description:
                              'Whether the project has sent an event with a minified stack trace',
                          }),
                          hasMonitors: Type.Boolean({
                            description: 'Whether the project has cron monitors',
                          }),
                          hasNewFeedbacks: Type.Boolean({
                            description:
                              'Whether the project has sent user feedback from the user feedback widget',
                          }),
                          hasProfiles: Type.Boolean({
                            description: 'Whether the project has sent profiles',
                          }),
                          hasReplays: Type.Boolean({
                            description: 'Whether the project has sent replays',
                          }),
                          hasSessions: Type.Boolean({
                            description: 'Whether the project has sent sessions',
                          }),
                          hasInsightsHttp: Type.Boolean({
                            description:
                              'Whether the project has sent HTTP request spans used by Insights',
                          }),
                          hasInsightsDb: Type.Boolean({
                            description:
                              'Whether the project has sent database spans used by Insights',
                          }),
                          hasInsightsAssets: Type.Boolean({
                            description:
                              'Whether the project has sent asset spans used by Insights',
                          }),
                          hasInsightsAppStart: Type.Boolean({
                            description:
                              'Whether the project has sent app start spans used by Insights',
                          }),
                          hasInsightsScreenLoad: Type.Boolean({
                            description:
                              'Whether the project has sent screen load spans used by Insights',
                          }),
                          hasInsightsVitals: Type.Boolean({
                            description:
                              'Whether the project has sent web vitals spans used by Insights',
                          }),
                          hasInsightsCaches: Type.Boolean({
                            description:
                              'Whether the project has sent cache spans used by Insights',
                          }),
                          hasInsightsQueues: Type.Boolean({
                            description:
                              'Whether the project has sent queue spans used by Insights',
                          }),
                          hasInsightsAgentMonitoring: Type.Boolean({
                            description:
                              'Whether the project has sent AI agent spans used by Insights',
                          }),
                          hasInsightsMCP: Type.Boolean({
                            description: 'Whether the project has sent MCP spans used by Insights',
                          }),
                          hasLogs: Type.Boolean({
                            description:
                              'Whether the project has sent logs. Always true outside sentry.io',
                          }),
                          hasTraceMetrics: Type.Boolean({
                            description:
                              'Whether the project has sent trace metrics. Always true outside sentry.io',
                          }),
                          isInternal: Type.Boolean({
                            description:
                              "Whether this is the Sentry install's own internal project",
                          }),
                          isPublic: Type.Boolean({ description: 'Whether the project is public' }),
                          avatar: Type.Object(
                            {
                              avatarType: Type.Optional(
                                Type.Union(
                                  [
                                    Type.Literal('letter_avatar'),
                                    Type.Literal('upload'),
                                    Type.Literal('gravatar'),
                                  ],
                                  { description: 'Avatar type' },
                                ),
                              ),
                              avatarUuid: Type.Optional(
                                Type.Union([
                                  Type.String({
                                    pattern: '^[0-9a-f]{32}$',
                                    description: 'ID of the uploaded avatar image, or null',
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                              avatarUrl: Type.Optional(
                                Type.Union([
                                  Type.String({
                                    description: 'URL of the avatar image, or null if none is set',
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                            },
                            { description: 'Avatar of the project. Always a letter avatar' },
                          ),
                          color: Type.String({
                            description:
                              'Hex color code for the project, derived from its slug unless set explicitly',
                          }),
                          status: Type.String({
                            description: 'Status of the project: active, deleted, or unknown',
                          }),
                        }),
                        { description: 'Projects the team has access to' },
                      ),
                    ),
                  }),
                ),
              ),
              examples: {
                RetrieveATeam: {
                  value: {
                    avatar: { avatarType: 'letter_avatar', avatarUuid: null, avatarUrl: null },
                    dateCreated: '2018-11-06T21:19:55.114Z',
                    hasAccess: true,
                    id: '2',
                    isMember: true,
                    isPending: false,
                    memberCount: 1,
                    name: 'Powerful Abolitionist',
                    organization: {
                      avatar: { avatarType: 'letter_avatar', avatarUuid: null, avatarUrl: null },
                      dateCreated: '2018-11-06T21:19:55.101Z',
                      id: '2',
                      isEarlyAdopter: false,
                      allowMemberInvite: true,
                      allowMemberProjectCreation: true,
                      allowSuperuserAccess: false,
                      name: 'The Interstellar Jurisdiction',
                      require2FA: false,
                      slug: 'the-interstellar-jurisdiction',
                      status: { id: 'active', name: 'active' },
                      features: ['session-replay-videos'],
                      hasAuthProvider: true,
                      links: {
                        organizationUrl: 'https://philosophers.sentry.io',
                        regionUrl: 'https://us.sentry.io',
                      },
                    },
                    slug: 'powerful-abolitionist',
                    access: [
                      'event:read',
                      'event:write',
                      'team:read',
                      'org:read',
                      'project:read',
                      'member:read',
                      'project:releases',
                      'alerts:read',
                    ],
                    flags: { 'idp:provisioned': false },
                    teamRole: 'contributor',
                  },
                  summary: 'Retrieve a Team',
                },
              },
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ organization_id_or_slug: Type.String(), team_id_or_slug: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          expand: Type.Optional(Type.String()),
          collapse: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:organization_id_or_slug/:team_id_or_slug/',
    describeRoute({
      operationId: 'updateTeam',
      description: 'Update various attributes and configurable settings for the given\nteam.',
      summary: 'Update a Team',
      tags: ['Teams'],
      security: [{ auth_token: ['team:admin', 'team:write'] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.String({ pattern: '^[0-9]+$', description: 'Team ID' }),
                    slug: Type.String({
                      pattern: '^[-a-zA-Z0-9_]+$',
                      description: 'Team slug, unique within the organization',
                    }),
                    name: Type.String({ description: 'Display name of the team' }),
                    dateCreated: Type.Union([
                      Type.String({
                        format: 'date-time',
                        description: 'When the team was created (ISO 8601)',
                      }),
                      Type.Null(),
                    ]),
                    isMember: Type.Boolean({
                      description: 'Whether the requesting user is a member of the team',
                    }),
                    teamRole: Type.Union([
                      Type.String({ description: "The requesting user's role in the team" }),
                      Type.Null(),
                    ]),
                    flags: Type.Record(Type.String(), Type.Boolean(), {
                      description:
                        'Team flags. idp:provisioned is true when the team is managed by an identity provider through SCIM',
                    }),
                    access: Type.Array(Type.String(), {
                      description:
                        'Scopes the requesting user has on the team through their team role. Empty if the user has no access',
                    }),
                    hasAccess: Type.Boolean({
                      description:
                        'Whether the requesting user can access the team, as a member, through open membership or through an organization role with access to all teams',
                    }),
                    isPending: Type.Boolean({
                      description:
                        'Whether the requesting user has a pending request to join the team',
                    }),
                    memberCount: Type.Integer({ description: 'Number of members in the team' }),
                    avatar: Type.Object(
                      {
                        avatarType: Type.Optional(
                          Type.Union(
                            [
                              Type.Literal('letter_avatar'),
                              Type.Literal('upload'),
                              Type.Literal('gravatar'),
                            ],
                            { description: 'Avatar type' },
                          ),
                        ),
                        avatarUuid: Type.Optional(
                          Type.Union([
                            Type.String({
                              pattern: '^[0-9a-f]{32}$',
                              description: 'ID of the uploaded avatar image, or null',
                            }),
                            Type.Null(),
                          ]),
                        ),
                        avatarUrl: Type.Optional(
                          Type.Union([
                            Type.String({
                              description: 'URL of the avatar image, or null if none is set',
                            }),
                            Type.Null(),
                          ]),
                        ),
                      },
                      { description: 'Team avatar' },
                    ),
                    externalTeams: Type.Optional(
                      Type.Array(
                        Type.Object({
                          externalId: Type.Optional(
                            Type.String({ description: 'ID of the user or team in the provider' }),
                          ),
                          userId: Type.Optional(
                            Type.String({
                              description: 'ID of the Sentry user. Only set for user mappings',
                            }),
                          ),
                          teamId: Type.Optional(
                            Type.String({
                              description: 'ID of the Sentry team. Only set for team mappings',
                            }),
                          ),
                          id: Type.String({ description: 'ID of the external actor mapping' }),
                          provider: Type.String({
                            description: 'Provider of the external actor, such as github or slack',
                          }),
                          externalName: Type.String({
                            description:
                              'Name of the user or team in the provider, such as @octocat',
                          }),
                          integrationId: Type.String({
                            description: 'ID of the integration the mapping belongs to',
                          }),
                        }),
                        {
                          description:
                            'Teams in external providers, such as Slack or GitHub, that are linked to this team',
                        },
                      ),
                    ),
                    organization: Type.Optional(
                      Type.Object(
                        {
                          features: Type.Optional(
                            Type.Array(Type.String(), {
                              description: 'Features enabled for the organization',
                            }),
                          ),
                          extraOptions: Type.Optional(
                            Type.Record(Type.String(), Type.Record(Type.String(), Type.Any()), {
                              description: 'Server-wide options that the Sentry UI reads',
                            }),
                          ),
                          access: Type.Optional(
                            Type.Array(Type.String(), {
                              description: 'Scopes the requesting user has in the organization',
                            }),
                          ),
                          onboardingTasks: Type.Optional(
                            Type.Array(
                              Type.Object({
                                task: Type.Union([
                                  Type.String({
                                    description: 'Onboarding task key, such as create_project',
                                  }),
                                  Type.Null(),
                                ]),
                                status: Type.String({
                                  description: 'Task status: complete or skipped',
                                }),
                                completionSeen: Type.Union([
                                  Type.String({
                                    format: 'date-time',
                                    description:
                                      "When the task's completion was marked as seen, or null",
                                  }),
                                  Type.Null(),
                                ]),
                                dateCompleted: Type.String({
                                  format: 'date-time',
                                  description: 'When the task was completed or skipped',
                                }),
                                data: Type.Object(
                                  {
                                    invited_member_id: Type.Optional(
                                      Type.Integer({
                                        description:
                                          'ID of the member whose invite completed the invite_member task',
                                      }),
                                    ),
                                    platform: Type.Optional(
                                      Type.Union([
                                        Type.String({
                                          description:
                                            'Platform of the first event, for the first_event task',
                                        }),
                                        Type.Null(),
                                      ]),
                                    ),
                                    plugin: Type.Optional(
                                      Type.String({
                                        description: 'Slug of the plugin enabled for the task',
                                      }),
                                    ),
                                    providers: Type.Optional(
                                      Type.Array(Type.String(), {
                                        description:
                                          'Integration providers installed for the integrations task',
                                      }),
                                    ),
                                  },
                                  {
                                    description:
                                      "Data recorded for the task. Most tasks record none, so it's often empty",
                                  },
                                ),
                              }),
                              {
                                description:
                                  'Onboarding tasks the organization has completed or skipped',
                              },
                            ),
                          ),
                          id: Type.String({ pattern: '^[0-9]+$', description: 'Organization ID' }),
                          slug: Type.String({
                            pattern: '^[-a-zA-Z0-9_]+$',
                            description: 'Organization slug',
                          }),
                          status: Type.Object(
                            {
                              id: Type.String({
                                description:
                                  'Status ID: active, pending_deletion, deletion_in_progress or relocation_pending_approval',
                              }),
                              name: Type.String({
                                description: 'Status label, such as active or pending deletion',
                              }),
                            },
                            { description: 'Organization status' },
                          ),
                          name: Type.String({
                            description: 'Organization name, or its slug when it has no name',
                          }),
                          dateCreated: Type.String({
                            format: 'date-time',
                            description: 'When the organization was created (ISO 8601)',
                          }),
                          isEarlyAdopter: Type.Boolean({
                            description: 'Whether the organization is an early adopter',
                          }),
                          require2FA: Type.Boolean({
                            description: 'Whether members must use two-factor authentication',
                          }),
                          avatar: Type.Object(
                            {
                              avatarType: Type.Optional(
                                Type.Union(
                                  [
                                    Type.Literal('letter_avatar'),
                                    Type.Literal('upload'),
                                    Type.Literal('gravatar'),
                                  ],
                                  { description: 'Avatar type' },
                                ),
                              ),
                              avatarUuid: Type.Optional(
                                Type.Union([
                                  Type.String({
                                    pattern: '^[0-9a-f]{32}$',
                                    description: 'ID of the uploaded avatar image, or null',
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                              avatarUrl: Type.Optional(
                                Type.Union([
                                  Type.String({
                                    description: 'URL of the avatar image, or null if none is set',
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                            },
                            { description: 'Organization avatar' },
                          ),
                          links: Type.Object(
                            {
                              organizationUrl: Type.String({
                                description: 'Base URL of the organization',
                              }),
                              regionUrl: Type.String({
                                description: "Base URL of the API for the organization's region",
                              }),
                            },
                            { description: 'Organization and region URLs' },
                          ),
                          hasAuthProvider: Type.Boolean({
                            description: 'Whether SSO is configured for the organization',
                          }),
                          allowMemberInvite: Type.Boolean({
                            description: 'Whether members can invite other members',
                          }),
                          allowMemberProjectCreation: Type.Boolean({
                            description: 'Whether members can create projects',
                          }),
                          allowSuperuserAccess: Type.Boolean({
                            description: 'Whether Sentry superusers can access the organization',
                          }),
                        },
                        { description: 'Organization the team belongs to' },
                      ),
                    ),
                    projects: Type.Optional(
                      Type.Array(
                        Type.Object({
                          stats: Type.Optional(
                            Type.Union(
                              [
                                Type.Array(Type.Array(Type.Integer())),
                                Type.Record(Type.String(), Type.Integer()),
                              ],
                              {
                                description:
                                  'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
                              },
                            ),
                          ),
                          transactionStats: Type.Optional(
                            Type.Array(Type.Array(Type.Integer()), {
                              description:
                                'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
                            }),
                          ),
                          sessionStats: Type.Optional(
                            Type.Object(
                              {
                                currentCrashFreeRate: Type.Union([
                                  Type.Number({
                                    description:
                                      "Crash-free rate in the current period, as a percentage. Null when there's no session data",
                                  }),
                                  Type.Null(),
                                ]),
                                previousCrashFreeRate: Type.Union([
                                  Type.Number({
                                    description:
                                      "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
                                  }),
                                  Type.Null(),
                                ]),
                                hasHealthData: Type.Boolean({
                                  description:
                                    'Whether the project has release health (session) data',
                                }),
                              },
                              {
                                description:
                                  'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
                              },
                            ),
                          ),
                          id: Type.String({
                            pattern: '^[0-9]+$',
                            description: 'ID of the project',
                          }),
                          slug: Type.String({
                            pattern: '^[-a-zA-Z0-9_]+$',
                            description: 'Slug of the project',
                          }),
                          name: Type.String({ description: 'Name of the project' }),
                          platform: Type.Union([
                            Type.String({ description: 'Platform of the project' }),
                            Type.Null(),
                          ]),
                          dateCreated: Type.String({
                            format: 'date-time',
                            description: 'When the project was created (ISO 8601)',
                          }),
                          isBookmarked: Type.Boolean({
                            description: 'Whether the requesting user bookmarked the project',
                          }),
                          isMember: Type.Boolean({
                            description:
                              'Whether the requesting user is a member of a team with access to the project',
                          }),
                          features: Type.Array(Type.String(), {
                            description: 'Features enabled for the project',
                          }),
                          firstEvent: Type.Union([
                            Type.String({
                              format: 'date-time',
                              description: 'When the project received its first event (ISO 8601)',
                            }),
                            Type.Null(),
                          ]),
                          firstTransactionEvent: Type.Boolean({
                            description: 'Whether the project has sent transactions',
                          }),
                          access: Type.Array(Type.String(), {
                            description:
                              'Scopes the requesting user has on the project through team membership and organization role',
                          }),
                          hasAccess: Type.Boolean({
                            description: 'Whether the requesting user has access to the project',
                          }),
                          hasFeedbacks: Type.Boolean({
                            description: 'Whether the project has sent user feedback',
                          }),
                          hasFlags: Type.Boolean({
                            description: 'Whether the project has sent feature flags',
                          }),
                          hasMinifiedStackTrace: Type.Boolean({
                            description:
                              'Whether the project has sent an event with a minified stack trace',
                          }),
                          hasMonitors: Type.Boolean({
                            description: 'Whether the project has cron monitors',
                          }),
                          hasNewFeedbacks: Type.Boolean({
                            description:
                              'Whether the project has sent user feedback from the user feedback widget',
                          }),
                          hasProfiles: Type.Boolean({
                            description: 'Whether the project has sent profiles',
                          }),
                          hasReplays: Type.Boolean({
                            description: 'Whether the project has sent replays',
                          }),
                          hasSessions: Type.Boolean({
                            description: 'Whether the project has sent sessions',
                          }),
                          hasInsightsHttp: Type.Boolean({
                            description:
                              'Whether the project has sent HTTP request spans used by Insights',
                          }),
                          hasInsightsDb: Type.Boolean({
                            description:
                              'Whether the project has sent database spans used by Insights',
                          }),
                          hasInsightsAssets: Type.Boolean({
                            description:
                              'Whether the project has sent asset spans used by Insights',
                          }),
                          hasInsightsAppStart: Type.Boolean({
                            description:
                              'Whether the project has sent app start spans used by Insights',
                          }),
                          hasInsightsScreenLoad: Type.Boolean({
                            description:
                              'Whether the project has sent screen load spans used by Insights',
                          }),
                          hasInsightsVitals: Type.Boolean({
                            description:
                              'Whether the project has sent web vitals spans used by Insights',
                          }),
                          hasInsightsCaches: Type.Boolean({
                            description:
                              'Whether the project has sent cache spans used by Insights',
                          }),
                          hasInsightsQueues: Type.Boolean({
                            description:
                              'Whether the project has sent queue spans used by Insights',
                          }),
                          hasInsightsAgentMonitoring: Type.Boolean({
                            description:
                              'Whether the project has sent AI agent spans used by Insights',
                          }),
                          hasInsightsMCP: Type.Boolean({
                            description: 'Whether the project has sent MCP spans used by Insights',
                          }),
                          hasLogs: Type.Boolean({
                            description:
                              'Whether the project has sent logs. Always true outside sentry.io',
                          }),
                          hasTraceMetrics: Type.Boolean({
                            description:
                              'Whether the project has sent trace metrics. Always true outside sentry.io',
                          }),
                          isInternal: Type.Boolean({
                            description:
                              "Whether this is the Sentry install's own internal project",
                          }),
                          isPublic: Type.Boolean({ description: 'Whether the project is public' }),
                          avatar: Type.Object(
                            {
                              avatarType: Type.Optional(
                                Type.Union(
                                  [
                                    Type.Literal('letter_avatar'),
                                    Type.Literal('upload'),
                                    Type.Literal('gravatar'),
                                  ],
                                  { description: 'Avatar type' },
                                ),
                              ),
                              avatarUuid: Type.Optional(
                                Type.Union([
                                  Type.String({
                                    pattern: '^[0-9a-f]{32}$',
                                    description: 'ID of the uploaded avatar image, or null',
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                              avatarUrl: Type.Optional(
                                Type.Union([
                                  Type.String({
                                    description: 'URL of the avatar image, or null if none is set',
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                            },
                            { description: 'Avatar of the project. Always a letter avatar' },
                          ),
                          color: Type.String({
                            description:
                              'Hex color code for the project, derived from its slug unless set explicitly',
                          }),
                          status: Type.String({
                            description: 'Status of the project: active, deleted, or unknown',
                          }),
                        }),
                        { description: 'Projects the team has access to' },
                      ),
                    ),
                  }),
                ),
              ),
              examples: {
                UpdateATeam: {
                  value: {
                    avatar: { avatarType: 'letter_avatar', avatarUuid: null, avatarUrl: null },
                    dateCreated: '2018-11-06T21:20:08.115Z',
                    hasAccess: true,
                    id: '3',
                    isMember: false,
                    isPending: false,
                    memberCount: 1,
                    name: 'The Inflated Philosophers',
                    slug: 'the-inflated-philosophers',
                    access: [
                      'event:read',
                      'event:write',
                      'team:read',
                      'org:read',
                      'project:read',
                      'member:read',
                      'project:releases',
                      'alerts:read',
                    ],
                    flags: { 'idp:provisioned': false },
                    teamRole: 'contributor',
                  },
                  summary: 'Update a Team',
                },
              },
            },
          },
          description: '',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ organization_id_or_slug: Type.String(), team_id_or_slug: Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            slug: Type.String({
              pattern: '^(?![0-9]+$)[a-z0-9_\\-]+$',
              maxLength: 50,
              description: 'Uniquely identifies a team. This is must be available.',
            }),
            name: Type.Optional(
              Type.String({ maxLength: 64, description: 'The name of the team.' }),
            ),
          },
          {
            description:
              'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:organization_id_or_slug/:team_id_or_slug/',
    describeRoute({
      operationId: 'deleteTeam',
      description:
        'Schedules a team for deletion.\n\n**Note:** Deletion happens asynchronously and therefore is not\nimmediate. Teams will have their slug released while waiting for deletion.',
      summary: 'Delete a Team',
      tags: ['Teams'],
      security: [{ auth_token: ['team:admin'] }],
      responses: {
        '204': { description: 'No Content' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ organization_id_or_slug: Type.String(), team_id_or_slug: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:organization_id_or_slug/:team_id_or_slug/external-teams/',
    describeRoute({
      operationId: 'createTeamExternalTeam',
      description: 'Link a team from an external provider to a Sentry team.',
      summary: 'Create an External Team',
      tags: ['Integrations'],
      security: [{ auth_token: ['team:admin', 'team:write'] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    externalId: Type.Optional(
                      Type.String({ description: 'ID of the user or team in the provider' }),
                    ),
                    userId: Type.Optional(
                      Type.String({
                        description: 'ID of the Sentry user. Only set for user mappings',
                      }),
                    ),
                    teamId: Type.Optional(
                      Type.String({
                        description: 'ID of the Sentry team. Only set for team mappings',
                      }),
                    ),
                    id: Type.String({ description: 'ID of the external actor mapping' }),
                    provider: Type.String({
                      description: 'Provider of the external actor, such as github or slack',
                    }),
                    externalName: Type.String({
                      description: 'Name of the user or team in the provider, such as @octocat',
                    }),
                    integrationId: Type.String({
                      description: 'ID of the integration the mapping belongs to',
                    }),
                  }),
                ),
              ),
              examples: {
                CreateAnExternalTeam: {
                  value: {
                    externalId: 'asdf',
                    externalName: '@team-foo',
                    provider: 'slack',
                    integrationId: '1',
                    id: '1',
                    teamId: '2',
                  },
                  summary: 'Create an external team',
                },
              },
            },
          },
          description: '',
        },
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    externalId: Type.Optional(
                      Type.String({ description: 'ID of the user or team in the provider' }),
                    ),
                    userId: Type.Optional(
                      Type.String({
                        description: 'ID of the Sentry user. Only set for user mappings',
                      }),
                    ),
                    teamId: Type.Optional(
                      Type.String({
                        description: 'ID of the Sentry team. Only set for team mappings',
                      }),
                    ),
                    id: Type.String({ description: 'ID of the external actor mapping' }),
                    provider: Type.String({
                      description: 'Provider of the external actor, such as github or slack',
                    }),
                    externalName: Type.String({
                      description: 'Name of the user or team in the provider, such as @octocat',
                    }),
                    integrationId: Type.String({
                      description: 'ID of the integration the mapping belongs to',
                    }),
                  }),
                ),
              ),
              examples: {
                CreateAnExternalTeam: {
                  value: {
                    externalId: 'asdf',
                    externalName: '@team-foo',
                    provider: 'slack',
                    integrationId: '1',
                    id: '1',
                    teamId: '2',
                  },
                  summary: 'Create an external team',
                },
              },
            },
          },
          description: '',
        },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ organization_id_or_slug: Type.String(), team_id_or_slug: Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            team_id: Type.Integer({
              description: 'ID of the Sentry team to link to the external team.',
            }),
            external_name: Type.String({ description: 'The associated name for the provider.' }),
            provider: Type.Union(
              [
                Type.Literal('github'),
                Type.Literal('github_enterprise'),
                Type.Literal('jira_server'),
                Type.Literal('slack'),
                Type.Literal('slack_staging'),
                Type.Literal('perforce'),
                Type.Literal('gitlab'),
                Type.Literal('cursor_origin'),
                Type.Literal('msteams'),
                Type.Literal('custom_scm'),
              ],
              {
                description:
                  'The provider of the external actor.\n\n* `github`\n* `github_enterprise`\n* `jira_server`\n* `slack`\n* `slack_staging`\n* `perforce`\n* `gitlab`\n* `cursor_origin`\n* `msteams`\n* `custom_scm`',
              },
            ),
            integration_id: Type.Integer({ description: 'The Integration ID.' }),
            external_id: Type.Optional(
              Type.Union([
                Type.String({ description: 'The associated user ID for provider.' }),
                Type.Null(),
              ]),
            ),
          },
          {
            description:
              'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:organization_id_or_slug/:team_id_or_slug/external-teams/:external_team_id/',
    describeRoute({
      operationId: 'updateTeamExternalTeam',
      description:
        'Update a team in an external provider that is currently linked to a Sentry team.',
      summary: 'Update an External Team',
      tags: ['Integrations'],
      security: [{ auth_token: ['team:admin', 'team:write'] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    externalId: Type.Optional(
                      Type.String({ description: 'ID of the user or team in the provider' }),
                    ),
                    userId: Type.Optional(
                      Type.String({
                        description: 'ID of the Sentry user. Only set for user mappings',
                      }),
                    ),
                    teamId: Type.Optional(
                      Type.String({
                        description: 'ID of the Sentry team. Only set for team mappings',
                      }),
                    ),
                    id: Type.String({ description: 'ID of the external actor mapping' }),
                    provider: Type.String({
                      description: 'Provider of the external actor, such as github or slack',
                    }),
                    externalName: Type.String({
                      description: 'Name of the user or team in the provider, such as @octocat',
                    }),
                    integrationId: Type.String({
                      description: 'ID of the integration the mapping belongs to',
                    }),
                  }),
                ),
              ),
              examples: {
                CreateAnExternalTeam: {
                  value: {
                    externalId: 'asdf',
                    externalName: '@team-foo',
                    provider: 'slack',
                    integrationId: '1',
                    id: '1',
                    teamId: '2',
                  },
                  summary: 'Create an external team',
                },
              },
            },
          },
          description: '',
        },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          organization_id_or_slug: Type.String(),
          team_id_or_slug: Type.String(),
          external_team_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            team_id: Type.Integer({
              description: 'ID of the Sentry team to link to the external team.',
            }),
            external_name: Type.String({ description: 'The associated name for the provider.' }),
            provider: Type.Union(
              [
                Type.Literal('github'),
                Type.Literal('github_enterprise'),
                Type.Literal('jira_server'),
                Type.Literal('slack'),
                Type.Literal('slack_staging'),
                Type.Literal('perforce'),
                Type.Literal('gitlab'),
                Type.Literal('cursor_origin'),
                Type.Literal('msteams'),
                Type.Literal('custom_scm'),
              ],
              {
                description:
                  'The provider of the external actor.\n\n* `github`\n* `github_enterprise`\n* `jira_server`\n* `slack`\n* `slack_staging`\n* `perforce`\n* `gitlab`\n* `cursor_origin`\n* `msteams`\n* `custom_scm`',
              },
            ),
            integration_id: Type.Integer({ description: 'The Integration ID.' }),
            external_id: Type.Optional(
              Type.Union([
                Type.String({ description: 'The associated user ID for provider.' }),
                Type.Null(),
              ]),
            ),
          },
          {
            description:
              'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:organization_id_or_slug/:team_id_or_slug/external-teams/:external_team_id/',
    describeRoute({
      operationId: 'deleteTeamExternalTeam',
      description: 'Delete the link between a team from an external provider and a Sentry team.',
      summary: 'Delete an External Team',
      tags: ['Integrations'],
      security: [{ auth_token: ['team:admin'] }],
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          organization_id_or_slug: Type.String(),
          team_id_or_slug: Type.String(),
          external_team_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:organization_id_or_slug/:team_id_or_slug/members/',
    describeRoute({
      operationId: 'listTeamMembers',
      description:
        'List all members on a team.\n\nThe response will not include members with pending invites.',
      summary: "List a Team's Members",
      tags: ['Teams'],
      security: [{ auth_token: ['team:admin', 'team:read', 'team:write'] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      externalUsers: Type.Optional(
                        Type.Array(
                          Type.Object({
                            externalId: Type.Optional(
                              Type.String({
                                description: 'ID of the user or team in the provider',
                              }),
                            ),
                            userId: Type.Optional(
                              Type.String({
                                description: 'ID of the Sentry user. Only set for user mappings',
                              }),
                            ),
                            teamId: Type.Optional(
                              Type.String({
                                description: 'ID of the Sentry team. Only set for team mappings',
                              }),
                            ),
                            id: Type.String({ description: 'ID of the external actor mapping' }),
                            provider: Type.String({
                              description:
                                'Provider of the external actor, such as github or slack',
                            }),
                            externalName: Type.String({
                              description:
                                'Name of the user or team in the provider, such as @octocat',
                            }),
                            integrationId: Type.String({
                              description: 'ID of the integration the mapping belongs to',
                            }),
                          }),
                          {
                            description:
                              "Users in external providers, such as Slack or GitHub, linked to the member's user. Included only when requested",
                          },
                        ),
                      ),
                      role: Type.Optional(Type.String({ description: 'Deprecated. Use orgRole' })),
                      roleName: Type.Optional(
                        Type.String({
                          description: "Deprecated. Name of the member's organization role",
                        }),
                      ),
                      id: Type.String({ description: 'Organization member ID' }),
                      email: Type.String({
                        description:
                          "Email address of the member's user, or the invited email address if they have no account yet",
                      }),
                      name: Type.String({
                        description:
                          "Display name of the member's user, or their email address if they have no account yet",
                      }),
                      user: Type.Object(
                        {
                          identities: Type.Optional(
                            Type.Array(
                              Type.Object({
                                id: Type.String({ description: 'SSO identity ID' }),
                                name: Type.String({
                                  description: "User's identifier at the auth provider",
                                }),
                                organization: Type.Object(
                                  {
                                    slug: Type.String({ description: 'Organization slug' }),
                                    name: Type.String({ description: 'Organization name' }),
                                  },
                                  { description: 'Organization the auth provider belongs to' },
                                ),
                                provider: Type.Object(
                                  {
                                    id: Type.String({
                                      description: 'Auth provider key, such as google or saml2',
                                    }),
                                    name: Type.String({
                                      description: 'Display name of the auth provider',
                                    }),
                                  },
                                  { description: 'Auth provider of the identity' },
                                ),
                                dateVerified: Type.String({
                                  format: 'date-time',
                                  description:
                                    'When the identity was last verified by signing in through the auth provider',
                                }),
                                dateSynced: Type.String({
                                  format: 'date-time',
                                  description:
                                    'When the identity was last synced from the auth provider',
                                }),
                              }),
                              {
                                description:
                                  'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                              },
                            ),
                          ),
                          avatar: Type.Optional(
                            Type.Object(
                              {
                                avatarType: Type.Optional(
                                  Type.Union(
                                    [
                                      Type.Literal('letter_avatar'),
                                      Type.Literal('upload'),
                                      Type.Literal('gravatar'),
                                    ],
                                    { description: 'Avatar type' },
                                  ),
                                ),
                                avatarUuid: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      pattern: '^[0-9a-f]{32}$',
                                      description: 'ID of the uploaded avatar image, or null',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                avatarUrl: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'URL of the avatar image, or null if none is set',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                              },
                              { description: 'User avatar' },
                            ),
                          ),
                          authenticators: Type.Optional(
                            Type.Array(
                              Type.Object({
                                id: Type.String({ description: 'Authenticator ID' }),
                                type: Type.String({
                                  description:
                                    'Authenticator type, such as totp, sms, u2f or recovery',
                                }),
                                name: Type.String({
                                  description: 'Display name of the authenticator type',
                                }),
                                dateCreated: Type.String({
                                  format: 'date-time',
                                  description: 'When the authenticator was added',
                                }),
                                dateUsed: Type.Union([
                                  Type.String({
                                    format: 'date-time',
                                    description: 'When the authenticator was last used, or null',
                                  }),
                                  Type.Null(),
                                ]),
                              }),
                              {
                                description:
                                  'Two-factor authenticators of the user, without backup methods such as recovery codes',
                              },
                            ),
                          ),
                          canReset2fa: Type.Optional(
                            Type.Boolean({
                              description:
                                "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                            }),
                          ),
                          id: Type.String({ pattern: '^[0-9]+$', description: 'User ID' }),
                          name: Type.String({
                            description:
                              "Display name: the user's name, or their email or username if no name is set",
                          }),
                          username: Type.String({ description: 'Username' }),
                          email: Type.String({ description: 'Primary email address' }),
                          avatarUrl: Type.String({
                            description: 'Gravatar URL for the primary email address',
                          }),
                          isActive: Type.Boolean({ description: 'Whether the account is active' }),
                          isSuspended: Type.Boolean({
                            description:
                              "Whether the account is suspended. Suspended users can't sign in",
                          }),
                          hasPasswordAuth: Type.Boolean({
                            description: 'Whether the user has a password set',
                          }),
                          isManaged: Type.Boolean({
                            description:
                              'Whether the account is managed, which stops the user from changing their username, password and similar details',
                          }),
                          dateJoined: Type.String({
                            format: 'date-time',
                            description: 'When the account was created',
                          }),
                          lastLogin: Type.Union([
                            Type.String({
                              format: 'date-time',
                              description: 'When the user last signed in, or null',
                            }),
                            Type.Null(),
                          ]),
                          has2fa: Type.Boolean({
                            description: 'Whether the user has two-factor authentication enabled',
                          }),
                          lastActive: Type.Union([
                            Type.String({
                              format: 'date-time',
                              description: 'When the user was last active, or null',
                            }),
                            Type.Null(),
                          ]),
                          isSuperuser: Type.Boolean({
                            description: 'Whether the user is a superuser',
                          }),
                          isStaff: Type.Boolean({
                            description: 'Whether the user has staff status',
                          }),
                          experiments: Type.Record(Type.String(), Type.String(), {
                            description: 'Deprecated. Always an empty object',
                          }),
                          emails: Type.Array(
                            Type.Object({
                              id: Type.String({ description: 'Email ID' }),
                              email: Type.String({ description: 'Email address' }),
                              is_verified: Type.Boolean({
                                description: 'Whether the email address is verified',
                              }),
                            }),
                            {
                              description:
                                'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                            },
                          ),
                        },
                        { description: "The member's user" },
                      ),
                      orgRole: Type.String({ description: "ID of the member's organization role" }),
                      pending: Type.Boolean({
                        description:
                          "Whether the member has no user account linked yet, as with an invite that hasn't been accepted",
                      }),
                      expired: Type.Boolean({
                        description: "Whether the member's invite has expired",
                      }),
                      flags: Type.Object(
                        {
                          'idp:provisioned': Type.Boolean({
                            description:
                              "Whether the member is provisioned and managed through the organization's identity provider (SCIM)",
                          }),
                          'idp:role-restricted': Type.Boolean({
                            description:
                              "Whether the member's organization role is set by the identity provider through SCIM",
                          }),
                          'sso:linked': Type.Boolean({
                            description:
                              "Whether the member has linked their account to the organization's SSO provider",
                          }),
                          'sso:invalid': Type.Boolean({
                            description: "Whether the member's SSO link is invalid",
                          }),
                          'member-limit:restricted': Type.Boolean({
                            description:
                              "Whether the member is restricted by the plan's member limit",
                          }),
                          'partnership:restricted': Type.Boolean({
                            description:
                              "Whether the member is managed by an active partnership and can't be changed until it ends",
                          }),
                        },
                        { description: 'Member flags' },
                      ),
                      dateCreated: Type.String({
                        format: 'date-time',
                        description: 'When the member was added or invited',
                      }),
                      inviteStatus: Type.Union([
                        Type.Union(
                          [
                            Type.Literal('approved'),
                            Type.Literal('requested_to_be_invited'),
                            Type.Literal('requested_to_join'),
                          ],
                          { description: 'Invite status' },
                        ),
                        Type.Null(),
                      ]),
                      inviterName: Type.Union([
                        Type.String({
                          description: 'Name of the user who invited the member, or null',
                        }),
                        Type.Null(),
                      ]),
                      teamRole: Type.Union([
                        Type.String({
                          description:
                            "ID of the member's team role, or null if the member has the minimum team role from their organization role",
                        }),
                        Type.Null(),
                      ]),
                      teamSlug: Type.String({ description: 'Slug of the team' }),
                    }),
                  ),
                ),
              ),
              examples: {
                ListTeamMembers: {
                  value: [
                    {
                      id: '57377908164',
                      email: 'sirpenguin@antarcticarocks.com',
                      name: 'Sir Penguin',
                      user: {
                        id: '280094367316',
                        name: 'Sir Penguin',
                        username: 'sirpenguin@antarcticarocks.com',
                        email: 'sirpenguin@antarcticarocks.com',
                        avatarUrl:
                          'https://secure.gravatar.com/avatar/16aeb26c5fdba335c7078e9e9ddb5149?s=32&d=mm',
                        isActive: true,
                        isSuspended: false,
                        hasPasswordAuth: true,
                        isManaged: false,
                        dateJoined: '2021-07-06T21:13:58.375239Z',
                        lastLogin: '2021-08-02T18:25:00.051182Z',
                        has2fa: false,
                        lastActive: '2021-08-02T21:32:18.836829Z',
                        isSuperuser: false,
                        isStaff: false,
                        experiments: {},
                        emails: [
                          {
                            id: '2153450836',
                            email: 'sirpenguin@antarcticarocks.com',
                            is_verified: true,
                          },
                        ],
                        avatar: { avatarType: 'letter_avatar', avatarUuid: null },
                        canReset2fa: true,
                      },
                      orgRole: 'member',
                      pending: false,
                      expired: false,
                      flags: {
                        'idp:provisioned': false,
                        'idp:role-restricted': false,
                        'sso:linked': false,
                        'sso:invalid': false,
                        'member-limit:restricted': false,
                        'partnership:restricted': false,
                      },
                      dateCreated: '2021-07-06T21:13:01.120263Z',
                      inviteStatus: 'approved',
                      inviterName: 'maininviter@antarcticarocks.com',
                      teamRole: 'member',
                      teamSlug: 'powerful-abolitionist',
                    },
                  ],
                  summary: 'List Team Members',
                },
              },
            },
          },
          description: '',
        },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ organization_id_or_slug: Type.String(), team_id_or_slug: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ cursor: Type.Optional(Type.String({ minLength: 1 })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:organization_id_or_slug/:team_id_or_slug/projects/',
    describeRoute({
      operationId: 'listTeamProjects',
      description: 'Return a list of projects bound to a team.',
      summary: "List a Team's Projects",
      tags: ['Teams'],
      security: [{ auth_token: ['project:admin', 'project:read', 'project:write'] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      latestDeploys: Type.Optional(
                        Type.Union([
                          Type.Record(Type.String(), Type.Record(Type.String(), Type.String()), {
                            description:
                              'Latest deploy for each environment, keyed by environment name, with its release version and finish time. Omitted when collapsed',
                          }),
                          Type.Null(),
                        ]),
                      ),
                      options: Type.Optional(
                        Type.Record(Type.String(), Type.Any(), {
                          description:
                            'Requested project options, keyed by option name. Only included when options are requested',
                        }),
                      ),
                      stats: Type.Optional(
                        Type.Union(
                          [
                            Type.Array(Type.Array(Type.Integer())),
                            Type.Record(Type.String(), Type.Integer()),
                          ],
                          {
                            description:
                              'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
                          },
                        ),
                      ),
                      transactionStats: Type.Optional(
                        Type.Array(Type.Array(Type.Integer()), {
                          description:
                            'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
                        }),
                      ),
                      sessionStats: Type.Optional(
                        Type.Object(
                          {
                            currentCrashFreeRate: Type.Union([
                              Type.Number({
                                description:
                                  "Crash-free rate in the current period, as a percentage. Null when there's no session data",
                              }),
                              Type.Null(),
                            ]),
                            previousCrashFreeRate: Type.Union([
                              Type.Number({
                                description:
                                  "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
                              }),
                              Type.Null(),
                            ]),
                            hasHealthData: Type.Boolean({
                              description: 'Whether the project has release health (session) data',
                            }),
                          },
                          {
                            description:
                              'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
                          },
                        ),
                      ),
                      id: Type.String({ pattern: '^[0-9]+$', description: 'ID of the project' }),
                      slug: Type.String({
                        pattern: '^[-a-zA-Z0-9_]+$',
                        description: 'Slug of the project',
                      }),
                      name: Type.String({ description: 'Name of the project' }),
                      platform: Type.Union([
                        Type.String({ description: 'Platform of the project' }),
                        Type.Null(),
                      ]),
                      dateCreated: Type.String({
                        format: 'date-time',
                        description: 'When the project was created (ISO 8601)',
                      }),
                      isBookmarked: Type.Boolean({
                        description: 'Whether the requesting user bookmarked the project',
                      }),
                      isMember: Type.Boolean({
                        description:
                          'Whether the requesting user is a member of a team with access to the project',
                      }),
                      features: Type.Array(Type.String(), {
                        description: 'Features enabled for the project',
                      }),
                      firstEvent: Type.Union([
                        Type.String({
                          format: 'date-time',
                          description: 'When the project received its first event (ISO 8601)',
                        }),
                        Type.Null(),
                      ]),
                      firstTransactionEvent: Type.Boolean({
                        description: 'Whether the project has sent transactions',
                      }),
                      access: Type.Array(Type.String(), {
                        description:
                          'Scopes the requesting user has on the project through team membership and organization role',
                      }),
                      hasAccess: Type.Boolean({
                        description: 'Whether the requesting user has access to the project',
                      }),
                      hasFeedbacks: Type.Boolean({
                        description: 'Whether the project has sent user feedback',
                      }),
                      hasFlags: Type.Boolean({
                        description: 'Whether the project has sent feature flags',
                      }),
                      hasMinifiedStackTrace: Type.Boolean({
                        description:
                          'Whether the project has sent an event with a minified stack trace',
                      }),
                      hasMonitors: Type.Boolean({
                        description: 'Whether the project has cron monitors',
                      }),
                      hasNewFeedbacks: Type.Boolean({
                        description:
                          'Whether the project has sent user feedback from the user feedback widget',
                      }),
                      hasProfiles: Type.Boolean({
                        description: 'Whether the project has sent profiles',
                      }),
                      hasReplays: Type.Boolean({
                        description: 'Whether the project has sent replays',
                      }),
                      hasSessions: Type.Boolean({
                        description: 'Whether the project has sent sessions',
                      }),
                      hasInsightsHttp: Type.Boolean({
                        description:
                          'Whether the project has sent HTTP request spans used by Insights',
                      }),
                      hasInsightsDb: Type.Boolean({
                        description: 'Whether the project has sent database spans used by Insights',
                      }),
                      hasInsightsAssets: Type.Boolean({
                        description: 'Whether the project has sent asset spans used by Insights',
                      }),
                      hasInsightsAppStart: Type.Boolean({
                        description:
                          'Whether the project has sent app start spans used by Insights',
                      }),
                      hasInsightsScreenLoad: Type.Boolean({
                        description:
                          'Whether the project has sent screen load spans used by Insights',
                      }),
                      hasInsightsVitals: Type.Boolean({
                        description:
                          'Whether the project has sent web vitals spans used by Insights',
                      }),
                      hasInsightsCaches: Type.Boolean({
                        description: 'Whether the project has sent cache spans used by Insights',
                      }),
                      hasInsightsQueues: Type.Boolean({
                        description: 'Whether the project has sent queue spans used by Insights',
                      }),
                      hasInsightsAgentMonitoring: Type.Boolean({
                        description: 'Whether the project has sent AI agent spans used by Insights',
                      }),
                      hasInsightsMCP: Type.Boolean({
                        description: 'Whether the project has sent MCP spans used by Insights',
                      }),
                      hasLogs: Type.Boolean({
                        description:
                          'Whether the project has sent logs. Always true outside sentry.io',
                      }),
                      hasTraceMetrics: Type.Boolean({
                        description:
                          'Whether the project has sent trace metrics. Always true outside sentry.io',
                      }),
                      team: Type.Union([
                        Type.Object(
                          {
                            id: Type.String({ pattern: '^[0-9]+$', description: 'ID of the team' }),
                            name: Type.String({ description: 'Name of the team' }),
                            slug: Type.String({
                              pattern: '^[-a-zA-Z0-9_]+$',
                              description: 'Slug of the team',
                            }),
                          },
                          {
                            description: 'First team with access to the project; use teams instead',
                          },
                        ),
                        Type.Null(),
                      ]),
                      teams: Type.Array(
                        Type.Object({
                          id: Type.String({ pattern: '^[0-9]+$', description: 'ID of the team' }),
                          name: Type.String({ description: 'Name of the team' }),
                          slug: Type.String({
                            pattern: '^[-a-zA-Z0-9_]+$',
                            description: 'Slug of the team',
                          }),
                        }),
                        { description: 'Teams with access to the project' },
                      ),
                      platforms: Type.Array(Type.String(), {
                        description: "Platforms seen in the project's events",
                      }),
                      hasUserReports: Type.Boolean({
                        description: 'Whether the project has received user reports',
                      }),
                      environments: Type.Array(Type.String(), {
                        description: "Environments seen in the project's events",
                      }),
                      latestRelease: Type.Union([
                        Type.Object(
                          { version: Type.String({ description: 'Version of the release' }) },
                          { description: 'Latest release of the project' },
                        ),
                        Type.Null(),
                      ]),
                    }),
                  ),
                ),
              ),
              examples: {
                "GetListOfTeam'sProjects": {
                  value: [
                    {
                      team: { id: '2349234102', name: 'Prime Mover', slug: 'prime-mover' },
                      teams: [
                        { id: '2349234102', name: 'Prime Mover', slug: 'prime-mover' },
                        {
                          id: '47584447',
                          name: 'Powerful Abolitionist',
                          slug: 'powerful-abolitionist',
                        },
                      ],
                      id: '6758470122493650',
                      slug: 'the-spoiled-yoghurt',
                      name: 'The Spoiled Yoghurt',
                      isBookmarked: false,
                      isMember: true,
                      access: [
                        'project:read',
                        'event:read',
                        'team:read',
                        'alerts:read',
                        'org:read',
                        'event:write',
                        'project:releases',
                        'member:read',
                      ],
                      hasAccess: true,
                      dateCreated: '2023-03-29T15:25:21.344565Z',
                      environments: ['production'],
                      features: [
                        'custom-inbound-filters',
                        'discard-groups',
                        'minidump',
                        'rate-limits',
                        'servicehooks',
                        'similarity-indexing',
                        'similarity-indexing-v2',
                        'similarity-view',
                        'similarity-view-v2',
                      ],
                      firstEvent: null,
                      firstTransactionEvent: true,
                      hasSessions: false,
                      hasProfiles: false,
                      hasReplays: false,
                      hasFlags: false,
                      hasMonitors: false,
                      hasFeedbacks: false,
                      hasNewFeedbacks: false,
                      hasMinifiedStackTrace: false,
                      hasInsightsHttp: true,
                      hasInsightsDb: false,
                      hasInsightsAssets: false,
                      hasInsightsAppStart: false,
                      hasInsightsScreenLoad: false,
                      hasInsightsVitals: false,
                      hasInsightsCaches: true,
                      hasInsightsQueues: true,
                      hasInsightsAgentMonitoring: false,
                      hasInsightsMCP: false,
                      hasLogs: false,
                      hasTraceMetrics: false,
                      platform: 'node-express',
                      platforms: [],
                      latestRelease: null,
                      hasUserReports: false,
                      latestDeploys: null,
                    },
                  ],
                  summary: "Get list of team's projects",
                },
              },
            },
          },
          description: '',
        },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Team not found.' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ organization_id_or_slug: Type.String(), team_id_or_slug: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ cursor: Type.Optional(Type.String({ minLength: 1 })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:organization_id_or_slug/:team_id_or_slug/projects/',
    describeRoute({
      operationId: 'createTeamProject',
      description:
        'Create a new project bound to a team.\n\n        Note: If your organization has disabled member project creation, the `org:write` scope or the Team Admin role on the team is required.\n        ',
      summary: 'Create a New Project',
      tags: ['Projects'],
      security: [{ auth_token: ['project:admin', 'project:write'] }],
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    latestDeploys: Type.Optional(
                      Type.Union([
                        Type.Record(Type.String(), Type.Record(Type.String(), Type.String()), {
                          description:
                            'Latest deploy for each environment, keyed by environment name, with its release version and finish time. Omitted when collapsed',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    options: Type.Optional(
                      Type.Record(Type.String(), Type.Any(), {
                        description:
                          'Requested project options, keyed by option name. Only included when options are requested',
                      }),
                    ),
                    stats: Type.Optional(
                      Type.Union(
                        [
                          Type.Array(Type.Array(Type.Integer())),
                          Type.Record(Type.String(), Type.Integer()),
                        ],
                        {
                          description:
                            'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
                        },
                      ),
                    ),
                    transactionStats: Type.Optional(
                      Type.Array(Type.Array(Type.Integer()), {
                        description:
                          'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
                      }),
                    ),
                    sessionStats: Type.Optional(
                      Type.Object(
                        {
                          currentCrashFreeRate: Type.Union([
                            Type.Number({
                              description:
                                "Crash-free rate in the current period, as a percentage. Null when there's no session data",
                            }),
                            Type.Null(),
                          ]),
                          previousCrashFreeRate: Type.Union([
                            Type.Number({
                              description:
                                "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
                            }),
                            Type.Null(),
                          ]),
                          hasHealthData: Type.Boolean({
                            description: 'Whether the project has release health (session) data',
                          }),
                        },
                        {
                          description:
                            'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
                        },
                      ),
                    ),
                    id: Type.String({ pattern: '^[0-9]+$', description: 'ID of the project' }),
                    slug: Type.String({
                      pattern: '^[-a-zA-Z0-9_]+$',
                      description: 'Slug of the project',
                    }),
                    name: Type.String({ description: 'Name of the project' }),
                    platform: Type.Union([
                      Type.String({ description: 'Platform of the project' }),
                      Type.Null(),
                    ]),
                    dateCreated: Type.String({
                      format: 'date-time',
                      description: 'When the project was created (ISO 8601)',
                    }),
                    isBookmarked: Type.Boolean({
                      description: 'Whether the requesting user bookmarked the project',
                    }),
                    isMember: Type.Boolean({
                      description:
                        'Whether the requesting user is a member of a team with access to the project',
                    }),
                    features: Type.Array(Type.String(), {
                      description: 'Features enabled for the project',
                    }),
                    firstEvent: Type.Union([
                      Type.String({
                        format: 'date-time',
                        description: 'When the project received its first event (ISO 8601)',
                      }),
                      Type.Null(),
                    ]),
                    firstTransactionEvent: Type.Boolean({
                      description: 'Whether the project has sent transactions',
                    }),
                    access: Type.Array(Type.String(), {
                      description:
                        'Scopes the requesting user has on the project through team membership and organization role',
                    }),
                    hasAccess: Type.Boolean({
                      description: 'Whether the requesting user has access to the project',
                    }),
                    hasFeedbacks: Type.Boolean({
                      description: 'Whether the project has sent user feedback',
                    }),
                    hasFlags: Type.Boolean({
                      description: 'Whether the project has sent feature flags',
                    }),
                    hasMinifiedStackTrace: Type.Boolean({
                      description:
                        'Whether the project has sent an event with a minified stack trace',
                    }),
                    hasMonitors: Type.Boolean({
                      description: 'Whether the project has cron monitors',
                    }),
                    hasNewFeedbacks: Type.Boolean({
                      description:
                        'Whether the project has sent user feedback from the user feedback widget',
                    }),
                    hasProfiles: Type.Boolean({
                      description: 'Whether the project has sent profiles',
                    }),
                    hasReplays: Type.Boolean({
                      description: 'Whether the project has sent replays',
                    }),
                    hasSessions: Type.Boolean({
                      description: 'Whether the project has sent sessions',
                    }),
                    hasInsightsHttp: Type.Boolean({
                      description:
                        'Whether the project has sent HTTP request spans used by Insights',
                    }),
                    hasInsightsDb: Type.Boolean({
                      description: 'Whether the project has sent database spans used by Insights',
                    }),
                    hasInsightsAssets: Type.Boolean({
                      description: 'Whether the project has sent asset spans used by Insights',
                    }),
                    hasInsightsAppStart: Type.Boolean({
                      description: 'Whether the project has sent app start spans used by Insights',
                    }),
                    hasInsightsScreenLoad: Type.Boolean({
                      description:
                        'Whether the project has sent screen load spans used by Insights',
                    }),
                    hasInsightsVitals: Type.Boolean({
                      description: 'Whether the project has sent web vitals spans used by Insights',
                    }),
                    hasInsightsCaches: Type.Boolean({
                      description: 'Whether the project has sent cache spans used by Insights',
                    }),
                    hasInsightsQueues: Type.Boolean({
                      description: 'Whether the project has sent queue spans used by Insights',
                    }),
                    hasInsightsAgentMonitoring: Type.Boolean({
                      description: 'Whether the project has sent AI agent spans used by Insights',
                    }),
                    hasInsightsMCP: Type.Boolean({
                      description: 'Whether the project has sent MCP spans used by Insights',
                    }),
                    hasLogs: Type.Boolean({
                      description:
                        'Whether the project has sent logs. Always true outside sentry.io',
                    }),
                    hasTraceMetrics: Type.Boolean({
                      description:
                        'Whether the project has sent trace metrics. Always true outside sentry.io',
                    }),
                    team: Type.Union([
                      Type.Object(
                        {
                          id: Type.String({ pattern: '^[0-9]+$', description: 'ID of the team' }),
                          name: Type.String({ description: 'Name of the team' }),
                          slug: Type.String({
                            pattern: '^[-a-zA-Z0-9_]+$',
                            description: 'Slug of the team',
                          }),
                        },
                        { description: 'First team with access to the project; use teams instead' },
                      ),
                      Type.Null(),
                    ]),
                    teams: Type.Array(
                      Type.Object({
                        id: Type.String({ pattern: '^[0-9]+$', description: 'ID of the team' }),
                        name: Type.String({ description: 'Name of the team' }),
                        slug: Type.String({
                          pattern: '^[-a-zA-Z0-9_]+$',
                          description: 'Slug of the team',
                        }),
                      }),
                      { description: 'Teams with access to the project' },
                    ),
                    platforms: Type.Array(Type.String(), {
                      description: "Platforms seen in the project's events",
                    }),
                    hasUserReports: Type.Boolean({
                      description: 'Whether the project has received user reports',
                    }),
                    environments: Type.Array(Type.String(), {
                      description: "Environments seen in the project's events",
                    }),
                    latestRelease: Type.Union([
                      Type.Object(
                        { version: Type.String({ description: 'Version of the release' }) },
                        { description: 'Latest release of the project' },
                      ),
                      Type.Null(),
                    ]),
                  }),
                ),
              ),
              examples: {
                ProjectSuccessfullyCreated: {
                  value: {
                    team: { id: '2349234102', name: 'Prime Mover', slug: 'prime-mover' },
                    teams: [
                      { id: '2349234102', name: 'Prime Mover', slug: 'prime-mover' },
                      {
                        id: '47584447',
                        name: 'Powerful Abolitionist',
                        slug: 'powerful-abolitionist',
                      },
                    ],
                    id: '6758470122493650',
                    slug: 'the-spoiled-yoghurt',
                    name: 'The Spoiled Yoghurt',
                    isBookmarked: false,
                    isMember: true,
                    access: [
                      'project:read',
                      'event:read',
                      'team:read',
                      'alerts:read',
                      'org:read',
                      'event:write',
                      'project:releases',
                      'member:read',
                    ],
                    hasAccess: true,
                    dateCreated: '2023-03-29T15:25:21.344565Z',
                    environments: ['production'],
                    features: [
                      'custom-inbound-filters',
                      'discard-groups',
                      'minidump',
                      'rate-limits',
                      'servicehooks',
                      'similarity-indexing',
                      'similarity-indexing-v2',
                      'similarity-view',
                      'similarity-view-v2',
                    ],
                    firstEvent: null,
                    firstTransactionEvent: true,
                    hasSessions: false,
                    hasProfiles: false,
                    hasReplays: false,
                    hasFlags: false,
                    hasMonitors: false,
                    hasFeedbacks: false,
                    hasNewFeedbacks: false,
                    hasMinifiedStackTrace: false,
                    hasInsightsHttp: true,
                    hasInsightsDb: false,
                    hasInsightsAssets: false,
                    hasInsightsAppStart: false,
                    hasInsightsScreenLoad: false,
                    hasInsightsVitals: false,
                    hasInsightsCaches: true,
                    hasInsightsQueues: true,
                    hasInsightsAgentMonitoring: false,
                    hasInsightsMCP: false,
                    hasLogs: false,
                    hasTraceMetrics: false,
                    platform: 'node-express',
                    platforms: [],
                    latestRelease: null,
                    hasUserReports: false,
                    latestDeploys: null,
                  },
                  summary: 'Project successfully created',
                },
              },
            },
          },
          description: '',
        },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Team not found.' },
        '409': { description: 'A project with this slug already exists.' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ organization_id_or_slug: Type.String(), team_id_or_slug: Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ maxLength: 50, description: 'The name for the project.' }),
          slug: Type.Optional(
            Type.Union([
              Type.String({
                pattern: '^(?![0-9]+$)[a-z0-9_\\-]+$',
                maxLength: 100,
                description:
                  'Uniquely identifies a project and is used for the interface.\n        If not provided, it is automatically generated from the name.',
              }),
              Type.Null(),
            ]),
          ),
          platform: Type.Optional(
            Type.Union([
              Type.String({ description: 'The platform for the project.' }),
              Type.Null(),
            ]),
          ),
          default_rules: Type.Optional(
            Type.Boolean({
              description:
                '\nDefaults to true where the behavior is to alert the user on every new\nissue. Setting this to false will turn this off and the user must create\ntheir own alerts to be notified of new issues.\n        ',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
