import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type({
                  id: type('string')
                    .and(/^[0-9]+$/)
                    .describe('Team ID'),
                  slug: type('string')
                    .and(/^[-a-zA-Z0-9_]+$/)
                    .describe('Team slug, unique within the organization'),
                  name: type('string').describe('Display name of the team'),
                  dateCreated: type(
                    type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  )
                    .or('null')
                    .describe('When the team was created (ISO 8601)'),
                  isMember: type('boolean').describe(
                    'Whether the requesting user is a member of the team',
                  ),
                  teamRole: type('string | null').describe(
                    "The requesting user's role in the team",
                  ),
                  flags: type({ '[string]': 'boolean' }).describe(
                    'Team flags. idp:provisioned is true when the team is managed by an identity provider through SCIM',
                  ),
                  access: type('string[]').describe(
                    'Scopes the requesting user has on the team through their team role. Empty if the user has no access',
                  ),
                  hasAccess: type('boolean').describe(
                    'Whether the requesting user can access the team, as a member, through open membership or through an organization role with access to all teams',
                  ),
                  isPending: type('boolean').describe(
                    'Whether the requesting user has a pending request to join the team',
                  ),
                  memberCount: type('number.integer').describe('Number of members in the team'),
                  avatar: type({
                    'avatarType?': type("'letter_avatar' | 'upload' | 'gravatar'").describe(
                      'Avatar type',
                    ),
                    'avatarUuid?': type(type('string').and(/^[0-9a-f]{32}$/))
                      .or('null')
                      .describe('ID of the uploaded avatar image, or null'),
                    'avatarUrl?': type('string | null').describe(
                      'URL of the avatar image, or null if none is set',
                    ),
                  }).describe('Team avatar'),
                  'externalTeams?': type(
                    type({
                      'externalId?': type('string').describe(
                        'ID of the user or team in the provider',
                      ),
                      'userId?': type('string').describe(
                        'ID of the Sentry user. Only set for user mappings',
                      ),
                      'teamId?': type('string').describe(
                        'ID of the Sentry team. Only set for team mappings',
                      ),
                      id: type('string').describe('ID of the external actor mapping'),
                      provider: type('string').describe(
                        'Provider of the external actor, such as github or slack',
                      ),
                      externalName: type('string').describe(
                        'Name of the user or team in the provider, such as @octocat',
                      ),
                      integrationId: type('string').describe(
                        'ID of the integration the mapping belongs to',
                      ),
                    }),
                  )
                    .array()
                    .describe(
                      'Teams in external providers, such as Slack or GitHub, that are linked to this team',
                    ),
                  'organization?': type({
                    'features?': type('string[]').describe('Features enabled for the organization'),
                    'extraOptions?': type({ '[string]': type({ '[string]': 'unknown' }) }).describe(
                      'Server-wide options that the Sentry UI reads',
                    ),
                    'access?': type('string[]').describe(
                      'Scopes the requesting user has in the organization',
                    ),
                    'onboardingTasks?': type(
                      type({
                        task: type('string | null').describe(
                          'Onboarding task key, such as create_project',
                        ),
                        status: type('string').describe('Task status: complete or skipped'),
                        completionSeen: type(
                          type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        )
                          .or('null')
                          .describe("When the task's completion was marked as seen, or null"),
                        dateCompleted: type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ).describe('When the task was completed or skipped'),
                        data: type({
                          'invited_member_id?': type('number.integer').describe(
                            'ID of the member whose invite completed the invite_member task',
                          ),
                          'platform?': type('string | null').describe(
                            'Platform of the first event, for the first_event task',
                          ),
                          'plugin?': type('string').describe(
                            'Slug of the plugin enabled for the task',
                          ),
                          'providers?': type('string[]').describe(
                            'Integration providers installed for the integrations task',
                          ),
                        }).describe(
                          "Data recorded for the task. Most tasks record none, so it's often empty",
                        ),
                      }),
                    )
                      .array()
                      .describe('Onboarding tasks the organization has completed or skipped'),
                    id: type('string')
                      .and(/^[0-9]+$/)
                      .describe('Organization ID'),
                    slug: type('string')
                      .and(/^[-a-zA-Z0-9_]+$/)
                      .describe('Organization slug'),
                    status: type({
                      id: type('string').describe(
                        'Status ID: active, pending_deletion, deletion_in_progress or relocation_pending_approval',
                      ),
                      name: type('string').describe(
                        'Status label, such as active or pending deletion',
                      ),
                    }).describe('Organization status'),
                    name: type('string').describe(
                      'Organization name, or its slug when it has no name',
                    ),
                    dateCreated: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe('When the organization was created (ISO 8601)'),
                    isEarlyAdopter: type('boolean').describe(
                      'Whether the organization is an early adopter',
                    ),
                    require2FA: type('boolean').describe(
                      'Whether members must use two-factor authentication',
                    ),
                    avatar: type({
                      'avatarType?': type("'letter_avatar' | 'upload' | 'gravatar'").describe(
                        'Avatar type',
                      ),
                      'avatarUuid?': type(type('string').and(/^[0-9a-f]{32}$/))
                        .or('null')
                        .describe('ID of the uploaded avatar image, or null'),
                      'avatarUrl?': type('string | null').describe(
                        'URL of the avatar image, or null if none is set',
                      ),
                    }).describe('Organization avatar'),
                    links: type({
                      organizationUrl: type('string').describe('Base URL of the organization'),
                      regionUrl: type('string').describe(
                        "Base URL of the API for the organization's region",
                      ),
                    }).describe('Organization and region URLs'),
                    hasAuthProvider: type('boolean').describe(
                      'Whether SSO is configured for the organization',
                    ),
                    allowMemberInvite: type('boolean').describe(
                      'Whether members can invite other members',
                    ),
                    allowMemberProjectCreation: type('boolean').describe(
                      'Whether members can create projects',
                    ),
                    allowSuperuserAccess: type('boolean').describe(
                      'Whether Sentry superusers can access the organization',
                    ),
                  }).describe('Organization the team belongs to'),
                  'projects?': type(
                    type({
                      'stats?': type('number.integer[][]')
                        .or(type({ '[string]': 'number.integer' }))
                        .describe(
                          'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
                        ),
                      'transactionStats?': type('number.integer[][]').describe(
                        'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
                      ),
                      'sessionStats?': type({
                        currentCrashFreeRate: type('number | null').describe(
                          "Crash-free rate in the current period, as a percentage. Null when there's no session data",
                        ),
                        previousCrashFreeRate: type('number | null').describe(
                          "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
                        ),
                        hasHealthData: type('boolean').describe(
                          'Whether the project has release health (session) data',
                        ),
                      }).describe(
                        'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
                      ),
                      id: type('string')
                        .and(/^[0-9]+$/)
                        .describe('ID of the project'),
                      slug: type('string')
                        .and(/^[-a-zA-Z0-9_]+$/)
                        .describe('Slug of the project'),
                      name: type('string').describe('Name of the project'),
                      platform: type('string | null').describe('Platform of the project'),
                      dateCreated: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('When the project was created (ISO 8601)'),
                      isBookmarked: type('boolean').describe(
                        'Whether the requesting user bookmarked the project',
                      ),
                      isMember: type('boolean').describe(
                        'Whether the requesting user is a member of a team with access to the project',
                      ),
                      features: type('string[]').describe('Features enabled for the project'),
                      firstEvent: type(
                        type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      )
                        .or('null')
                        .describe('When the project received its first event (ISO 8601)'),
                      firstTransactionEvent: type('boolean').describe(
                        'Whether the project has sent transactions',
                      ),
                      access: type('string[]').describe(
                        'Scopes the requesting user has on the project through team membership and organization role',
                      ),
                      hasAccess: type('boolean').describe(
                        'Whether the requesting user has access to the project',
                      ),
                      hasFeedbacks: type('boolean').describe(
                        'Whether the project has sent user feedback',
                      ),
                      hasFlags: type('boolean').describe(
                        'Whether the project has sent feature flags',
                      ),
                      hasMinifiedStackTrace: type('boolean').describe(
                        'Whether the project has sent an event with a minified stack trace',
                      ),
                      hasMonitors: type('boolean').describe(
                        'Whether the project has cron monitors',
                      ),
                      hasNewFeedbacks: type('boolean').describe(
                        'Whether the project has sent user feedback from the user feedback widget',
                      ),
                      hasProfiles: type('boolean').describe(
                        'Whether the project has sent profiles',
                      ),
                      hasReplays: type('boolean').describe('Whether the project has sent replays'),
                      hasSessions: type('boolean').describe(
                        'Whether the project has sent sessions',
                      ),
                      hasInsightsHttp: type('boolean').describe(
                        'Whether the project has sent HTTP request spans used by Insights',
                      ),
                      hasInsightsDb: type('boolean').describe(
                        'Whether the project has sent database spans used by Insights',
                      ),
                      hasInsightsAssets: type('boolean').describe(
                        'Whether the project has sent asset spans used by Insights',
                      ),
                      hasInsightsAppStart: type('boolean').describe(
                        'Whether the project has sent app start spans used by Insights',
                      ),
                      hasInsightsScreenLoad: type('boolean').describe(
                        'Whether the project has sent screen load spans used by Insights',
                      ),
                      hasInsightsVitals: type('boolean').describe(
                        'Whether the project has sent web vitals spans used by Insights',
                      ),
                      hasInsightsCaches: type('boolean').describe(
                        'Whether the project has sent cache spans used by Insights',
                      ),
                      hasInsightsQueues: type('boolean').describe(
                        'Whether the project has sent queue spans used by Insights',
                      ),
                      hasInsightsAgentMonitoring: type('boolean').describe(
                        'Whether the project has sent AI agent spans used by Insights',
                      ),
                      hasInsightsMCP: type('boolean').describe(
                        'Whether the project has sent MCP spans used by Insights',
                      ),
                      hasLogs: type('boolean').describe(
                        'Whether the project has sent logs. Always true outside sentry.io',
                      ),
                      hasTraceMetrics: type('boolean').describe(
                        'Whether the project has sent trace metrics. Always true outside sentry.io',
                      ),
                      isInternal: type('boolean').describe(
                        "Whether this is the Sentry install's own internal project",
                      ),
                      isPublic: type('boolean').describe('Whether the project is public'),
                      avatar: type({
                        'avatarType?': type("'letter_avatar' | 'upload' | 'gravatar'").describe(
                          'Avatar type',
                        ),
                        'avatarUuid?': type(type('string').and(/^[0-9a-f]{32}$/))
                          .or('null')
                          .describe('ID of the uploaded avatar image, or null'),
                        'avatarUrl?': type('string | null').describe(
                          'URL of the avatar image, or null if none is set',
                        ),
                      }).describe('Avatar of the project. Always a letter avatar'),
                      color: type('string').describe(
                        'Hex color code for the project, derived from its slug unless set explicitly',
                      ),
                      status: type('string').describe(
                        'Status of the project: active, deleted, or unknown',
                      ),
                    }),
                  )
                    .array()
                    .describe('Projects the team has access to'),
                }),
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
    validator('param', type({ organization_id_or_slug: 'string', team_id_or_slug: 'string' })),
    validator('query', type({ 'expand?': 'string', 'collapse?': 'string' })),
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
                type({
                  id: type('string')
                    .and(/^[0-9]+$/)
                    .describe('Team ID'),
                  slug: type('string')
                    .and(/^[-a-zA-Z0-9_]+$/)
                    .describe('Team slug, unique within the organization'),
                  name: type('string').describe('Display name of the team'),
                  dateCreated: type(
                    type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  )
                    .or('null')
                    .describe('When the team was created (ISO 8601)'),
                  isMember: type('boolean').describe(
                    'Whether the requesting user is a member of the team',
                  ),
                  teamRole: type('string | null').describe(
                    "The requesting user's role in the team",
                  ),
                  flags: type({ '[string]': 'boolean' }).describe(
                    'Team flags. idp:provisioned is true when the team is managed by an identity provider through SCIM',
                  ),
                  access: type('string[]').describe(
                    'Scopes the requesting user has on the team through their team role. Empty if the user has no access',
                  ),
                  hasAccess: type('boolean').describe(
                    'Whether the requesting user can access the team, as a member, through open membership or through an organization role with access to all teams',
                  ),
                  isPending: type('boolean').describe(
                    'Whether the requesting user has a pending request to join the team',
                  ),
                  memberCount: type('number.integer').describe('Number of members in the team'),
                  avatar: type({
                    'avatarType?': type("'letter_avatar' | 'upload' | 'gravatar'").describe(
                      'Avatar type',
                    ),
                    'avatarUuid?': type(type('string').and(/^[0-9a-f]{32}$/))
                      .or('null')
                      .describe('ID of the uploaded avatar image, or null'),
                    'avatarUrl?': type('string | null').describe(
                      'URL of the avatar image, or null if none is set',
                    ),
                  }).describe('Team avatar'),
                  'externalTeams?': type(
                    type({
                      'externalId?': type('string').describe(
                        'ID of the user or team in the provider',
                      ),
                      'userId?': type('string').describe(
                        'ID of the Sentry user. Only set for user mappings',
                      ),
                      'teamId?': type('string').describe(
                        'ID of the Sentry team. Only set for team mappings',
                      ),
                      id: type('string').describe('ID of the external actor mapping'),
                      provider: type('string').describe(
                        'Provider of the external actor, such as github or slack',
                      ),
                      externalName: type('string').describe(
                        'Name of the user or team in the provider, such as @octocat',
                      ),
                      integrationId: type('string').describe(
                        'ID of the integration the mapping belongs to',
                      ),
                    }),
                  )
                    .array()
                    .describe(
                      'Teams in external providers, such as Slack or GitHub, that are linked to this team',
                    ),
                  'organization?': type({
                    'features?': type('string[]').describe('Features enabled for the organization'),
                    'extraOptions?': type({ '[string]': type({ '[string]': 'unknown' }) }).describe(
                      'Server-wide options that the Sentry UI reads',
                    ),
                    'access?': type('string[]').describe(
                      'Scopes the requesting user has in the organization',
                    ),
                    'onboardingTasks?': type(
                      type({
                        task: type('string | null').describe(
                          'Onboarding task key, such as create_project',
                        ),
                        status: type('string').describe('Task status: complete or skipped'),
                        completionSeen: type(
                          type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        )
                          .or('null')
                          .describe("When the task's completion was marked as seen, or null"),
                        dateCompleted: type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ).describe('When the task was completed or skipped'),
                        data: type({
                          'invited_member_id?': type('number.integer').describe(
                            'ID of the member whose invite completed the invite_member task',
                          ),
                          'platform?': type('string | null').describe(
                            'Platform of the first event, for the first_event task',
                          ),
                          'plugin?': type('string').describe(
                            'Slug of the plugin enabled for the task',
                          ),
                          'providers?': type('string[]').describe(
                            'Integration providers installed for the integrations task',
                          ),
                        }).describe(
                          "Data recorded for the task. Most tasks record none, so it's often empty",
                        ),
                      }),
                    )
                      .array()
                      .describe('Onboarding tasks the organization has completed or skipped'),
                    id: type('string')
                      .and(/^[0-9]+$/)
                      .describe('Organization ID'),
                    slug: type('string')
                      .and(/^[-a-zA-Z0-9_]+$/)
                      .describe('Organization slug'),
                    status: type({
                      id: type('string').describe(
                        'Status ID: active, pending_deletion, deletion_in_progress or relocation_pending_approval',
                      ),
                      name: type('string').describe(
                        'Status label, such as active or pending deletion',
                      ),
                    }).describe('Organization status'),
                    name: type('string').describe(
                      'Organization name, or its slug when it has no name',
                    ),
                    dateCreated: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe('When the organization was created (ISO 8601)'),
                    isEarlyAdopter: type('boolean').describe(
                      'Whether the organization is an early adopter',
                    ),
                    require2FA: type('boolean').describe(
                      'Whether members must use two-factor authentication',
                    ),
                    avatar: type({
                      'avatarType?': type("'letter_avatar' | 'upload' | 'gravatar'").describe(
                        'Avatar type',
                      ),
                      'avatarUuid?': type(type('string').and(/^[0-9a-f]{32}$/))
                        .or('null')
                        .describe('ID of the uploaded avatar image, or null'),
                      'avatarUrl?': type('string | null').describe(
                        'URL of the avatar image, or null if none is set',
                      ),
                    }).describe('Organization avatar'),
                    links: type({
                      organizationUrl: type('string').describe('Base URL of the organization'),
                      regionUrl: type('string').describe(
                        "Base URL of the API for the organization's region",
                      ),
                    }).describe('Organization and region URLs'),
                    hasAuthProvider: type('boolean').describe(
                      'Whether SSO is configured for the organization',
                    ),
                    allowMemberInvite: type('boolean').describe(
                      'Whether members can invite other members',
                    ),
                    allowMemberProjectCreation: type('boolean').describe(
                      'Whether members can create projects',
                    ),
                    allowSuperuserAccess: type('boolean').describe(
                      'Whether Sentry superusers can access the organization',
                    ),
                  }).describe('Organization the team belongs to'),
                  'projects?': type(
                    type({
                      'stats?': type('number.integer[][]')
                        .or(type({ '[string]': 'number.integer' }))
                        .describe(
                          'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
                        ),
                      'transactionStats?': type('number.integer[][]').describe(
                        'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
                      ),
                      'sessionStats?': type({
                        currentCrashFreeRate: type('number | null').describe(
                          "Crash-free rate in the current period, as a percentage. Null when there's no session data",
                        ),
                        previousCrashFreeRate: type('number | null').describe(
                          "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
                        ),
                        hasHealthData: type('boolean').describe(
                          'Whether the project has release health (session) data',
                        ),
                      }).describe(
                        'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
                      ),
                      id: type('string')
                        .and(/^[0-9]+$/)
                        .describe('ID of the project'),
                      slug: type('string')
                        .and(/^[-a-zA-Z0-9_]+$/)
                        .describe('Slug of the project'),
                      name: type('string').describe('Name of the project'),
                      platform: type('string | null').describe('Platform of the project'),
                      dateCreated: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('When the project was created (ISO 8601)'),
                      isBookmarked: type('boolean').describe(
                        'Whether the requesting user bookmarked the project',
                      ),
                      isMember: type('boolean').describe(
                        'Whether the requesting user is a member of a team with access to the project',
                      ),
                      features: type('string[]').describe('Features enabled for the project'),
                      firstEvent: type(
                        type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      )
                        .or('null')
                        .describe('When the project received its first event (ISO 8601)'),
                      firstTransactionEvent: type('boolean').describe(
                        'Whether the project has sent transactions',
                      ),
                      access: type('string[]').describe(
                        'Scopes the requesting user has on the project through team membership and organization role',
                      ),
                      hasAccess: type('boolean').describe(
                        'Whether the requesting user has access to the project',
                      ),
                      hasFeedbacks: type('boolean').describe(
                        'Whether the project has sent user feedback',
                      ),
                      hasFlags: type('boolean').describe(
                        'Whether the project has sent feature flags',
                      ),
                      hasMinifiedStackTrace: type('boolean').describe(
                        'Whether the project has sent an event with a minified stack trace',
                      ),
                      hasMonitors: type('boolean').describe(
                        'Whether the project has cron monitors',
                      ),
                      hasNewFeedbacks: type('boolean').describe(
                        'Whether the project has sent user feedback from the user feedback widget',
                      ),
                      hasProfiles: type('boolean').describe(
                        'Whether the project has sent profiles',
                      ),
                      hasReplays: type('boolean').describe('Whether the project has sent replays'),
                      hasSessions: type('boolean').describe(
                        'Whether the project has sent sessions',
                      ),
                      hasInsightsHttp: type('boolean').describe(
                        'Whether the project has sent HTTP request spans used by Insights',
                      ),
                      hasInsightsDb: type('boolean').describe(
                        'Whether the project has sent database spans used by Insights',
                      ),
                      hasInsightsAssets: type('boolean').describe(
                        'Whether the project has sent asset spans used by Insights',
                      ),
                      hasInsightsAppStart: type('boolean').describe(
                        'Whether the project has sent app start spans used by Insights',
                      ),
                      hasInsightsScreenLoad: type('boolean').describe(
                        'Whether the project has sent screen load spans used by Insights',
                      ),
                      hasInsightsVitals: type('boolean').describe(
                        'Whether the project has sent web vitals spans used by Insights',
                      ),
                      hasInsightsCaches: type('boolean').describe(
                        'Whether the project has sent cache spans used by Insights',
                      ),
                      hasInsightsQueues: type('boolean').describe(
                        'Whether the project has sent queue spans used by Insights',
                      ),
                      hasInsightsAgentMonitoring: type('boolean').describe(
                        'Whether the project has sent AI agent spans used by Insights',
                      ),
                      hasInsightsMCP: type('boolean').describe(
                        'Whether the project has sent MCP spans used by Insights',
                      ),
                      hasLogs: type('boolean').describe(
                        'Whether the project has sent logs. Always true outside sentry.io',
                      ),
                      hasTraceMetrics: type('boolean').describe(
                        'Whether the project has sent trace metrics. Always true outside sentry.io',
                      ),
                      isInternal: type('boolean').describe(
                        "Whether this is the Sentry install's own internal project",
                      ),
                      isPublic: type('boolean').describe('Whether the project is public'),
                      avatar: type({
                        'avatarType?': type("'letter_avatar' | 'upload' | 'gravatar'").describe(
                          'Avatar type',
                        ),
                        'avatarUuid?': type(type('string').and(/^[0-9a-f]{32}$/))
                          .or('null')
                          .describe('ID of the uploaded avatar image, or null'),
                        'avatarUrl?': type('string | null').describe(
                          'URL of the avatar image, or null if none is set',
                        ),
                      }).describe('Avatar of the project. Always a letter avatar'),
                      color: type('string').describe(
                        'Hex color code for the project, derived from its slug unless set explicitly',
                      ),
                      status: type('string').describe(
                        'Status of the project: active, deleted, or unknown',
                      ),
                    }),
                  )
                    .array()
                    .describe('Projects the team has access to'),
                }),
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
    validator('param', type({ organization_id_or_slug: 'string', team_id_or_slug: 'string' })),
    validator(
      'json',
      type({
        slug: type('string')
          .and(/^(?![0-9]+$)[a-z0-9_\-]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Uniquely identifies a team. This is must be available.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name of the team.'),
      }).describe(
        'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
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
    validator('param', type({ organization_id_or_slug: 'string', team_id_or_slug: 'string' })),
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
                type({
                  'externalId?': type('string').describe('ID of the user or team in the provider'),
                  'userId?': type('string').describe(
                    'ID of the Sentry user. Only set for user mappings',
                  ),
                  'teamId?': type('string').describe(
                    'ID of the Sentry team. Only set for team mappings',
                  ),
                  id: type('string').describe('ID of the external actor mapping'),
                  provider: type('string').describe(
                    'Provider of the external actor, such as github or slack',
                  ),
                  externalName: type('string').describe(
                    'Name of the user or team in the provider, such as @octocat',
                  ),
                  integrationId: type('string').describe(
                    'ID of the integration the mapping belongs to',
                  ),
                }),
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
                type({
                  'externalId?': type('string').describe('ID of the user or team in the provider'),
                  'userId?': type('string').describe(
                    'ID of the Sentry user. Only set for user mappings',
                  ),
                  'teamId?': type('string').describe(
                    'ID of the Sentry team. Only set for team mappings',
                  ),
                  id: type('string').describe('ID of the external actor mapping'),
                  provider: type('string').describe(
                    'Provider of the external actor, such as github or slack',
                  ),
                  externalName: type('string').describe(
                    'Name of the user or team in the provider, such as @octocat',
                  ),
                  integrationId: type('string').describe(
                    'ID of the integration the mapping belongs to',
                  ),
                }),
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
    validator('param', type({ organization_id_or_slug: 'string', team_id_or_slug: 'string' })),
    validator(
      'json',
      type({
        team_id: type('number.integer').describe(
          'ID of the Sentry team to link to the external team.',
        ),
        external_name: type('string').describe('The associated name for the provider.'),
        provider: type(
          "'github' | 'github_enterprise' | 'jira_server' | 'slack' | 'slack_staging' | 'perforce' | 'gitlab' | 'cursor_origin' | 'msteams' | 'custom_scm'",
        ).describe(
          'The provider of the external actor.\n\n* `github`\n* `github_enterprise`\n* `jira_server`\n* `slack`\n* `slack_staging`\n* `perforce`\n* `gitlab`\n* `cursor_origin`\n* `msteams`\n* `custom_scm`',
        ),
        integration_id: type('number.integer').describe('The Integration ID.'),
        'external_id?': type('string | null').describe('The associated user ID for provider.'),
      }).describe(
        'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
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
                type({
                  'externalId?': type('string').describe('ID of the user or team in the provider'),
                  'userId?': type('string').describe(
                    'ID of the Sentry user. Only set for user mappings',
                  ),
                  'teamId?': type('string').describe(
                    'ID of the Sentry team. Only set for team mappings',
                  ),
                  id: type('string').describe('ID of the external actor mapping'),
                  provider: type('string').describe(
                    'Provider of the external actor, such as github or slack',
                  ),
                  externalName: type('string').describe(
                    'Name of the user or team in the provider, such as @octocat',
                  ),
                  integrationId: type('string').describe(
                    'ID of the integration the mapping belongs to',
                  ),
                }),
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
      type({
        organization_id_or_slug: 'string',
        team_id_or_slug: 'string',
        external_team_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'json',
      type({
        team_id: type('number.integer').describe(
          'ID of the Sentry team to link to the external team.',
        ),
        external_name: type('string').describe('The associated name for the provider.'),
        provider: type(
          "'github' | 'github_enterprise' | 'jira_server' | 'slack' | 'slack_staging' | 'perforce' | 'gitlab' | 'cursor_origin' | 'msteams' | 'custom_scm'",
        ).describe(
          'The provider of the external actor.\n\n* `github`\n* `github_enterprise`\n* `jira_server`\n* `slack`\n* `slack_staging`\n* `perforce`\n* `gitlab`\n* `cursor_origin`\n* `msteams`\n* `custom_scm`',
        ),
        integration_id: type('number.integer').describe('The Integration ID.'),
        'external_id?': type('string | null').describe('The associated user ID for provider.'),
      }).describe(
        'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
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
      type({
        organization_id_or_slug: 'string',
        team_id_or_slug: 'string',
        external_team_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
                type(
                  type({
                    'externalUsers?': type(
                      type({
                        'externalId?': type('string').describe(
                          'ID of the user or team in the provider',
                        ),
                        'userId?': type('string').describe(
                          'ID of the Sentry user. Only set for user mappings',
                        ),
                        'teamId?': type('string').describe(
                          'ID of the Sentry team. Only set for team mappings',
                        ),
                        id: type('string').describe('ID of the external actor mapping'),
                        provider: type('string').describe(
                          'Provider of the external actor, such as github or slack',
                        ),
                        externalName: type('string').describe(
                          'Name of the user or team in the provider, such as @octocat',
                        ),
                        integrationId: type('string').describe(
                          'ID of the integration the mapping belongs to',
                        ),
                      }),
                    )
                      .array()
                      .describe(
                        "Users in external providers, such as Slack or GitHub, linked to the member's user. Included only when requested",
                      ),
                    'role?': type('string').describe('Deprecated. Use orgRole'),
                    'roleName?': type('string').describe(
                      "Deprecated. Name of the member's organization role",
                    ),
                    id: type('string').describe('Organization member ID'),
                    email: type('string').describe(
                      "Email address of the member's user, or the invited email address if they have no account yet",
                    ),
                    name: type('string').describe(
                      "Display name of the member's user, or their email address if they have no account yet",
                    ),
                    user: type({
                      'identities?': type(
                        type({
                          id: type('string').describe('SSO identity ID'),
                          name: type('string').describe("User's identifier at the auth provider"),
                          organization: type({
                            slug: type('string').describe('Organization slug'),
                            name: type('string').describe('Organization name'),
                          }).describe('Organization the auth provider belongs to'),
                          provider: type({
                            id: type('string').describe(
                              'Auth provider key, such as google or saml2',
                            ),
                            name: type('string').describe('Display name of the auth provider'),
                          }).describe('Auth provider of the identity'),
                          dateVerified: type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ).describe(
                            'When the identity was last verified by signing in through the auth provider',
                          ),
                          dateSynced: type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ).describe('When the identity was last synced from the auth provider'),
                        }),
                      )
                        .array()
                        .describe(
                          'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                        ),
                      'avatar?': type({
                        'avatarType?': type("'letter_avatar' | 'upload' | 'gravatar'").describe(
                          'Avatar type',
                        ),
                        'avatarUuid?': type(type('string').and(/^[0-9a-f]{32}$/))
                          .or('null')
                          .describe('ID of the uploaded avatar image, or null'),
                        'avatarUrl?': type('string | null').describe(
                          'URL of the avatar image, or null if none is set',
                        ),
                      }).describe('User avatar'),
                      'authenticators?': type(
                        type({
                          id: type('string').describe('Authenticator ID'),
                          type: type('string').describe(
                            'Authenticator type, such as totp, sms, u2f or recovery',
                          ),
                          name: type('string').describe('Display name of the authenticator type'),
                          dateCreated: type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ).describe('When the authenticator was added'),
                          dateUsed: type(
                            type(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          )
                            .or('null')
                            .describe('When the authenticator was last used, or null'),
                        }),
                      )
                        .array()
                        .describe(
                          'Two-factor authenticators of the user, without backup methods such as recovery codes',
                        ),
                      'canReset2fa?': type('boolean').describe(
                        "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                      ),
                      id: type('string')
                        .and(/^[0-9]+$/)
                        .describe('User ID'),
                      name: type('string').describe(
                        "Display name: the user's name, or their email or username if no name is set",
                      ),
                      username: type('string').describe('Username'),
                      email: type('string').describe('Primary email address'),
                      avatarUrl: type('string').describe(
                        'Gravatar URL for the primary email address',
                      ),
                      isActive: type('boolean').describe('Whether the account is active'),
                      isSuspended: type('boolean').describe(
                        "Whether the account is suspended. Suspended users can't sign in",
                      ),
                      hasPasswordAuth: type('boolean').describe(
                        'Whether the user has a password set',
                      ),
                      isManaged: type('boolean').describe(
                        'Whether the account is managed, which stops the user from changing their username, password and similar details',
                      ),
                      dateJoined: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('When the account was created'),
                      lastLogin: type(
                        type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      )
                        .or('null')
                        .describe('When the user last signed in, or null'),
                      has2fa: type('boolean').describe(
                        'Whether the user has two-factor authentication enabled',
                      ),
                      lastActive: type(
                        type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      )
                        .or('null')
                        .describe('When the user was last active, or null'),
                      isSuperuser: type('boolean').describe('Whether the user is a superuser'),
                      isStaff: type('boolean').describe('Whether the user has staff status'),
                      experiments: type({ '[string]': 'string' }).describe(
                        'Deprecated. Always an empty object',
                      ),
                      emails: type(
                        type({
                          id: type('string').describe('Email ID'),
                          email: type('string').describe('Email address'),
                          is_verified: type('boolean').describe(
                            'Whether the email address is verified',
                          ),
                        }),
                      )
                        .array()
                        .describe(
                          'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                        ),
                    }).describe("The member's user"),
                    orgRole: type('string').describe("ID of the member's organization role"),
                    pending: type('boolean').describe(
                      "Whether the member has no user account linked yet, as with an invite that hasn't been accepted",
                    ),
                    expired: type('boolean').describe("Whether the member's invite has expired"),
                    flags: type({
                      'idp:provisioned': type('boolean').describe(
                        "Whether the member is provisioned and managed through the organization's identity provider (SCIM)",
                      ),
                      'idp:role-restricted': type('boolean').describe(
                        "Whether the member's organization role is set by the identity provider through SCIM",
                      ),
                      'sso:linked': type('boolean').describe(
                        "Whether the member has linked their account to the organization's SSO provider",
                      ),
                      'sso:invalid': type('boolean').describe(
                        "Whether the member's SSO link is invalid",
                      ),
                      'member-limit:restricted': type('boolean').describe(
                        "Whether the member is restricted by the plan's member limit",
                      ),
                      'partnership:restricted': type('boolean').describe(
                        "Whether the member is managed by an active partnership and can't be changed until it ends",
                      ),
                    }).describe('Member flags'),
                    dateCreated: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe('When the member was added or invited'),
                    inviteStatus: type(
                      "'approved' | 'requested_to_be_invited' | 'requested_to_join' | null",
                    ).describe('Invite status'),
                    inviterName: type('string | null').describe(
                      'Name of the user who invited the member, or null',
                    ),
                    teamRole: type('string | null').describe(
                      "ID of the member's team role, or null if the member has the minimum team role from their organization role",
                    ),
                    teamSlug: type('string').describe('Slug of the team'),
                  }),
                ).array(),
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
    validator('param', type({ organization_id_or_slug: 'string', team_id_or_slug: 'string' })),
    validator(
      'query',
      type({
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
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
                type(
                  type({
                    'latestDeploys?': type(type({ '[string]': type({ '[string]': 'string' }) }))
                      .or('null')
                      .describe(
                        'Latest deploy for each environment, keyed by environment name, with its release version and finish time. Omitted when collapsed',
                      ),
                    'options?': type({ '[string]': 'unknown' }).describe(
                      'Requested project options, keyed by option name. Only included when options are requested',
                    ),
                    'stats?': type('number.integer[][]')
                      .or(type({ '[string]': 'number.integer' }))
                      .describe(
                        'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
                      ),
                    'transactionStats?': type('number.integer[][]').describe(
                      'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
                    ),
                    'sessionStats?': type({
                      currentCrashFreeRate: type('number | null').describe(
                        "Crash-free rate in the current period, as a percentage. Null when there's no session data",
                      ),
                      previousCrashFreeRate: type('number | null').describe(
                        "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
                      ),
                      hasHealthData: type('boolean').describe(
                        'Whether the project has release health (session) data',
                      ),
                    }).describe(
                      'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
                    ),
                    id: type('string')
                      .and(/^[0-9]+$/)
                      .describe('ID of the project'),
                    slug: type('string')
                      .and(/^[-a-zA-Z0-9_]+$/)
                      .describe('Slug of the project'),
                    name: type('string').describe('Name of the project'),
                    platform: type('string | null').describe('Platform of the project'),
                    dateCreated: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe('When the project was created (ISO 8601)'),
                    isBookmarked: type('boolean').describe(
                      'Whether the requesting user bookmarked the project',
                    ),
                    isMember: type('boolean').describe(
                      'Whether the requesting user is a member of a team with access to the project',
                    ),
                    features: type('string[]').describe('Features enabled for the project'),
                    firstEvent: type(
                      type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    )
                      .or('null')
                      .describe('When the project received its first event (ISO 8601)'),
                    firstTransactionEvent: type('boolean').describe(
                      'Whether the project has sent transactions',
                    ),
                    access: type('string[]').describe(
                      'Scopes the requesting user has on the project through team membership and organization role',
                    ),
                    hasAccess: type('boolean').describe(
                      'Whether the requesting user has access to the project',
                    ),
                    hasFeedbacks: type('boolean').describe(
                      'Whether the project has sent user feedback',
                    ),
                    hasFlags: type('boolean').describe(
                      'Whether the project has sent feature flags',
                    ),
                    hasMinifiedStackTrace: type('boolean').describe(
                      'Whether the project has sent an event with a minified stack trace',
                    ),
                    hasMonitors: type('boolean').describe('Whether the project has cron monitors'),
                    hasNewFeedbacks: type('boolean').describe(
                      'Whether the project has sent user feedback from the user feedback widget',
                    ),
                    hasProfiles: type('boolean').describe('Whether the project has sent profiles'),
                    hasReplays: type('boolean').describe('Whether the project has sent replays'),
                    hasSessions: type('boolean').describe('Whether the project has sent sessions'),
                    hasInsightsHttp: type('boolean').describe(
                      'Whether the project has sent HTTP request spans used by Insights',
                    ),
                    hasInsightsDb: type('boolean').describe(
                      'Whether the project has sent database spans used by Insights',
                    ),
                    hasInsightsAssets: type('boolean').describe(
                      'Whether the project has sent asset spans used by Insights',
                    ),
                    hasInsightsAppStart: type('boolean').describe(
                      'Whether the project has sent app start spans used by Insights',
                    ),
                    hasInsightsScreenLoad: type('boolean').describe(
                      'Whether the project has sent screen load spans used by Insights',
                    ),
                    hasInsightsVitals: type('boolean').describe(
                      'Whether the project has sent web vitals spans used by Insights',
                    ),
                    hasInsightsCaches: type('boolean').describe(
                      'Whether the project has sent cache spans used by Insights',
                    ),
                    hasInsightsQueues: type('boolean').describe(
                      'Whether the project has sent queue spans used by Insights',
                    ),
                    hasInsightsAgentMonitoring: type('boolean').describe(
                      'Whether the project has sent AI agent spans used by Insights',
                    ),
                    hasInsightsMCP: type('boolean').describe(
                      'Whether the project has sent MCP spans used by Insights',
                    ),
                    hasLogs: type('boolean').describe(
                      'Whether the project has sent logs. Always true outside sentry.io',
                    ),
                    hasTraceMetrics: type('boolean').describe(
                      'Whether the project has sent trace metrics. Always true outside sentry.io',
                    ),
                    team: type(
                      type({
                        id: type('string')
                          .and(/^[0-9]+$/)
                          .describe('ID of the team'),
                        name: type('string').describe('Name of the team'),
                        slug: type('string')
                          .and(/^[-a-zA-Z0-9_]+$/)
                          .describe('Slug of the team'),
                      }),
                    )
                      .or('null')
                      .describe('First team with access to the project; use teams instead'),
                    teams: type(
                      type({
                        id: type('string')
                          .and(/^[0-9]+$/)
                          .describe('ID of the team'),
                        name: type('string').describe('Name of the team'),
                        slug: type('string')
                          .and(/^[-a-zA-Z0-9_]+$/)
                          .describe('Slug of the team'),
                      }),
                    )
                      .array()
                      .describe('Teams with access to the project'),
                    platforms: type('string[]').describe("Platforms seen in the project's events"),
                    hasUserReports: type('boolean').describe(
                      'Whether the project has received user reports',
                    ),
                    environments: type('string[]').describe(
                      "Environments seen in the project's events",
                    ),
                    latestRelease: type(
                      type({ version: type('string').describe('Version of the release') }),
                    )
                      .or('null')
                      .describe('Latest release of the project'),
                  }),
                ).array(),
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
    validator('param', type({ organization_id_or_slug: 'string', team_id_or_slug: 'string' })),
    validator(
      'query',
      type({
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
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
                type({
                  'latestDeploys?': type(type({ '[string]': type({ '[string]': 'string' }) }))
                    .or('null')
                    .describe(
                      'Latest deploy for each environment, keyed by environment name, with its release version and finish time. Omitted when collapsed',
                    ),
                  'options?': type({ '[string]': 'unknown' }).describe(
                    'Requested project options, keyed by option name. Only included when options are requested',
                  ),
                  'stats?': type('number.integer[][]')
                    .or(type({ '[string]': 'number.integer' }))
                    .describe(
                      'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
                    ),
                  'transactionStats?': type('number.integer[][]').describe(
                    'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
                  ),
                  'sessionStats?': type({
                    currentCrashFreeRate: type('number | null').describe(
                      "Crash-free rate in the current period, as a percentage. Null when there's no session data",
                    ),
                    previousCrashFreeRate: type('number | null').describe(
                      "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
                    ),
                    hasHealthData: type('boolean').describe(
                      'Whether the project has release health (session) data',
                    ),
                  }).describe(
                    'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
                  ),
                  id: type('string')
                    .and(/^[0-9]+$/)
                    .describe('ID of the project'),
                  slug: type('string')
                    .and(/^[-a-zA-Z0-9_]+$/)
                    .describe('Slug of the project'),
                  name: type('string').describe('Name of the project'),
                  platform: type('string | null').describe('Platform of the project'),
                  dateCreated: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('When the project was created (ISO 8601)'),
                  isBookmarked: type('boolean').describe(
                    'Whether the requesting user bookmarked the project',
                  ),
                  isMember: type('boolean').describe(
                    'Whether the requesting user is a member of a team with access to the project',
                  ),
                  features: type('string[]').describe('Features enabled for the project'),
                  firstEvent: type(
                    type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  )
                    .or('null')
                    .describe('When the project received its first event (ISO 8601)'),
                  firstTransactionEvent: type('boolean').describe(
                    'Whether the project has sent transactions',
                  ),
                  access: type('string[]').describe(
                    'Scopes the requesting user has on the project through team membership and organization role',
                  ),
                  hasAccess: type('boolean').describe(
                    'Whether the requesting user has access to the project',
                  ),
                  hasFeedbacks: type('boolean').describe(
                    'Whether the project has sent user feedback',
                  ),
                  hasFlags: type('boolean').describe('Whether the project has sent feature flags'),
                  hasMinifiedStackTrace: type('boolean').describe(
                    'Whether the project has sent an event with a minified stack trace',
                  ),
                  hasMonitors: type('boolean').describe('Whether the project has cron monitors'),
                  hasNewFeedbacks: type('boolean').describe(
                    'Whether the project has sent user feedback from the user feedback widget',
                  ),
                  hasProfiles: type('boolean').describe('Whether the project has sent profiles'),
                  hasReplays: type('boolean').describe('Whether the project has sent replays'),
                  hasSessions: type('boolean').describe('Whether the project has sent sessions'),
                  hasInsightsHttp: type('boolean').describe(
                    'Whether the project has sent HTTP request spans used by Insights',
                  ),
                  hasInsightsDb: type('boolean').describe(
                    'Whether the project has sent database spans used by Insights',
                  ),
                  hasInsightsAssets: type('boolean').describe(
                    'Whether the project has sent asset spans used by Insights',
                  ),
                  hasInsightsAppStart: type('boolean').describe(
                    'Whether the project has sent app start spans used by Insights',
                  ),
                  hasInsightsScreenLoad: type('boolean').describe(
                    'Whether the project has sent screen load spans used by Insights',
                  ),
                  hasInsightsVitals: type('boolean').describe(
                    'Whether the project has sent web vitals spans used by Insights',
                  ),
                  hasInsightsCaches: type('boolean').describe(
                    'Whether the project has sent cache spans used by Insights',
                  ),
                  hasInsightsQueues: type('boolean').describe(
                    'Whether the project has sent queue spans used by Insights',
                  ),
                  hasInsightsAgentMonitoring: type('boolean').describe(
                    'Whether the project has sent AI agent spans used by Insights',
                  ),
                  hasInsightsMCP: type('boolean').describe(
                    'Whether the project has sent MCP spans used by Insights',
                  ),
                  hasLogs: type('boolean').describe(
                    'Whether the project has sent logs. Always true outside sentry.io',
                  ),
                  hasTraceMetrics: type('boolean').describe(
                    'Whether the project has sent trace metrics. Always true outside sentry.io',
                  ),
                  team: type(
                    type({
                      id: type('string')
                        .and(/^[0-9]+$/)
                        .describe('ID of the team'),
                      name: type('string').describe('Name of the team'),
                      slug: type('string')
                        .and(/^[-a-zA-Z0-9_]+$/)
                        .describe('Slug of the team'),
                    }),
                  )
                    .or('null')
                    .describe('First team with access to the project; use teams instead'),
                  teams: type(
                    type({
                      id: type('string')
                        .and(/^[0-9]+$/)
                        .describe('ID of the team'),
                      name: type('string').describe('Name of the team'),
                      slug: type('string')
                        .and(/^[-a-zA-Z0-9_]+$/)
                        .describe('Slug of the team'),
                    }),
                  )
                    .array()
                    .describe('Teams with access to the project'),
                  platforms: type('string[]').describe("Platforms seen in the project's events"),
                  hasUserReports: type('boolean').describe(
                    'Whether the project has received user reports',
                  ),
                  environments: type('string[]').describe(
                    "Environments seen in the project's events",
                  ),
                  latestRelease: type(
                    type({ version: type('string').describe('Version of the release') }),
                  )
                    .or('null')
                    .describe('Latest release of the project'),
                }),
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
    validator('param', type({ organization_id_or_slug: 'string', team_id_or_slug: 'string' })),
    validator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The name for the project.'),
        'slug?': type(
          type('string')
            .and(/^(?![0-9]+$)[a-z0-9_\-]+$/)
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        )
          .or('null')
          .describe(
            'Uniquely identifies a project and is used for the interface.\n        If not provided, it is automatically generated from the name.',
          ),
        'platform?': type('string | null').describe('The platform for the project.'),
        'default_rules?': type('boolean').describe(
          '\nDefaults to true where the behavior is to alert the user on every new\nissue. Setting this to false will turn this off and the user must create\ntheir own alerts to be notified of new issues.\n        ',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
