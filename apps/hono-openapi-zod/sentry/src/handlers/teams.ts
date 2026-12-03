import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  id: z
                    .string()
                    .regex(/^[0-9]+$/)
                    .meta({ description: 'Team ID' }),
                  slug: z
                    .string()
                    .regex(/^[-a-zA-Z0-9_]+$/)
                    .meta({ description: 'Team slug, unique within the organization' }),
                  name: z.string().meta({ description: 'Display name of the team' }),
                  dateCreated: z.iso
                    .datetime({ offset: true })
                    .nullable()
                    .meta({ description: 'When the team was created (ISO 8601)' }),
                  isMember: z
                    .boolean()
                    .meta({ description: 'Whether the requesting user is a member of the team' }),
                  teamRole: z
                    .string()
                    .nullable()
                    .meta({ description: "The requesting user's role in the team" }),
                  flags: z
                    .record(z.string(), z.boolean())
                    .meta({
                      description:
                        'Team flags. idp:provisioned is true when the team is managed by an identity provider through SCIM',
                    }),
                  access: z
                    .array(z.string())
                    .meta({
                      description:
                        'Scopes the requesting user has on the team through their team role. Empty if the user has no access',
                    }),
                  hasAccess: z
                    .boolean()
                    .meta({
                      description:
                        'Whether the requesting user can access the team, as a member, through open membership or through an organization role with access to all teams',
                    }),
                  isPending: z
                    .boolean()
                    .meta({
                      description:
                        'Whether the requesting user has a pending request to join the team',
                    }),
                  memberCount: z.int().meta({ description: 'Number of members in the team' }),
                  avatar: z
                    .object({
                      avatarType: z
                        .enum(['letter_avatar', 'upload', 'gravatar'])
                        .meta({ description: 'Avatar type' })
                        .exactOptional(),
                      avatarUuid: z
                        .string()
                        .regex(/^[0-9a-f]{32}$/)
                        .nullable()
                        .meta({ description: 'ID of the uploaded avatar image, or null' })
                        .exactOptional(),
                      avatarUrl: z
                        .string()
                        .nullable()
                        .meta({ description: 'URL of the avatar image, or null if none is set' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Team avatar' }),
                  externalTeams: z
                    .array(
                      z.object({
                        externalId: z
                          .string()
                          .meta({ description: 'ID of the user or team in the provider' })
                          .exactOptional(),
                        userId: z
                          .string()
                          .meta({
                            description: 'ID of the Sentry user. Only set for user mappings',
                          })
                          .exactOptional(),
                        teamId: z
                          .string()
                          .meta({
                            description: 'ID of the Sentry team. Only set for team mappings',
                          })
                          .exactOptional(),
                        id: z.string().meta({ description: 'ID of the external actor mapping' }),
                        provider: z
                          .string()
                          .meta({
                            description: 'Provider of the external actor, such as github or slack',
                          }),
                        externalName: z
                          .string()
                          .meta({
                            description:
                              'Name of the user or team in the provider, such as @octocat',
                          }),
                        integrationId: z
                          .string()
                          .meta({ description: 'ID of the integration the mapping belongs to' }),
                      }),
                    )
                    .meta({
                      description:
                        'Teams in external providers, such as Slack or GitHub, that are linked to this team',
                    })
                    .exactOptional(),
                  organization: z
                    .object({
                      features: z
                        .array(z.string())
                        .meta({ description: 'Features enabled for the organization' })
                        .exactOptional(),
                      extraOptions: z
                        .record(z.string(), z.record(z.string(), z.any()))
                        .meta({ description: 'Server-wide options that the Sentry UI reads' })
                        .exactOptional(),
                      access: z
                        .array(z.string())
                        .meta({ description: 'Scopes the requesting user has in the organization' })
                        .exactOptional(),
                      onboardingTasks: z
                        .array(
                          z.object({
                            task: z
                              .string()
                              .nullable()
                              .meta({ description: 'Onboarding task key, such as create_project' }),
                            status: z
                              .string()
                              .meta({ description: 'Task status: complete or skipped' }),
                            completionSeen: z.iso
                              .datetime({ offset: true })
                              .nullable()
                              .meta({
                                description:
                                  "When the task's completion was marked as seen, or null",
                              }),
                            dateCompleted: z.iso
                              .datetime({ offset: true })
                              .meta({ description: 'When the task was completed or skipped' }),
                            data: z
                              .object({
                                invited_member_id: z
                                  .int()
                                  .meta({
                                    description:
                                      'ID of the member whose invite completed the invite_member task',
                                  })
                                  .exactOptional(),
                                platform: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description:
                                      'Platform of the first event, for the first_event task',
                                  })
                                  .exactOptional(),
                                plugin: z
                                  .string()
                                  .meta({ description: 'Slug of the plugin enabled for the task' })
                                  .exactOptional(),
                                providers: z
                                  .array(z.string())
                                  .meta({
                                    description:
                                      'Integration providers installed for the integrations task',
                                  })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  "Data recorded for the task. Most tasks record none, so it's often empty",
                              }),
                          }),
                        )
                        .meta({
                          description: 'Onboarding tasks the organization has completed or skipped',
                        })
                        .exactOptional(),
                      id: z
                        .string()
                        .regex(/^[0-9]+$/)
                        .meta({ description: 'Organization ID' }),
                      slug: z
                        .string()
                        .regex(/^[-a-zA-Z0-9_]+$/)
                        .meta({ description: 'Organization slug' }),
                      status: z
                        .object({
                          id: z
                            .string()
                            .meta({
                              description:
                                'Status ID: active, pending_deletion, deletion_in_progress or relocation_pending_approval',
                            }),
                          name: z
                            .string()
                            .meta({
                              description: 'Status label, such as active or pending deletion',
                            }),
                        })
                        .meta({ description: 'Organization status' }),
                      name: z
                        .string()
                        .meta({
                          description: 'Organization name, or its slug when it has no name',
                        }),
                      dateCreated: z.iso
                        .datetime({ offset: true })
                        .meta({ description: 'When the organization was created (ISO 8601)' }),
                      isEarlyAdopter: z
                        .boolean()
                        .meta({ description: 'Whether the organization is an early adopter' }),
                      require2FA: z
                        .boolean()
                        .meta({
                          description: 'Whether members must use two-factor authentication',
                        }),
                      avatar: z
                        .object({
                          avatarType: z
                            .enum(['letter_avatar', 'upload', 'gravatar'])
                            .meta({ description: 'Avatar type' })
                            .exactOptional(),
                          avatarUuid: z
                            .string()
                            .regex(/^[0-9a-f]{32}$/)
                            .nullable()
                            .meta({ description: 'ID of the uploaded avatar image, or null' })
                            .exactOptional(),
                          avatarUrl: z
                            .string()
                            .nullable()
                            .meta({
                              description: 'URL of the avatar image, or null if none is set',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Organization avatar' }),
                      links: z
                        .object({
                          organizationUrl: z
                            .string()
                            .meta({ description: 'Base URL of the organization' }),
                          regionUrl: z
                            .string()
                            .meta({
                              description: "Base URL of the API for the organization's region",
                            }),
                        })
                        .meta({ description: 'Organization and region URLs' }),
                      hasAuthProvider: z
                        .boolean()
                        .meta({ description: 'Whether SSO is configured for the organization' }),
                      allowMemberInvite: z
                        .boolean()
                        .meta({ description: 'Whether members can invite other members' }),
                      allowMemberProjectCreation: z
                        .boolean()
                        .meta({ description: 'Whether members can create projects' }),
                      allowSuperuserAccess: z
                        .boolean()
                        .meta({
                          description: 'Whether Sentry superusers can access the organization',
                        }),
                    })
                    .meta({ description: 'Organization the team belongs to' })
                    .exactOptional(),
                  projects: z
                    .array(
                      z.object({
                        stats: z
                          .union([z.array(z.array(z.int())), z.record(z.string(), z.int())])
                          .meta({
                            description:
                              'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
                          })
                          .exactOptional(),
                        transactionStats: z
                          .array(z.array(z.int()))
                          .meta({
                            description:
                              'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
                          })
                          .exactOptional(),
                        sessionStats: z
                          .object({
                            currentCrashFreeRate: z
                              .number()
                              .nullable()
                              .meta({
                                description:
                                  "Crash-free rate in the current period, as a percentage. Null when there's no session data",
                              }),
                            previousCrashFreeRate: z
                              .number()
                              .nullable()
                              .meta({
                                description:
                                  "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
                              }),
                            hasHealthData: z
                              .boolean()
                              .meta({
                                description:
                                  'Whether the project has release health (session) data',
                              }),
                          })
                          .meta({
                            description:
                              'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
                          })
                          .exactOptional(),
                        id: z
                          .string()
                          .regex(/^[0-9]+$/)
                          .meta({ description: 'ID of the project' }),
                        slug: z
                          .string()
                          .regex(/^[-a-zA-Z0-9_]+$/)
                          .meta({ description: 'Slug of the project' }),
                        name: z.string().meta({ description: 'Name of the project' }),
                        platform: z
                          .string()
                          .nullable()
                          .meta({ description: 'Platform of the project' }),
                        dateCreated: z.iso
                          .datetime({ offset: true })
                          .meta({ description: 'When the project was created (ISO 8601)' }),
                        isBookmarked: z
                          .boolean()
                          .meta({
                            description: 'Whether the requesting user bookmarked the project',
                          }),
                        isMember: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the requesting user is a member of a team with access to the project',
                          }),
                        features: z
                          .array(z.string())
                          .meta({ description: 'Features enabled for the project' }),
                        firstEvent: z.iso
                          .datetime({ offset: true })
                          .nullable()
                          .meta({
                            description: 'When the project received its first event (ISO 8601)',
                          }),
                        firstTransactionEvent: z
                          .boolean()
                          .meta({ description: 'Whether the project has sent transactions' }),
                        access: z
                          .array(z.string())
                          .meta({
                            description:
                              'Scopes the requesting user has on the project through team membership and organization role',
                          }),
                        hasAccess: z
                          .boolean()
                          .meta({
                            description: 'Whether the requesting user has access to the project',
                          }),
                        hasFeedbacks: z
                          .boolean()
                          .meta({ description: 'Whether the project has sent user feedback' }),
                        hasFlags: z
                          .boolean()
                          .meta({ description: 'Whether the project has sent feature flags' }),
                        hasMinifiedStackTrace: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the project has sent an event with a minified stack trace',
                          }),
                        hasMonitors: z
                          .boolean()
                          .meta({ description: 'Whether the project has cron monitors' }),
                        hasNewFeedbacks: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the project has sent user feedback from the user feedback widget',
                          }),
                        hasProfiles: z
                          .boolean()
                          .meta({ description: 'Whether the project has sent profiles' }),
                        hasReplays: z
                          .boolean()
                          .meta({ description: 'Whether the project has sent replays' }),
                        hasSessions: z
                          .boolean()
                          .meta({ description: 'Whether the project has sent sessions' }),
                        hasInsightsHttp: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the project has sent HTTP request spans used by Insights',
                          }),
                        hasInsightsDb: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the project has sent database spans used by Insights',
                          }),
                        hasInsightsAssets: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the project has sent asset spans used by Insights',
                          }),
                        hasInsightsAppStart: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the project has sent app start spans used by Insights',
                          }),
                        hasInsightsScreenLoad: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the project has sent screen load spans used by Insights',
                          }),
                        hasInsightsVitals: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the project has sent web vitals spans used by Insights',
                          }),
                        hasInsightsCaches: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the project has sent cache spans used by Insights',
                          }),
                        hasInsightsQueues: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the project has sent queue spans used by Insights',
                          }),
                        hasInsightsAgentMonitoring: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the project has sent AI agent spans used by Insights',
                          }),
                        hasInsightsMCP: z
                          .boolean()
                          .meta({
                            description: 'Whether the project has sent MCP spans used by Insights',
                          }),
                        hasLogs: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the project has sent logs. Always true outside sentry.io',
                          }),
                        hasTraceMetrics: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the project has sent trace metrics. Always true outside sentry.io',
                          }),
                        isInternal: z
                          .boolean()
                          .meta({
                            description:
                              "Whether this is the Sentry install's own internal project",
                          }),
                        isPublic: z
                          .boolean()
                          .meta({ description: 'Whether the project is public' }),
                        avatar: z
                          .object({
                            avatarType: z
                              .enum(['letter_avatar', 'upload', 'gravatar'])
                              .meta({ description: 'Avatar type' })
                              .exactOptional(),
                            avatarUuid: z
                              .string()
                              .regex(/^[0-9a-f]{32}$/)
                              .nullable()
                              .meta({ description: 'ID of the uploaded avatar image, or null' })
                              .exactOptional(),
                            avatarUrl: z
                              .string()
                              .nullable()
                              .meta({
                                description: 'URL of the avatar image, or null if none is set',
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Avatar of the project. Always a letter avatar' }),
                        color: z
                          .string()
                          .meta({
                            description:
                              'Hex color code for the project, derived from its slug unless set explicitly',
                          }),
                        status: z
                          .string()
                          .meta({
                            description: 'Status of the project: active, deleted, or unknown',
                          }),
                      }),
                    )
                    .meta({ description: 'Projects the team has access to' })
                    .exactOptional(),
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
    validator(
      'param',
      z.object({ organization_id_or_slug: z.string(), team_id_or_slug: z.string() }),
    ),
    validator(
      'query',
      z.object({ expand: z.string().exactOptional(), collapse: z.string().exactOptional() }),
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
                z.object({
                  id: z
                    .string()
                    .regex(/^[0-9]+$/)
                    .meta({ description: 'Team ID' }),
                  slug: z
                    .string()
                    .regex(/^[-a-zA-Z0-9_]+$/)
                    .meta({ description: 'Team slug, unique within the organization' }),
                  name: z.string().meta({ description: 'Display name of the team' }),
                  dateCreated: z.iso
                    .datetime({ offset: true })
                    .nullable()
                    .meta({ description: 'When the team was created (ISO 8601)' }),
                  isMember: z
                    .boolean()
                    .meta({ description: 'Whether the requesting user is a member of the team' }),
                  teamRole: z
                    .string()
                    .nullable()
                    .meta({ description: "The requesting user's role in the team" }),
                  flags: z
                    .record(z.string(), z.boolean())
                    .meta({
                      description:
                        'Team flags. idp:provisioned is true when the team is managed by an identity provider through SCIM',
                    }),
                  access: z
                    .array(z.string())
                    .meta({
                      description:
                        'Scopes the requesting user has on the team through their team role. Empty if the user has no access',
                    }),
                  hasAccess: z
                    .boolean()
                    .meta({
                      description:
                        'Whether the requesting user can access the team, as a member, through open membership or through an organization role with access to all teams',
                    }),
                  isPending: z
                    .boolean()
                    .meta({
                      description:
                        'Whether the requesting user has a pending request to join the team',
                    }),
                  memberCount: z.int().meta({ description: 'Number of members in the team' }),
                  avatar: z
                    .object({
                      avatarType: z
                        .enum(['letter_avatar', 'upload', 'gravatar'])
                        .meta({ description: 'Avatar type' })
                        .exactOptional(),
                      avatarUuid: z
                        .string()
                        .regex(/^[0-9a-f]{32}$/)
                        .nullable()
                        .meta({ description: 'ID of the uploaded avatar image, or null' })
                        .exactOptional(),
                      avatarUrl: z
                        .string()
                        .nullable()
                        .meta({ description: 'URL of the avatar image, or null if none is set' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Team avatar' }),
                  externalTeams: z
                    .array(
                      z.object({
                        externalId: z
                          .string()
                          .meta({ description: 'ID of the user or team in the provider' })
                          .exactOptional(),
                        userId: z
                          .string()
                          .meta({
                            description: 'ID of the Sentry user. Only set for user mappings',
                          })
                          .exactOptional(),
                        teamId: z
                          .string()
                          .meta({
                            description: 'ID of the Sentry team. Only set for team mappings',
                          })
                          .exactOptional(),
                        id: z.string().meta({ description: 'ID of the external actor mapping' }),
                        provider: z
                          .string()
                          .meta({
                            description: 'Provider of the external actor, such as github or slack',
                          }),
                        externalName: z
                          .string()
                          .meta({
                            description:
                              'Name of the user or team in the provider, such as @octocat',
                          }),
                        integrationId: z
                          .string()
                          .meta({ description: 'ID of the integration the mapping belongs to' }),
                      }),
                    )
                    .meta({
                      description:
                        'Teams in external providers, such as Slack or GitHub, that are linked to this team',
                    })
                    .exactOptional(),
                  organization: z
                    .object({
                      features: z
                        .array(z.string())
                        .meta({ description: 'Features enabled for the organization' })
                        .exactOptional(),
                      extraOptions: z
                        .record(z.string(), z.record(z.string(), z.any()))
                        .meta({ description: 'Server-wide options that the Sentry UI reads' })
                        .exactOptional(),
                      access: z
                        .array(z.string())
                        .meta({ description: 'Scopes the requesting user has in the organization' })
                        .exactOptional(),
                      onboardingTasks: z
                        .array(
                          z.object({
                            task: z
                              .string()
                              .nullable()
                              .meta({ description: 'Onboarding task key, such as create_project' }),
                            status: z
                              .string()
                              .meta({ description: 'Task status: complete or skipped' }),
                            completionSeen: z.iso
                              .datetime({ offset: true })
                              .nullable()
                              .meta({
                                description:
                                  "When the task's completion was marked as seen, or null",
                              }),
                            dateCompleted: z.iso
                              .datetime({ offset: true })
                              .meta({ description: 'When the task was completed or skipped' }),
                            data: z
                              .object({
                                invited_member_id: z
                                  .int()
                                  .meta({
                                    description:
                                      'ID of the member whose invite completed the invite_member task',
                                  })
                                  .exactOptional(),
                                platform: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description:
                                      'Platform of the first event, for the first_event task',
                                  })
                                  .exactOptional(),
                                plugin: z
                                  .string()
                                  .meta({ description: 'Slug of the plugin enabled for the task' })
                                  .exactOptional(),
                                providers: z
                                  .array(z.string())
                                  .meta({
                                    description:
                                      'Integration providers installed for the integrations task',
                                  })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  "Data recorded for the task. Most tasks record none, so it's often empty",
                              }),
                          }),
                        )
                        .meta({
                          description: 'Onboarding tasks the organization has completed or skipped',
                        })
                        .exactOptional(),
                      id: z
                        .string()
                        .regex(/^[0-9]+$/)
                        .meta({ description: 'Organization ID' }),
                      slug: z
                        .string()
                        .regex(/^[-a-zA-Z0-9_]+$/)
                        .meta({ description: 'Organization slug' }),
                      status: z
                        .object({
                          id: z
                            .string()
                            .meta({
                              description:
                                'Status ID: active, pending_deletion, deletion_in_progress or relocation_pending_approval',
                            }),
                          name: z
                            .string()
                            .meta({
                              description: 'Status label, such as active or pending deletion',
                            }),
                        })
                        .meta({ description: 'Organization status' }),
                      name: z
                        .string()
                        .meta({
                          description: 'Organization name, or its slug when it has no name',
                        }),
                      dateCreated: z.iso
                        .datetime({ offset: true })
                        .meta({ description: 'When the organization was created (ISO 8601)' }),
                      isEarlyAdopter: z
                        .boolean()
                        .meta({ description: 'Whether the organization is an early adopter' }),
                      require2FA: z
                        .boolean()
                        .meta({
                          description: 'Whether members must use two-factor authentication',
                        }),
                      avatar: z
                        .object({
                          avatarType: z
                            .enum(['letter_avatar', 'upload', 'gravatar'])
                            .meta({ description: 'Avatar type' })
                            .exactOptional(),
                          avatarUuid: z
                            .string()
                            .regex(/^[0-9a-f]{32}$/)
                            .nullable()
                            .meta({ description: 'ID of the uploaded avatar image, or null' })
                            .exactOptional(),
                          avatarUrl: z
                            .string()
                            .nullable()
                            .meta({
                              description: 'URL of the avatar image, or null if none is set',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Organization avatar' }),
                      links: z
                        .object({
                          organizationUrl: z
                            .string()
                            .meta({ description: 'Base URL of the organization' }),
                          regionUrl: z
                            .string()
                            .meta({
                              description: "Base URL of the API for the organization's region",
                            }),
                        })
                        .meta({ description: 'Organization and region URLs' }),
                      hasAuthProvider: z
                        .boolean()
                        .meta({ description: 'Whether SSO is configured for the organization' }),
                      allowMemberInvite: z
                        .boolean()
                        .meta({ description: 'Whether members can invite other members' }),
                      allowMemberProjectCreation: z
                        .boolean()
                        .meta({ description: 'Whether members can create projects' }),
                      allowSuperuserAccess: z
                        .boolean()
                        .meta({
                          description: 'Whether Sentry superusers can access the organization',
                        }),
                    })
                    .meta({ description: 'Organization the team belongs to' })
                    .exactOptional(),
                  projects: z
                    .array(
                      z.object({
                        stats: z
                          .union([z.array(z.array(z.int())), z.record(z.string(), z.int())])
                          .meta({
                            description:
                              'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
                          })
                          .exactOptional(),
                        transactionStats: z
                          .array(z.array(z.int()))
                          .meta({
                            description:
                              'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
                          })
                          .exactOptional(),
                        sessionStats: z
                          .object({
                            currentCrashFreeRate: z
                              .number()
                              .nullable()
                              .meta({
                                description:
                                  "Crash-free rate in the current period, as a percentage. Null when there's no session data",
                              }),
                            previousCrashFreeRate: z
                              .number()
                              .nullable()
                              .meta({
                                description:
                                  "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
                              }),
                            hasHealthData: z
                              .boolean()
                              .meta({
                                description:
                                  'Whether the project has release health (session) data',
                              }),
                          })
                          .meta({
                            description:
                              'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
                          })
                          .exactOptional(),
                        id: z
                          .string()
                          .regex(/^[0-9]+$/)
                          .meta({ description: 'ID of the project' }),
                        slug: z
                          .string()
                          .regex(/^[-a-zA-Z0-9_]+$/)
                          .meta({ description: 'Slug of the project' }),
                        name: z.string().meta({ description: 'Name of the project' }),
                        platform: z
                          .string()
                          .nullable()
                          .meta({ description: 'Platform of the project' }),
                        dateCreated: z.iso
                          .datetime({ offset: true })
                          .meta({ description: 'When the project was created (ISO 8601)' }),
                        isBookmarked: z
                          .boolean()
                          .meta({
                            description: 'Whether the requesting user bookmarked the project',
                          }),
                        isMember: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the requesting user is a member of a team with access to the project',
                          }),
                        features: z
                          .array(z.string())
                          .meta({ description: 'Features enabled for the project' }),
                        firstEvent: z.iso
                          .datetime({ offset: true })
                          .nullable()
                          .meta({
                            description: 'When the project received its first event (ISO 8601)',
                          }),
                        firstTransactionEvent: z
                          .boolean()
                          .meta({ description: 'Whether the project has sent transactions' }),
                        access: z
                          .array(z.string())
                          .meta({
                            description:
                              'Scopes the requesting user has on the project through team membership and organization role',
                          }),
                        hasAccess: z
                          .boolean()
                          .meta({
                            description: 'Whether the requesting user has access to the project',
                          }),
                        hasFeedbacks: z
                          .boolean()
                          .meta({ description: 'Whether the project has sent user feedback' }),
                        hasFlags: z
                          .boolean()
                          .meta({ description: 'Whether the project has sent feature flags' }),
                        hasMinifiedStackTrace: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the project has sent an event with a minified stack trace',
                          }),
                        hasMonitors: z
                          .boolean()
                          .meta({ description: 'Whether the project has cron monitors' }),
                        hasNewFeedbacks: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the project has sent user feedback from the user feedback widget',
                          }),
                        hasProfiles: z
                          .boolean()
                          .meta({ description: 'Whether the project has sent profiles' }),
                        hasReplays: z
                          .boolean()
                          .meta({ description: 'Whether the project has sent replays' }),
                        hasSessions: z
                          .boolean()
                          .meta({ description: 'Whether the project has sent sessions' }),
                        hasInsightsHttp: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the project has sent HTTP request spans used by Insights',
                          }),
                        hasInsightsDb: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the project has sent database spans used by Insights',
                          }),
                        hasInsightsAssets: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the project has sent asset spans used by Insights',
                          }),
                        hasInsightsAppStart: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the project has sent app start spans used by Insights',
                          }),
                        hasInsightsScreenLoad: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the project has sent screen load spans used by Insights',
                          }),
                        hasInsightsVitals: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the project has sent web vitals spans used by Insights',
                          }),
                        hasInsightsCaches: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the project has sent cache spans used by Insights',
                          }),
                        hasInsightsQueues: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the project has sent queue spans used by Insights',
                          }),
                        hasInsightsAgentMonitoring: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the project has sent AI agent spans used by Insights',
                          }),
                        hasInsightsMCP: z
                          .boolean()
                          .meta({
                            description: 'Whether the project has sent MCP spans used by Insights',
                          }),
                        hasLogs: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the project has sent logs. Always true outside sentry.io',
                          }),
                        hasTraceMetrics: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the project has sent trace metrics. Always true outside sentry.io',
                          }),
                        isInternal: z
                          .boolean()
                          .meta({
                            description:
                              "Whether this is the Sentry install's own internal project",
                          }),
                        isPublic: z
                          .boolean()
                          .meta({ description: 'Whether the project is public' }),
                        avatar: z
                          .object({
                            avatarType: z
                              .enum(['letter_avatar', 'upload', 'gravatar'])
                              .meta({ description: 'Avatar type' })
                              .exactOptional(),
                            avatarUuid: z
                              .string()
                              .regex(/^[0-9a-f]{32}$/)
                              .nullable()
                              .meta({ description: 'ID of the uploaded avatar image, or null' })
                              .exactOptional(),
                            avatarUrl: z
                              .string()
                              .nullable()
                              .meta({
                                description: 'URL of the avatar image, or null if none is set',
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Avatar of the project. Always a letter avatar' }),
                        color: z
                          .string()
                          .meta({
                            description:
                              'Hex color code for the project, derived from its slug unless set explicitly',
                          }),
                        status: z
                          .string()
                          .meta({
                            description: 'Status of the project: active, deleted, or unknown',
                          }),
                      }),
                    )
                    .meta({ description: 'Projects the team has access to' })
                    .exactOptional(),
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
    validator(
      'param',
      z.object({ organization_id_or_slug: z.string(), team_id_or_slug: z.string() }),
    ),
    validator(
      'json',
      z
        .object({
          slug: z
            .string()
            .regex(/^(?![0-9]+$)[a-z0-9_\-]+$/)
            .max(50)
            .meta({ description: 'Uniquely identifies a team. This is must be available.' }),
          name: z.string().max(64).meta({ description: 'The name of the team.' }).exactOptional(),
        })
        .meta({
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        }),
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
      z.object({ organization_id_or_slug: z.string(), team_id_or_slug: z.string() }),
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
                z.object({
                  externalId: z
                    .string()
                    .meta({ description: 'ID of the user or team in the provider' })
                    .exactOptional(),
                  userId: z
                    .string()
                    .meta({ description: 'ID of the Sentry user. Only set for user mappings' })
                    .exactOptional(),
                  teamId: z
                    .string()
                    .meta({ description: 'ID of the Sentry team. Only set for team mappings' })
                    .exactOptional(),
                  id: z.string().meta({ description: 'ID of the external actor mapping' }),
                  provider: z
                    .string()
                    .meta({
                      description: 'Provider of the external actor, such as github or slack',
                    }),
                  externalName: z
                    .string()
                    .meta({
                      description: 'Name of the user or team in the provider, such as @octocat',
                    }),
                  integrationId: z
                    .string()
                    .meta({ description: 'ID of the integration the mapping belongs to' }),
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
                z.object({
                  externalId: z
                    .string()
                    .meta({ description: 'ID of the user or team in the provider' })
                    .exactOptional(),
                  userId: z
                    .string()
                    .meta({ description: 'ID of the Sentry user. Only set for user mappings' })
                    .exactOptional(),
                  teamId: z
                    .string()
                    .meta({ description: 'ID of the Sentry team. Only set for team mappings' })
                    .exactOptional(),
                  id: z.string().meta({ description: 'ID of the external actor mapping' }),
                  provider: z
                    .string()
                    .meta({
                      description: 'Provider of the external actor, such as github or slack',
                    }),
                  externalName: z
                    .string()
                    .meta({
                      description: 'Name of the user or team in the provider, such as @octocat',
                    }),
                  integrationId: z
                    .string()
                    .meta({ description: 'ID of the integration the mapping belongs to' }),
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
      z.object({ organization_id_or_slug: z.string(), team_id_or_slug: z.string() }),
    ),
    validator(
      'json',
      z
        .object({
          team_id: z
            .int()
            .meta({ description: 'ID of the Sentry team to link to the external team.' }),
          external_name: z.string().meta({ description: 'The associated name for the provider.' }),
          provider: z
            .enum([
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
            ])
            .meta({
              description:
                'The provider of the external actor.\n\n* `github`\n* `github_enterprise`\n* `jira_server`\n* `slack`\n* `slack_staging`\n* `perforce`\n* `gitlab`\n* `cursor_origin`\n* `msteams`\n* `custom_scm`',
            }),
          integration_id: z.int().meta({ description: 'The Integration ID.' }),
          external_id: z
            .string()
            .nullable()
            .meta({ description: 'The associated user ID for provider.' })
            .exactOptional(),
        })
        .meta({
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        }),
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
                z.object({
                  externalId: z
                    .string()
                    .meta({ description: 'ID of the user or team in the provider' })
                    .exactOptional(),
                  userId: z
                    .string()
                    .meta({ description: 'ID of the Sentry user. Only set for user mappings' })
                    .exactOptional(),
                  teamId: z
                    .string()
                    .meta({ description: 'ID of the Sentry team. Only set for team mappings' })
                    .exactOptional(),
                  id: z.string().meta({ description: 'ID of the external actor mapping' }),
                  provider: z
                    .string()
                    .meta({
                      description: 'Provider of the external actor, such as github or slack',
                    }),
                  externalName: z
                    .string()
                    .meta({
                      description: 'Name of the user or team in the provider, such as @octocat',
                    }),
                  integrationId: z
                    .string()
                    .meta({ description: 'ID of the integration the mapping belongs to' }),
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
      z.object({
        organization_id_or_slug: z.string(),
        team_id_or_slug: z.string(),
        external_team_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'json',
      z
        .object({
          team_id: z
            .int()
            .meta({ description: 'ID of the Sentry team to link to the external team.' }),
          external_name: z.string().meta({ description: 'The associated name for the provider.' }),
          provider: z
            .enum([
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
            ])
            .meta({
              description:
                'The provider of the external actor.\n\n* `github`\n* `github_enterprise`\n* `jira_server`\n* `slack`\n* `slack_staging`\n* `perforce`\n* `gitlab`\n* `cursor_origin`\n* `msteams`\n* `custom_scm`',
            }),
          integration_id: z.int().meta({ description: 'The Integration ID.' }),
          external_id: z
            .string()
            .nullable()
            .meta({ description: 'The associated user ID for provider.' })
            .exactOptional(),
        })
        .meta({
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        }),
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
      z.object({
        organization_id_or_slug: z.string(),
        team_id_or_slug: z.string(),
        external_team_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
                z.array(
                  z.object({
                    externalUsers: z
                      .array(
                        z.object({
                          externalId: z
                            .string()
                            .meta({ description: 'ID of the user or team in the provider' })
                            .exactOptional(),
                          userId: z
                            .string()
                            .meta({
                              description: 'ID of the Sentry user. Only set for user mappings',
                            })
                            .exactOptional(),
                          teamId: z
                            .string()
                            .meta({
                              description: 'ID of the Sentry team. Only set for team mappings',
                            })
                            .exactOptional(),
                          id: z.string().meta({ description: 'ID of the external actor mapping' }),
                          provider: z
                            .string()
                            .meta({
                              description:
                                'Provider of the external actor, such as github or slack',
                            }),
                          externalName: z
                            .string()
                            .meta({
                              description:
                                'Name of the user or team in the provider, such as @octocat',
                            }),
                          integrationId: z
                            .string()
                            .meta({ description: 'ID of the integration the mapping belongs to' }),
                        }),
                      )
                      .meta({
                        description:
                          "Users in external providers, such as Slack or GitHub, linked to the member's user. Included only when requested",
                      })
                      .exactOptional(),
                    role: z
                      .string()
                      .meta({ description: 'Deprecated. Use orgRole' })
                      .exactOptional(),
                    roleName: z
                      .string()
                      .meta({ description: "Deprecated. Name of the member's organization role" })
                      .exactOptional(),
                    id: z.string().meta({ description: 'Organization member ID' }),
                    email: z
                      .string()
                      .meta({
                        description:
                          "Email address of the member's user, or the invited email address if they have no account yet",
                      }),
                    name: z
                      .string()
                      .meta({
                        description:
                          "Display name of the member's user, or their email address if they have no account yet",
                      }),
                    user: z
                      .object({
                        identities: z
                          .array(
                            z.object({
                              id: z.string().meta({ description: 'SSO identity ID' }),
                              name: z
                                .string()
                                .meta({ description: "User's identifier at the auth provider" }),
                              organization: z
                                .object({
                                  slug: z.string().meta({ description: 'Organization slug' }),
                                  name: z.string().meta({ description: 'Organization name' }),
                                })
                                .meta({ description: 'Organization the auth provider belongs to' }),
                              provider: z
                                .object({
                                  id: z
                                    .string()
                                    .meta({
                                      description: 'Auth provider key, such as google or saml2',
                                    }),
                                  name: z
                                    .string()
                                    .meta({ description: 'Display name of the auth provider' }),
                                })
                                .meta({ description: 'Auth provider of the identity' }),
                              dateVerified: z.iso
                                .datetime({ offset: true })
                                .meta({
                                  description:
                                    'When the identity was last verified by signing in through the auth provider',
                                }),
                              dateSynced: z.iso
                                .datetime({ offset: true })
                                .meta({
                                  description:
                                    'When the identity was last synced from the auth provider',
                                }),
                            }),
                          )
                          .meta({
                            description:
                              'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                          })
                          .exactOptional(),
                        avatar: z
                          .object({
                            avatarType: z
                              .enum(['letter_avatar', 'upload', 'gravatar'])
                              .meta({ description: 'Avatar type' })
                              .exactOptional(),
                            avatarUuid: z
                              .string()
                              .regex(/^[0-9a-f]{32}$/)
                              .nullable()
                              .meta({ description: 'ID of the uploaded avatar image, or null' })
                              .exactOptional(),
                            avatarUrl: z
                              .string()
                              .nullable()
                              .meta({
                                description: 'URL of the avatar image, or null if none is set',
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'User avatar' })
                          .exactOptional(),
                        authenticators: z
                          .array(
                            z.object({
                              id: z.string().meta({ description: 'Authenticator ID' }),
                              type: z
                                .string()
                                .meta({
                                  description:
                                    'Authenticator type, such as totp, sms, u2f or recovery',
                                }),
                              name: z
                                .string()
                                .meta({ description: 'Display name of the authenticator type' }),
                              dateCreated: z.iso
                                .datetime({ offset: true })
                                .meta({ description: 'When the authenticator was added' }),
                              dateUsed: z.iso
                                .datetime({ offset: true })
                                .nullable()
                                .meta({
                                  description: 'When the authenticator was last used, or null',
                                }),
                            }),
                          )
                          .meta({
                            description:
                              'Two-factor authenticators of the user, without backup methods such as recovery codes',
                          })
                          .exactOptional(),
                        canReset2fa: z
                          .boolean()
                          .meta({
                            description:
                              "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                          })
                          .exactOptional(),
                        id: z
                          .string()
                          .regex(/^[0-9]+$/)
                          .meta({ description: 'User ID' }),
                        name: z
                          .string()
                          .meta({
                            description:
                              "Display name: the user's name, or their email or username if no name is set",
                          }),
                        username: z.string().meta({ description: 'Username' }),
                        email: z.string().meta({ description: 'Primary email address' }),
                        avatarUrl: z
                          .string()
                          .meta({ description: 'Gravatar URL for the primary email address' }),
                        isActive: z
                          .boolean()
                          .meta({ description: 'Whether the account is active' }),
                        isSuspended: z
                          .boolean()
                          .meta({
                            description:
                              "Whether the account is suspended. Suspended users can't sign in",
                          }),
                        hasPasswordAuth: z
                          .boolean()
                          .meta({ description: 'Whether the user has a password set' }),
                        isManaged: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the account is managed, which stops the user from changing their username, password and similar details',
                          }),
                        dateJoined: z.iso
                          .datetime({ offset: true })
                          .meta({ description: 'When the account was created' }),
                        lastLogin: z.iso
                          .datetime({ offset: true })
                          .nullable()
                          .meta({ description: 'When the user last signed in, or null' }),
                        has2fa: z
                          .boolean()
                          .meta({
                            description: 'Whether the user has two-factor authentication enabled',
                          }),
                        lastActive: z.iso
                          .datetime({ offset: true })
                          .nullable()
                          .meta({ description: 'When the user was last active, or null' }),
                        isSuperuser: z
                          .boolean()
                          .meta({ description: 'Whether the user is a superuser' }),
                        isStaff: z
                          .boolean()
                          .meta({ description: 'Whether the user has staff status' }),
                        experiments: z
                          .record(z.string(), z.string())
                          .meta({ description: 'Deprecated. Always an empty object' }),
                        emails: z
                          .array(
                            z.object({
                              id: z.string().meta({ description: 'Email ID' }),
                              email: z.string().meta({ description: 'Email address' }),
                              is_verified: z
                                .boolean()
                                .meta({ description: 'Whether the email address is verified' }),
                            }),
                          )
                          .meta({
                            description:
                              'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                          }),
                      })
                      .meta({ description: "The member's user" }),
                    orgRole: z
                      .string()
                      .meta({ description: "ID of the member's organization role" }),
                    pending: z
                      .boolean()
                      .meta({
                        description:
                          "Whether the member has no user account linked yet, as with an invite that hasn't been accepted",
                      }),
                    expired: z
                      .boolean()
                      .meta({ description: "Whether the member's invite has expired" }),
                    flags: z
                      .object({
                        'idp:provisioned': z
                          .boolean()
                          .meta({
                            description:
                              "Whether the member is provisioned and managed through the organization's identity provider (SCIM)",
                          }),
                        'idp:role-restricted': z
                          .boolean()
                          .meta({
                            description:
                              "Whether the member's organization role is set by the identity provider through SCIM",
                          }),
                        'sso:linked': z
                          .boolean()
                          .meta({
                            description:
                              "Whether the member has linked their account to the organization's SSO provider",
                          }),
                        'sso:invalid': z
                          .boolean()
                          .meta({ description: "Whether the member's SSO link is invalid" }),
                        'member-limit:restricted': z
                          .boolean()
                          .meta({
                            description:
                              "Whether the member is restricted by the plan's member limit",
                          }),
                        'partnership:restricted': z
                          .boolean()
                          .meta({
                            description:
                              "Whether the member is managed by an active partnership and can't be changed until it ends",
                          }),
                      })
                      .meta({ description: 'Member flags' }),
                    dateCreated: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'When the member was added or invited' }),
                    inviteStatus: z
                      .enum(['approved', 'requested_to_be_invited', 'requested_to_join'])
                      .nullable()
                      .meta({ description: 'Invite status' }),
                    inviterName: z
                      .string()
                      .nullable()
                      .meta({ description: 'Name of the user who invited the member, or null' }),
                    teamRole: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          "ID of the member's team role, or null if the member has the minimum team role from their organization role",
                      }),
                    teamSlug: z.string().meta({ description: 'Slug of the team' }),
                  }),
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
      z.object({ organization_id_or_slug: z.string(), team_id_or_slug: z.string() }),
    ),
    validator('query', z.object({ cursor: z.string().min(1).exactOptional() })),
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
                z.array(
                  z.object({
                    latestDeploys: z
                      .record(z.string(), z.record(z.string(), z.string()))
                      .nullable()
                      .meta({
                        description:
                          'Latest deploy for each environment, keyed by environment name, with its release version and finish time. Omitted when collapsed',
                      })
                      .exactOptional(),
                    options: z
                      .record(z.string(), z.any())
                      .meta({
                        description:
                          'Requested project options, keyed by option name. Only included when options are requested',
                      })
                      .exactOptional(),
                    stats: z
                      .union([z.array(z.array(z.int())), z.record(z.string(), z.int())])
                      .meta({
                        description:
                          'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
                      })
                      .exactOptional(),
                    transactionStats: z
                      .array(z.array(z.int()))
                      .meta({
                        description:
                          'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
                      })
                      .exactOptional(),
                    sessionStats: z
                      .object({
                        currentCrashFreeRate: z
                          .number()
                          .nullable()
                          .meta({
                            description:
                              "Crash-free rate in the current period, as a percentage. Null when there's no session data",
                          }),
                        previousCrashFreeRate: z
                          .number()
                          .nullable()
                          .meta({
                            description:
                              "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
                          }),
                        hasHealthData: z
                          .boolean()
                          .meta({
                            description: 'Whether the project has release health (session) data',
                          }),
                      })
                      .meta({
                        description:
                          'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
                      })
                      .exactOptional(),
                    id: z
                      .string()
                      .regex(/^[0-9]+$/)
                      .meta({ description: 'ID of the project' }),
                    slug: z
                      .string()
                      .regex(/^[-a-zA-Z0-9_]+$/)
                      .meta({ description: 'Slug of the project' }),
                    name: z.string().meta({ description: 'Name of the project' }),
                    platform: z
                      .string()
                      .nullable()
                      .meta({ description: 'Platform of the project' }),
                    dateCreated: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'When the project was created (ISO 8601)' }),
                    isBookmarked: z
                      .boolean()
                      .meta({ description: 'Whether the requesting user bookmarked the project' }),
                    isMember: z
                      .boolean()
                      .meta({
                        description:
                          'Whether the requesting user is a member of a team with access to the project',
                      }),
                    features: z
                      .array(z.string())
                      .meta({ description: 'Features enabled for the project' }),
                    firstEvent: z.iso
                      .datetime({ offset: true })
                      .nullable()
                      .meta({
                        description: 'When the project received its first event (ISO 8601)',
                      }),
                    firstTransactionEvent: z
                      .boolean()
                      .meta({ description: 'Whether the project has sent transactions' }),
                    access: z
                      .array(z.string())
                      .meta({
                        description:
                          'Scopes the requesting user has on the project through team membership and organization role',
                      }),
                    hasAccess: z
                      .boolean()
                      .meta({
                        description: 'Whether the requesting user has access to the project',
                      }),
                    hasFeedbacks: z
                      .boolean()
                      .meta({ description: 'Whether the project has sent user feedback' }),
                    hasFlags: z
                      .boolean()
                      .meta({ description: 'Whether the project has sent feature flags' }),
                    hasMinifiedStackTrace: z
                      .boolean()
                      .meta({
                        description:
                          'Whether the project has sent an event with a minified stack trace',
                      }),
                    hasMonitors: z
                      .boolean()
                      .meta({ description: 'Whether the project has cron monitors' }),
                    hasNewFeedbacks: z
                      .boolean()
                      .meta({
                        description:
                          'Whether the project has sent user feedback from the user feedback widget',
                      }),
                    hasProfiles: z
                      .boolean()
                      .meta({ description: 'Whether the project has sent profiles' }),
                    hasReplays: z
                      .boolean()
                      .meta({ description: 'Whether the project has sent replays' }),
                    hasSessions: z
                      .boolean()
                      .meta({ description: 'Whether the project has sent sessions' }),
                    hasInsightsHttp: z
                      .boolean()
                      .meta({
                        description:
                          'Whether the project has sent HTTP request spans used by Insights',
                      }),
                    hasInsightsDb: z
                      .boolean()
                      .meta({
                        description: 'Whether the project has sent database spans used by Insights',
                      }),
                    hasInsightsAssets: z
                      .boolean()
                      .meta({
                        description: 'Whether the project has sent asset spans used by Insights',
                      }),
                    hasInsightsAppStart: z
                      .boolean()
                      .meta({
                        description:
                          'Whether the project has sent app start spans used by Insights',
                      }),
                    hasInsightsScreenLoad: z
                      .boolean()
                      .meta({
                        description:
                          'Whether the project has sent screen load spans used by Insights',
                      }),
                    hasInsightsVitals: z
                      .boolean()
                      .meta({
                        description:
                          'Whether the project has sent web vitals spans used by Insights',
                      }),
                    hasInsightsCaches: z
                      .boolean()
                      .meta({
                        description: 'Whether the project has sent cache spans used by Insights',
                      }),
                    hasInsightsQueues: z
                      .boolean()
                      .meta({
                        description: 'Whether the project has sent queue spans used by Insights',
                      }),
                    hasInsightsAgentMonitoring: z
                      .boolean()
                      .meta({
                        description: 'Whether the project has sent AI agent spans used by Insights',
                      }),
                    hasInsightsMCP: z
                      .boolean()
                      .meta({
                        description: 'Whether the project has sent MCP spans used by Insights',
                      }),
                    hasLogs: z
                      .boolean()
                      .meta({
                        description:
                          'Whether the project has sent logs. Always true outside sentry.io',
                      }),
                    hasTraceMetrics: z
                      .boolean()
                      .meta({
                        description:
                          'Whether the project has sent trace metrics. Always true outside sentry.io',
                      }),
                    team: z
                      .object({
                        id: z
                          .string()
                          .regex(/^[0-9]+$/)
                          .meta({ description: 'ID of the team' }),
                        name: z.string().meta({ description: 'Name of the team' }),
                        slug: z
                          .string()
                          .regex(/^[-a-zA-Z0-9_]+$/)
                          .meta({ description: 'Slug of the team' }),
                      })
                      .nullable()
                      .meta({
                        description: 'First team with access to the project; use teams instead',
                      }),
                    teams: z
                      .array(
                        z.object({
                          id: z
                            .string()
                            .regex(/^[0-9]+$/)
                            .meta({ description: 'ID of the team' }),
                          name: z.string().meta({ description: 'Name of the team' }),
                          slug: z
                            .string()
                            .regex(/^[-a-zA-Z0-9_]+$/)
                            .meta({ description: 'Slug of the team' }),
                        }),
                      )
                      .meta({ description: 'Teams with access to the project' }),
                    platforms: z
                      .array(z.string())
                      .meta({ description: "Platforms seen in the project's events" }),
                    hasUserReports: z
                      .boolean()
                      .meta({ description: 'Whether the project has received user reports' }),
                    environments: z
                      .array(z.string())
                      .meta({ description: "Environments seen in the project's events" }),
                    latestRelease: z
                      .object({
                        version: z.string().meta({ description: 'Version of the release' }),
                      })
                      .nullable()
                      .meta({ description: 'Latest release of the project' }),
                  }),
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
      z.object({ organization_id_or_slug: z.string(), team_id_or_slug: z.string() }),
    ),
    validator('query', z.object({ cursor: z.string().min(1).exactOptional() })),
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
                z.object({
                  latestDeploys: z
                    .record(z.string(), z.record(z.string(), z.string()))
                    .nullable()
                    .meta({
                      description:
                        'Latest deploy for each environment, keyed by environment name, with its release version and finish time. Omitted when collapsed',
                    })
                    .exactOptional(),
                  options: z
                    .record(z.string(), z.any())
                    .meta({
                      description:
                        'Requested project options, keyed by option name. Only included when options are requested',
                    })
                    .exactOptional(),
                  stats: z
                    .union([z.array(z.array(z.int())), z.record(z.string(), z.int())])
                    .meta({
                      description:
                        'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
                    })
                    .exactOptional(),
                  transactionStats: z
                    .array(z.array(z.int()))
                    .meta({
                      description:
                        'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
                    })
                    .exactOptional(),
                  sessionStats: z
                    .object({
                      currentCrashFreeRate: z
                        .number()
                        .nullable()
                        .meta({
                          description:
                            "Crash-free rate in the current period, as a percentage. Null when there's no session data",
                        }),
                      previousCrashFreeRate: z
                        .number()
                        .nullable()
                        .meta({
                          description:
                            "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
                        }),
                      hasHealthData: z
                        .boolean()
                        .meta({
                          description: 'Whether the project has release health (session) data',
                        }),
                    })
                    .meta({
                      description:
                        'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
                    })
                    .exactOptional(),
                  id: z
                    .string()
                    .regex(/^[0-9]+$/)
                    .meta({ description: 'ID of the project' }),
                  slug: z
                    .string()
                    .regex(/^[-a-zA-Z0-9_]+$/)
                    .meta({ description: 'Slug of the project' }),
                  name: z.string().meta({ description: 'Name of the project' }),
                  platform: z.string().nullable().meta({ description: 'Platform of the project' }),
                  dateCreated: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'When the project was created (ISO 8601)' }),
                  isBookmarked: z
                    .boolean()
                    .meta({ description: 'Whether the requesting user bookmarked the project' }),
                  isMember: z
                    .boolean()
                    .meta({
                      description:
                        'Whether the requesting user is a member of a team with access to the project',
                    }),
                  features: z
                    .array(z.string())
                    .meta({ description: 'Features enabled for the project' }),
                  firstEvent: z.iso
                    .datetime({ offset: true })
                    .nullable()
                    .meta({ description: 'When the project received its first event (ISO 8601)' }),
                  firstTransactionEvent: z
                    .boolean()
                    .meta({ description: 'Whether the project has sent transactions' }),
                  access: z
                    .array(z.string())
                    .meta({
                      description:
                        'Scopes the requesting user has on the project through team membership and organization role',
                    }),
                  hasAccess: z
                    .boolean()
                    .meta({ description: 'Whether the requesting user has access to the project' }),
                  hasFeedbacks: z
                    .boolean()
                    .meta({ description: 'Whether the project has sent user feedback' }),
                  hasFlags: z
                    .boolean()
                    .meta({ description: 'Whether the project has sent feature flags' }),
                  hasMinifiedStackTrace: z
                    .boolean()
                    .meta({
                      description:
                        'Whether the project has sent an event with a minified stack trace',
                    }),
                  hasMonitors: z
                    .boolean()
                    .meta({ description: 'Whether the project has cron monitors' }),
                  hasNewFeedbacks: z
                    .boolean()
                    .meta({
                      description:
                        'Whether the project has sent user feedback from the user feedback widget',
                    }),
                  hasProfiles: z
                    .boolean()
                    .meta({ description: 'Whether the project has sent profiles' }),
                  hasReplays: z
                    .boolean()
                    .meta({ description: 'Whether the project has sent replays' }),
                  hasSessions: z
                    .boolean()
                    .meta({ description: 'Whether the project has sent sessions' }),
                  hasInsightsHttp: z
                    .boolean()
                    .meta({
                      description:
                        'Whether the project has sent HTTP request spans used by Insights',
                    }),
                  hasInsightsDb: z
                    .boolean()
                    .meta({
                      description: 'Whether the project has sent database spans used by Insights',
                    }),
                  hasInsightsAssets: z
                    .boolean()
                    .meta({
                      description: 'Whether the project has sent asset spans used by Insights',
                    }),
                  hasInsightsAppStart: z
                    .boolean()
                    .meta({
                      description: 'Whether the project has sent app start spans used by Insights',
                    }),
                  hasInsightsScreenLoad: z
                    .boolean()
                    .meta({
                      description:
                        'Whether the project has sent screen load spans used by Insights',
                    }),
                  hasInsightsVitals: z
                    .boolean()
                    .meta({
                      description: 'Whether the project has sent web vitals spans used by Insights',
                    }),
                  hasInsightsCaches: z
                    .boolean()
                    .meta({
                      description: 'Whether the project has sent cache spans used by Insights',
                    }),
                  hasInsightsQueues: z
                    .boolean()
                    .meta({
                      description: 'Whether the project has sent queue spans used by Insights',
                    }),
                  hasInsightsAgentMonitoring: z
                    .boolean()
                    .meta({
                      description: 'Whether the project has sent AI agent spans used by Insights',
                    }),
                  hasInsightsMCP: z
                    .boolean()
                    .meta({
                      description: 'Whether the project has sent MCP spans used by Insights',
                    }),
                  hasLogs: z
                    .boolean()
                    .meta({
                      description:
                        'Whether the project has sent logs. Always true outside sentry.io',
                    }),
                  hasTraceMetrics: z
                    .boolean()
                    .meta({
                      description:
                        'Whether the project has sent trace metrics. Always true outside sentry.io',
                    }),
                  team: z
                    .object({
                      id: z
                        .string()
                        .regex(/^[0-9]+$/)
                        .meta({ description: 'ID of the team' }),
                      name: z.string().meta({ description: 'Name of the team' }),
                      slug: z
                        .string()
                        .regex(/^[-a-zA-Z0-9_]+$/)
                        .meta({ description: 'Slug of the team' }),
                    })
                    .nullable()
                    .meta({
                      description: 'First team with access to the project; use teams instead',
                    }),
                  teams: z
                    .array(
                      z.object({
                        id: z
                          .string()
                          .regex(/^[0-9]+$/)
                          .meta({ description: 'ID of the team' }),
                        name: z.string().meta({ description: 'Name of the team' }),
                        slug: z
                          .string()
                          .regex(/^[-a-zA-Z0-9_]+$/)
                          .meta({ description: 'Slug of the team' }),
                      }),
                    )
                    .meta({ description: 'Teams with access to the project' }),
                  platforms: z
                    .array(z.string())
                    .meta({ description: "Platforms seen in the project's events" }),
                  hasUserReports: z
                    .boolean()
                    .meta({ description: 'Whether the project has received user reports' }),
                  environments: z
                    .array(z.string())
                    .meta({ description: "Environments seen in the project's events" }),
                  latestRelease: z
                    .object({ version: z.string().meta({ description: 'Version of the release' }) })
                    .nullable()
                    .meta({ description: 'Latest release of the project' }),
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
    validator(
      'param',
      z.object({ organization_id_or_slug: z.string(), team_id_or_slug: z.string() }),
    ),
    validator(
      'json',
      z.object({
        name: z.string().max(50).meta({ description: 'The name for the project.' }),
        slug: z
          .string()
          .regex(/^(?![0-9]+$)[a-z0-9_\-]+$/)
          .max(100)
          .nullable()
          .meta({
            description:
              'Uniquely identifies a project and is used for the interface.\n        If not provided, it is automatically generated from the name.',
          })
          .exactOptional(),
        platform: z
          .string()
          .nullable()
          .meta({ description: 'The platform for the project.' })
          .exactOptional(),
        default_rules: z
          .boolean()
          .meta({
            description:
              '\nDefaults to true where the behavior is to alert the user on every new\nissue. Setting this to false will turn this off and the user must create\ntheir own alerts to be notified of new issues.\n        ',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
