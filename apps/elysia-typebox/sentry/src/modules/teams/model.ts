import { t, type UnwrapSchema } from 'elysia'

export const TeamsModel = {
  getTeamParams: t.Object({ organization_id_or_slug: t.String(), team_id_or_slug: t.String() }),
  getTeamQuery: t.Object({ expand: t.Optional(t.String()), collapse: t.Optional(t.String()) }),
  getTeamResponse200: t.Object({
    id: t.String({ pattern: '^[0-9]+$', description: 'Team ID' }),
    slug: t.String({
      pattern: '^[-a-zA-Z0-9_]+$',
      description: 'Team slug, unique within the organization',
    }),
    name: t.String({ description: 'Display name of the team' }),
    dateCreated: t.Union([
      t.Date({ description: 'When the team was created (ISO 8601)' }),
      t.Null(),
    ]),
    isMember: t.Boolean({ description: 'Whether the requesting user is a member of the team' }),
    teamRole: t.Union([
      t.String({ description: "The requesting user's role in the team" }),
      t.Null(),
    ]),
    flags: t.Record(t.String(), t.Boolean(), {
      description:
        'Team flags. idp:provisioned is true when the team is managed by an identity provider through SCIM',
    }),
    access: t.Array(t.String(), {
      description:
        'Scopes the requesting user has on the team through their team role. Empty if the user has no access',
    }),
    hasAccess: t.Boolean({
      description:
        'Whether the requesting user can access the team, as a member, through open membership or through an organization role with access to all teams',
    }),
    isPending: t.Boolean({
      description: 'Whether the requesting user has a pending request to join the team',
    }),
    memberCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of members in the team',
    }),
    avatar: t.Object(
      {
        avatarType: t.Optional(
          t.UnionEnum(['letter_avatar', 'upload', 'gravatar'], {
            description: 'Avatar type',
            default: undefined,
          }),
        ),
        avatarUuid: t.Optional(
          t.Union([
            t.String({
              pattern: '^[0-9a-f]{32}$',
              description: 'ID of the uploaded avatar image, or null',
            }),
            t.Null(),
          ]),
        ),
        avatarUrl: t.Optional(
          t.Union([
            t.String({ description: 'URL of the avatar image, or null if none is set' }),
            t.Null(),
          ]),
        ),
      },
      { description: 'Team avatar' },
    ),
    externalTeams: t.Optional(
      t.Array(
        t.Object({
          externalId: t.Optional(
            t.String({ description: 'ID of the user or team in the provider' }),
          ),
          userId: t.Optional(
            t.String({ description: 'ID of the Sentry user. Only set for user mappings' }),
          ),
          teamId: t.Optional(
            t.String({ description: 'ID of the Sentry team. Only set for team mappings' }),
          ),
          id: t.String({ description: 'ID of the external actor mapping' }),
          provider: t.String({
            description: 'Provider of the external actor, such as github or slack',
          }),
          externalName: t.String({
            description: 'Name of the user or team in the provider, such as @octocat',
          }),
          integrationId: t.String({ description: 'ID of the integration the mapping belongs to' }),
        }),
        {
          description:
            'Teams in external providers, such as Slack or GitHub, that are linked to this team',
        },
      ),
    ),
    organization: t.Optional(
      t.Object(
        {
          features: t.Optional(
            t.Array(t.String(), { description: 'Features enabled for the organization' }),
          ),
          extraOptions: t.Optional(
            t.Record(t.String(), t.Record(t.String(), t.Unknown()), {
              description: 'Server-wide options that the Sentry UI reads',
            }),
          ),
          access: t.Optional(
            t.Array(t.String(), {
              description: 'Scopes the requesting user has in the organization',
            }),
          ),
          onboardingTasks: t.Optional(
            t.Array(
              t.Object({
                task: t.Union([
                  t.String({ description: 'Onboarding task key, such as create_project' }),
                  t.Null(),
                ]),
                status: t.String({ description: 'Task status: complete or skipped' }),
                completionSeen: t.Union([
                  t.Date({ description: "When the task's completion was marked as seen, or null" }),
                  t.Null(),
                ]),
                dateCompleted: t.Date({ description: 'When the task was completed or skipped' }),
                data: t.Object(
                  {
                    invited_member_id: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        description:
                          'ID of the member whose invite completed the invite_member task',
                      }),
                    ),
                    platform: t.Optional(
                      t.Union([
                        t.String({
                          description: 'Platform of the first event, for the first_event task',
                        }),
                        t.Null(),
                      ]),
                    ),
                    plugin: t.Optional(
                      t.String({ description: 'Slug of the plugin enabled for the task' }),
                    ),
                    providers: t.Optional(
                      t.Array(t.String(), {
                        description: 'Integration providers installed for the integrations task',
                      }),
                    ),
                  },
                  {
                    description:
                      "Data recorded for the task. Most tasks record none, so it's often empty",
                  },
                ),
              }),
              { description: 'Onboarding tasks the organization has completed or skipped' },
            ),
          ),
          id: t.String({ pattern: '^[0-9]+$', description: 'Organization ID' }),
          slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', description: 'Organization slug' }),
          status: t.Object(
            {
              id: t.String({
                description:
                  'Status ID: active, pending_deletion, deletion_in_progress or relocation_pending_approval',
              }),
              name: t.String({ description: 'Status label, such as active or pending deletion' }),
            },
            { description: 'Organization status' },
          ),
          name: t.String({ description: 'Organization name, or its slug when it has no name' }),
          dateCreated: t.Date({ description: 'When the organization was created (ISO 8601)' }),
          isEarlyAdopter: t.Boolean({
            description: 'Whether the organization is an early adopter',
          }),
          require2FA: t.Boolean({
            description: 'Whether members must use two-factor authentication',
          }),
          avatar: t.Object(
            {
              avatarType: t.Optional(
                t.UnionEnum(['letter_avatar', 'upload', 'gravatar'], {
                  description: 'Avatar type',
                  default: undefined,
                }),
              ),
              avatarUuid: t.Optional(
                t.Union([
                  t.String({
                    pattern: '^[0-9a-f]{32}$',
                    description: 'ID of the uploaded avatar image, or null',
                  }),
                  t.Null(),
                ]),
              ),
              avatarUrl: t.Optional(
                t.Union([
                  t.String({ description: 'URL of the avatar image, or null if none is set' }),
                  t.Null(),
                ]),
              ),
            },
            { description: 'Organization avatar' },
          ),
          links: t.Object(
            {
              organizationUrl: t.String({ description: 'Base URL of the organization' }),
              regionUrl: t.String({
                description: "Base URL of the API for the organization's region",
              }),
            },
            { description: 'Organization and region URLs' },
          ),
          hasAuthProvider: t.Boolean({
            description: 'Whether SSO is configured for the organization',
          }),
          allowMemberInvite: t.Boolean({ description: 'Whether members can invite other members' }),
          allowMemberProjectCreation: t.Boolean({
            description: 'Whether members can create projects',
          }),
          allowSuperuserAccess: t.Boolean({
            description: 'Whether Sentry superusers can access the organization',
          }),
        },
        { description: 'Organization the team belongs to' },
      ),
    ),
    projects: t.Optional(
      t.Array(
        t.Object({
          stats: t.Optional(
            t.Union(
              [
                t.Array(t.Array(t.Integer({ maximum: 9007199254740991 }))),
                t.Record(t.String(), t.Integer({ maximum: 9007199254740991 })),
              ],
              {
                description:
                  'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
              },
            ),
          ),
          transactionStats: t.Optional(
            t.Array(t.Array(t.Integer({ maximum: 9007199254740991 })), {
              description:
                'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
            }),
          ),
          sessionStats: t.Optional(
            t.Object(
              {
                currentCrashFreeRate: t.Union([
                  t.Number({
                    format: 'double',
                    description:
                      "Crash-free rate in the current period, as a percentage. Null when there's no session data",
                  }),
                  t.Null(),
                ]),
                previousCrashFreeRate: t.Union([
                  t.Number({
                    format: 'double',
                    description:
                      "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
                  }),
                  t.Null(),
                ]),
                hasHealthData: t.Boolean({
                  description: 'Whether the project has release health (session) data',
                }),
              },
              {
                description:
                  'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
              },
            ),
          ),
          id: t.String({ pattern: '^[0-9]+$', description: 'ID of the project' }),
          slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', description: 'Slug of the project' }),
          name: t.String({ description: 'Name of the project' }),
          platform: t.Union([t.String({ description: 'Platform of the project' }), t.Null()]),
          dateCreated: t.Date({ description: 'When the project was created (ISO 8601)' }),
          isBookmarked: t.Boolean({
            description: 'Whether the requesting user bookmarked the project',
          }),
          isMember: t.Boolean({
            description:
              'Whether the requesting user is a member of a team with access to the project',
          }),
          features: t.Array(t.String(), { description: 'Features enabled for the project' }),
          firstEvent: t.Union([
            t.Date({ description: 'When the project received its first event (ISO 8601)' }),
            t.Null(),
          ]),
          firstTransactionEvent: t.Boolean({
            description: 'Whether the project has sent transactions',
          }),
          access: t.Array(t.String(), {
            description:
              'Scopes the requesting user has on the project through team membership and organization role',
          }),
          hasAccess: t.Boolean({
            description: 'Whether the requesting user has access to the project',
          }),
          hasFeedbacks: t.Boolean({ description: 'Whether the project has sent user feedback' }),
          hasFlags: t.Boolean({ description: 'Whether the project has sent feature flags' }),
          hasMinifiedStackTrace: t.Boolean({
            description: 'Whether the project has sent an event with a minified stack trace',
          }),
          hasMonitors: t.Boolean({ description: 'Whether the project has cron monitors' }),
          hasNewFeedbacks: t.Boolean({
            description: 'Whether the project has sent user feedback from the user feedback widget',
          }),
          hasProfiles: t.Boolean({ description: 'Whether the project has sent profiles' }),
          hasReplays: t.Boolean({ description: 'Whether the project has sent replays' }),
          hasSessions: t.Boolean({ description: 'Whether the project has sent sessions' }),
          hasInsightsHttp: t.Boolean({
            description: 'Whether the project has sent HTTP request spans used by Insights',
          }),
          hasInsightsDb: t.Boolean({
            description: 'Whether the project has sent database spans used by Insights',
          }),
          hasInsightsAssets: t.Boolean({
            description: 'Whether the project has sent asset spans used by Insights',
          }),
          hasInsightsAppStart: t.Boolean({
            description: 'Whether the project has sent app start spans used by Insights',
          }),
          hasInsightsScreenLoad: t.Boolean({
            description: 'Whether the project has sent screen load spans used by Insights',
          }),
          hasInsightsVitals: t.Boolean({
            description: 'Whether the project has sent web vitals spans used by Insights',
          }),
          hasInsightsCaches: t.Boolean({
            description: 'Whether the project has sent cache spans used by Insights',
          }),
          hasInsightsQueues: t.Boolean({
            description: 'Whether the project has sent queue spans used by Insights',
          }),
          hasInsightsAgentMonitoring: t.Boolean({
            description: 'Whether the project has sent AI agent spans used by Insights',
          }),
          hasInsightsMCP: t.Boolean({
            description: 'Whether the project has sent MCP spans used by Insights',
          }),
          hasLogs: t.Boolean({
            description: 'Whether the project has sent logs. Always true outside sentry.io',
          }),
          hasTraceMetrics: t.Boolean({
            description:
              'Whether the project has sent trace metrics. Always true outside sentry.io',
          }),
          isInternal: t.Boolean({
            description: "Whether this is the Sentry install's own internal project",
          }),
          isPublic: t.Boolean({ description: 'Whether the project is public' }),
          avatar: t.Object(
            {
              avatarType: t.Optional(
                t.UnionEnum(['letter_avatar', 'upload', 'gravatar'], {
                  description: 'Avatar type',
                  default: undefined,
                }),
              ),
              avatarUuid: t.Optional(
                t.Union([
                  t.String({
                    pattern: '^[0-9a-f]{32}$',
                    description: 'ID of the uploaded avatar image, or null',
                  }),
                  t.Null(),
                ]),
              ),
              avatarUrl: t.Optional(
                t.Union([
                  t.String({ description: 'URL of the avatar image, or null if none is set' }),
                  t.Null(),
                ]),
              ),
            },
            { description: 'Avatar of the project. Always a letter avatar' },
          ),
          color: t.String({
            description:
              'Hex color code for the project, derived from its slug unless set explicitly',
          }),
          status: t.String({ description: 'Status of the project: active, deleted, or unknown' }),
        }),
        { description: 'Projects the team has access to' },
      ),
    ),
  }),
  updateTeamParams: t.Object({ organization_id_or_slug: t.String(), team_id_or_slug: t.String() }),
  updateTeamBody: t.Object(
    {
      slug: t.String({
        pattern: '^(?![0-9]+$)[a-z0-9_\\-]+$',
        maxLength: 50,
        description: 'Uniquely identifies a team. This is must be available.',
      }),
      name: t.Optional(t.String({ maxLength: 64, description: 'The name of the team.' })),
    },
    {
      description:
        'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
    },
  ),
  updateTeamResponse200: t.Object({
    id: t.String({ pattern: '^[0-9]+$', description: 'Team ID' }),
    slug: t.String({
      pattern: '^[-a-zA-Z0-9_]+$',
      description: 'Team slug, unique within the organization',
    }),
    name: t.String({ description: 'Display name of the team' }),
    dateCreated: t.Union([
      t.Date({ description: 'When the team was created (ISO 8601)' }),
      t.Null(),
    ]),
    isMember: t.Boolean({ description: 'Whether the requesting user is a member of the team' }),
    teamRole: t.Union([
      t.String({ description: "The requesting user's role in the team" }),
      t.Null(),
    ]),
    flags: t.Record(t.String(), t.Boolean(), {
      description:
        'Team flags. idp:provisioned is true when the team is managed by an identity provider through SCIM',
    }),
    access: t.Array(t.String(), {
      description:
        'Scopes the requesting user has on the team through their team role. Empty if the user has no access',
    }),
    hasAccess: t.Boolean({
      description:
        'Whether the requesting user can access the team, as a member, through open membership or through an organization role with access to all teams',
    }),
    isPending: t.Boolean({
      description: 'Whether the requesting user has a pending request to join the team',
    }),
    memberCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of members in the team',
    }),
    avatar: t.Object(
      {
        avatarType: t.Optional(
          t.UnionEnum(['letter_avatar', 'upload', 'gravatar'], {
            description: 'Avatar type',
            default: undefined,
          }),
        ),
        avatarUuid: t.Optional(
          t.Union([
            t.String({
              pattern: '^[0-9a-f]{32}$',
              description: 'ID of the uploaded avatar image, or null',
            }),
            t.Null(),
          ]),
        ),
        avatarUrl: t.Optional(
          t.Union([
            t.String({ description: 'URL of the avatar image, or null if none is set' }),
            t.Null(),
          ]),
        ),
      },
      { description: 'Team avatar' },
    ),
    externalTeams: t.Optional(
      t.Array(
        t.Object({
          externalId: t.Optional(
            t.String({ description: 'ID of the user or team in the provider' }),
          ),
          userId: t.Optional(
            t.String({ description: 'ID of the Sentry user. Only set for user mappings' }),
          ),
          teamId: t.Optional(
            t.String({ description: 'ID of the Sentry team. Only set for team mappings' }),
          ),
          id: t.String({ description: 'ID of the external actor mapping' }),
          provider: t.String({
            description: 'Provider of the external actor, such as github or slack',
          }),
          externalName: t.String({
            description: 'Name of the user or team in the provider, such as @octocat',
          }),
          integrationId: t.String({ description: 'ID of the integration the mapping belongs to' }),
        }),
        {
          description:
            'Teams in external providers, such as Slack or GitHub, that are linked to this team',
        },
      ),
    ),
    organization: t.Optional(
      t.Object(
        {
          features: t.Optional(
            t.Array(t.String(), { description: 'Features enabled for the organization' }),
          ),
          extraOptions: t.Optional(
            t.Record(t.String(), t.Record(t.String(), t.Unknown()), {
              description: 'Server-wide options that the Sentry UI reads',
            }),
          ),
          access: t.Optional(
            t.Array(t.String(), {
              description: 'Scopes the requesting user has in the organization',
            }),
          ),
          onboardingTasks: t.Optional(
            t.Array(
              t.Object({
                task: t.Union([
                  t.String({ description: 'Onboarding task key, such as create_project' }),
                  t.Null(),
                ]),
                status: t.String({ description: 'Task status: complete or skipped' }),
                completionSeen: t.Union([
                  t.Date({ description: "When the task's completion was marked as seen, or null" }),
                  t.Null(),
                ]),
                dateCompleted: t.Date({ description: 'When the task was completed or skipped' }),
                data: t.Object(
                  {
                    invited_member_id: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        description:
                          'ID of the member whose invite completed the invite_member task',
                      }),
                    ),
                    platform: t.Optional(
                      t.Union([
                        t.String({
                          description: 'Platform of the first event, for the first_event task',
                        }),
                        t.Null(),
                      ]),
                    ),
                    plugin: t.Optional(
                      t.String({ description: 'Slug of the plugin enabled for the task' }),
                    ),
                    providers: t.Optional(
                      t.Array(t.String(), {
                        description: 'Integration providers installed for the integrations task',
                      }),
                    ),
                  },
                  {
                    description:
                      "Data recorded for the task. Most tasks record none, so it's often empty",
                  },
                ),
              }),
              { description: 'Onboarding tasks the organization has completed or skipped' },
            ),
          ),
          id: t.String({ pattern: '^[0-9]+$', description: 'Organization ID' }),
          slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', description: 'Organization slug' }),
          status: t.Object(
            {
              id: t.String({
                description:
                  'Status ID: active, pending_deletion, deletion_in_progress or relocation_pending_approval',
              }),
              name: t.String({ description: 'Status label, such as active or pending deletion' }),
            },
            { description: 'Organization status' },
          ),
          name: t.String({ description: 'Organization name, or its slug when it has no name' }),
          dateCreated: t.Date({ description: 'When the organization was created (ISO 8601)' }),
          isEarlyAdopter: t.Boolean({
            description: 'Whether the organization is an early adopter',
          }),
          require2FA: t.Boolean({
            description: 'Whether members must use two-factor authentication',
          }),
          avatar: t.Object(
            {
              avatarType: t.Optional(
                t.UnionEnum(['letter_avatar', 'upload', 'gravatar'], {
                  description: 'Avatar type',
                  default: undefined,
                }),
              ),
              avatarUuid: t.Optional(
                t.Union([
                  t.String({
                    pattern: '^[0-9a-f]{32}$',
                    description: 'ID of the uploaded avatar image, or null',
                  }),
                  t.Null(),
                ]),
              ),
              avatarUrl: t.Optional(
                t.Union([
                  t.String({ description: 'URL of the avatar image, or null if none is set' }),
                  t.Null(),
                ]),
              ),
            },
            { description: 'Organization avatar' },
          ),
          links: t.Object(
            {
              organizationUrl: t.String({ description: 'Base URL of the organization' }),
              regionUrl: t.String({
                description: "Base URL of the API for the organization's region",
              }),
            },
            { description: 'Organization and region URLs' },
          ),
          hasAuthProvider: t.Boolean({
            description: 'Whether SSO is configured for the organization',
          }),
          allowMemberInvite: t.Boolean({ description: 'Whether members can invite other members' }),
          allowMemberProjectCreation: t.Boolean({
            description: 'Whether members can create projects',
          }),
          allowSuperuserAccess: t.Boolean({
            description: 'Whether Sentry superusers can access the organization',
          }),
        },
        { description: 'Organization the team belongs to' },
      ),
    ),
    projects: t.Optional(
      t.Array(
        t.Object({
          stats: t.Optional(
            t.Union(
              [
                t.Array(t.Array(t.Integer({ maximum: 9007199254740991 }))),
                t.Record(t.String(), t.Integer({ maximum: 9007199254740991 })),
              ],
              {
                description:
                  'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
              },
            ),
          ),
          transactionStats: t.Optional(
            t.Array(t.Array(t.Integer({ maximum: 9007199254740991 })), {
              description:
                'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
            }),
          ),
          sessionStats: t.Optional(
            t.Object(
              {
                currentCrashFreeRate: t.Union([
                  t.Number({
                    format: 'double',
                    description:
                      "Crash-free rate in the current period, as a percentage. Null when there's no session data",
                  }),
                  t.Null(),
                ]),
                previousCrashFreeRate: t.Union([
                  t.Number({
                    format: 'double',
                    description:
                      "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
                  }),
                  t.Null(),
                ]),
                hasHealthData: t.Boolean({
                  description: 'Whether the project has release health (session) data',
                }),
              },
              {
                description:
                  'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
              },
            ),
          ),
          id: t.String({ pattern: '^[0-9]+$', description: 'ID of the project' }),
          slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', description: 'Slug of the project' }),
          name: t.String({ description: 'Name of the project' }),
          platform: t.Union([t.String({ description: 'Platform of the project' }), t.Null()]),
          dateCreated: t.Date({ description: 'When the project was created (ISO 8601)' }),
          isBookmarked: t.Boolean({
            description: 'Whether the requesting user bookmarked the project',
          }),
          isMember: t.Boolean({
            description:
              'Whether the requesting user is a member of a team with access to the project',
          }),
          features: t.Array(t.String(), { description: 'Features enabled for the project' }),
          firstEvent: t.Union([
            t.Date({ description: 'When the project received its first event (ISO 8601)' }),
            t.Null(),
          ]),
          firstTransactionEvent: t.Boolean({
            description: 'Whether the project has sent transactions',
          }),
          access: t.Array(t.String(), {
            description:
              'Scopes the requesting user has on the project through team membership and organization role',
          }),
          hasAccess: t.Boolean({
            description: 'Whether the requesting user has access to the project',
          }),
          hasFeedbacks: t.Boolean({ description: 'Whether the project has sent user feedback' }),
          hasFlags: t.Boolean({ description: 'Whether the project has sent feature flags' }),
          hasMinifiedStackTrace: t.Boolean({
            description: 'Whether the project has sent an event with a minified stack trace',
          }),
          hasMonitors: t.Boolean({ description: 'Whether the project has cron monitors' }),
          hasNewFeedbacks: t.Boolean({
            description: 'Whether the project has sent user feedback from the user feedback widget',
          }),
          hasProfiles: t.Boolean({ description: 'Whether the project has sent profiles' }),
          hasReplays: t.Boolean({ description: 'Whether the project has sent replays' }),
          hasSessions: t.Boolean({ description: 'Whether the project has sent sessions' }),
          hasInsightsHttp: t.Boolean({
            description: 'Whether the project has sent HTTP request spans used by Insights',
          }),
          hasInsightsDb: t.Boolean({
            description: 'Whether the project has sent database spans used by Insights',
          }),
          hasInsightsAssets: t.Boolean({
            description: 'Whether the project has sent asset spans used by Insights',
          }),
          hasInsightsAppStart: t.Boolean({
            description: 'Whether the project has sent app start spans used by Insights',
          }),
          hasInsightsScreenLoad: t.Boolean({
            description: 'Whether the project has sent screen load spans used by Insights',
          }),
          hasInsightsVitals: t.Boolean({
            description: 'Whether the project has sent web vitals spans used by Insights',
          }),
          hasInsightsCaches: t.Boolean({
            description: 'Whether the project has sent cache spans used by Insights',
          }),
          hasInsightsQueues: t.Boolean({
            description: 'Whether the project has sent queue spans used by Insights',
          }),
          hasInsightsAgentMonitoring: t.Boolean({
            description: 'Whether the project has sent AI agent spans used by Insights',
          }),
          hasInsightsMCP: t.Boolean({
            description: 'Whether the project has sent MCP spans used by Insights',
          }),
          hasLogs: t.Boolean({
            description: 'Whether the project has sent logs. Always true outside sentry.io',
          }),
          hasTraceMetrics: t.Boolean({
            description:
              'Whether the project has sent trace metrics. Always true outside sentry.io',
          }),
          isInternal: t.Boolean({
            description: "Whether this is the Sentry install's own internal project",
          }),
          isPublic: t.Boolean({ description: 'Whether the project is public' }),
          avatar: t.Object(
            {
              avatarType: t.Optional(
                t.UnionEnum(['letter_avatar', 'upload', 'gravatar'], {
                  description: 'Avatar type',
                  default: undefined,
                }),
              ),
              avatarUuid: t.Optional(
                t.Union([
                  t.String({
                    pattern: '^[0-9a-f]{32}$',
                    description: 'ID of the uploaded avatar image, or null',
                  }),
                  t.Null(),
                ]),
              ),
              avatarUrl: t.Optional(
                t.Union([
                  t.String({ description: 'URL of the avatar image, or null if none is set' }),
                  t.Null(),
                ]),
              ),
            },
            { description: 'Avatar of the project. Always a letter avatar' },
          ),
          color: t.String({
            description:
              'Hex color code for the project, derived from its slug unless set explicitly',
          }),
          status: t.String({ description: 'Status of the project: active, deleted, or unknown' }),
        }),
        { description: 'Projects the team has access to' },
      ),
    ),
  }),
  deleteTeamParams: t.Object({ organization_id_or_slug: t.String(), team_id_or_slug: t.String() }),
  createTeamExternalTeamParams: t.Object({
    organization_id_or_slug: t.String(),
    team_id_or_slug: t.String(),
  }),
  createTeamExternalTeamBody: t.Object(
    {
      team_id: t.Integer({
        maximum: 9007199254740991,
        description: 'ID of the Sentry team to link to the external team.',
      }),
      external_name: t.String({ description: 'The associated name for the provider.' }),
      provider: t.UnionEnum(
        [
          'github',
          'github_enterprise',
          'jira_server',
          'slack',
          'slack_staging',
          'perforce',
          'gitlab',
          'cursor_origin',
          'msteams',
          'custom_scm',
        ],
        {
          description:
            'The provider of the external actor.\n\n* `github`\n* `github_enterprise`\n* `jira_server`\n* `slack`\n* `slack_staging`\n* `perforce`\n* `gitlab`\n* `cursor_origin`\n* `msteams`\n* `custom_scm`',
          default: undefined,
        },
      ),
      integration_id: t.Integer({ maximum: 9007199254740991, description: 'The Integration ID.' }),
      external_id: t.Optional(
        t.Union([t.String({ description: 'The associated user ID for provider.' }), t.Null()]),
      ),
    },
    {
      description:
        'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
    },
  ),
  createTeamExternalTeamResponse200: t.Object({
    externalId: t.Optional(t.String({ description: 'ID of the user or team in the provider' })),
    userId: t.Optional(
      t.String({ description: 'ID of the Sentry user. Only set for user mappings' }),
    ),
    teamId: t.Optional(
      t.String({ description: 'ID of the Sentry team. Only set for team mappings' }),
    ),
    id: t.String({ description: 'ID of the external actor mapping' }),
    provider: t.String({ description: 'Provider of the external actor, such as github or slack' }),
    externalName: t.String({
      description: 'Name of the user or team in the provider, such as @octocat',
    }),
    integrationId: t.String({ description: 'ID of the integration the mapping belongs to' }),
  }),
  createTeamExternalTeamResponse201: t.Object({
    externalId: t.Optional(t.String({ description: 'ID of the user or team in the provider' })),
    userId: t.Optional(
      t.String({ description: 'ID of the Sentry user. Only set for user mappings' }),
    ),
    teamId: t.Optional(
      t.String({ description: 'ID of the Sentry team. Only set for team mappings' }),
    ),
    id: t.String({ description: 'ID of the external actor mapping' }),
    provider: t.String({ description: 'Provider of the external actor, such as github or slack' }),
    externalName: t.String({
      description: 'Name of the user or team in the provider, such as @octocat',
    }),
    integrationId: t.String({ description: 'ID of the integration the mapping belongs to' }),
  }),
  updateTeamExternalTeamParams: t.Object({
    organization_id_or_slug: t.String(),
    team_id_or_slug: t.String(),
    external_team_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  updateTeamExternalTeamBody: t.Object(
    {
      team_id: t.Integer({
        maximum: 9007199254740991,
        description: 'ID of the Sentry team to link to the external team.',
      }),
      external_name: t.String({ description: 'The associated name for the provider.' }),
      provider: t.UnionEnum(
        [
          'github',
          'github_enterprise',
          'jira_server',
          'slack',
          'slack_staging',
          'perforce',
          'gitlab',
          'cursor_origin',
          'msteams',
          'custom_scm',
        ],
        {
          description:
            'The provider of the external actor.\n\n* `github`\n* `github_enterprise`\n* `jira_server`\n* `slack`\n* `slack_staging`\n* `perforce`\n* `gitlab`\n* `cursor_origin`\n* `msteams`\n* `custom_scm`',
          default: undefined,
        },
      ),
      integration_id: t.Integer({ maximum: 9007199254740991, description: 'The Integration ID.' }),
      external_id: t.Optional(
        t.Union([t.String({ description: 'The associated user ID for provider.' }), t.Null()]),
      ),
    },
    {
      description:
        'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
    },
  ),
  updateTeamExternalTeamResponse200: t.Object({
    externalId: t.Optional(t.String({ description: 'ID of the user or team in the provider' })),
    userId: t.Optional(
      t.String({ description: 'ID of the Sentry user. Only set for user mappings' }),
    ),
    teamId: t.Optional(
      t.String({ description: 'ID of the Sentry team. Only set for team mappings' }),
    ),
    id: t.String({ description: 'ID of the external actor mapping' }),
    provider: t.String({ description: 'Provider of the external actor, such as github or slack' }),
    externalName: t.String({
      description: 'Name of the user or team in the provider, such as @octocat',
    }),
    integrationId: t.String({ description: 'ID of the integration the mapping belongs to' }),
  }),
  deleteTeamExternalTeamParams: t.Object({
    organization_id_or_slug: t.String(),
    team_id_or_slug: t.String(),
    external_team_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  listTeamMembersParams: t.Object({
    organization_id_or_slug: t.String(),
    team_id_or_slug: t.String(),
  }),
  listTeamMembersQuery: t.Object({ cursor: t.Optional(t.String({ minLength: 1 })) }),
  listTeamMembersResponse200: t.Array(
    t.Object({
      externalUsers: t.Optional(
        t.Array(
          t.Object({
            externalId: t.Optional(
              t.String({ description: 'ID of the user or team in the provider' }),
            ),
            userId: t.Optional(
              t.String({ description: 'ID of the Sentry user. Only set for user mappings' }),
            ),
            teamId: t.Optional(
              t.String({ description: 'ID of the Sentry team. Only set for team mappings' }),
            ),
            id: t.String({ description: 'ID of the external actor mapping' }),
            provider: t.String({
              description: 'Provider of the external actor, such as github or slack',
            }),
            externalName: t.String({
              description: 'Name of the user or team in the provider, such as @octocat',
            }),
            integrationId: t.String({
              description: 'ID of the integration the mapping belongs to',
            }),
          }),
          {
            description:
              "Users in external providers, such as Slack or GitHub, linked to the member's user. Included only when requested",
          },
        ),
      ),
      role: t.Optional(t.String({ description: 'Deprecated. Use orgRole' })),
      roleName: t.Optional(
        t.String({ description: "Deprecated. Name of the member's organization role" }),
      ),
      id: t.String({ description: 'Organization member ID' }),
      email: t.String({
        description:
          "Email address of the member's user, or the invited email address if they have no account yet",
      }),
      name: t.String({
        description:
          "Display name of the member's user, or their email address if they have no account yet",
      }),
      user: t.Object(
        {
          identities: t.Optional(
            t.Array(
              t.Object({
                id: t.String({ description: 'SSO identity ID' }),
                name: t.String({ description: "User's identifier at the auth provider" }),
                organization: t.Object(
                  {
                    slug: t.String({ description: 'Organization slug' }),
                    name: t.String({ description: 'Organization name' }),
                  },
                  { description: 'Organization the auth provider belongs to' },
                ),
                provider: t.Object(
                  {
                    id: t.String({ description: 'Auth provider key, such as google or saml2' }),
                    name: t.String({ description: 'Display name of the auth provider' }),
                  },
                  { description: 'Auth provider of the identity' },
                ),
                dateVerified: t.Date({
                  description:
                    'When the identity was last verified by signing in through the auth provider',
                }),
                dateSynced: t.Date({
                  description: 'When the identity was last synced from the auth provider',
                }),
              }),
              {
                description:
                  'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
              },
            ),
          ),
          avatar: t.Optional(
            t.Object(
              {
                avatarType: t.Optional(
                  t.UnionEnum(['letter_avatar', 'upload', 'gravatar'], {
                    description: 'Avatar type',
                    default: undefined,
                  }),
                ),
                avatarUuid: t.Optional(
                  t.Union([
                    t.String({
                      pattern: '^[0-9a-f]{32}$',
                      description: 'ID of the uploaded avatar image, or null',
                    }),
                    t.Null(),
                  ]),
                ),
                avatarUrl: t.Optional(
                  t.Union([
                    t.String({ description: 'URL of the avatar image, or null if none is set' }),
                    t.Null(),
                  ]),
                ),
              },
              { description: 'User avatar' },
            ),
          ),
          authenticators: t.Optional(
            t.Array(
              t.Object({
                id: t.String({ description: 'Authenticator ID' }),
                type: t.String({
                  description: 'Authenticator type, such as totp, sms, u2f or recovery',
                }),
                name: t.String({ description: 'Display name of the authenticator type' }),
                dateCreated: t.Date({ description: 'When the authenticator was added' }),
                dateUsed: t.Union([
                  t.Date({ description: 'When the authenticator was last used, or null' }),
                  t.Null(),
                ]),
              }),
              {
                description:
                  'Two-factor authenticators of the user, without backup methods such as recovery codes',
              },
            ),
          ),
          canReset2fa: t.Optional(
            t.Boolean({
              description:
                "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
            }),
          ),
          id: t.String({ pattern: '^[0-9]+$', description: 'User ID' }),
          name: t.String({
            description:
              "Display name: the user's name, or their email or username if no name is set",
          }),
          username: t.String({ description: 'Username' }),
          email: t.String({ description: 'Primary email address' }),
          avatarUrl: t.String({ description: 'Gravatar URL for the primary email address' }),
          isActive: t.Boolean({ description: 'Whether the account is active' }),
          isSuspended: t.Boolean({
            description: "Whether the account is suspended. Suspended users can't sign in",
          }),
          hasPasswordAuth: t.Boolean({ description: 'Whether the user has a password set' }),
          isManaged: t.Boolean({
            description:
              'Whether the account is managed, which stops the user from changing their username, password and similar details',
          }),
          dateJoined: t.Date({ description: 'When the account was created' }),
          lastLogin: t.Union([
            t.Date({ description: 'When the user last signed in, or null' }),
            t.Null(),
          ]),
          has2fa: t.Boolean({
            description: 'Whether the user has two-factor authentication enabled',
          }),
          lastActive: t.Union([
            t.Date({ description: 'When the user was last active, or null' }),
            t.Null(),
          ]),
          isSuperuser: t.Boolean({ description: 'Whether the user is a superuser' }),
          isStaff: t.Boolean({ description: 'Whether the user has staff status' }),
          experiments: t.Record(t.String(), t.String(), {
            description: 'Deprecated. Always an empty object',
          }),
          emails: t.Array(
            t.Object({
              id: t.String({ description: 'Email ID' }),
              email: t.String({ description: 'Email address' }),
              is_verified: t.Boolean({ description: 'Whether the email address is verified' }),
            }),
            {
              description:
                'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
            },
          ),
        },
        { description: "The member's user" },
      ),
      orgRole: t.String({ description: "ID of the member's organization role" }),
      pending: t.Boolean({
        description:
          "Whether the member has no user account linked yet, as with an invite that hasn't been accepted",
      }),
      expired: t.Boolean({ description: "Whether the member's invite has expired" }),
      flags: t.Object(
        {
          'idp:provisioned': t.Boolean({
            description:
              "Whether the member is provisioned and managed through the organization's identity provider (SCIM)",
          }),
          'idp:role-restricted': t.Boolean({
            description:
              "Whether the member's organization role is set by the identity provider through SCIM",
          }),
          'sso:linked': t.Boolean({
            description:
              "Whether the member has linked their account to the organization's SSO provider",
          }),
          'sso:invalid': t.Boolean({ description: "Whether the member's SSO link is invalid" }),
          'member-limit:restricted': t.Boolean({
            description: "Whether the member is restricted by the plan's member limit",
          }),
          'partnership:restricted': t.Boolean({
            description:
              "Whether the member is managed by an active partnership and can't be changed until it ends",
          }),
        },
        { description: 'Member flags' },
      ),
      dateCreated: t.Date({ description: 'When the member was added or invited' }),
      inviteStatus: t.Union([
        t.Union(
          [
            t.Literal('approved'),
            t.Literal('requested_to_be_invited'),
            t.Literal('requested_to_join'),
            t.Null(),
          ],
          { description: 'Invite status' },
        ),
        t.Null(),
      ]),
      inviterName: t.Union([
        t.String({ description: 'Name of the user who invited the member, or null' }),
        t.Null(),
      ]),
      teamRole: t.Union([
        t.String({
          description:
            "ID of the member's team role, or null if the member has the minimum team role from their organization role",
        }),
        t.Null(),
      ]),
      teamSlug: t.String({ description: 'Slug of the team' }),
    }),
  ),
  listTeamProjectsParams: t.Object({
    organization_id_or_slug: t.String(),
    team_id_or_slug: t.String(),
  }),
  listTeamProjectsQuery: t.Object({ cursor: t.Optional(t.String({ minLength: 1 })) }),
  listTeamProjectsResponse200: t.Array(
    t.Object({
      latestDeploys: t.Optional(
        t.Union([
          t.Record(t.String(), t.Record(t.String(), t.String()), {
            description:
              'Latest deploy for each environment, keyed by environment name, with its release version and finish time. Omitted when collapsed',
          }),
          t.Null(),
        ]),
      ),
      options: t.Optional(
        t.Record(t.String(), t.Unknown(), {
          description:
            'Requested project options, keyed by option name. Only included when options are requested',
        }),
      ),
      stats: t.Optional(
        t.Union(
          [
            t.Array(t.Array(t.Integer({ maximum: 9007199254740991 }))),
            t.Record(t.String(), t.Integer({ maximum: 9007199254740991 })),
          ],
          {
            description:
              'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
          },
        ),
      ),
      transactionStats: t.Optional(
        t.Array(t.Array(t.Integer({ maximum: 9007199254740991 })), {
          description:
            'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
        }),
      ),
      sessionStats: t.Optional(
        t.Object(
          {
            currentCrashFreeRate: t.Union([
              t.Number({
                format: 'double',
                description:
                  "Crash-free rate in the current period, as a percentage. Null when there's no session data",
              }),
              t.Null(),
            ]),
            previousCrashFreeRate: t.Union([
              t.Number({
                format: 'double',
                description:
                  "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
              }),
              t.Null(),
            ]),
            hasHealthData: t.Boolean({
              description: 'Whether the project has release health (session) data',
            }),
          },
          {
            description:
              'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
          },
        ),
      ),
      id: t.String({ pattern: '^[0-9]+$', description: 'ID of the project' }),
      slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', description: 'Slug of the project' }),
      name: t.String({ description: 'Name of the project' }),
      platform: t.Union([t.String({ description: 'Platform of the project' }), t.Null()]),
      dateCreated: t.Date({ description: 'When the project was created (ISO 8601)' }),
      isBookmarked: t.Boolean({
        description: 'Whether the requesting user bookmarked the project',
      }),
      isMember: t.Boolean({
        description: 'Whether the requesting user is a member of a team with access to the project',
      }),
      features: t.Array(t.String(), { description: 'Features enabled for the project' }),
      firstEvent: t.Union([
        t.Date({ description: 'When the project received its first event (ISO 8601)' }),
        t.Null(),
      ]),
      firstTransactionEvent: t.Boolean({
        description: 'Whether the project has sent transactions',
      }),
      access: t.Array(t.String(), {
        description:
          'Scopes the requesting user has on the project through team membership and organization role',
      }),
      hasAccess: t.Boolean({
        description: 'Whether the requesting user has access to the project',
      }),
      hasFeedbacks: t.Boolean({ description: 'Whether the project has sent user feedback' }),
      hasFlags: t.Boolean({ description: 'Whether the project has sent feature flags' }),
      hasMinifiedStackTrace: t.Boolean({
        description: 'Whether the project has sent an event with a minified stack trace',
      }),
      hasMonitors: t.Boolean({ description: 'Whether the project has cron monitors' }),
      hasNewFeedbacks: t.Boolean({
        description: 'Whether the project has sent user feedback from the user feedback widget',
      }),
      hasProfiles: t.Boolean({ description: 'Whether the project has sent profiles' }),
      hasReplays: t.Boolean({ description: 'Whether the project has sent replays' }),
      hasSessions: t.Boolean({ description: 'Whether the project has sent sessions' }),
      hasInsightsHttp: t.Boolean({
        description: 'Whether the project has sent HTTP request spans used by Insights',
      }),
      hasInsightsDb: t.Boolean({
        description: 'Whether the project has sent database spans used by Insights',
      }),
      hasInsightsAssets: t.Boolean({
        description: 'Whether the project has sent asset spans used by Insights',
      }),
      hasInsightsAppStart: t.Boolean({
        description: 'Whether the project has sent app start spans used by Insights',
      }),
      hasInsightsScreenLoad: t.Boolean({
        description: 'Whether the project has sent screen load spans used by Insights',
      }),
      hasInsightsVitals: t.Boolean({
        description: 'Whether the project has sent web vitals spans used by Insights',
      }),
      hasInsightsCaches: t.Boolean({
        description: 'Whether the project has sent cache spans used by Insights',
      }),
      hasInsightsQueues: t.Boolean({
        description: 'Whether the project has sent queue spans used by Insights',
      }),
      hasInsightsAgentMonitoring: t.Boolean({
        description: 'Whether the project has sent AI agent spans used by Insights',
      }),
      hasInsightsMCP: t.Boolean({
        description: 'Whether the project has sent MCP spans used by Insights',
      }),
      hasLogs: t.Boolean({
        description: 'Whether the project has sent logs. Always true outside sentry.io',
      }),
      hasTraceMetrics: t.Boolean({
        description: 'Whether the project has sent trace metrics. Always true outside sentry.io',
      }),
      team: t.Union([
        t.Object(
          {
            id: t.String({ pattern: '^[0-9]+$', description: 'ID of the team' }),
            name: t.String({ description: 'Name of the team' }),
            slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', description: 'Slug of the team' }),
          },
          { description: 'First team with access to the project; use teams instead' },
        ),
        t.Null(),
      ]),
      teams: t.Array(
        t.Object({
          id: t.String({ pattern: '^[0-9]+$', description: 'ID of the team' }),
          name: t.String({ description: 'Name of the team' }),
          slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', description: 'Slug of the team' }),
        }),
        { description: 'Teams with access to the project' },
      ),
      platforms: t.Array(t.String(), { description: "Platforms seen in the project's events" }),
      hasUserReports: t.Boolean({ description: 'Whether the project has received user reports' }),
      environments: t.Array(t.String(), {
        description: "Environments seen in the project's events",
      }),
      latestRelease: t.Union([
        t.Object(
          { version: t.String({ description: 'Version of the release' }) },
          { description: 'Latest release of the project' },
        ),
        t.Null(),
      ]),
    }),
  ),
  createTeamProjectParams: t.Object({
    organization_id_or_slug: t.String(),
    team_id_or_slug: t.String(),
  }),
  createTeamProjectBody: t.Object({
    name: t.String({ maxLength: 50, description: 'The name for the project.' }),
    slug: t.Optional(
      t.Union([
        t.String({
          pattern: '^(?![0-9]+$)[a-z0-9_\\-]+$',
          maxLength: 100,
          description:
            'Uniquely identifies a project and is used for the interface.\n        If not provided, it is automatically generated from the name.',
        }),
        t.Null(),
      ]),
    ),
    platform: t.Optional(
      t.Union([t.String({ description: 'The platform for the project.' }), t.Null()]),
    ),
    default_rules: t.Optional(
      t.Boolean({
        description:
          '\nDefaults to true where the behavior is to alert the user on every new\nissue. Setting this to false will turn this off and the user must create\ntheir own alerts to be notified of new issues.\n        ',
      }),
    ),
  }),
  createTeamProjectResponse201: t.Object({
    latestDeploys: t.Optional(
      t.Union([
        t.Record(t.String(), t.Record(t.String(), t.String()), {
          description:
            'Latest deploy for each environment, keyed by environment name, with its release version and finish time. Omitted when collapsed',
        }),
        t.Null(),
      ]),
    ),
    options: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Requested project options, keyed by option name. Only included when options are requested',
      }),
    ),
    stats: t.Optional(
      t.Union(
        [
          t.Array(t.Array(t.Integer({ maximum: 9007199254740991 }))),
          t.Record(t.String(), t.Integer({ maximum: 9007199254740991 })),
        ],
        {
          description:
            'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
        },
      ),
    ),
    transactionStats: t.Optional(
      t.Array(t.Array(t.Integer({ maximum: 9007199254740991 })), {
        description:
          'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
      }),
    ),
    sessionStats: t.Optional(
      t.Object(
        {
          currentCrashFreeRate: t.Union([
            t.Number({
              format: 'double',
              description:
                "Crash-free rate in the current period, as a percentage. Null when there's no session data",
            }),
            t.Null(),
          ]),
          previousCrashFreeRate: t.Union([
            t.Number({
              format: 'double',
              description:
                "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
            }),
            t.Null(),
          ]),
          hasHealthData: t.Boolean({
            description: 'Whether the project has release health (session) data',
          }),
        },
        {
          description:
            'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
        },
      ),
    ),
    id: t.String({ pattern: '^[0-9]+$', description: 'ID of the project' }),
    slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', description: 'Slug of the project' }),
    name: t.String({ description: 'Name of the project' }),
    platform: t.Union([t.String({ description: 'Platform of the project' }), t.Null()]),
    dateCreated: t.Date({ description: 'When the project was created (ISO 8601)' }),
    isBookmarked: t.Boolean({ description: 'Whether the requesting user bookmarked the project' }),
    isMember: t.Boolean({
      description: 'Whether the requesting user is a member of a team with access to the project',
    }),
    features: t.Array(t.String(), { description: 'Features enabled for the project' }),
    firstEvent: t.Union([
      t.Date({ description: 'When the project received its first event (ISO 8601)' }),
      t.Null(),
    ]),
    firstTransactionEvent: t.Boolean({ description: 'Whether the project has sent transactions' }),
    access: t.Array(t.String(), {
      description:
        'Scopes the requesting user has on the project through team membership and organization role',
    }),
    hasAccess: t.Boolean({ description: 'Whether the requesting user has access to the project' }),
    hasFeedbacks: t.Boolean({ description: 'Whether the project has sent user feedback' }),
    hasFlags: t.Boolean({ description: 'Whether the project has sent feature flags' }),
    hasMinifiedStackTrace: t.Boolean({
      description: 'Whether the project has sent an event with a minified stack trace',
    }),
    hasMonitors: t.Boolean({ description: 'Whether the project has cron monitors' }),
    hasNewFeedbacks: t.Boolean({
      description: 'Whether the project has sent user feedback from the user feedback widget',
    }),
    hasProfiles: t.Boolean({ description: 'Whether the project has sent profiles' }),
    hasReplays: t.Boolean({ description: 'Whether the project has sent replays' }),
    hasSessions: t.Boolean({ description: 'Whether the project has sent sessions' }),
    hasInsightsHttp: t.Boolean({
      description: 'Whether the project has sent HTTP request spans used by Insights',
    }),
    hasInsightsDb: t.Boolean({
      description: 'Whether the project has sent database spans used by Insights',
    }),
    hasInsightsAssets: t.Boolean({
      description: 'Whether the project has sent asset spans used by Insights',
    }),
    hasInsightsAppStart: t.Boolean({
      description: 'Whether the project has sent app start spans used by Insights',
    }),
    hasInsightsScreenLoad: t.Boolean({
      description: 'Whether the project has sent screen load spans used by Insights',
    }),
    hasInsightsVitals: t.Boolean({
      description: 'Whether the project has sent web vitals spans used by Insights',
    }),
    hasInsightsCaches: t.Boolean({
      description: 'Whether the project has sent cache spans used by Insights',
    }),
    hasInsightsQueues: t.Boolean({
      description: 'Whether the project has sent queue spans used by Insights',
    }),
    hasInsightsAgentMonitoring: t.Boolean({
      description: 'Whether the project has sent AI agent spans used by Insights',
    }),
    hasInsightsMCP: t.Boolean({
      description: 'Whether the project has sent MCP spans used by Insights',
    }),
    hasLogs: t.Boolean({
      description: 'Whether the project has sent logs. Always true outside sentry.io',
    }),
    hasTraceMetrics: t.Boolean({
      description: 'Whether the project has sent trace metrics. Always true outside sentry.io',
    }),
    team: t.Union([
      t.Object(
        {
          id: t.String({ pattern: '^[0-9]+$', description: 'ID of the team' }),
          name: t.String({ description: 'Name of the team' }),
          slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', description: 'Slug of the team' }),
        },
        { description: 'First team with access to the project; use teams instead' },
      ),
      t.Null(),
    ]),
    teams: t.Array(
      t.Object({
        id: t.String({ pattern: '^[0-9]+$', description: 'ID of the team' }),
        name: t.String({ description: 'Name of the team' }),
        slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', description: 'Slug of the team' }),
      }),
      { description: 'Teams with access to the project' },
    ),
    platforms: t.Array(t.String(), { description: "Platforms seen in the project's events" }),
    hasUserReports: t.Boolean({ description: 'Whether the project has received user reports' }),
    environments: t.Array(t.String(), { description: "Environments seen in the project's events" }),
    latestRelease: t.Union([
      t.Object(
        { version: t.String({ description: 'Version of the release' }) },
        { description: 'Latest release of the project' },
      ),
      t.Null(),
    ]),
  }),
} as const

export type TeamsModel = { [k in keyof typeof TeamsModel]: UnwrapSchema<(typeof TeamsModel)[k]> }
