import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.object({
                  id: v.pipe(v.pipe(v.string(), v.regex(/^[0-9]+$/)), v.description('Team ID')),
                  slug: v.pipe(
                    v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
                    v.description('Team slug, unique within the organization'),
                  ),
                  name: v.pipe(v.string(), v.description('Display name of the team')),
                  dateCreated: v.pipe(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    v.description('When the team was created (ISO 8601)'),
                  ),
                  isMember: v.pipe(
                    v.boolean(),
                    v.description('Whether the requesting user is a member of the team'),
                  ),
                  teamRole: v.pipe(
                    v.nullable(v.string()),
                    v.description("The requesting user's role in the team"),
                  ),
                  flags: v.pipe(
                    v.record(v.string(), v.boolean()),
                    v.description(
                      'Team flags. idp:provisioned is true when the team is managed by an identity provider through SCIM',
                    ),
                  ),
                  access: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Scopes the requesting user has on the team through their team role. Empty if the user has no access',
                    ),
                  ),
                  hasAccess: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether the requesting user can access the team, as a member, through open membership or through an organization role with access to all teams',
                    ),
                  ),
                  isPending: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether the requesting user has a pending request to join the team',
                    ),
                  ),
                  memberCount: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of members in the team'),
                  ),
                  avatar: v.pipe(
                    v.partial(
                      v.object({
                        avatarType: v.pipe(
                          v.picklist(['letter_avatar', 'upload', 'gravatar']),
                          v.description('Avatar type'),
                        ),
                        avatarUuid: v.pipe(
                          v.nullable(v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/))),
                          v.description('ID of the uploaded avatar image, or null'),
                        ),
                        avatarUrl: v.pipe(
                          v.nullable(v.string()),
                          v.description('URL of the avatar image, or null if none is set'),
                        ),
                      }),
                    ),
                    v.description('Team avatar'),
                  ),
                  externalTeams: v.optional(
                    v.pipe(
                      v.array(
                        v.object({
                          externalId: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('ID of the user or team in the provider'),
                            ),
                          ),
                          userId: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('ID of the Sentry user. Only set for user mappings'),
                            ),
                          ),
                          teamId: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('ID of the Sentry team. Only set for team mappings'),
                            ),
                          ),
                          id: v.pipe(v.string(), v.description('ID of the external actor mapping')),
                          provider: v.pipe(
                            v.string(),
                            v.description(
                              'Provider of the external actor, such as github or slack',
                            ),
                          ),
                          externalName: v.pipe(
                            v.string(),
                            v.description(
                              'Name of the user or team in the provider, such as @octocat',
                            ),
                          ),
                          integrationId: v.pipe(
                            v.string(),
                            v.description('ID of the integration the mapping belongs to'),
                          ),
                        }),
                      ),
                      v.description(
                        'Teams in external providers, such as Slack or GitHub, that are linked to this team',
                      ),
                    ),
                  ),
                  organization: v.optional(
                    v.pipe(
                      v.object({
                        features: v.optional(
                          v.pipe(
                            v.array(v.string()),
                            v.description('Features enabled for the organization'),
                          ),
                        ),
                        extraOptions: v.optional(
                          v.pipe(
                            v.record(v.string(), v.record(v.string(), v.any())),
                            v.description('Server-wide options that the Sentry UI reads'),
                          ),
                        ),
                        access: v.optional(
                          v.pipe(
                            v.array(v.string()),
                            v.description('Scopes the requesting user has in the organization'),
                          ),
                        ),
                        onboardingTasks: v.optional(
                          v.pipe(
                            v.array(
                              v.object({
                                task: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('Onboarding task key, such as create_project'),
                                ),
                                status: v.pipe(
                                  v.string(),
                                  v.description('Task status: complete or skipped'),
                                ),
                                completionSeen: v.pipe(
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                      ),
                                    ),
                                  ),
                                  v.description(
                                    "When the task's completion was marked as seen, or null",
                                  ),
                                ),
                                dateCompleted: v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ),
                                  v.description('When the task was completed or skipped'),
                                ),
                                data: v.pipe(
                                  v.partial(
                                    v.object({
                                      invited_member_id: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description(
                                          'ID of the member whose invite completed the invite_member task',
                                        ),
                                      ),
                                      platform: v.pipe(
                                        v.nullable(v.string()),
                                        v.description(
                                          'Platform of the first event, for the first_event task',
                                        ),
                                      ),
                                      plugin: v.pipe(
                                        v.string(),
                                        v.description('Slug of the plugin enabled for the task'),
                                      ),
                                      providers: v.pipe(
                                        v.array(v.string()),
                                        v.description(
                                          'Integration providers installed for the integrations task',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    "Data recorded for the task. Most tasks record none, so it's often empty",
                                  ),
                                ),
                              }),
                            ),
                            v.description(
                              'Onboarding tasks the organization has completed or skipped',
                            ),
                          ),
                        ),
                        id: v.pipe(
                          v.pipe(v.string(), v.regex(/^[0-9]+$/)),
                          v.description('Organization ID'),
                        ),
                        slug: v.pipe(
                          v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
                          v.description('Organization slug'),
                        ),
                        status: v.pipe(
                          v.object({
                            id: v.pipe(
                              v.string(),
                              v.description(
                                'Status ID: active, pending_deletion, deletion_in_progress or relocation_pending_approval',
                              ),
                            ),
                            name: v.pipe(
                              v.string(),
                              v.description('Status label, such as active or pending deletion'),
                            ),
                          }),
                          v.description('Organization status'),
                        ),
                        name: v.pipe(
                          v.string(),
                          v.description('Organization name, or its slug when it has no name'),
                        ),
                        dateCreated: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description('When the organization was created (ISO 8601)'),
                        ),
                        isEarlyAdopter: v.pipe(
                          v.boolean(),
                          v.description('Whether the organization is an early adopter'),
                        ),
                        require2FA: v.pipe(
                          v.boolean(),
                          v.description('Whether members must use two-factor authentication'),
                        ),
                        avatar: v.pipe(
                          v.partial(
                            v.object({
                              avatarType: v.pipe(
                                v.picklist(['letter_avatar', 'upload', 'gravatar']),
                                v.description('Avatar type'),
                              ),
                              avatarUuid: v.pipe(
                                v.nullable(v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/))),
                                v.description('ID of the uploaded avatar image, or null'),
                              ),
                              avatarUrl: v.pipe(
                                v.nullable(v.string()),
                                v.description('URL of the avatar image, or null if none is set'),
                              ),
                            }),
                          ),
                          v.description('Organization avatar'),
                        ),
                        links: v.pipe(
                          v.object({
                            organizationUrl: v.pipe(
                              v.string(),
                              v.description('Base URL of the organization'),
                            ),
                            regionUrl: v.pipe(
                              v.string(),
                              v.description("Base URL of the API for the organization's region"),
                            ),
                          }),
                          v.description('Organization and region URLs'),
                        ),
                        hasAuthProvider: v.pipe(
                          v.boolean(),
                          v.description('Whether SSO is configured for the organization'),
                        ),
                        allowMemberInvite: v.pipe(
                          v.boolean(),
                          v.description('Whether members can invite other members'),
                        ),
                        allowMemberProjectCreation: v.pipe(
                          v.boolean(),
                          v.description('Whether members can create projects'),
                        ),
                        allowSuperuserAccess: v.pipe(
                          v.boolean(),
                          v.description('Whether Sentry superusers can access the organization'),
                        ),
                      }),
                      v.description('Organization the team belongs to'),
                    ),
                  ),
                  projects: v.optional(
                    v.pipe(
                      v.array(
                        v.object({
                          stats: v.optional(
                            v.pipe(
                              v.union([
                                v.array(v.array(v.pipe(v.number(), v.integer()))),
                                v.record(v.string(), v.pipe(v.number(), v.integer())),
                              ]),
                              v.description(
                                'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
                              ),
                            ),
                          ),
                          transactionStats: v.optional(
                            v.pipe(
                              v.array(v.array(v.pipe(v.number(), v.integer()))),
                              v.description(
                                'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
                              ),
                            ),
                          ),
                          sessionStats: v.optional(
                            v.pipe(
                              v.object({
                                currentCrashFreeRate: v.pipe(
                                  v.nullable(v.number()),
                                  v.description(
                                    "Crash-free rate in the current period, as a percentage. Null when there's no session data",
                                  ),
                                ),
                                previousCrashFreeRate: v.pipe(
                                  v.nullable(v.number()),
                                  v.description(
                                    "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
                                  ),
                                ),
                                hasHealthData: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Whether the project has release health (session) data',
                                  ),
                                ),
                              }),
                              v.description(
                                'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
                              ),
                            ),
                          ),
                          id: v.pipe(
                            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
                            v.description('ID of the project'),
                          ),
                          slug: v.pipe(
                            v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
                            v.description('Slug of the project'),
                          ),
                          name: v.pipe(v.string(), v.description('Name of the project')),
                          platform: v.pipe(
                            v.nullable(v.string()),
                            v.description('Platform of the project'),
                          ),
                          dateCreated: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description('When the project was created (ISO 8601)'),
                          ),
                          isBookmarked: v.pipe(
                            v.boolean(),
                            v.description('Whether the requesting user bookmarked the project'),
                          ),
                          isMember: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the requesting user is a member of a team with access to the project',
                            ),
                          ),
                          features: v.pipe(
                            v.array(v.string()),
                            v.description('Features enabled for the project'),
                          ),
                          firstEvent: v.pipe(
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                            ),
                            v.description('When the project received its first event (ISO 8601)'),
                          ),
                          firstTransactionEvent: v.pipe(
                            v.boolean(),
                            v.description('Whether the project has sent transactions'),
                          ),
                          access: v.pipe(
                            v.array(v.string()),
                            v.description(
                              'Scopes the requesting user has on the project through team membership and organization role',
                            ),
                          ),
                          hasAccess: v.pipe(
                            v.boolean(),
                            v.description('Whether the requesting user has access to the project'),
                          ),
                          hasFeedbacks: v.pipe(
                            v.boolean(),
                            v.description('Whether the project has sent user feedback'),
                          ),
                          hasFlags: v.pipe(
                            v.boolean(),
                            v.description('Whether the project has sent feature flags'),
                          ),
                          hasMinifiedStackTrace: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the project has sent an event with a minified stack trace',
                            ),
                          ),
                          hasMonitors: v.pipe(
                            v.boolean(),
                            v.description('Whether the project has cron monitors'),
                          ),
                          hasNewFeedbacks: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the project has sent user feedback from the user feedback widget',
                            ),
                          ),
                          hasProfiles: v.pipe(
                            v.boolean(),
                            v.description('Whether the project has sent profiles'),
                          ),
                          hasReplays: v.pipe(
                            v.boolean(),
                            v.description('Whether the project has sent replays'),
                          ),
                          hasSessions: v.pipe(
                            v.boolean(),
                            v.description('Whether the project has sent sessions'),
                          ),
                          hasInsightsHttp: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the project has sent HTTP request spans used by Insights',
                            ),
                          ),
                          hasInsightsDb: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the project has sent database spans used by Insights',
                            ),
                          ),
                          hasInsightsAssets: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the project has sent asset spans used by Insights',
                            ),
                          ),
                          hasInsightsAppStart: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the project has sent app start spans used by Insights',
                            ),
                          ),
                          hasInsightsScreenLoad: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the project has sent screen load spans used by Insights',
                            ),
                          ),
                          hasInsightsVitals: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the project has sent web vitals spans used by Insights',
                            ),
                          ),
                          hasInsightsCaches: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the project has sent cache spans used by Insights',
                            ),
                          ),
                          hasInsightsQueues: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the project has sent queue spans used by Insights',
                            ),
                          ),
                          hasInsightsAgentMonitoring: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the project has sent AI agent spans used by Insights',
                            ),
                          ),
                          hasInsightsMCP: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the project has sent MCP spans used by Insights',
                            ),
                          ),
                          hasLogs: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the project has sent logs. Always true outside sentry.io',
                            ),
                          ),
                          hasTraceMetrics: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the project has sent trace metrics. Always true outside sentry.io',
                            ),
                          ),
                          isInternal: v.pipe(
                            v.boolean(),
                            v.description(
                              "Whether this is the Sentry install's own internal project",
                            ),
                          ),
                          isPublic: v.pipe(
                            v.boolean(),
                            v.description('Whether the project is public'),
                          ),
                          avatar: v.pipe(
                            v.partial(
                              v.object({
                                avatarType: v.pipe(
                                  v.picklist(['letter_avatar', 'upload', 'gravatar']),
                                  v.description('Avatar type'),
                                ),
                                avatarUuid: v.pipe(
                                  v.nullable(v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/))),
                                  v.description('ID of the uploaded avatar image, or null'),
                                ),
                                avatarUrl: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('URL of the avatar image, or null if none is set'),
                                ),
                              }),
                            ),
                            v.description('Avatar of the project. Always a letter avatar'),
                          ),
                          color: v.pipe(
                            v.string(),
                            v.description(
                              'Hex color code for the project, derived from its slug unless set explicitly',
                            ),
                          ),
                          status: v.pipe(
                            v.string(),
                            v.description('Status of the project: active, deleted, or unknown'),
                          ),
                        }),
                      ),
                      v.description('Projects the team has access to'),
                    ),
                  ),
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
      v.object({ organization_id_or_slug: v.string(), team_id_or_slug: v.string() }),
    ),
    validator('query', v.partial(v.object({ expand: v.string(), collapse: v.string() }))),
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
                v.object({
                  id: v.pipe(v.pipe(v.string(), v.regex(/^[0-9]+$/)), v.description('Team ID')),
                  slug: v.pipe(
                    v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
                    v.description('Team slug, unique within the organization'),
                  ),
                  name: v.pipe(v.string(), v.description('Display name of the team')),
                  dateCreated: v.pipe(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    v.description('When the team was created (ISO 8601)'),
                  ),
                  isMember: v.pipe(
                    v.boolean(),
                    v.description('Whether the requesting user is a member of the team'),
                  ),
                  teamRole: v.pipe(
                    v.nullable(v.string()),
                    v.description("The requesting user's role in the team"),
                  ),
                  flags: v.pipe(
                    v.record(v.string(), v.boolean()),
                    v.description(
                      'Team flags. idp:provisioned is true when the team is managed by an identity provider through SCIM',
                    ),
                  ),
                  access: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Scopes the requesting user has on the team through their team role. Empty if the user has no access',
                    ),
                  ),
                  hasAccess: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether the requesting user can access the team, as a member, through open membership or through an organization role with access to all teams',
                    ),
                  ),
                  isPending: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether the requesting user has a pending request to join the team',
                    ),
                  ),
                  memberCount: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of members in the team'),
                  ),
                  avatar: v.pipe(
                    v.partial(
                      v.object({
                        avatarType: v.pipe(
                          v.picklist(['letter_avatar', 'upload', 'gravatar']),
                          v.description('Avatar type'),
                        ),
                        avatarUuid: v.pipe(
                          v.nullable(v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/))),
                          v.description('ID of the uploaded avatar image, or null'),
                        ),
                        avatarUrl: v.pipe(
                          v.nullable(v.string()),
                          v.description('URL of the avatar image, or null if none is set'),
                        ),
                      }),
                    ),
                    v.description('Team avatar'),
                  ),
                  externalTeams: v.optional(
                    v.pipe(
                      v.array(
                        v.object({
                          externalId: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('ID of the user or team in the provider'),
                            ),
                          ),
                          userId: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('ID of the Sentry user. Only set for user mappings'),
                            ),
                          ),
                          teamId: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('ID of the Sentry team. Only set for team mappings'),
                            ),
                          ),
                          id: v.pipe(v.string(), v.description('ID of the external actor mapping')),
                          provider: v.pipe(
                            v.string(),
                            v.description(
                              'Provider of the external actor, such as github or slack',
                            ),
                          ),
                          externalName: v.pipe(
                            v.string(),
                            v.description(
                              'Name of the user or team in the provider, such as @octocat',
                            ),
                          ),
                          integrationId: v.pipe(
                            v.string(),
                            v.description('ID of the integration the mapping belongs to'),
                          ),
                        }),
                      ),
                      v.description(
                        'Teams in external providers, such as Slack or GitHub, that are linked to this team',
                      ),
                    ),
                  ),
                  organization: v.optional(
                    v.pipe(
                      v.object({
                        features: v.optional(
                          v.pipe(
                            v.array(v.string()),
                            v.description('Features enabled for the organization'),
                          ),
                        ),
                        extraOptions: v.optional(
                          v.pipe(
                            v.record(v.string(), v.record(v.string(), v.any())),
                            v.description('Server-wide options that the Sentry UI reads'),
                          ),
                        ),
                        access: v.optional(
                          v.pipe(
                            v.array(v.string()),
                            v.description('Scopes the requesting user has in the organization'),
                          ),
                        ),
                        onboardingTasks: v.optional(
                          v.pipe(
                            v.array(
                              v.object({
                                task: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('Onboarding task key, such as create_project'),
                                ),
                                status: v.pipe(
                                  v.string(),
                                  v.description('Task status: complete or skipped'),
                                ),
                                completionSeen: v.pipe(
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                      ),
                                    ),
                                  ),
                                  v.description(
                                    "When the task's completion was marked as seen, or null",
                                  ),
                                ),
                                dateCompleted: v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ),
                                  v.description('When the task was completed or skipped'),
                                ),
                                data: v.pipe(
                                  v.partial(
                                    v.object({
                                      invited_member_id: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description(
                                          'ID of the member whose invite completed the invite_member task',
                                        ),
                                      ),
                                      platform: v.pipe(
                                        v.nullable(v.string()),
                                        v.description(
                                          'Platform of the first event, for the first_event task',
                                        ),
                                      ),
                                      plugin: v.pipe(
                                        v.string(),
                                        v.description('Slug of the plugin enabled for the task'),
                                      ),
                                      providers: v.pipe(
                                        v.array(v.string()),
                                        v.description(
                                          'Integration providers installed for the integrations task',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    "Data recorded for the task. Most tasks record none, so it's often empty",
                                  ),
                                ),
                              }),
                            ),
                            v.description(
                              'Onboarding tasks the organization has completed or skipped',
                            ),
                          ),
                        ),
                        id: v.pipe(
                          v.pipe(v.string(), v.regex(/^[0-9]+$/)),
                          v.description('Organization ID'),
                        ),
                        slug: v.pipe(
                          v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
                          v.description('Organization slug'),
                        ),
                        status: v.pipe(
                          v.object({
                            id: v.pipe(
                              v.string(),
                              v.description(
                                'Status ID: active, pending_deletion, deletion_in_progress or relocation_pending_approval',
                              ),
                            ),
                            name: v.pipe(
                              v.string(),
                              v.description('Status label, such as active or pending deletion'),
                            ),
                          }),
                          v.description('Organization status'),
                        ),
                        name: v.pipe(
                          v.string(),
                          v.description('Organization name, or its slug when it has no name'),
                        ),
                        dateCreated: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description('When the organization was created (ISO 8601)'),
                        ),
                        isEarlyAdopter: v.pipe(
                          v.boolean(),
                          v.description('Whether the organization is an early adopter'),
                        ),
                        require2FA: v.pipe(
                          v.boolean(),
                          v.description('Whether members must use two-factor authentication'),
                        ),
                        avatar: v.pipe(
                          v.partial(
                            v.object({
                              avatarType: v.pipe(
                                v.picklist(['letter_avatar', 'upload', 'gravatar']),
                                v.description('Avatar type'),
                              ),
                              avatarUuid: v.pipe(
                                v.nullable(v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/))),
                                v.description('ID of the uploaded avatar image, or null'),
                              ),
                              avatarUrl: v.pipe(
                                v.nullable(v.string()),
                                v.description('URL of the avatar image, or null if none is set'),
                              ),
                            }),
                          ),
                          v.description('Organization avatar'),
                        ),
                        links: v.pipe(
                          v.object({
                            organizationUrl: v.pipe(
                              v.string(),
                              v.description('Base URL of the organization'),
                            ),
                            regionUrl: v.pipe(
                              v.string(),
                              v.description("Base URL of the API for the organization's region"),
                            ),
                          }),
                          v.description('Organization and region URLs'),
                        ),
                        hasAuthProvider: v.pipe(
                          v.boolean(),
                          v.description('Whether SSO is configured for the organization'),
                        ),
                        allowMemberInvite: v.pipe(
                          v.boolean(),
                          v.description('Whether members can invite other members'),
                        ),
                        allowMemberProjectCreation: v.pipe(
                          v.boolean(),
                          v.description('Whether members can create projects'),
                        ),
                        allowSuperuserAccess: v.pipe(
                          v.boolean(),
                          v.description('Whether Sentry superusers can access the organization'),
                        ),
                      }),
                      v.description('Organization the team belongs to'),
                    ),
                  ),
                  projects: v.optional(
                    v.pipe(
                      v.array(
                        v.object({
                          stats: v.optional(
                            v.pipe(
                              v.union([
                                v.array(v.array(v.pipe(v.number(), v.integer()))),
                                v.record(v.string(), v.pipe(v.number(), v.integer())),
                              ]),
                              v.description(
                                'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
                              ),
                            ),
                          ),
                          transactionStats: v.optional(
                            v.pipe(
                              v.array(v.array(v.pipe(v.number(), v.integer()))),
                              v.description(
                                'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
                              ),
                            ),
                          ),
                          sessionStats: v.optional(
                            v.pipe(
                              v.object({
                                currentCrashFreeRate: v.pipe(
                                  v.nullable(v.number()),
                                  v.description(
                                    "Crash-free rate in the current period, as a percentage. Null when there's no session data",
                                  ),
                                ),
                                previousCrashFreeRate: v.pipe(
                                  v.nullable(v.number()),
                                  v.description(
                                    "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
                                  ),
                                ),
                                hasHealthData: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Whether the project has release health (session) data',
                                  ),
                                ),
                              }),
                              v.description(
                                'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
                              ),
                            ),
                          ),
                          id: v.pipe(
                            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
                            v.description('ID of the project'),
                          ),
                          slug: v.pipe(
                            v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
                            v.description('Slug of the project'),
                          ),
                          name: v.pipe(v.string(), v.description('Name of the project')),
                          platform: v.pipe(
                            v.nullable(v.string()),
                            v.description('Platform of the project'),
                          ),
                          dateCreated: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description('When the project was created (ISO 8601)'),
                          ),
                          isBookmarked: v.pipe(
                            v.boolean(),
                            v.description('Whether the requesting user bookmarked the project'),
                          ),
                          isMember: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the requesting user is a member of a team with access to the project',
                            ),
                          ),
                          features: v.pipe(
                            v.array(v.string()),
                            v.description('Features enabled for the project'),
                          ),
                          firstEvent: v.pipe(
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                            ),
                            v.description('When the project received its first event (ISO 8601)'),
                          ),
                          firstTransactionEvent: v.pipe(
                            v.boolean(),
                            v.description('Whether the project has sent transactions'),
                          ),
                          access: v.pipe(
                            v.array(v.string()),
                            v.description(
                              'Scopes the requesting user has on the project through team membership and organization role',
                            ),
                          ),
                          hasAccess: v.pipe(
                            v.boolean(),
                            v.description('Whether the requesting user has access to the project'),
                          ),
                          hasFeedbacks: v.pipe(
                            v.boolean(),
                            v.description('Whether the project has sent user feedback'),
                          ),
                          hasFlags: v.pipe(
                            v.boolean(),
                            v.description('Whether the project has sent feature flags'),
                          ),
                          hasMinifiedStackTrace: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the project has sent an event with a minified stack trace',
                            ),
                          ),
                          hasMonitors: v.pipe(
                            v.boolean(),
                            v.description('Whether the project has cron monitors'),
                          ),
                          hasNewFeedbacks: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the project has sent user feedback from the user feedback widget',
                            ),
                          ),
                          hasProfiles: v.pipe(
                            v.boolean(),
                            v.description('Whether the project has sent profiles'),
                          ),
                          hasReplays: v.pipe(
                            v.boolean(),
                            v.description('Whether the project has sent replays'),
                          ),
                          hasSessions: v.pipe(
                            v.boolean(),
                            v.description('Whether the project has sent sessions'),
                          ),
                          hasInsightsHttp: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the project has sent HTTP request spans used by Insights',
                            ),
                          ),
                          hasInsightsDb: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the project has sent database spans used by Insights',
                            ),
                          ),
                          hasInsightsAssets: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the project has sent asset spans used by Insights',
                            ),
                          ),
                          hasInsightsAppStart: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the project has sent app start spans used by Insights',
                            ),
                          ),
                          hasInsightsScreenLoad: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the project has sent screen load spans used by Insights',
                            ),
                          ),
                          hasInsightsVitals: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the project has sent web vitals spans used by Insights',
                            ),
                          ),
                          hasInsightsCaches: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the project has sent cache spans used by Insights',
                            ),
                          ),
                          hasInsightsQueues: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the project has sent queue spans used by Insights',
                            ),
                          ),
                          hasInsightsAgentMonitoring: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the project has sent AI agent spans used by Insights',
                            ),
                          ),
                          hasInsightsMCP: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the project has sent MCP spans used by Insights',
                            ),
                          ),
                          hasLogs: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the project has sent logs. Always true outside sentry.io',
                            ),
                          ),
                          hasTraceMetrics: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the project has sent trace metrics. Always true outside sentry.io',
                            ),
                          ),
                          isInternal: v.pipe(
                            v.boolean(),
                            v.description(
                              "Whether this is the Sentry install's own internal project",
                            ),
                          ),
                          isPublic: v.pipe(
                            v.boolean(),
                            v.description('Whether the project is public'),
                          ),
                          avatar: v.pipe(
                            v.partial(
                              v.object({
                                avatarType: v.pipe(
                                  v.picklist(['letter_avatar', 'upload', 'gravatar']),
                                  v.description('Avatar type'),
                                ),
                                avatarUuid: v.pipe(
                                  v.nullable(v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/))),
                                  v.description('ID of the uploaded avatar image, or null'),
                                ),
                                avatarUrl: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('URL of the avatar image, or null if none is set'),
                                ),
                              }),
                            ),
                            v.description('Avatar of the project. Always a letter avatar'),
                          ),
                          color: v.pipe(
                            v.string(),
                            v.description(
                              'Hex color code for the project, derived from its slug unless set explicitly',
                            ),
                          ),
                          status: v.pipe(
                            v.string(),
                            v.description('Status of the project: active, deleted, or unknown'),
                          ),
                        }),
                      ),
                      v.description('Projects the team has access to'),
                    ),
                  ),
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
      v.object({ organization_id_or_slug: v.string(), team_id_or_slug: v.string() }),
    ),
    validator(
      'json',
      v.pipe(
        v.object({
          slug: v.pipe(
            v.pipe(v.string(), v.regex(/^(?![0-9]+$)[a-z0-9_\-]+$/), v.maxCodePoints(50)),
            v.description('Uniquely identifies a team. This is must be available.'),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('The name of the team.')),
          ),
        }),
        v.description(
          'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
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
      v.object({ organization_id_or_slug: v.string(), team_id_or_slug: v.string() }),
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
                v.object({
                  externalId: v.optional(
                    v.pipe(v.string(), v.description('ID of the user or team in the provider')),
                  ),
                  userId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('ID of the Sentry user. Only set for user mappings'),
                    ),
                  ),
                  teamId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('ID of the Sentry team. Only set for team mappings'),
                    ),
                  ),
                  id: v.pipe(v.string(), v.description('ID of the external actor mapping')),
                  provider: v.pipe(
                    v.string(),
                    v.description('Provider of the external actor, such as github or slack'),
                  ),
                  externalName: v.pipe(
                    v.string(),
                    v.description('Name of the user or team in the provider, such as @octocat'),
                  ),
                  integrationId: v.pipe(
                    v.string(),
                    v.description('ID of the integration the mapping belongs to'),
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
                v.object({
                  externalId: v.optional(
                    v.pipe(v.string(), v.description('ID of the user or team in the provider')),
                  ),
                  userId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('ID of the Sentry user. Only set for user mappings'),
                    ),
                  ),
                  teamId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('ID of the Sentry team. Only set for team mappings'),
                    ),
                  ),
                  id: v.pipe(v.string(), v.description('ID of the external actor mapping')),
                  provider: v.pipe(
                    v.string(),
                    v.description('Provider of the external actor, such as github or slack'),
                  ),
                  externalName: v.pipe(
                    v.string(),
                    v.description('Name of the user or team in the provider, such as @octocat'),
                  ),
                  integrationId: v.pipe(
                    v.string(),
                    v.description('ID of the integration the mapping belongs to'),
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
      v.object({ organization_id_or_slug: v.string(), team_id_or_slug: v.string() }),
    ),
    validator(
      'json',
      v.pipe(
        v.object({
          team_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('ID of the Sentry team to link to the external team.'),
          ),
          external_name: v.pipe(v.string(), v.description('The associated name for the provider.')),
          provider: v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'The provider of the external actor.\n\n* `github`\n* `github_enterprise`\n* `jira_server`\n* `slack`\n* `slack_staging`\n* `perforce`\n* `gitlab`\n* `cursor_origin`\n* `msteams`\n* `custom_scm`',
            ),
          ),
          integration_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The Integration ID.'),
          ),
          external_id: v.optional(
            v.pipe(v.nullable(v.string()), v.description('The associated user ID for provider.')),
          ),
        }),
        v.description(
          'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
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
                v.object({
                  externalId: v.optional(
                    v.pipe(v.string(), v.description('ID of the user or team in the provider')),
                  ),
                  userId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('ID of the Sentry user. Only set for user mappings'),
                    ),
                  ),
                  teamId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('ID of the Sentry team. Only set for team mappings'),
                    ),
                  ),
                  id: v.pipe(v.string(), v.description('ID of the external actor mapping')),
                  provider: v.pipe(
                    v.string(),
                    v.description('Provider of the external actor, such as github or slack'),
                  ),
                  externalName: v.pipe(
                    v.string(),
                    v.description('Name of the user or team in the provider, such as @octocat'),
                  ),
                  integrationId: v.pipe(
                    v.string(),
                    v.description('ID of the integration the mapping belongs to'),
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
      v.object({
        organization_id_or_slug: v.string(),
        team_id_or_slug: v.string(),
        external_team_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.object({
          team_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('ID of the Sentry team to link to the external team.'),
          ),
          external_name: v.pipe(v.string(), v.description('The associated name for the provider.')),
          provider: v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'The provider of the external actor.\n\n* `github`\n* `github_enterprise`\n* `jira_server`\n* `slack`\n* `slack_staging`\n* `perforce`\n* `gitlab`\n* `cursor_origin`\n* `msteams`\n* `custom_scm`',
            ),
          ),
          integration_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The Integration ID.'),
          ),
          external_id: v.optional(
            v.pipe(v.nullable(v.string()), v.description('The associated user ID for provider.')),
          ),
        }),
        v.description(
          'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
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
      v.object({
        organization_id_or_slug: v.string(),
        team_id_or_slug: v.string(),
        external_team_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.array(
                  v.object({
                    externalUsers: v.optional(
                      v.pipe(
                        v.array(
                          v.object({
                            externalId: v.optional(
                              v.pipe(
                                v.string(),
                                v.description('ID of the user or team in the provider'),
                              ),
                            ),
                            userId: v.optional(
                              v.pipe(
                                v.string(),
                                v.description('ID of the Sentry user. Only set for user mappings'),
                              ),
                            ),
                            teamId: v.optional(
                              v.pipe(
                                v.string(),
                                v.description('ID of the Sentry team. Only set for team mappings'),
                              ),
                            ),
                            id: v.pipe(
                              v.string(),
                              v.description('ID of the external actor mapping'),
                            ),
                            provider: v.pipe(
                              v.string(),
                              v.description(
                                'Provider of the external actor, such as github or slack',
                              ),
                            ),
                            externalName: v.pipe(
                              v.string(),
                              v.description(
                                'Name of the user or team in the provider, such as @octocat',
                              ),
                            ),
                            integrationId: v.pipe(
                              v.string(),
                              v.description('ID of the integration the mapping belongs to'),
                            ),
                          }),
                        ),
                        v.description(
                          "Users in external providers, such as Slack or GitHub, linked to the member's user. Included only when requested",
                        ),
                      ),
                    ),
                    role: v.optional(v.pipe(v.string(), v.description('Deprecated. Use orgRole'))),
                    roleName: v.optional(
                      v.pipe(
                        v.string(),
                        v.description("Deprecated. Name of the member's organization role"),
                      ),
                    ),
                    id: v.pipe(v.string(), v.description('Organization member ID')),
                    email: v.pipe(
                      v.string(),
                      v.description(
                        "Email address of the member's user, or the invited email address if they have no account yet",
                      ),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description(
                        "Display name of the member's user, or their email address if they have no account yet",
                      ),
                    ),
                    user: v.pipe(
                      v.object({
                        identities: v.optional(
                          v.pipe(
                            v.array(
                              v.object({
                                id: v.pipe(v.string(), v.description('SSO identity ID')),
                                name: v.pipe(
                                  v.string(),
                                  v.description("User's identifier at the auth provider"),
                                ),
                                organization: v.pipe(
                                  v.object({
                                    slug: v.pipe(v.string(), v.description('Organization slug')),
                                    name: v.pipe(v.string(), v.description('Organization name')),
                                  }),
                                  v.description('Organization the auth provider belongs to'),
                                ),
                                provider: v.pipe(
                                  v.object({
                                    id: v.pipe(
                                      v.string(),
                                      v.description('Auth provider key, such as google or saml2'),
                                    ),
                                    name: v.pipe(
                                      v.string(),
                                      v.description('Display name of the auth provider'),
                                    ),
                                  }),
                                  v.description('Auth provider of the identity'),
                                ),
                                dateVerified: v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ),
                                  v.description(
                                    'When the identity was last verified by signing in through the auth provider',
                                  ),
                                ),
                                dateSynced: v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ),
                                  v.description(
                                    'When the identity was last synced from the auth provider',
                                  ),
                                ),
                              }),
                            ),
                            v.description(
                              'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                            ),
                          ),
                        ),
                        avatar: v.optional(
                          v.pipe(
                            v.partial(
                              v.object({
                                avatarType: v.pipe(
                                  v.picklist(['letter_avatar', 'upload', 'gravatar']),
                                  v.description('Avatar type'),
                                ),
                                avatarUuid: v.pipe(
                                  v.nullable(v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/))),
                                  v.description('ID of the uploaded avatar image, or null'),
                                ),
                                avatarUrl: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('URL of the avatar image, or null if none is set'),
                                ),
                              }),
                            ),
                            v.description('User avatar'),
                          ),
                        ),
                        authenticators: v.optional(
                          v.pipe(
                            v.array(
                              v.object({
                                id: v.pipe(v.string(), v.description('Authenticator ID')),
                                type: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Authenticator type, such as totp, sms, u2f or recovery',
                                  ),
                                ),
                                name: v.pipe(
                                  v.string(),
                                  v.description('Display name of the authenticator type'),
                                ),
                                dateCreated: v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ),
                                  v.description('When the authenticator was added'),
                                ),
                                dateUsed: v.pipe(
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                      ),
                                    ),
                                  ),
                                  v.description('When the authenticator was last used, or null'),
                                ),
                              }),
                            ),
                            v.description(
                              'Two-factor authenticators of the user, without backup methods such as recovery codes',
                            ),
                          ),
                        ),
                        canReset2fa: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                            ),
                          ),
                        ),
                        id: v.pipe(
                          v.pipe(v.string(), v.regex(/^[0-9]+$/)),
                          v.description('User ID'),
                        ),
                        name: v.pipe(
                          v.string(),
                          v.description(
                            "Display name: the user's name, or their email or username if no name is set",
                          ),
                        ),
                        username: v.pipe(v.string(), v.description('Username')),
                        email: v.pipe(v.string(), v.description('Primary email address')),
                        avatarUrl: v.pipe(
                          v.string(),
                          v.description('Gravatar URL for the primary email address'),
                        ),
                        isActive: v.pipe(
                          v.boolean(),
                          v.description('Whether the account is active'),
                        ),
                        isSuspended: v.pipe(
                          v.boolean(),
                          v.description(
                            "Whether the account is suspended. Suspended users can't sign in",
                          ),
                        ),
                        hasPasswordAuth: v.pipe(
                          v.boolean(),
                          v.description('Whether the user has a password set'),
                        ),
                        isManaged: v.pipe(
                          v.boolean(),
                          v.description(
                            'Whether the account is managed, which stops the user from changing their username, password and similar details',
                          ),
                        ),
                        dateJoined: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description('When the account was created'),
                        ),
                        lastLogin: v.pipe(
                          v.nullable(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                          ),
                          v.description('When the user last signed in, or null'),
                        ),
                        has2fa: v.pipe(
                          v.boolean(),
                          v.description('Whether the user has two-factor authentication enabled'),
                        ),
                        lastActive: v.pipe(
                          v.nullable(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                          ),
                          v.description('When the user was last active, or null'),
                        ),
                        isSuperuser: v.pipe(
                          v.boolean(),
                          v.description('Whether the user is a superuser'),
                        ),
                        isStaff: v.pipe(
                          v.boolean(),
                          v.description('Whether the user has staff status'),
                        ),
                        experiments: v.pipe(
                          v.record(v.string(), v.string()),
                          v.description('Deprecated. Always an empty object'),
                        ),
                        emails: v.pipe(
                          v.array(
                            v.object({
                              id: v.pipe(v.string(), v.description('Email ID')),
                              email: v.pipe(v.string(), v.description('Email address')),
                              is_verified: v.pipe(
                                v.boolean(),
                                v.description('Whether the email address is verified'),
                              ),
                            }),
                          ),
                          v.description(
                            'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                          ),
                        ),
                      }),
                      v.description("The member's user"),
                    ),
                    orgRole: v.pipe(
                      v.string(),
                      v.description("ID of the member's organization role"),
                    ),
                    pending: v.pipe(
                      v.boolean(),
                      v.description(
                        "Whether the member has no user account linked yet, as with an invite that hasn't been accepted",
                      ),
                    ),
                    expired: v.pipe(
                      v.boolean(),
                      v.description("Whether the member's invite has expired"),
                    ),
                    flags: v.pipe(
                      v.object({
                        'idp:provisioned': v.pipe(
                          v.boolean(),
                          v.description(
                            "Whether the member is provisioned and managed through the organization's identity provider (SCIM)",
                          ),
                        ),
                        'idp:role-restricted': v.pipe(
                          v.boolean(),
                          v.description(
                            "Whether the member's organization role is set by the identity provider through SCIM",
                          ),
                        ),
                        'sso:linked': v.pipe(
                          v.boolean(),
                          v.description(
                            "Whether the member has linked their account to the organization's SSO provider",
                          ),
                        ),
                        'sso:invalid': v.pipe(
                          v.boolean(),
                          v.description("Whether the member's SSO link is invalid"),
                        ),
                        'member-limit:restricted': v.pipe(
                          v.boolean(),
                          v.description(
                            "Whether the member is restricted by the plan's member limit",
                          ),
                        ),
                        'partnership:restricted': v.pipe(
                          v.boolean(),
                          v.description(
                            "Whether the member is managed by an active partnership and can't be changed until it ends",
                          ),
                        ),
                      }),
                      v.description('Member flags'),
                    ),
                    dateCreated: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('When the member was added or invited'),
                    ),
                    inviteStatus: v.pipe(
                      v.nullable(
                        v.picklist(['approved', 'requested_to_be_invited', 'requested_to_join']),
                      ),
                      v.description('Invite status'),
                    ),
                    inviterName: v.pipe(
                      v.nullable(v.string()),
                      v.description('Name of the user who invited the member, or null'),
                    ),
                    teamRole: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        "ID of the member's team role, or null if the member has the minimum team role from their organization role",
                      ),
                    ),
                    teamSlug: v.pipe(v.string(), v.description('Slug of the team')),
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
      v.object({ organization_id_or_slug: v.string(), team_id_or_slug: v.string() }),
    ),
    validator('query', v.partial(v.object({ cursor: v.pipe(v.string(), v.minCodePoints(1)) }))),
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
                v.array(
                  v.object({
                    latestDeploys: v.optional(
                      v.pipe(
                        v.nullable(v.record(v.string(), v.record(v.string(), v.string()))),
                        v.description(
                          'Latest deploy for each environment, keyed by environment name, with its release version and finish time. Omitted when collapsed',
                        ),
                      ),
                    ),
                    options: v.optional(
                      v.pipe(
                        v.record(v.string(), v.any()),
                        v.description(
                          'Requested project options, keyed by option name. Only included when options are requested',
                        ),
                      ),
                    ),
                    stats: v.optional(
                      v.pipe(
                        v.union([
                          v.array(v.array(v.pipe(v.number(), v.integer()))),
                          v.record(v.string(), v.pipe(v.number(), v.integer())),
                        ]),
                        v.description(
                          'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
                        ),
                      ),
                    ),
                    transactionStats: v.optional(
                      v.pipe(
                        v.array(v.array(v.pipe(v.number(), v.integer()))),
                        v.description(
                          'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
                        ),
                      ),
                    ),
                    sessionStats: v.optional(
                      v.pipe(
                        v.object({
                          currentCrashFreeRate: v.pipe(
                            v.nullable(v.number()),
                            v.description(
                              "Crash-free rate in the current period, as a percentage. Null when there's no session data",
                            ),
                          ),
                          previousCrashFreeRate: v.pipe(
                            v.nullable(v.number()),
                            v.description(
                              "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
                            ),
                          ),
                          hasHealthData: v.pipe(
                            v.boolean(),
                            v.description('Whether the project has release health (session) data'),
                          ),
                        }),
                        v.description(
                          'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
                        ),
                      ),
                    ),
                    id: v.pipe(
                      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
                      v.description('ID of the project'),
                    ),
                    slug: v.pipe(
                      v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
                      v.description('Slug of the project'),
                    ),
                    name: v.pipe(v.string(), v.description('Name of the project')),
                    platform: v.pipe(
                      v.nullable(v.string()),
                      v.description('Platform of the project'),
                    ),
                    dateCreated: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('When the project was created (ISO 8601)'),
                    ),
                    isBookmarked: v.pipe(
                      v.boolean(),
                      v.description('Whether the requesting user bookmarked the project'),
                    ),
                    isMember: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the requesting user is a member of a team with access to the project',
                      ),
                    ),
                    features: v.pipe(
                      v.array(v.string()),
                      v.description('Features enabled for the project'),
                    ),
                    firstEvent: v.pipe(
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      v.description('When the project received its first event (ISO 8601)'),
                    ),
                    firstTransactionEvent: v.pipe(
                      v.boolean(),
                      v.description('Whether the project has sent transactions'),
                    ),
                    access: v.pipe(
                      v.array(v.string()),
                      v.description(
                        'Scopes the requesting user has on the project through team membership and organization role',
                      ),
                    ),
                    hasAccess: v.pipe(
                      v.boolean(),
                      v.description('Whether the requesting user has access to the project'),
                    ),
                    hasFeedbacks: v.pipe(
                      v.boolean(),
                      v.description('Whether the project has sent user feedback'),
                    ),
                    hasFlags: v.pipe(
                      v.boolean(),
                      v.description('Whether the project has sent feature flags'),
                    ),
                    hasMinifiedStackTrace: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the project has sent an event with a minified stack trace',
                      ),
                    ),
                    hasMonitors: v.pipe(
                      v.boolean(),
                      v.description('Whether the project has cron monitors'),
                    ),
                    hasNewFeedbacks: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the project has sent user feedback from the user feedback widget',
                      ),
                    ),
                    hasProfiles: v.pipe(
                      v.boolean(),
                      v.description('Whether the project has sent profiles'),
                    ),
                    hasReplays: v.pipe(
                      v.boolean(),
                      v.description('Whether the project has sent replays'),
                    ),
                    hasSessions: v.pipe(
                      v.boolean(),
                      v.description('Whether the project has sent sessions'),
                    ),
                    hasInsightsHttp: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the project has sent HTTP request spans used by Insights',
                      ),
                    ),
                    hasInsightsDb: v.pipe(
                      v.boolean(),
                      v.description('Whether the project has sent database spans used by Insights'),
                    ),
                    hasInsightsAssets: v.pipe(
                      v.boolean(),
                      v.description('Whether the project has sent asset spans used by Insights'),
                    ),
                    hasInsightsAppStart: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the project has sent app start spans used by Insights',
                      ),
                    ),
                    hasInsightsScreenLoad: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the project has sent screen load spans used by Insights',
                      ),
                    ),
                    hasInsightsVitals: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the project has sent web vitals spans used by Insights',
                      ),
                    ),
                    hasInsightsCaches: v.pipe(
                      v.boolean(),
                      v.description('Whether the project has sent cache spans used by Insights'),
                    ),
                    hasInsightsQueues: v.pipe(
                      v.boolean(),
                      v.description('Whether the project has sent queue spans used by Insights'),
                    ),
                    hasInsightsAgentMonitoring: v.pipe(
                      v.boolean(),
                      v.description('Whether the project has sent AI agent spans used by Insights'),
                    ),
                    hasInsightsMCP: v.pipe(
                      v.boolean(),
                      v.description('Whether the project has sent MCP spans used by Insights'),
                    ),
                    hasLogs: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the project has sent logs. Always true outside sentry.io',
                      ),
                    ),
                    hasTraceMetrics: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the project has sent trace metrics. Always true outside sentry.io',
                      ),
                    ),
                    team: v.pipe(
                      v.nullable(
                        v.object({
                          id: v.pipe(
                            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
                            v.description('ID of the team'),
                          ),
                          name: v.pipe(v.string(), v.description('Name of the team')),
                          slug: v.pipe(
                            v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
                            v.description('Slug of the team'),
                          ),
                        }),
                      ),
                      v.description('First team with access to the project; use teams instead'),
                    ),
                    teams: v.pipe(
                      v.array(
                        v.object({
                          id: v.pipe(
                            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
                            v.description('ID of the team'),
                          ),
                          name: v.pipe(v.string(), v.description('Name of the team')),
                          slug: v.pipe(
                            v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
                            v.description('Slug of the team'),
                          ),
                        }),
                      ),
                      v.description('Teams with access to the project'),
                    ),
                    platforms: v.pipe(
                      v.array(v.string()),
                      v.description("Platforms seen in the project's events"),
                    ),
                    hasUserReports: v.pipe(
                      v.boolean(),
                      v.description('Whether the project has received user reports'),
                    ),
                    environments: v.pipe(
                      v.array(v.string()),
                      v.description("Environments seen in the project's events"),
                    ),
                    latestRelease: v.pipe(
                      v.nullable(
                        v.object({
                          version: v.pipe(v.string(), v.description('Version of the release')),
                        }),
                      ),
                      v.description('Latest release of the project'),
                    ),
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
      v.object({ organization_id_or_slug: v.string(), team_id_or_slug: v.string() }),
    ),
    validator('query', v.partial(v.object({ cursor: v.pipe(v.string(), v.minCodePoints(1)) }))),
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
                v.object({
                  latestDeploys: v.optional(
                    v.pipe(
                      v.nullable(v.record(v.string(), v.record(v.string(), v.string()))),
                      v.description(
                        'Latest deploy for each environment, keyed by environment name, with its release version and finish time. Omitted when collapsed',
                      ),
                    ),
                  ),
                  options: v.optional(
                    v.pipe(
                      v.record(v.string(), v.any()),
                      v.description(
                        'Requested project options, keyed by option name. Only included when options are requested',
                      ),
                    ),
                  ),
                  stats: v.optional(
                    v.pipe(
                      v.union([
                        v.array(v.array(v.pipe(v.number(), v.integer()))),
                        v.record(v.string(), v.pipe(v.number(), v.integer())),
                      ]),
                      v.description(
                        'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
                      ),
                    ),
                  ),
                  transactionStats: v.optional(
                    v.pipe(
                      v.array(v.array(v.pipe(v.number(), v.integer()))),
                      v.description(
                        'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
                      ),
                    ),
                  ),
                  sessionStats: v.optional(
                    v.pipe(
                      v.object({
                        currentCrashFreeRate: v.pipe(
                          v.nullable(v.number()),
                          v.description(
                            "Crash-free rate in the current period, as a percentage. Null when there's no session data",
                          ),
                        ),
                        previousCrashFreeRate: v.pipe(
                          v.nullable(v.number()),
                          v.description(
                            "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
                          ),
                        ),
                        hasHealthData: v.pipe(
                          v.boolean(),
                          v.description('Whether the project has release health (session) data'),
                        ),
                      }),
                      v.description(
                        'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
                      ),
                    ),
                  ),
                  id: v.pipe(
                    v.pipe(v.string(), v.regex(/^[0-9]+$/)),
                    v.description('ID of the project'),
                  ),
                  slug: v.pipe(
                    v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
                    v.description('Slug of the project'),
                  ),
                  name: v.pipe(v.string(), v.description('Name of the project')),
                  platform: v.pipe(
                    v.nullable(v.string()),
                    v.description('Platform of the project'),
                  ),
                  dateCreated: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('When the project was created (ISO 8601)'),
                  ),
                  isBookmarked: v.pipe(
                    v.boolean(),
                    v.description('Whether the requesting user bookmarked the project'),
                  ),
                  isMember: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether the requesting user is a member of a team with access to the project',
                    ),
                  ),
                  features: v.pipe(
                    v.array(v.string()),
                    v.description('Features enabled for the project'),
                  ),
                  firstEvent: v.pipe(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    v.description('When the project received its first event (ISO 8601)'),
                  ),
                  firstTransactionEvent: v.pipe(
                    v.boolean(),
                    v.description('Whether the project has sent transactions'),
                  ),
                  access: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Scopes the requesting user has on the project through team membership and organization role',
                    ),
                  ),
                  hasAccess: v.pipe(
                    v.boolean(),
                    v.description('Whether the requesting user has access to the project'),
                  ),
                  hasFeedbacks: v.pipe(
                    v.boolean(),
                    v.description('Whether the project has sent user feedback'),
                  ),
                  hasFlags: v.pipe(
                    v.boolean(),
                    v.description('Whether the project has sent feature flags'),
                  ),
                  hasMinifiedStackTrace: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether the project has sent an event with a minified stack trace',
                    ),
                  ),
                  hasMonitors: v.pipe(
                    v.boolean(),
                    v.description('Whether the project has cron monitors'),
                  ),
                  hasNewFeedbacks: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether the project has sent user feedback from the user feedback widget',
                    ),
                  ),
                  hasProfiles: v.pipe(
                    v.boolean(),
                    v.description('Whether the project has sent profiles'),
                  ),
                  hasReplays: v.pipe(
                    v.boolean(),
                    v.description('Whether the project has sent replays'),
                  ),
                  hasSessions: v.pipe(
                    v.boolean(),
                    v.description('Whether the project has sent sessions'),
                  ),
                  hasInsightsHttp: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether the project has sent HTTP request spans used by Insights',
                    ),
                  ),
                  hasInsightsDb: v.pipe(
                    v.boolean(),
                    v.description('Whether the project has sent database spans used by Insights'),
                  ),
                  hasInsightsAssets: v.pipe(
                    v.boolean(),
                    v.description('Whether the project has sent asset spans used by Insights'),
                  ),
                  hasInsightsAppStart: v.pipe(
                    v.boolean(),
                    v.description('Whether the project has sent app start spans used by Insights'),
                  ),
                  hasInsightsScreenLoad: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether the project has sent screen load spans used by Insights',
                    ),
                  ),
                  hasInsightsVitals: v.pipe(
                    v.boolean(),
                    v.description('Whether the project has sent web vitals spans used by Insights'),
                  ),
                  hasInsightsCaches: v.pipe(
                    v.boolean(),
                    v.description('Whether the project has sent cache spans used by Insights'),
                  ),
                  hasInsightsQueues: v.pipe(
                    v.boolean(),
                    v.description('Whether the project has sent queue spans used by Insights'),
                  ),
                  hasInsightsAgentMonitoring: v.pipe(
                    v.boolean(),
                    v.description('Whether the project has sent AI agent spans used by Insights'),
                  ),
                  hasInsightsMCP: v.pipe(
                    v.boolean(),
                    v.description('Whether the project has sent MCP spans used by Insights'),
                  ),
                  hasLogs: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether the project has sent logs. Always true outside sentry.io',
                    ),
                  ),
                  hasTraceMetrics: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether the project has sent trace metrics. Always true outside sentry.io',
                    ),
                  ),
                  team: v.pipe(
                    v.nullable(
                      v.object({
                        id: v.pipe(
                          v.pipe(v.string(), v.regex(/^[0-9]+$/)),
                          v.description('ID of the team'),
                        ),
                        name: v.pipe(v.string(), v.description('Name of the team')),
                        slug: v.pipe(
                          v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
                          v.description('Slug of the team'),
                        ),
                      }),
                    ),
                    v.description('First team with access to the project; use teams instead'),
                  ),
                  teams: v.pipe(
                    v.array(
                      v.object({
                        id: v.pipe(
                          v.pipe(v.string(), v.regex(/^[0-9]+$/)),
                          v.description('ID of the team'),
                        ),
                        name: v.pipe(v.string(), v.description('Name of the team')),
                        slug: v.pipe(
                          v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
                          v.description('Slug of the team'),
                        ),
                      }),
                    ),
                    v.description('Teams with access to the project'),
                  ),
                  platforms: v.pipe(
                    v.array(v.string()),
                    v.description("Platforms seen in the project's events"),
                  ),
                  hasUserReports: v.pipe(
                    v.boolean(),
                    v.description('Whether the project has received user reports'),
                  ),
                  environments: v.pipe(
                    v.array(v.string()),
                    v.description("Environments seen in the project's events"),
                  ),
                  latestRelease: v.pipe(
                    v.nullable(
                      v.object({
                        version: v.pipe(v.string(), v.description('Version of the release')),
                      }),
                    ),
                    v.description('Latest release of the project'),
                  ),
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
      v.object({ organization_id_or_slug: v.string(), team_id_or_slug: v.string() }),
    ),
    validator(
      'json',
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.description('The name for the project.'),
        ),
        slug: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.string(), v.regex(/^(?![0-9]+$)[a-z0-9_\-]+$/), v.maxCodePoints(100)),
            ),
            v.description(
              'Uniquely identifies a project and is used for the interface.\n        If not provided, it is automatically generated from the name.',
            ),
          ),
        ),
        platform: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The platform for the project.')),
        ),
        default_rules: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '\nDefaults to true where the behavior is to alert the user on every new\nissue. Setting this to false will turn this off and the user must create\ntheir own alerts to be notified of new issues.\n        ',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
