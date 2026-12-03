import { t, type UnwrapSchema } from 'elysia'

export const ProjectsModel = {
  getProjectParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  getProjectResponse200: t.Object({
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
      description: 'Hex color code for the project, derived from its slug unless set explicitly',
    }),
    status: t.String({ description: 'Status of the project: active, deleted, or unknown' }),
    team: t.Optional(
      t.Object(
        {
          id: t.String({ pattern: '^[0-9]+$', description: 'ID of the team' }),
          name: t.String({ description: 'Name of the team' }),
          slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', description: 'Slug of the team' }),
        },
        { description: 'First team with access to the project; use teams instead' },
      ),
    ),
    teams: t.Array(
      t.Object({
        id: t.String({ pattern: '^[0-9]+$', description: 'ID of the team' }),
        name: t.String({ description: 'Name of the team' }),
        slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', description: 'Slug of the team' }),
      }),
      { description: 'Teams with access to the project' },
    ),
    latestRelease: t.Union([
      t.Object(
        { version: t.String({ description: 'Version of the release' }) },
        { description: 'Latest release of the project' },
      ),
      t.Null(),
    ]),
    options: t.Record(t.String(), t.Unknown(), {
      description:
        'Additional project settings keyed by option name, such as inbound filters and preprod settings',
    }),
    digestsMinDelay: t.Integer({
      maximum: 9007199254740991,
      description: 'Minimum time in seconds to wait before sending an issue digest email',
    }),
    digestsMaxDelay: t.Integer({
      maximum: 9007199254740991,
      description: 'Maximum time in seconds to wait before sending an issue digest email',
    }),
    subjectPrefix: t.String({ description: 'Custom prefix for emails from this project' }),
    allowedDomains: t.Array(t.String(), {
      description: 'Origins permitted to send events to this project. `*` allows any',
    }),
    resolveAge: t.Integer({
      maximum: 9007199254740991,
      description:
        "Hours after which an issue that hasn't been seen is automatically resolved. 0 disables auto-resolve",
    }),
    dataScrubber: t.Boolean({
      description: 'Whether known sensitive values are removed from events before they are stored',
    }),
    dataScrubberDefaults: t.Boolean({
      description: "Whether Sentry's built-in list of sensitive field names is also scrubbed",
    }),
    safeFields: t.Array(t.String(), { description: 'Field names exempt from scrubbing' }),
    storeCrashReports: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Number of native crash report files stored per issue. -1 means unlimited, 0 stores none, and null inherits the organization setting',
      }),
      t.Null(),
    ]),
    sensitiveFields: t.Array(t.String(), {
      description: 'Additional field names scrubbed from events, beyond the defaults',
    }),
    subjectTemplate: t.String({
      description: 'Email subject used for individual alerts, excluding the prefix',
    }),
    securityToken: t.String({
      description:
        'Token sent with security reports (CSP, Expect-CT, HPKP) so Sentry can verify their origin',
    }),
    securityTokenHeader: t.Union([
      t.String({
        description: 'Name of the header carrying the security token on inbound security reports',
      }),
      t.Null(),
    ]),
    verifySSL: t.Boolean({
      description:
        'Whether SSL certificates are verified when delivering outbound webhooks and service hooks',
    }),
    scrubIPAddresses: t.Boolean({
      description: 'Whether client IP addresses are discarded rather than stored on events',
    }),
    scrapeJavaScript: t.Boolean({
      description: 'Whether Sentry may fetch source files and source maps from your servers',
    }),
    enableAutoReleaseCreation: t.Boolean({
      description: 'Whether releases are created automatically from ingested events',
    }),
    highlightTags: t.Array(t.String(), {
      description: "Tag keys highlighted on the project's issues",
    }),
    highlightContext: t.Record(t.String(), t.Array(t.String()), {
      description:
        "Context keys highlighted on the project's issues, as a mapping of context types to lists of keys",
    }),
    highlightPreset: t.Object(
      {
        tags: t.Array(t.String(), { description: 'Tag keys to highlight by default' }),
        context: t.Record(t.String(), t.Array(t.String()), {
          description: 'Context keys to highlight by default, by context name',
        }),
      },
      { description: "Default highlighted tags and context for the project's platform" },
    ),
    groupingConfig: t.String({
      description: 'Identifier of the grouping algorithm used to assign events to issues',
    }),
    derivedGroupingEnhancements: t.String({
      description:
        "Stack trace rules that Sentry derives from the project's code mappings, as a newline-delimited config string",
    }),
    groupingEnhancements: t.String({
      description:
        'Grouping enhancement rules, as a newline-delimited config string, adjusting which stack frames contribute to an issue',
    }),
    secondaryGroupingExpiry: t.Integer({
      maximum: 9007199254740991,
      description: 'Unix timestamp after which the secondary grouping algorithm stops running',
    }),
    secondaryGroupingConfig: t.Union([
      t.String({
        description: 'Grouping algorithm run alongside the primary one during a grouping migration',
      }),
      t.Null(),
    ]),
    fingerprintingRules: t.String({
      description:
        'Fingerprinting rules, as a newline-delimited config string, controlling how events are grouped into issues',
    }),
    organization: t.Object(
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
                      description: 'ID of the member whose invite completed the invite_member task',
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
        isEarlyAdopter: t.Boolean({ description: 'Whether the organization is an early adopter' }),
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
      { description: 'Organization that owns the project' },
    ),
    platforms: t.Array(t.String(), { description: "Platforms seen in the project's events" }),
    processingIssues: t.Integer({ maximum: 9007199254740991, description: 'Always 0' }),
    defaultEnvironment: t.Union([
      t.String({ description: 'Environment selected by default when viewing this project' }),
      t.Null(),
    ]),
    relayPiiConfig: t.Union([
      t.String({
        description:
          'Advanced data scrubbing rules, as a JSON string, applied before events are stored',
      }),
      t.Null(),
    ]),
    builtinSymbolSources: t.Array(t.String(), {
      description: 'Identifiers of Sentry-hosted symbol sources used when symbolicating events',
    }),
    enableNativeSourceServerMapping: t.Boolean({
      description:
        'Whether source server (srcsrv) information from native debug files is applied to symbolicated frames',
    }),
    dynamicSamplingBiases: t.Union([
      t.Array(t.Record(t.String(), t.Union([t.String(), t.Boolean()])), {
        description:
          'Per-bias toggles adjusting which transactions dynamic sampling favors retaining',
      }),
      t.Null(),
    ]),
    symbolSources: t.String({
      description: 'Custom symbol sources as a JSON string, with secrets redacted',
    }),
    isDynamicallySampled: t.Boolean({
      description: "Whether dynamic sampling retains less than 100% of the project's transactions",
    }),
    tempestFetchScreenshots: t.Optional(
      t.Boolean({
        description:
          'Whether screenshots attached to console crash reports are fetched. Only included when the organization has Tempest access',
      }),
    ),
    autofixAutomationTuning: t.Optional(
      t.String({ description: 'How aggressively Seer runs Autofix on new issues' }),
    ),
    seerScannerAutomation: t.Optional(
      t.Boolean({ description: 'Whether Seer scans new issues automatically' }),
    ),
    seerNightshiftTweaks: t.Optional(t.Unknown()),
    scmSourceContextEnabled: t.Optional(
      t.Boolean({
        description:
          'Whether source context is fetched on demand from SCM integrations for stack traces',
      }),
    ),
    debugFilesRole: t.Optional(
      t.Union([
        t.String({
          description:
            'Role required to download debug information files, ProGuard mappings and source maps. Null inherits the organization setting',
        }),
        t.Null(),
      ]),
    ),
  }),
  updateProjectParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  updateProjectBody: t.Object({
    digestsMinDelay: t.Integer({
      minimum: 60,
      maximum: 3600,
      description: 'Minimum time in seconds to wait before sending an issue digest email.',
    }),
    digestsMaxDelay: t.Integer({
      minimum: 60,
      maximum: 3600,
      description: 'Maximum time in seconds to wait before sending an issue digest email.',
    }),
    securityToken: t.String({
      pattern: '^[-a-zA-Z0-9+/=\\s]+$',
      maxLength: 255,
      description:
        'Token sent with security reports (CSP, Expect-CT, HPKP) so Sentry can verify their origin.',
    }),
    securityTokenHeader: t.String({
      pattern: '^[a-zA-Z0-9_\\-]+$',
      maxLength: 64,
      description: 'Name of the header carrying the security token on inbound security reports.',
    }),
    isBookmarked: t.Optional(
      t.Boolean({
        description:
          'Enables starring the project within the projects tab. Can be updated with **`project:read`** permission.',
      }),
    ),
    autofixAutomationTuning: t.Optional(
      t.UnionEnum(['off', 'super_low', 'low', 'medium', 'high', 'always'], {
        description:
          'How aggressively Seer runs Autofix on new issues. Can be updated with **`project:read`** permission.\n\n* `off`\n* `super_low`\n* `low`\n* `medium`\n* `high`\n* `always`',
        default: undefined,
      }),
    ),
    seerScannerAutomation: t.Optional(
      t.Boolean({
        description:
          'Let Seer scan new issues automatically. Can be updated with **`project:read`** permission.',
      }),
    ),
    preprodSizeStatusChecksEnabled: t.Optional(
      t.Boolean({
        description:
          'Enable preprod size status checks. Can be updated with **`project:read`** permission.',
      }),
    ),
    preprodSizeStatusChecksRules: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Rules controlling when preprod size status checks fail. Can be updated with **`project:read`** permission.',
      }),
    ),
    preprodSizePrCommentsEnabled: t.Optional(
      t.Boolean({
        description:
          'Enable preprod size PR comments. Can be updated with **`project:read`** permission.',
      }),
    ),
    preprodSizePrCommentsRules: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Rules controlling which preprod size changes are posted as PR comments. Can be updated with **`project:read`** permission.',
      }),
    ),
    preprodSnapshotStatusChecksEnabled: t.Optional(
      t.Boolean({ description: 'Enable preprod snapshot status checks.' }),
    ),
    preprodSnapshotStatusChecksFailOnAdded: t.Optional(
      t.Boolean({
        description: 'Fail the preprod snapshot status check when snapshots are added.',
      }),
    ),
    preprodSnapshotStatusChecksFailOnRemoved: t.Optional(
      t.Boolean({
        description: 'Fail the preprod snapshot status check when snapshots are removed.',
      }),
    ),
    preprodSnapshotStatusChecksFailOnChanged: t.Optional(
      t.Boolean({ description: 'Fail the preprod snapshot status check when snapshots change.' }),
    ),
    preprodSnapshotStatusChecksFailOnRenamed: t.Optional(
      t.Boolean({
        description: 'Fail the preprod snapshot status check when snapshots are renamed.',
      }),
    ),
    preprodSizeEnabledByCustomer: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Enable preprod size analysis. Can be updated with **`project:read`** permission.',
        }),
        t.Null(),
      ]),
    ),
    preprodDistributionEnabledByCustomer: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Enable preprod build distribution. Can be updated with **`project:read`** permission.',
        }),
        t.Null(),
      ]),
    ),
    preprodDistributionPrCommentsEnabledByCustomer: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Post preprod distribution updates as PR comments. Can be updated with **`project:read`** permission.',
        }),
        t.Null(),
      ]),
    ),
    preprodSnapshotPrCommentsEnabled: t.Optional(
      t.Union([
        t.Boolean({ description: 'Post preprod snapshot changes as PR comments.' }),
        t.Null(),
      ]),
    ),
    preprodSnapshotPrCommentsPostOnAdded: t.Optional(
      t.Union([
        t.Boolean({ description: 'Include added snapshots in preprod snapshot PR comments.' }),
        t.Null(),
      ]),
    ),
    preprodSnapshotPrCommentsPostOnRemoved: t.Optional(
      t.Union([
        t.Boolean({ description: 'Include removed snapshots in preprod snapshot PR comments.' }),
        t.Null(),
      ]),
    ),
    preprodSnapshotPrCommentsPostOnChanged: t.Optional(
      t.Union([
        t.Boolean({ description: 'Include changed snapshots in preprod snapshot PR comments.' }),
        t.Null(),
      ]),
    ),
    preprodSnapshotPrCommentsPostOnRenamed: t.Optional(
      t.Union([
        t.Boolean({ description: 'Include renamed snapshots in preprod snapshot PR comments.' }),
        t.Null(),
      ]),
    ),
    preprodSizeEnabledQuery: t.Optional(
      t.Union([
        t.String({
          description:
            'Query selecting which preprod builds are size-analyzed. Can be updated with **`project:read`** permission.',
        }),
        t.Null(),
      ]),
    ),
    preprodDistributionEnabledQuery: t.Optional(
      t.Union([
        t.String({
          description:
            'Query selecting which preprod builds are distributed. Can be updated with **`project:read`** permission.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.String({ maxLength: 200, description: 'The name for the project' })),
    slug: t.Optional(
      t.String({
        pattern: '^(?![0-9]+$)[a-z0-9_\\-]+$',
        maxLength: 100,
        description: 'Uniquely identifies a project and is used for the interface.',
      }),
    ),
    platform: t.Optional(
      t.Union([t.String({ description: 'The platform for the project' }), t.Null()]),
    ),
    subjectPrefix: t.Optional(
      t.String({ maxLength: 200, description: 'Custom prefix for emails from this project.' }),
    ),
    subjectTemplate: t.Optional(
      t.String({
        maxLength: 200,
        description:
          'The email subject to use (excluding the prefix) for individual alerts. Here are the list of variables you can use:\n- `$title`\n- `$shortID`\n- `$projectID`\n- `$orgID`\n- `${tag:key}` - such as `${tag:environment}` or `${tag:release}`.',
      }),
    ),
    resolveAge: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            "Automatically resolve an issue if it hasn't been seen for this many hours. Set to `0` to disable auto-resolve.",
        }),
        t.Null(),
      ]),
    ),
    highlightContext: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          "A JSON mapping of context types to lists of strings for their keys.\nE.g. `{'user': ['id', 'email']}`",
      }),
    ),
    highlightTags: t.Optional(
      t.Array(t.String(), {
        description:
          "A list of strings with tag keys to highlight on this project's issues.\nE.g. `['release', 'environment']`",
      }),
    ),
    verifySSL: t.Optional(
      t.Boolean({
        description: 'Verify SSL certificates when delivering outbound webhooks and service hooks.',
      }),
    ),
    defaultEnvironment: t.Optional(
      t.Union([
        t.String({ description: 'Environment selected by default when viewing this project.' }),
        t.Null(),
      ]),
    ),
    dataScrubber: t.Optional(
      t.Boolean({ description: 'Remove known sensitive values from events before storing them.' }),
    ),
    dataScrubberDefaults: t.Optional(
      t.Boolean({ description: "Also scrub Sentry's built-in list of sensitive field names." }),
    ),
    sensitiveFields: t.Optional(
      t.Array(t.String(), {
        description: 'Additional field names to scrub from events, beyond the defaults.',
      }),
    ),
    safeFields: t.Optional(
      t.Array(t.String(), {
        description: 'Field names to exempt from scrubbing, including the built-in defaults.',
      }),
    ),
    storeCrashReports: t.Optional(
      t.Union([
        t.Integer({
          minimum: -1,
          maximum: 100,
          description:
            'Number of native crash report files to store per issue. Use `-1` for unlimited or `0` to store none.',
        }),
        t.Null(),
      ]),
    ),
    relayPiiConfig: t.Optional(
      t.Union([
        t.String({
          description:
            'Advanced data scrubbing rules, as a JSON string, applied before events are stored.',
        }),
        t.Null(),
      ]),
    ),
    builtinSymbolSources: t.Optional(
      t.Array(t.String(), {
        description:
          'Identifiers of Sentry-hosted symbol sources to use when symbolicating events.',
      }),
    ),
    symbolSources: t.Optional(
      t.Union([
        t.String({
          description: 'Custom symbol sources, as a JSON string, to use when symbolicating events.',
        }),
        t.Null(),
      ]),
    ),
    enableNativeSourceServerMapping: t.Optional(
      t.Boolean({
        description:
          'Apply source server (srcsrv) information from native debug files to symbolicated frames.',
      }),
    ),
    scrubIPAddresses: t.Optional(
      t.Boolean({ description: 'Discard client IP addresses rather than storing them on events.' }),
    ),
    groupingConfig: t.Optional(
      t.Union([
        t.String({
          description: 'Identifier of the grouping algorithm used to assign events to issues.',
        }),
        t.Null(),
      ]),
    ),
    groupingEnhancements: t.Optional(
      t.Union([
        t.String({
          description:
            'Grouping enhancement rules, as a newline-delimited config string, adjusting which stack frames contribute to an issue.',
        }),
        t.Null(),
      ]),
    ),
    fingerprintingRules: t.Optional(
      t.Union([
        t.String({
          description:
            'Fingerprinting rules, as a newline-delimited config string, controlling how events are grouped into issues.',
        }),
        t.Null(),
      ]),
    ),
    secondaryGroupingConfig: t.Optional(
      t.Union([
        t.String({
          description:
            'Grouping algorithm run alongside the primary one during a grouping migration.',
        }),
        t.Null(),
      ]),
    ),
    secondaryGroupingExpiry: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          description: 'Unix timestamp after which the secondary grouping algorithm stops running.',
        }),
        t.Null(),
      ]),
    ),
    scrapeJavaScript: t.Optional(
      t.Boolean({
        description: 'Allow Sentry to fetch source files and source maps from your servers.',
      }),
    ),
    enableAutoReleaseCreation: t.Optional(
      t.Boolean({
        description:
          'Automatically create releases from ingested events. When disabled, releases must be created manually (e.g. via the Sentry CLI).',
      }),
    ),
    allowedDomains: t.Optional(
      t.Array(t.String(), {
        description: 'Origins permitted to send events to this project. Use `*` to allow any.',
      }),
    ),
    copy_from_project: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'ID of a project whose settings, teams, and keys should be copied into this one.',
      }),
    ),
    dynamicSamplingBiases: t.Optional(
      t.Array(
        t.Object({
          id: t.UnionEnum(
            [
              'boostEnvironments',
              'boostKeyTransactions',
              'boostLatestRelease',
              'boostLowVolumeTransactions',
              'boostReplayId',
              'ignoreHealthChecks',
              'minimumSampleRate',
              'recalibrationRule',
            ],
            {
              description:
                '* `boostEnvironments`\n* `boostKeyTransactions`\n* `boostLatestRelease`\n* `boostLowVolumeTransactions`\n* `boostReplayId`\n* `ignoreHealthChecks`\n* `minimumSampleRate`\n* `recalibrationRule`',
              default: undefined,
            },
          ),
          active: t.Optional(t.Boolean({ default: false })),
        }),
        {
          description:
            'Per-bias toggles adjusting which transactions dynamic sampling favors retaining.',
        },
      ),
    ),
    tempestFetchScreenshots: t.Optional(
      t.Boolean({
        description:
          'Fetch screenshots attached to console crash reports. Requires the Tempest feature.',
      }),
    ),
    scmSourceContextEnabled: t.Optional(
      t.Boolean({
        description:
          'Enable on-demand source context fetching from SCM integrations for stack traces.',
      }),
    ),
    debugFilesRole: t.Optional(
      t.Union([
        t.Union(
          [
            t.Literal('member'),
            t.Literal('admin'),
            t.Literal('manager'),
            t.Literal('owner'),
            t.Null(),
          ],
          {
            description:
              'The role required to download debug information files, ProGuard mappings and source maps. If not set, inherits from organization setting.\n\n* `member` - Member\n* `admin` - Admin\n* `manager` - Manager\n* `owner` - Owner',
          },
        ),
        t.Null(),
      ]),
    ),
  }),
  updateProjectResponse200: t.Object({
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
      description: 'Hex color code for the project, derived from its slug unless set explicitly',
    }),
    status: t.String({ description: 'Status of the project: active, deleted, or unknown' }),
    team: t.Optional(
      t.Object(
        {
          id: t.String({ pattern: '^[0-9]+$', description: 'ID of the team' }),
          name: t.String({ description: 'Name of the team' }),
          slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', description: 'Slug of the team' }),
        },
        { description: 'First team with access to the project; use teams instead' },
      ),
    ),
    teams: t.Array(
      t.Object({
        id: t.String({ pattern: '^[0-9]+$', description: 'ID of the team' }),
        name: t.String({ description: 'Name of the team' }),
        slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', description: 'Slug of the team' }),
      }),
      { description: 'Teams with access to the project' },
    ),
    latestRelease: t.Union([
      t.Object(
        { version: t.String({ description: 'Version of the release' }) },
        { description: 'Latest release of the project' },
      ),
      t.Null(),
    ]),
    options: t.Record(t.String(), t.Unknown(), {
      description:
        'Additional project settings keyed by option name, such as inbound filters and preprod settings',
    }),
    digestsMinDelay: t.Integer({
      maximum: 9007199254740991,
      description: 'Minimum time in seconds to wait before sending an issue digest email',
    }),
    digestsMaxDelay: t.Integer({
      maximum: 9007199254740991,
      description: 'Maximum time in seconds to wait before sending an issue digest email',
    }),
    subjectPrefix: t.String({ description: 'Custom prefix for emails from this project' }),
    allowedDomains: t.Array(t.String(), {
      description: 'Origins permitted to send events to this project. `*` allows any',
    }),
    resolveAge: t.Integer({
      maximum: 9007199254740991,
      description:
        "Hours after which an issue that hasn't been seen is automatically resolved. 0 disables auto-resolve",
    }),
    dataScrubber: t.Boolean({
      description: 'Whether known sensitive values are removed from events before they are stored',
    }),
    dataScrubberDefaults: t.Boolean({
      description: "Whether Sentry's built-in list of sensitive field names is also scrubbed",
    }),
    safeFields: t.Array(t.String(), { description: 'Field names exempt from scrubbing' }),
    storeCrashReports: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Number of native crash report files stored per issue. -1 means unlimited, 0 stores none, and null inherits the organization setting',
      }),
      t.Null(),
    ]),
    sensitiveFields: t.Array(t.String(), {
      description: 'Additional field names scrubbed from events, beyond the defaults',
    }),
    subjectTemplate: t.String({
      description: 'Email subject used for individual alerts, excluding the prefix',
    }),
    securityToken: t.String({
      description:
        'Token sent with security reports (CSP, Expect-CT, HPKP) so Sentry can verify their origin',
    }),
    securityTokenHeader: t.Union([
      t.String({
        description: 'Name of the header carrying the security token on inbound security reports',
      }),
      t.Null(),
    ]),
    verifySSL: t.Boolean({
      description:
        'Whether SSL certificates are verified when delivering outbound webhooks and service hooks',
    }),
    scrubIPAddresses: t.Boolean({
      description: 'Whether client IP addresses are discarded rather than stored on events',
    }),
    scrapeJavaScript: t.Boolean({
      description: 'Whether Sentry may fetch source files and source maps from your servers',
    }),
    enableAutoReleaseCreation: t.Boolean({
      description: 'Whether releases are created automatically from ingested events',
    }),
    highlightTags: t.Array(t.String(), {
      description: "Tag keys highlighted on the project's issues",
    }),
    highlightContext: t.Record(t.String(), t.Array(t.String()), {
      description:
        "Context keys highlighted on the project's issues, as a mapping of context types to lists of keys",
    }),
    highlightPreset: t.Object(
      {
        tags: t.Array(t.String(), { description: 'Tag keys to highlight by default' }),
        context: t.Record(t.String(), t.Array(t.String()), {
          description: 'Context keys to highlight by default, by context name',
        }),
      },
      { description: "Default highlighted tags and context for the project's platform" },
    ),
    groupingConfig: t.String({
      description: 'Identifier of the grouping algorithm used to assign events to issues',
    }),
    derivedGroupingEnhancements: t.String({
      description:
        "Stack trace rules that Sentry derives from the project's code mappings, as a newline-delimited config string",
    }),
    groupingEnhancements: t.String({
      description:
        'Grouping enhancement rules, as a newline-delimited config string, adjusting which stack frames contribute to an issue',
    }),
    secondaryGroupingExpiry: t.Integer({
      maximum: 9007199254740991,
      description: 'Unix timestamp after which the secondary grouping algorithm stops running',
    }),
    secondaryGroupingConfig: t.Union([
      t.String({
        description: 'Grouping algorithm run alongside the primary one during a grouping migration',
      }),
      t.Null(),
    ]),
    fingerprintingRules: t.String({
      description:
        'Fingerprinting rules, as a newline-delimited config string, controlling how events are grouped into issues',
    }),
    organization: t.Object(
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
                      description: 'ID of the member whose invite completed the invite_member task',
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
        isEarlyAdopter: t.Boolean({ description: 'Whether the organization is an early adopter' }),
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
      { description: 'Organization that owns the project' },
    ),
    platforms: t.Array(t.String(), { description: "Platforms seen in the project's events" }),
    processingIssues: t.Integer({ maximum: 9007199254740991, description: 'Always 0' }),
    defaultEnvironment: t.Union([
      t.String({ description: 'Environment selected by default when viewing this project' }),
      t.Null(),
    ]),
    relayPiiConfig: t.Union([
      t.String({
        description:
          'Advanced data scrubbing rules, as a JSON string, applied before events are stored',
      }),
      t.Null(),
    ]),
    builtinSymbolSources: t.Array(t.String(), {
      description: 'Identifiers of Sentry-hosted symbol sources used when symbolicating events',
    }),
    enableNativeSourceServerMapping: t.Boolean({
      description:
        'Whether source server (srcsrv) information from native debug files is applied to symbolicated frames',
    }),
    dynamicSamplingBiases: t.Union([
      t.Array(t.Record(t.String(), t.Union([t.String(), t.Boolean()])), {
        description:
          'Per-bias toggles adjusting which transactions dynamic sampling favors retaining',
      }),
      t.Null(),
    ]),
    symbolSources: t.String({
      description: 'Custom symbol sources as a JSON string, with secrets redacted',
    }),
    isDynamicallySampled: t.Boolean({
      description: "Whether dynamic sampling retains less than 100% of the project's transactions",
    }),
    tempestFetchScreenshots: t.Optional(
      t.Boolean({
        description:
          'Whether screenshots attached to console crash reports are fetched. Only included when the organization has Tempest access',
      }),
    ),
    autofixAutomationTuning: t.Optional(
      t.String({ description: 'How aggressively Seer runs Autofix on new issues' }),
    ),
    seerScannerAutomation: t.Optional(
      t.Boolean({ description: 'Whether Seer scans new issues automatically' }),
    ),
    seerNightshiftTweaks: t.Optional(t.Unknown()),
    scmSourceContextEnabled: t.Optional(
      t.Boolean({
        description:
          'Whether source context is fetched on demand from SCM integrations for stack traces',
      }),
    ),
    debugFilesRole: t.Optional(
      t.Union([
        t.String({
          description:
            'Role required to download debug information files, ProGuard mappings and source maps. Null inherits the organization setting',
        }),
        t.Null(),
      ]),
    ),
  }),
  deleteProjectParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  listStackCodeMappingPrefixesParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  listStackCodeMappingPrefixesResponse200: t.Object({
    prefixes: t.Array(
      t.Object({
        path: t.String({ description: 'Path prefix' }),
        fileCount: t.Integer({
          maximum: 9007199254740991,
          description: 'Number of files under the prefix',
        }),
      }),
      { description: "Path prefixes of the project's stack trace frames" },
    ),
  }),
  listProjectCodeOwnersParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  listProjectCodeOwnersQuery: t.Object({
    expand: t.Optional(
      t.Array(t.UnionEnum(['codeMapping', 'ownershipSyntax'], { default: undefined })),
    ),
  }),
  listProjectCodeOwnersResponse200: t.Array(
    t.Object({
      codeMapping: t.Optional(
        t.Object(
          {
            id: t.String({ description: 'ID of the code mapping' }),
            projectId: t.String({ description: 'ID of the project' }),
            projectSlug: t.String({ description: 'Slug of the project' }),
            repoId: t.String({ description: 'ID of the repository' }),
            repoName: t.String({ description: 'Name of the repository' }),
            integrationId: t.Union([
              t.String({ description: "ID of the repository's integration" }),
              t.Null(),
            ]),
            provider: t.Union([
              t.Object(
                {
                  key: t.String({ description: 'Key of the integration provider, such as github' }),
                  slug: t.String({ description: 'Slug of the integration provider, same as key' }),
                  name: t.String({ description: 'Display name of the integration provider' }),
                  canAdd: t.Boolean({
                    description: 'Whether the integration can be installed from Sentry',
                  }),
                  canDisable: t.Boolean({
                    description:
                      'Whether the integration must be uninstalled from the provider instead of in Sentry',
                  }),
                  features: t.Array(t.String(), {
                    description:
                      'Features the integration provider supports, such as issue-basic or commits',
                  }),
                  aspects: t.Object(
                    {
                      alerts: t.Optional(
                        t.Array(
                          t.Object({
                            type: t.String({ description: 'Style of the alert, such as warning' }),
                            icon: t.String({
                              description: 'Icon shown with the alert, such as icon-warning-sm',
                            }),
                            text: t.String({ description: 'Text of the alert, in Markdown' }),
                          }),
                          { description: 'Alerts shown during setup' },
                        ),
                      ),
                      configure_integration: t.Optional(
                        t.Object(
                          { title: t.String({ description: 'Title of the configuration step' }) },
                          { description: 'Configuration step after install' },
                        ),
                      ),
                      directEnable: t.Optional(
                        t.Boolean({
                          description: 'Whether the integration is enabled without an install flow',
                        }),
                      ),
                      disable_dialog: t.Optional(
                        t.Object(
                          {
                            actionText: t.String({
                              description: "Label of the dialog's confirm button",
                            }),
                            body: t.String({ description: 'Text of the dialog' }),
                          },
                          { description: 'Dialog shown before the integration is disabled' },
                        ),
                      ),
                      externalInstall: t.Optional(
                        t.Object(
                          {
                            url: t.String({
                              description:
                                'URL to install the integration from, such as a marketplace',
                            }),
                            buttonText: t.String({ description: 'Label of the install button' }),
                            noticeText: t.String({
                              description: 'Notice shown before the user leaves Sentry',
                            }),
                          },
                          {
                            description:
                              "Where to install the integration when it's installed outside Sentry",
                          },
                        ),
                      ),
                      removal_dialog: t.Optional(
                        t.Object(
                          {
                            actionText: t.String({
                              description: "Label of the dialog's confirm button",
                            }),
                            body: t.String({ description: 'Text of the dialog' }),
                          },
                          { description: 'Dialog shown before the integration is removed' },
                        ),
                      ),
                    },
                    {
                      description:
                        'Extra provider details shown during setup, such as alerts and configuration instructions',
                    },
                  ),
                },
                { description: "Provider of the repository's integration" },
              ),
              t.Null(),
            ]),
            stackRoot: t.String({
              description: 'Stack trace path prefix that the mapping replaces',
            }),
            sourceRoot: t.String({
              description: 'Repository path prefix that replaces the stack root',
            }),
            defaultBranch: t.Union([
              t.String({ description: 'Branch to link source files on' }),
              t.Null(),
            ]),
            automaticallyGenerated: t.Boolean({
              description: 'Whether Sentry created the mapping automatically',
            }),
            hasCodeOwner: t.Boolean({
              description: 'Whether the mapping has a CODEOWNERS file linked',
            }),
          },
          {
            description:
              'Code mapping of the CODEOWNERS file. Only set when expand includes codeMapping',
          },
        ),
      ),
      ownershipSyntax: t.Optional(
        t.String({
          description:
            'CODEOWNERS rules translated to Sentry ownership rules. Only set when expand includes ownershipSyntax',
        }),
      ),
      errors: t.Optional(
        t.Object(
          {
            missing_user_emails: t.Array(t.String(), {
              description: 'Email owners in the CODEOWNERS file with no matching Sentry user',
            }),
            missing_external_users: t.Array(t.String(), {
              description: 'User owners in the CODEOWNERS file with no external user mapping',
            }),
            missing_external_teams: t.Array(t.String(), {
              description: 'Team owners in the CODEOWNERS file with no external team mapping',
            }),
            teams_without_access: t.Array(t.String(), {
              description: "Teams in the CODEOWNERS file that don't have access to the project",
            }),
            users_without_access: t.Array(t.String(), {
              description:
                "Users in the CODEOWNERS file who aren't members of a team with access to the project",
            }),
          },
          {
            description:
              "Owners that couldn't be associated, by reason. Only set when expand includes errors",
          },
        ),
      ),
      schema: t.Optional(
        t.Union(
          [
            t.Object({
              $version: t.Integer({
                maximum: 9007199254740991,
                description: 'Version of the ownership rules schema',
              }),
              rules: t.Array(
                t.Object({
                  matcher: t.Object(
                    {
                      type: t.String({
                        description:
                          'What the rule matches on, path, module, url, codeowners or tags.<key>',
                      }),
                      pattern: t.String({ description: 'Pattern the value is matched against' }),
                    },
                    { description: 'What the rule matches' },
                  ),
                  owners: t.Array(
                    t.Object(
                      {
                        type: t.String({ description: 'Whether the owner is a user or a team' }),
                        name: t.String({ description: 'Email of the user, or slug of the team' }),
                        id: t.Optional(
                          t.String({
                            description:
                              'ID of the user or team. Only set when the owner was resolved',
                          }),
                        ),
                      },
                      {
                        description:
                          'Owner as it appears in the API response (after identifier->name rename).',
                      },
                    ),
                    { description: 'Owners the rule assigns' },
                  ),
                }),
                { description: 'Ownership rules, in order' },
              ),
            }),
            t.Object(
              {},
              {
                maxProperties: 0,
                description:
                  'Legacy CODEOWNERS records can have an empty schema before it is built.',
              },
            ),
          ],
          {
            description:
              'Parsed rules of the CODEOWNERS file. Only set when expand includes hasTargetingContext',
          },
        ),
      ),
      codeOwnersUrl: t.Optional(
        t.String({
          description:
            'URL of the CODEOWNERS file in the repository, or unknown. Only set when expand includes hasTargetingContext',
        }),
      ),
      id: t.String({ description: 'ID of the CODEOWNERS record' }),
      raw: t.String({ description: 'Contents of the CODEOWNERS file' }),
      dateCreated: t.Date({ description: 'When the CODEOWNERS file was added (ISO 8601)' }),
      dateUpdated: t.Date({ description: 'When the record was last updated (ISO 8601)' }),
      dateSynced: t.Union([
        t.Date({
          description:
            'When the file was last synced from the repository (ISO 8601). Null when it was never synced',
        }),
        t.Null(),
      ]),
      codeMappingId: t.String({ description: 'ID of the code mapping of the CODEOWNERS file' }),
      provider: t.String({
        description: "Provider of the repository's integration, such as github, or unknown",
      }),
    }),
  ),
  createProjectCodeOwnersParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  createProjectCodeOwnersBody: t.Object({
    raw: t.String({ description: 'The raw contents of the CODEOWNERS file.' }),
    codeMappingId: t.String({
      description:
        'The ID of the code mapping used to translate repository paths to stack trace paths.',
    }),
  }),
  createProjectCodeOwnersResponse201: t.Object({
    codeMapping: t.Optional(
      t.Object(
        {
          id: t.String({ description: 'ID of the code mapping' }),
          projectId: t.String({ description: 'ID of the project' }),
          projectSlug: t.String({ description: 'Slug of the project' }),
          repoId: t.String({ description: 'ID of the repository' }),
          repoName: t.String({ description: 'Name of the repository' }),
          integrationId: t.Union([
            t.String({ description: "ID of the repository's integration" }),
            t.Null(),
          ]),
          provider: t.Union([
            t.Object(
              {
                key: t.String({ description: 'Key of the integration provider, such as github' }),
                slug: t.String({ description: 'Slug of the integration provider, same as key' }),
                name: t.String({ description: 'Display name of the integration provider' }),
                canAdd: t.Boolean({
                  description: 'Whether the integration can be installed from Sentry',
                }),
                canDisable: t.Boolean({
                  description:
                    'Whether the integration must be uninstalled from the provider instead of in Sentry',
                }),
                features: t.Array(t.String(), {
                  description:
                    'Features the integration provider supports, such as issue-basic or commits',
                }),
                aspects: t.Object(
                  {
                    alerts: t.Optional(
                      t.Array(
                        t.Object({
                          type: t.String({ description: 'Style of the alert, such as warning' }),
                          icon: t.String({
                            description: 'Icon shown with the alert, such as icon-warning-sm',
                          }),
                          text: t.String({ description: 'Text of the alert, in Markdown' }),
                        }),
                        { description: 'Alerts shown during setup' },
                      ),
                    ),
                    configure_integration: t.Optional(
                      t.Object(
                        { title: t.String({ description: 'Title of the configuration step' }) },
                        { description: 'Configuration step after install' },
                      ),
                    ),
                    directEnable: t.Optional(
                      t.Boolean({
                        description: 'Whether the integration is enabled without an install flow',
                      }),
                    ),
                    disable_dialog: t.Optional(
                      t.Object(
                        {
                          actionText: t.String({
                            description: "Label of the dialog's confirm button",
                          }),
                          body: t.String({ description: 'Text of the dialog' }),
                        },
                        { description: 'Dialog shown before the integration is disabled' },
                      ),
                    ),
                    externalInstall: t.Optional(
                      t.Object(
                        {
                          url: t.String({
                            description:
                              'URL to install the integration from, such as a marketplace',
                          }),
                          buttonText: t.String({ description: 'Label of the install button' }),
                          noticeText: t.String({
                            description: 'Notice shown before the user leaves Sentry',
                          }),
                        },
                        {
                          description:
                            "Where to install the integration when it's installed outside Sentry",
                        },
                      ),
                    ),
                    removal_dialog: t.Optional(
                      t.Object(
                        {
                          actionText: t.String({
                            description: "Label of the dialog's confirm button",
                          }),
                          body: t.String({ description: 'Text of the dialog' }),
                        },
                        { description: 'Dialog shown before the integration is removed' },
                      ),
                    ),
                  },
                  {
                    description:
                      'Extra provider details shown during setup, such as alerts and configuration instructions',
                  },
                ),
              },
              { description: "Provider of the repository's integration" },
            ),
            t.Null(),
          ]),
          stackRoot: t.String({ description: 'Stack trace path prefix that the mapping replaces' }),
          sourceRoot: t.String({
            description: 'Repository path prefix that replaces the stack root',
          }),
          defaultBranch: t.Union([
            t.String({ description: 'Branch to link source files on' }),
            t.Null(),
          ]),
          automaticallyGenerated: t.Boolean({
            description: 'Whether Sentry created the mapping automatically',
          }),
          hasCodeOwner: t.Boolean({
            description: 'Whether the mapping has a CODEOWNERS file linked',
          }),
        },
        {
          description:
            'Code mapping of the CODEOWNERS file. Only set when expand includes codeMapping',
        },
      ),
    ),
    ownershipSyntax: t.Optional(
      t.String({
        description:
          'CODEOWNERS rules translated to Sentry ownership rules. Only set when expand includes ownershipSyntax',
      }),
    ),
    errors: t.Optional(
      t.Object(
        {
          missing_user_emails: t.Array(t.String(), {
            description: 'Email owners in the CODEOWNERS file with no matching Sentry user',
          }),
          missing_external_users: t.Array(t.String(), {
            description: 'User owners in the CODEOWNERS file with no external user mapping',
          }),
          missing_external_teams: t.Array(t.String(), {
            description: 'Team owners in the CODEOWNERS file with no external team mapping',
          }),
          teams_without_access: t.Array(t.String(), {
            description: "Teams in the CODEOWNERS file that don't have access to the project",
          }),
          users_without_access: t.Array(t.String(), {
            description:
              "Users in the CODEOWNERS file who aren't members of a team with access to the project",
          }),
        },
        {
          description:
            "Owners that couldn't be associated, by reason. Only set when expand includes errors",
        },
      ),
    ),
    schema: t.Optional(
      t.Union(
        [
          t.Object({
            $version: t.Integer({
              maximum: 9007199254740991,
              description: 'Version of the ownership rules schema',
            }),
            rules: t.Array(
              t.Object({
                matcher: t.Object(
                  {
                    type: t.String({
                      description:
                        'What the rule matches on, path, module, url, codeowners or tags.<key>',
                    }),
                    pattern: t.String({ description: 'Pattern the value is matched against' }),
                  },
                  { description: 'What the rule matches' },
                ),
                owners: t.Array(
                  t.Object(
                    {
                      type: t.String({ description: 'Whether the owner is a user or a team' }),
                      name: t.String({ description: 'Email of the user, or slug of the team' }),
                      id: t.Optional(
                        t.String({
                          description:
                            'ID of the user or team. Only set when the owner was resolved',
                        }),
                      ),
                    },
                    {
                      description:
                        'Owner as it appears in the API response (after identifier->name rename).',
                    },
                  ),
                  { description: 'Owners the rule assigns' },
                ),
              }),
              { description: 'Ownership rules, in order' },
            ),
          }),
          t.Object(
            {},
            {
              maxProperties: 0,
              description: 'Legacy CODEOWNERS records can have an empty schema before it is built.',
            },
          ),
        ],
        {
          description:
            'Parsed rules of the CODEOWNERS file. Only set when expand includes hasTargetingContext',
        },
      ),
    ),
    codeOwnersUrl: t.Optional(
      t.String({
        description:
          'URL of the CODEOWNERS file in the repository, or unknown. Only set when expand includes hasTargetingContext',
      }),
    ),
    id: t.String({ description: 'ID of the CODEOWNERS record' }),
    raw: t.String({ description: 'Contents of the CODEOWNERS file' }),
    dateCreated: t.Date({ description: 'When the CODEOWNERS file was added (ISO 8601)' }),
    dateUpdated: t.Date({ description: 'When the record was last updated (ISO 8601)' }),
    dateSynced: t.Union([
      t.Date({
        description:
          'When the file was last synced from the repository (ISO 8601). Null when it was never synced',
      }),
      t.Null(),
    ]),
    codeMappingId: t.String({ description: 'ID of the code mapping of the CODEOWNERS file' }),
    provider: t.String({
      description: "Provider of the repository's integration, such as github, or unknown",
    }),
  }),
  retrieveProjectCodeOwnersParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    codeowners_id: t.String(),
  }),
  retrieveProjectCodeOwnersResponse200: t.Object({
    codeMapping: t.Optional(
      t.Object(
        {
          id: t.String({ description: 'ID of the code mapping' }),
          projectId: t.String({ description: 'ID of the project' }),
          projectSlug: t.String({ description: 'Slug of the project' }),
          repoId: t.String({ description: 'ID of the repository' }),
          repoName: t.String({ description: 'Name of the repository' }),
          integrationId: t.Union([
            t.String({ description: "ID of the repository's integration" }),
            t.Null(),
          ]),
          provider: t.Union([
            t.Object(
              {
                key: t.String({ description: 'Key of the integration provider, such as github' }),
                slug: t.String({ description: 'Slug of the integration provider, same as key' }),
                name: t.String({ description: 'Display name of the integration provider' }),
                canAdd: t.Boolean({
                  description: 'Whether the integration can be installed from Sentry',
                }),
                canDisable: t.Boolean({
                  description:
                    'Whether the integration must be uninstalled from the provider instead of in Sentry',
                }),
                features: t.Array(t.String(), {
                  description:
                    'Features the integration provider supports, such as issue-basic or commits',
                }),
                aspects: t.Object(
                  {
                    alerts: t.Optional(
                      t.Array(
                        t.Object({
                          type: t.String({ description: 'Style of the alert, such as warning' }),
                          icon: t.String({
                            description: 'Icon shown with the alert, such as icon-warning-sm',
                          }),
                          text: t.String({ description: 'Text of the alert, in Markdown' }),
                        }),
                        { description: 'Alerts shown during setup' },
                      ),
                    ),
                    configure_integration: t.Optional(
                      t.Object(
                        { title: t.String({ description: 'Title of the configuration step' }) },
                        { description: 'Configuration step after install' },
                      ),
                    ),
                    directEnable: t.Optional(
                      t.Boolean({
                        description: 'Whether the integration is enabled without an install flow',
                      }),
                    ),
                    disable_dialog: t.Optional(
                      t.Object(
                        {
                          actionText: t.String({
                            description: "Label of the dialog's confirm button",
                          }),
                          body: t.String({ description: 'Text of the dialog' }),
                        },
                        { description: 'Dialog shown before the integration is disabled' },
                      ),
                    ),
                    externalInstall: t.Optional(
                      t.Object(
                        {
                          url: t.String({
                            description:
                              'URL to install the integration from, such as a marketplace',
                          }),
                          buttonText: t.String({ description: 'Label of the install button' }),
                          noticeText: t.String({
                            description: 'Notice shown before the user leaves Sentry',
                          }),
                        },
                        {
                          description:
                            "Where to install the integration when it's installed outside Sentry",
                        },
                      ),
                    ),
                    removal_dialog: t.Optional(
                      t.Object(
                        {
                          actionText: t.String({
                            description: "Label of the dialog's confirm button",
                          }),
                          body: t.String({ description: 'Text of the dialog' }),
                        },
                        { description: 'Dialog shown before the integration is removed' },
                      ),
                    ),
                  },
                  {
                    description:
                      'Extra provider details shown during setup, such as alerts and configuration instructions',
                  },
                ),
              },
              { description: "Provider of the repository's integration" },
            ),
            t.Null(),
          ]),
          stackRoot: t.String({ description: 'Stack trace path prefix that the mapping replaces' }),
          sourceRoot: t.String({
            description: 'Repository path prefix that replaces the stack root',
          }),
          defaultBranch: t.Union([
            t.String({ description: 'Branch to link source files on' }),
            t.Null(),
          ]),
          automaticallyGenerated: t.Boolean({
            description: 'Whether Sentry created the mapping automatically',
          }),
          hasCodeOwner: t.Boolean({
            description: 'Whether the mapping has a CODEOWNERS file linked',
          }),
        },
        {
          description:
            'Code mapping of the CODEOWNERS file. Only set when expand includes codeMapping',
        },
      ),
    ),
    ownershipSyntax: t.Optional(
      t.String({
        description:
          'CODEOWNERS rules translated to Sentry ownership rules. Only set when expand includes ownershipSyntax',
      }),
    ),
    errors: t.Optional(
      t.Object(
        {
          missing_user_emails: t.Array(t.String(), {
            description: 'Email owners in the CODEOWNERS file with no matching Sentry user',
          }),
          missing_external_users: t.Array(t.String(), {
            description: 'User owners in the CODEOWNERS file with no external user mapping',
          }),
          missing_external_teams: t.Array(t.String(), {
            description: 'Team owners in the CODEOWNERS file with no external team mapping',
          }),
          teams_without_access: t.Array(t.String(), {
            description: "Teams in the CODEOWNERS file that don't have access to the project",
          }),
          users_without_access: t.Array(t.String(), {
            description:
              "Users in the CODEOWNERS file who aren't members of a team with access to the project",
          }),
        },
        {
          description:
            "Owners that couldn't be associated, by reason. Only set when expand includes errors",
        },
      ),
    ),
    schema: t.Optional(
      t.Union(
        [
          t.Object({
            $version: t.Integer({
              maximum: 9007199254740991,
              description: 'Version of the ownership rules schema',
            }),
            rules: t.Array(
              t.Object({
                matcher: t.Object(
                  {
                    type: t.String({
                      description:
                        'What the rule matches on, path, module, url, codeowners or tags.<key>',
                    }),
                    pattern: t.String({ description: 'Pattern the value is matched against' }),
                  },
                  { description: 'What the rule matches' },
                ),
                owners: t.Array(
                  t.Object(
                    {
                      type: t.String({ description: 'Whether the owner is a user or a team' }),
                      name: t.String({ description: 'Email of the user, or slug of the team' }),
                      id: t.Optional(
                        t.String({
                          description:
                            'ID of the user or team. Only set when the owner was resolved',
                        }),
                      ),
                    },
                    {
                      description:
                        'Owner as it appears in the API response (after identifier->name rename).',
                    },
                  ),
                  { description: 'Owners the rule assigns' },
                ),
              }),
              { description: 'Ownership rules, in order' },
            ),
          }),
          t.Object(
            {},
            {
              maxProperties: 0,
              description: 'Legacy CODEOWNERS records can have an empty schema before it is built.',
            },
          ),
        ],
        {
          description:
            'Parsed rules of the CODEOWNERS file. Only set when expand includes hasTargetingContext',
        },
      ),
    ),
    codeOwnersUrl: t.Optional(
      t.String({
        description:
          'URL of the CODEOWNERS file in the repository, or unknown. Only set when expand includes hasTargetingContext',
      }),
    ),
    id: t.String({ description: 'ID of the CODEOWNERS record' }),
    raw: t.String({ description: 'Contents of the CODEOWNERS file' }),
    dateCreated: t.Date({ description: 'When the CODEOWNERS file was added (ISO 8601)' }),
    dateUpdated: t.Date({ description: 'When the record was last updated (ISO 8601)' }),
    dateSynced: t.Union([
      t.Date({
        description:
          'When the file was last synced from the repository (ISO 8601). Null when it was never synced',
      }),
      t.Null(),
    ]),
    codeMappingId: t.String({ description: 'ID of the code mapping of the CODEOWNERS file' }),
    provider: t.String({
      description: "Provider of the repository's integration, such as github, or unknown",
    }),
  }),
  updateProjectCodeOwnersParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    codeowners_id: t.String(),
  }),
  updateProjectCodeOwnersBody: t.Object({
    raw: t.Optional(t.String({ description: 'The raw contents of the CODEOWNERS file.' })),
    codeMappingId: t.Optional(
      t.String({
        description:
          'The ID of the code mapping used to translate repository paths to stack trace paths.',
      }),
    ),
  }),
  updateProjectCodeOwnersResponse200: t.Object({
    codeMapping: t.Optional(
      t.Object(
        {
          id: t.String({ description: 'ID of the code mapping' }),
          projectId: t.String({ description: 'ID of the project' }),
          projectSlug: t.String({ description: 'Slug of the project' }),
          repoId: t.String({ description: 'ID of the repository' }),
          repoName: t.String({ description: 'Name of the repository' }),
          integrationId: t.Union([
            t.String({ description: "ID of the repository's integration" }),
            t.Null(),
          ]),
          provider: t.Union([
            t.Object(
              {
                key: t.String({ description: 'Key of the integration provider, such as github' }),
                slug: t.String({ description: 'Slug of the integration provider, same as key' }),
                name: t.String({ description: 'Display name of the integration provider' }),
                canAdd: t.Boolean({
                  description: 'Whether the integration can be installed from Sentry',
                }),
                canDisable: t.Boolean({
                  description:
                    'Whether the integration must be uninstalled from the provider instead of in Sentry',
                }),
                features: t.Array(t.String(), {
                  description:
                    'Features the integration provider supports, such as issue-basic or commits',
                }),
                aspects: t.Object(
                  {
                    alerts: t.Optional(
                      t.Array(
                        t.Object({
                          type: t.String({ description: 'Style of the alert, such as warning' }),
                          icon: t.String({
                            description: 'Icon shown with the alert, such as icon-warning-sm',
                          }),
                          text: t.String({ description: 'Text of the alert, in Markdown' }),
                        }),
                        { description: 'Alerts shown during setup' },
                      ),
                    ),
                    configure_integration: t.Optional(
                      t.Object(
                        { title: t.String({ description: 'Title of the configuration step' }) },
                        { description: 'Configuration step after install' },
                      ),
                    ),
                    directEnable: t.Optional(
                      t.Boolean({
                        description: 'Whether the integration is enabled without an install flow',
                      }),
                    ),
                    disable_dialog: t.Optional(
                      t.Object(
                        {
                          actionText: t.String({
                            description: "Label of the dialog's confirm button",
                          }),
                          body: t.String({ description: 'Text of the dialog' }),
                        },
                        { description: 'Dialog shown before the integration is disabled' },
                      ),
                    ),
                    externalInstall: t.Optional(
                      t.Object(
                        {
                          url: t.String({
                            description:
                              'URL to install the integration from, such as a marketplace',
                          }),
                          buttonText: t.String({ description: 'Label of the install button' }),
                          noticeText: t.String({
                            description: 'Notice shown before the user leaves Sentry',
                          }),
                        },
                        {
                          description:
                            "Where to install the integration when it's installed outside Sentry",
                        },
                      ),
                    ),
                    removal_dialog: t.Optional(
                      t.Object(
                        {
                          actionText: t.String({
                            description: "Label of the dialog's confirm button",
                          }),
                          body: t.String({ description: 'Text of the dialog' }),
                        },
                        { description: 'Dialog shown before the integration is removed' },
                      ),
                    ),
                  },
                  {
                    description:
                      'Extra provider details shown during setup, such as alerts and configuration instructions',
                  },
                ),
              },
              { description: "Provider of the repository's integration" },
            ),
            t.Null(),
          ]),
          stackRoot: t.String({ description: 'Stack trace path prefix that the mapping replaces' }),
          sourceRoot: t.String({
            description: 'Repository path prefix that replaces the stack root',
          }),
          defaultBranch: t.Union([
            t.String({ description: 'Branch to link source files on' }),
            t.Null(),
          ]),
          automaticallyGenerated: t.Boolean({
            description: 'Whether Sentry created the mapping automatically',
          }),
          hasCodeOwner: t.Boolean({
            description: 'Whether the mapping has a CODEOWNERS file linked',
          }),
        },
        {
          description:
            'Code mapping of the CODEOWNERS file. Only set when expand includes codeMapping',
        },
      ),
    ),
    ownershipSyntax: t.Optional(
      t.String({
        description:
          'CODEOWNERS rules translated to Sentry ownership rules. Only set when expand includes ownershipSyntax',
      }),
    ),
    errors: t.Optional(
      t.Object(
        {
          missing_user_emails: t.Array(t.String(), {
            description: 'Email owners in the CODEOWNERS file with no matching Sentry user',
          }),
          missing_external_users: t.Array(t.String(), {
            description: 'User owners in the CODEOWNERS file with no external user mapping',
          }),
          missing_external_teams: t.Array(t.String(), {
            description: 'Team owners in the CODEOWNERS file with no external team mapping',
          }),
          teams_without_access: t.Array(t.String(), {
            description: "Teams in the CODEOWNERS file that don't have access to the project",
          }),
          users_without_access: t.Array(t.String(), {
            description:
              "Users in the CODEOWNERS file who aren't members of a team with access to the project",
          }),
        },
        {
          description:
            "Owners that couldn't be associated, by reason. Only set when expand includes errors",
        },
      ),
    ),
    schema: t.Optional(
      t.Union(
        [
          t.Object({
            $version: t.Integer({
              maximum: 9007199254740991,
              description: 'Version of the ownership rules schema',
            }),
            rules: t.Array(
              t.Object({
                matcher: t.Object(
                  {
                    type: t.String({
                      description:
                        'What the rule matches on, path, module, url, codeowners or tags.<key>',
                    }),
                    pattern: t.String({ description: 'Pattern the value is matched against' }),
                  },
                  { description: 'What the rule matches' },
                ),
                owners: t.Array(
                  t.Object(
                    {
                      type: t.String({ description: 'Whether the owner is a user or a team' }),
                      name: t.String({ description: 'Email of the user, or slug of the team' }),
                      id: t.Optional(
                        t.String({
                          description:
                            'ID of the user or team. Only set when the owner was resolved',
                        }),
                      ),
                    },
                    {
                      description:
                        'Owner as it appears in the API response (after identifier->name rename).',
                    },
                  ),
                  { description: 'Owners the rule assigns' },
                ),
              }),
              { description: 'Ownership rules, in order' },
            ),
          }),
          t.Object(
            {},
            {
              maxProperties: 0,
              description: 'Legacy CODEOWNERS records can have an empty schema before it is built.',
            },
          ),
        ],
        {
          description:
            'Parsed rules of the CODEOWNERS file. Only set when expand includes hasTargetingContext',
        },
      ),
    ),
    codeOwnersUrl: t.Optional(
      t.String({
        description:
          'URL of the CODEOWNERS file in the repository, or unknown. Only set when expand includes hasTargetingContext',
      }),
    ),
    id: t.String({ description: 'ID of the CODEOWNERS record' }),
    raw: t.String({ description: 'Contents of the CODEOWNERS file' }),
    dateCreated: t.Date({ description: 'When the CODEOWNERS file was added (ISO 8601)' }),
    dateUpdated: t.Date({ description: 'When the record was last updated (ISO 8601)' }),
    dateSynced: t.Union([
      t.Date({
        description:
          'When the file was last synced from the repository (ISO 8601). Null when it was never synced',
      }),
      t.Null(),
    ]),
    codeMappingId: t.String({ description: 'ID of the code mapping of the CODEOWNERS file' }),
    provider: t.String({
      description: "Provider of the repository's integration, such as github, or unknown",
    }),
  }),
  deleteProjectCodeOwnersParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    codeowners_id: t.String(),
  }),
  ListAProjectSCustomInboundFiltersParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  ListAProjectSCustomInboundFiltersResponse200: t.Array(
    t.Object({
      id: t.Readonly(t.String({ description: 'The ID of the filter.', readOnly: true })),
      dataType: t.UnionEnum(['all', 'error', 'log', 'metric', 'span'], {
        description:
          'The data the filter matches against. `all` is the catch-all: it filters every data type Sentry ingests, including ones added later, and accepts only the conditions that every data type carries a field for.\n\n* `all`\n* `error`\n* `log`\n* `metric`\n* `span`',
        default: undefined,
      }),
      conditions: t.Array(
        t.Object({
          type: t.UnionEnum(
            [
              'error_type',
              'error_message',
              'log_message',
              'metric_name',
              'release',
              'environment',
              'ip_address',
              'geo_country_code',
            ],
            {
              description:
                'The field the condition matches against. Every `dataType` accepts `release`, `environment` and `ip_address`. In addition, `error` accepts `error_type`, `error_message` and `geo_country_code`, `log` accepts `log_message`, and `metric` accepts `metric_name`. `span` and `all` accept no other types.\n\n* `error_type`\n* `error_message`\n* `log_message`\n* `metric_name`\n* `release`\n* `environment`\n* `ip_address`\n* `geo_country_code`',
              default: undefined,
            },
          ),
          operator: t.Optional(
            t.UnionEnum(
              [
                'glob',
                'equals',
                'starts_with',
                'contains',
                'ends_with',
                'does_not_start_with',
                'does_not_contain',
                'does_not_end_with',
                'cidr',
                'not_cidr',
                'gt',
                'gte',
                'lt',
                'lte',
              ],
              {
                description:
                  'How the field compares to `value`. `glob` matches the field against each value as a glob pattern. `equals`, `starts_with`, `contains` and `ends_with` match the field against each value case-insensitively, with every character read literally; `does_not_start_with`, `does_not_contain` and `does_not_end_with` match when the field is set and no value does. `cidr` matches `ip_address` against each value as an address or a CIDR range, and `not_cidr` matches when no value does. `gt`, `gte`, `lt` and `lte` compare one value as a version and only apply to `release`.\n\n* `glob`\n* `equals`\n* `starts_with`\n* `contains`\n* `ends_with`\n* `does_not_start_with`\n* `does_not_contain`\n* `does_not_end_with`\n* `cidr`\n* `not_cidr`\n* `gt`\n* `gte`\n* `lt`\n* `lte`',
                default: undefined,
              },
            ),
          ),
          value: t.Array(t.String(), {
            description:
              'The values the field is compared to. The condition matches when any value matches, so multiple values act as OR; a negated operator matches when none does. A version comparison takes one release with a version such as `1.2.0` or `myapp@1.2.0`. A comparison with a package only applies to releases of that package.',
          }),
        }),
        {
          description:
            "Conditions are combined with AND: an event must match every condition to be filtered out. There is no OR between conditions, so e.g. two release conditions can express a range (`gte 2.0` and `lt 4.0`). To broaden matching, widen a condition's values or add separate filters.",
        },
      ),
      dateCreated: t.Readonly(
        t.Date({ description: 'When the filter was created.', readOnly: true }),
      ),
      dateUpdated: t.Readonly(
        t.Date({ description: 'When the filter was last changed.', readOnly: true }),
      ),
      legacyFilter: t.Readonly(
        t.Union([
          t.String({
            description:
              'Set on a filter that holds one of the filter lists of the project settings, to the id its outcomes are reported under. Such a filter keeps its data type and its one condition: only the name, the active flag and the condition values can change, and deleting it empties the list.',
            readOnly: true,
          }),
          t.Null(),
        ]),
      ),
      name: t.Optional(
        t.Union([
          t.String({ maxLength: 256, description: 'A human-readable label for the filter.' }),
          t.Null(),
        ]),
      ),
      active: t.Optional(
        t.Boolean({
          description:
            'Whether the filter drops matching data. An inactive filter is kept but ignored.',
        }),
      ),
    }),
  ),
  CreateACustomInboundFilterParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  CreateACustomInboundFilterBody: t.Object({
    id: t.Readonly(t.String({ description: 'The ID of the filter.', readOnly: true })),
    dataType: t.UnionEnum(['all', 'error', 'log', 'metric', 'span'], {
      description:
        'The data the filter matches against. `all` is the catch-all: it filters every data type Sentry ingests, including ones added later, and accepts only the conditions that every data type carries a field for.\n\n* `all`\n* `error`\n* `log`\n* `metric`\n* `span`',
      default: undefined,
    }),
    conditions: t.Array(
      t.Object({
        type: t.UnionEnum(
          [
            'error_type',
            'error_message',
            'log_message',
            'metric_name',
            'release',
            'environment',
            'ip_address',
            'geo_country_code',
          ],
          {
            description:
              'The field the condition matches against. Every `dataType` accepts `release`, `environment` and `ip_address`. In addition, `error` accepts `error_type`, `error_message` and `geo_country_code`, `log` accepts `log_message`, and `metric` accepts `metric_name`. `span` and `all` accept no other types.\n\n* `error_type`\n* `error_message`\n* `log_message`\n* `metric_name`\n* `release`\n* `environment`\n* `ip_address`\n* `geo_country_code`',
            default: undefined,
          },
        ),
        operator: t.Optional(
          t.UnionEnum(
            [
              'glob',
              'equals',
              'starts_with',
              'contains',
              'ends_with',
              'does_not_start_with',
              'does_not_contain',
              'does_not_end_with',
              'cidr',
              'not_cidr',
              'gt',
              'gte',
              'lt',
              'lte',
            ],
            {
              description:
                'How the field compares to `value`. `glob` matches the field against each value as a glob pattern. `equals`, `starts_with`, `contains` and `ends_with` match the field against each value case-insensitively, with every character read literally; `does_not_start_with`, `does_not_contain` and `does_not_end_with` match when the field is set and no value does. `cidr` matches `ip_address` against each value as an address or a CIDR range, and `not_cidr` matches when no value does. `gt`, `gte`, `lt` and `lte` compare one value as a version and only apply to `release`.\n\n* `glob`\n* `equals`\n* `starts_with`\n* `contains`\n* `ends_with`\n* `does_not_start_with`\n* `does_not_contain`\n* `does_not_end_with`\n* `cidr`\n* `not_cidr`\n* `gt`\n* `gte`\n* `lt`\n* `lte`',
              default: undefined,
            },
          ),
        ),
        value: t.Array(t.String(), {
          description:
            'The values the field is compared to. The condition matches when any value matches, so multiple values act as OR; a negated operator matches when none does. A version comparison takes one release with a version such as `1.2.0` or `myapp@1.2.0`. A comparison with a package only applies to releases of that package.',
        }),
      }),
      {
        description:
          "Conditions are combined with AND: an event must match every condition to be filtered out. There is no OR between conditions, so e.g. two release conditions can express a range (`gte 2.0` and `lt 4.0`). To broaden matching, widen a condition's values or add separate filters.",
      },
    ),
    dateCreated: t.Readonly(
      t.Date({ description: 'When the filter was created.', readOnly: true }),
    ),
    dateUpdated: t.Readonly(
      t.Date({ description: 'When the filter was last changed.', readOnly: true }),
    ),
    legacyFilter: t.Readonly(
      t.Union([
        t.String({
          description:
            'Set on a filter that holds one of the filter lists of the project settings, to the id its outcomes are reported under. Such a filter keeps its data type and its one condition: only the name, the active flag and the condition values can change, and deleting it empties the list.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({ maxLength: 256, description: 'A human-readable label for the filter.' }),
        t.Null(),
      ]),
    ),
    active: t.Optional(
      t.Boolean({
        description:
          'Whether the filter drops matching data. An inactive filter is kept but ignored.',
      }),
    ),
  }),
  CreateACustomInboundFilterResponse201: t.Object({
    id: t.Readonly(t.String({ description: 'The ID of the filter.', readOnly: true })),
    dataType: t.UnionEnum(['all', 'error', 'log', 'metric', 'span'], {
      description:
        'The data the filter matches against. `all` is the catch-all: it filters every data type Sentry ingests, including ones added later, and accepts only the conditions that every data type carries a field for.\n\n* `all`\n* `error`\n* `log`\n* `metric`\n* `span`',
      default: undefined,
    }),
    conditions: t.Array(
      t.Object({
        type: t.UnionEnum(
          [
            'error_type',
            'error_message',
            'log_message',
            'metric_name',
            'release',
            'environment',
            'ip_address',
            'geo_country_code',
          ],
          {
            description:
              'The field the condition matches against. Every `dataType` accepts `release`, `environment` and `ip_address`. In addition, `error` accepts `error_type`, `error_message` and `geo_country_code`, `log` accepts `log_message`, and `metric` accepts `metric_name`. `span` and `all` accept no other types.\n\n* `error_type`\n* `error_message`\n* `log_message`\n* `metric_name`\n* `release`\n* `environment`\n* `ip_address`\n* `geo_country_code`',
            default: undefined,
          },
        ),
        operator: t.Optional(
          t.UnionEnum(
            [
              'glob',
              'equals',
              'starts_with',
              'contains',
              'ends_with',
              'does_not_start_with',
              'does_not_contain',
              'does_not_end_with',
              'cidr',
              'not_cidr',
              'gt',
              'gte',
              'lt',
              'lte',
            ],
            {
              description:
                'How the field compares to `value`. `glob` matches the field against each value as a glob pattern. `equals`, `starts_with`, `contains` and `ends_with` match the field against each value case-insensitively, with every character read literally; `does_not_start_with`, `does_not_contain` and `does_not_end_with` match when the field is set and no value does. `cidr` matches `ip_address` against each value as an address or a CIDR range, and `not_cidr` matches when no value does. `gt`, `gte`, `lt` and `lte` compare one value as a version and only apply to `release`.\n\n* `glob`\n* `equals`\n* `starts_with`\n* `contains`\n* `ends_with`\n* `does_not_start_with`\n* `does_not_contain`\n* `does_not_end_with`\n* `cidr`\n* `not_cidr`\n* `gt`\n* `gte`\n* `lt`\n* `lte`',
              default: undefined,
            },
          ),
        ),
        value: t.Array(t.String(), {
          description:
            'The values the field is compared to. The condition matches when any value matches, so multiple values act as OR; a negated operator matches when none does. A version comparison takes one release with a version such as `1.2.0` or `myapp@1.2.0`. A comparison with a package only applies to releases of that package.',
        }),
      }),
      {
        description:
          "Conditions are combined with AND: an event must match every condition to be filtered out. There is no OR between conditions, so e.g. two release conditions can express a range (`gte 2.0` and `lt 4.0`). To broaden matching, widen a condition's values or add separate filters.",
      },
    ),
    dateCreated: t.Readonly(
      t.Date({ description: 'When the filter was created.', readOnly: true }),
    ),
    dateUpdated: t.Readonly(
      t.Date({ description: 'When the filter was last changed.', readOnly: true }),
    ),
    legacyFilter: t.Readonly(
      t.Union([
        t.String({
          description:
            'Set on a filter that holds one of the filter lists of the project settings, to the id its outcomes are reported under. Such a filter keeps its data type and its one condition: only the name, the active flag and the condition values can change, and deleting it empties the list.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({ maxLength: 256, description: 'A human-readable label for the filter.' }),
        t.Null(),
      ]),
    ),
    active: t.Optional(
      t.Boolean({
        description:
          'Whether the filter drops matching data. An inactive filter is kept but ignored.',
      }),
    ),
  }),
  RetrieveACustomInboundFilterParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    filter_id: t.String(),
  }),
  RetrieveACustomInboundFilterResponse200: t.Object({
    id: t.Readonly(t.String({ description: 'The ID of the filter.', readOnly: true })),
    dataType: t.UnionEnum(['all', 'error', 'log', 'metric', 'span'], {
      description:
        'The data the filter matches against. `all` is the catch-all: it filters every data type Sentry ingests, including ones added later, and accepts only the conditions that every data type carries a field for.\n\n* `all`\n* `error`\n* `log`\n* `metric`\n* `span`',
      default: undefined,
    }),
    conditions: t.Array(
      t.Object({
        type: t.UnionEnum(
          [
            'error_type',
            'error_message',
            'log_message',
            'metric_name',
            'release',
            'environment',
            'ip_address',
            'geo_country_code',
          ],
          {
            description:
              'The field the condition matches against. Every `dataType` accepts `release`, `environment` and `ip_address`. In addition, `error` accepts `error_type`, `error_message` and `geo_country_code`, `log` accepts `log_message`, and `metric` accepts `metric_name`. `span` and `all` accept no other types.\n\n* `error_type`\n* `error_message`\n* `log_message`\n* `metric_name`\n* `release`\n* `environment`\n* `ip_address`\n* `geo_country_code`',
            default: undefined,
          },
        ),
        operator: t.Optional(
          t.UnionEnum(
            [
              'glob',
              'equals',
              'starts_with',
              'contains',
              'ends_with',
              'does_not_start_with',
              'does_not_contain',
              'does_not_end_with',
              'cidr',
              'not_cidr',
              'gt',
              'gte',
              'lt',
              'lte',
            ],
            {
              description:
                'How the field compares to `value`. `glob` matches the field against each value as a glob pattern. `equals`, `starts_with`, `contains` and `ends_with` match the field against each value case-insensitively, with every character read literally; `does_not_start_with`, `does_not_contain` and `does_not_end_with` match when the field is set and no value does. `cidr` matches `ip_address` against each value as an address or a CIDR range, and `not_cidr` matches when no value does. `gt`, `gte`, `lt` and `lte` compare one value as a version and only apply to `release`.\n\n* `glob`\n* `equals`\n* `starts_with`\n* `contains`\n* `ends_with`\n* `does_not_start_with`\n* `does_not_contain`\n* `does_not_end_with`\n* `cidr`\n* `not_cidr`\n* `gt`\n* `gte`\n* `lt`\n* `lte`',
              default: undefined,
            },
          ),
        ),
        value: t.Array(t.String(), {
          description:
            'The values the field is compared to. The condition matches when any value matches, so multiple values act as OR; a negated operator matches when none does. A version comparison takes one release with a version such as `1.2.0` or `myapp@1.2.0`. A comparison with a package only applies to releases of that package.',
        }),
      }),
      {
        description:
          "Conditions are combined with AND: an event must match every condition to be filtered out. There is no OR between conditions, so e.g. two release conditions can express a range (`gte 2.0` and `lt 4.0`). To broaden matching, widen a condition's values or add separate filters.",
      },
    ),
    dateCreated: t.Readonly(
      t.Date({ description: 'When the filter was created.', readOnly: true }),
    ),
    dateUpdated: t.Readonly(
      t.Date({ description: 'When the filter was last changed.', readOnly: true }),
    ),
    legacyFilter: t.Readonly(
      t.Union([
        t.String({
          description:
            'Set on a filter that holds one of the filter lists of the project settings, to the id its outcomes are reported under. Such a filter keeps its data type and its one condition: only the name, the active flag and the condition values can change, and deleting it empties the list.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({ maxLength: 256, description: 'A human-readable label for the filter.' }),
        t.Null(),
      ]),
    ),
    active: t.Optional(
      t.Boolean({
        description:
          'Whether the filter drops matching data. An inactive filter is kept but ignored.',
      }),
    ),
  }),
  UpdateACustomInboundFilterParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    filter_id: t.String(),
  }),
  UpdateACustomInboundFilterBody: t.Object({
    id: t.Readonly(t.String({ description: 'The ID of the filter.', readOnly: true })),
    dataType: t.UnionEnum(['all', 'error', 'log', 'metric', 'span'], {
      description:
        'The data the filter matches against. `all` is the catch-all: it filters every data type Sentry ingests, including ones added later, and accepts only the conditions that every data type carries a field for.\n\n* `all`\n* `error`\n* `log`\n* `metric`\n* `span`',
      default: undefined,
    }),
    conditions: t.Array(
      t.Object({
        type: t.UnionEnum(
          [
            'error_type',
            'error_message',
            'log_message',
            'metric_name',
            'release',
            'environment',
            'ip_address',
            'geo_country_code',
          ],
          {
            description:
              'The field the condition matches against. Every `dataType` accepts `release`, `environment` and `ip_address`. In addition, `error` accepts `error_type`, `error_message` and `geo_country_code`, `log` accepts `log_message`, and `metric` accepts `metric_name`. `span` and `all` accept no other types.\n\n* `error_type`\n* `error_message`\n* `log_message`\n* `metric_name`\n* `release`\n* `environment`\n* `ip_address`\n* `geo_country_code`',
            default: undefined,
          },
        ),
        operator: t.Optional(
          t.UnionEnum(
            [
              'glob',
              'equals',
              'starts_with',
              'contains',
              'ends_with',
              'does_not_start_with',
              'does_not_contain',
              'does_not_end_with',
              'cidr',
              'not_cidr',
              'gt',
              'gte',
              'lt',
              'lte',
            ],
            {
              description:
                'How the field compares to `value`. `glob` matches the field against each value as a glob pattern. `equals`, `starts_with`, `contains` and `ends_with` match the field against each value case-insensitively, with every character read literally; `does_not_start_with`, `does_not_contain` and `does_not_end_with` match when the field is set and no value does. `cidr` matches `ip_address` against each value as an address or a CIDR range, and `not_cidr` matches when no value does. `gt`, `gte`, `lt` and `lte` compare one value as a version and only apply to `release`.\n\n* `glob`\n* `equals`\n* `starts_with`\n* `contains`\n* `ends_with`\n* `does_not_start_with`\n* `does_not_contain`\n* `does_not_end_with`\n* `cidr`\n* `not_cidr`\n* `gt`\n* `gte`\n* `lt`\n* `lte`',
              default: undefined,
            },
          ),
        ),
        value: t.Array(t.String(), {
          description:
            'The values the field is compared to. The condition matches when any value matches, so multiple values act as OR; a negated operator matches when none does. A version comparison takes one release with a version such as `1.2.0` or `myapp@1.2.0`. A comparison with a package only applies to releases of that package.',
        }),
      }),
      {
        description:
          "Conditions are combined with AND: an event must match every condition to be filtered out. There is no OR between conditions, so e.g. two release conditions can express a range (`gte 2.0` and `lt 4.0`). To broaden matching, widen a condition's values or add separate filters.",
      },
    ),
    dateCreated: t.Readonly(
      t.Date({ description: 'When the filter was created.', readOnly: true }),
    ),
    dateUpdated: t.Readonly(
      t.Date({ description: 'When the filter was last changed.', readOnly: true }),
    ),
    legacyFilter: t.Readonly(
      t.Union([
        t.String({
          description:
            'Set on a filter that holds one of the filter lists of the project settings, to the id its outcomes are reported under. Such a filter keeps its data type and its one condition: only the name, the active flag and the condition values can change, and deleting it empties the list.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({ maxLength: 256, description: 'A human-readable label for the filter.' }),
        t.Null(),
      ]),
    ),
    active: t.Optional(
      t.Boolean({
        description:
          'Whether the filter drops matching data. An inactive filter is kept but ignored.',
      }),
    ),
  }),
  UpdateACustomInboundFilterResponse200: t.Object({
    id: t.Readonly(t.String({ description: 'The ID of the filter.', readOnly: true })),
    dataType: t.UnionEnum(['all', 'error', 'log', 'metric', 'span'], {
      description:
        'The data the filter matches against. `all` is the catch-all: it filters every data type Sentry ingests, including ones added later, and accepts only the conditions that every data type carries a field for.\n\n* `all`\n* `error`\n* `log`\n* `metric`\n* `span`',
      default: undefined,
    }),
    conditions: t.Array(
      t.Object({
        type: t.UnionEnum(
          [
            'error_type',
            'error_message',
            'log_message',
            'metric_name',
            'release',
            'environment',
            'ip_address',
            'geo_country_code',
          ],
          {
            description:
              'The field the condition matches against. Every `dataType` accepts `release`, `environment` and `ip_address`. In addition, `error` accepts `error_type`, `error_message` and `geo_country_code`, `log` accepts `log_message`, and `metric` accepts `metric_name`. `span` and `all` accept no other types.\n\n* `error_type`\n* `error_message`\n* `log_message`\n* `metric_name`\n* `release`\n* `environment`\n* `ip_address`\n* `geo_country_code`',
            default: undefined,
          },
        ),
        operator: t.Optional(
          t.UnionEnum(
            [
              'glob',
              'equals',
              'starts_with',
              'contains',
              'ends_with',
              'does_not_start_with',
              'does_not_contain',
              'does_not_end_with',
              'cidr',
              'not_cidr',
              'gt',
              'gte',
              'lt',
              'lte',
            ],
            {
              description:
                'How the field compares to `value`. `glob` matches the field against each value as a glob pattern. `equals`, `starts_with`, `contains` and `ends_with` match the field against each value case-insensitively, with every character read literally; `does_not_start_with`, `does_not_contain` and `does_not_end_with` match when the field is set and no value does. `cidr` matches `ip_address` against each value as an address or a CIDR range, and `not_cidr` matches when no value does. `gt`, `gte`, `lt` and `lte` compare one value as a version and only apply to `release`.\n\n* `glob`\n* `equals`\n* `starts_with`\n* `contains`\n* `ends_with`\n* `does_not_start_with`\n* `does_not_contain`\n* `does_not_end_with`\n* `cidr`\n* `not_cidr`\n* `gt`\n* `gte`\n* `lt`\n* `lte`',
              default: undefined,
            },
          ),
        ),
        value: t.Array(t.String(), {
          description:
            'The values the field is compared to. The condition matches when any value matches, so multiple values act as OR; a negated operator matches when none does. A version comparison takes one release with a version such as `1.2.0` or `myapp@1.2.0`. A comparison with a package only applies to releases of that package.',
        }),
      }),
      {
        description:
          "Conditions are combined with AND: an event must match every condition to be filtered out. There is no OR between conditions, so e.g. two release conditions can express a range (`gte 2.0` and `lt 4.0`). To broaden matching, widen a condition's values or add separate filters.",
      },
    ),
    dateCreated: t.Readonly(
      t.Date({ description: 'When the filter was created.', readOnly: true }),
    ),
    dateUpdated: t.Readonly(
      t.Date({ description: 'When the filter was last changed.', readOnly: true }),
    ),
    legacyFilter: t.Readonly(
      t.Union([
        t.String({
          description:
            'Set on a filter that holds one of the filter lists of the project settings, to the id its outcomes are reported under. Such a filter keeps its data type and its one condition: only the name, the active flag and the condition values can change, and deleting it empties the list.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({ maxLength: 256, description: 'A human-readable label for the filter.' }),
        t.Null(),
      ]),
    ),
    active: t.Optional(
      t.Boolean({
        description:
          'Whether the filter drops matching data. An inactive filter is kept but ignored.',
      }),
    ),
  }),
  DeleteACustomInboundFilterParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    filter_id: t.String(),
  }),
  listProjectEnvironmentsParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  listProjectEnvironmentsQuery: t.Object({
    visibility: t.Optional(t.UnionEnum(['all', 'hidden', 'visible'], { default: 'visible' })),
  }),
  listProjectEnvironmentsResponse200: t.Array(
    t.Object({
      id: t.String({ pattern: '^[0-9]+$', description: 'ID of the environment' }),
      name: t.String({ description: 'Name of the environment' }),
      isHidden: t.Boolean({ description: 'Whether the environment is hidden in the project' }),
    }),
  ),
  BulkUpdateProjectEnvironmentsParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  BulkUpdateProjectEnvironmentsBody: t.Object({
    environmentNames: t.Array(t.String(), {
      maxItems: 1000,
      description: 'List of environment names to update. Maximum 1000.',
    }),
    isHidden: t.Boolean({
      description: 'Specify `true` to hide or `false` to show the specified environments.',
    }),
  }),
  BulkUpdateProjectEnvironmentsResponse200: t.Array(
    t.Object({
      id: t.String({ pattern: '^[0-9]+$', description: 'ID of the environment' }),
      name: t.String({ description: 'Name of the environment' }),
      isHidden: t.Boolean({ description: 'Whether the environment is hidden in the project' }),
    }),
  ),
  getProjectEnvironmentParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    environment: t.String(),
  }),
  getProjectEnvironmentResponse200: t.Object({
    id: t.String({ pattern: '^[0-9]+$', description: 'ID of the environment' }),
    name: t.String({ description: 'Name of the environment' }),
    isHidden: t.Boolean({ description: 'Whether the environment is hidden in the project' }),
  }),
  updateProjectEnvironmentParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    environment: t.String(),
  }),
  updateProjectEnvironmentBody: t.Object({
    isHidden: t.Boolean({
      description:
        'Specify `true` to make the environment visible or `false` to make the environment hidden.',
    }),
  }),
  updateProjectEnvironmentResponse200: t.Object({
    id: t.String({ pattern: '^[0-9]+$', description: 'ID of the environment' }),
    name: t.String({ description: 'Name of the environment' }),
    isHidden: t.Boolean({ description: 'Whether the environment is hidden in the project' }),
  }),
  listProjectEventsParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  listProjectEventsQuery: t.Object({
    statsPeriod: t.Optional(t.String()),
    statsPeriodStart: t.Optional(t.String()),
    statsPeriodEnd: t.Optional(t.String()),
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    cursor: t.Optional(t.String({ minLength: 1 })),
    full: t.Optional(t.Boolean({ default: false })),
    sample: t.Optional(t.Boolean({ default: false })),
  }),
  listProjectEventsResponse200: t.Array(
    t.Object({
      id: t.String({ pattern: '^[0-9a-f]{32}$', description: 'ID of the event' }),
      'event.type': t.String({ description: 'Event type, such as error, default or transaction' }),
      groupID: t.Union([
        t.String({ pattern: '^[0-9]+$', description: 'ID of the issue the event belongs to' }),
        t.Null(),
      ]),
      eventID: t.String({ pattern: '^[0-9a-f]{32}$', description: 'ID of the event' }),
      projectID: t.String({
        pattern: '^[0-9]+$',
        description: 'ID of the project the event belongs to',
      }),
      message: t.String({ description: 'Event message' }),
      title: t.String({ description: 'Event title' }),
      location: t.Union([
        t.String({ description: 'Source location of the event, such as a file and line' }),
        t.Null(),
      ]),
      culprit: t.Union([
        t.String({ description: 'Function or module that caused the event' }),
        t.Null(),
      ]),
      user: t.Union([
        t.Object(
          {
            id: t.Optional(
              t.Union([t.String({ description: 'ID the SDK sent for the user' }), t.Null()]),
            ),
            email: t.Optional(
              t.Union([t.String({ description: 'Email address of the user' }), t.Null()]),
            ),
            username: t.Optional(
              t.Union([t.String({ description: 'Username of the user' }), t.Null()]),
            ),
            ip_address: t.Optional(
              t.Union([t.String({ description: 'IP address of the user' }), t.Null()]),
            ),
            name: t.Optional(t.Union([t.String({ description: 'Name of the user' }), t.Null()])),
            geo: t.Optional(
              t.Union([
                t.Record(t.String(), t.String(), {
                  description:
                    'Location of the user, with keys such as country_code, city and region',
                }),
                t.Null(),
              ]),
            ),
            data: t.Optional(
              t.Union([
                t.Record(t.String(), t.Unknown(), {
                  description: 'Extra data the SDK sent about the user',
                }),
                t.Null(),
              ]),
            ),
          },
          { description: 'User context of the event' },
        ),
        t.Null(),
      ]),
      tags: t.Array(
        t.Object({
          query: t.Optional(
            t.String({
              description:
                'Search query that matches this tag\'s user, such as user.email:"user@example.com". Only set for user tags',
            }),
          ),
          key: t.String({ description: 'Tag key' }),
          value: t.String({ description: 'Tag value' }),
        }),
        { description: 'Tags attached to the event' },
      ),
      platform: t.Union([
        t.String({ description: 'Platform of the event, such as python or javascript' }),
        t.Null(),
      ]),
      dateCreated: t.Date({ description: 'When the event occurred (ISO 8601)' }),
      crashFile: t.Union([
        t.String({ description: 'Crash report attachment of the event, if any' }),
        t.Null(),
      ]),
      metadata: t.Object(
        {
          title: t.Optional(
            t.String({ description: 'Title of default and issue platform events' }),
          ),
          value: t.Optional(
            t.String({ description: 'Exception value, or the subtitle of an issue' }),
          ),
          type: t.Optional(t.String({ description: 'Exception type of error events' })),
          synthetic: t.Optional(
            t.Boolean({
              description:
                'Whether the SDK fabricated the exception to carry a stacktrace, so its type is a platform label rather than what went wrong',
            }),
          ),
          filename: t.Optional(
            t.String({ description: 'File of the frame where the error happened' }),
          ),
          function: t.Optional(
            t.String({ description: 'Function of the frame where the error happened' }),
          ),
          message: t.Optional(
            t.String({ description: 'Message of default, security and feedback events' }),
          ),
          uri: t.Optional(t.String({ description: 'URI that a CSP report blocked' })),
          directive: t.Optional(t.String({ description: 'CSP directive that was violated' })),
          origin: t.Optional(
            t.String({ description: 'Host name of HPKP, Expect-CT and Expect-Staple reports' }),
          ),
          name: t.Optional(t.String({ description: 'Name of the person who sent user feedback' })),
          contact_email: t.Optional(
            t.String({ description: 'Email of the person who sent user feedback' }),
          ),
          source: t.Optional(
            t.String({ description: 'Where user feedback came from, such as a widget' }),
          ),
          in_app_frame_mix: t.Optional(
            t.String({
              description: 'Whether the stacktrace has in-app frames, system frames or both',
            }),
          ),
          stripped_crash: t.Optional(
            t.Boolean({
              description:
                'Whether a crash report was dropped because the issue already stores the most allowed',
            }),
          ),
          sdk: t.Optional(
            t.Object(
              {
                name: t.String({ description: 'Name of the SDK, or unknown' }),
                name_normalized: t.String({
                  description: 'Name of the SDK, normalized for grouping',
                }),
              },
              { description: "SDK of the issue's first event" },
            ),
          ),
          severity: t.Optional(
            t.Number({
              format: 'double',
              description: "Severity score of the issue's first event",
            }),
          ),
          severity_reason: t.Optional(
            t.String({ description: 'Why the severity score is what it is' }),
          ),
          initial_priority: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Priority the issue was created with',
            }),
          ),
        },
        { description: 'Event metadata' },
      ),
    }),
  ),
  getProjectEventParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    event_id: t.String({ pattern: '^[0-9a-f]{32}$' }),
  }),
  getProjectEventQuery: t.Object({
    environment: t.Optional(t.Array(t.String())),
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    statsPeriod: t.Optional(t.String()),
    statsPeriodStart: t.Optional(t.String()),
    statsPeriodEnd: t.Optional(t.String()),
    collapse: t.Optional(t.Array(t.Literal('adjacentEvents'))),
  }),
  getProjectEventResponse200: t.Object({
    id: t.String({ pattern: '^[0-9a-f]{32}$', description: 'ID of the event' }),
    groupID: t.Union([
      t.String({ pattern: '^[0-9]+$', description: 'ID of the issue the event belongs to' }),
      t.Null(),
    ]),
    eventID: t.String({ pattern: '^[0-9a-f]{32}$', description: 'ID of the event' }),
    projectID: t.String({
      pattern: '^[0-9]+$',
      description: 'ID of the project the event belongs to',
    }),
    message: t.Union([t.String({ description: 'Event message' }), t.Null()]),
    title: t.String({ description: 'Event title' }),
    location: t.Union([
      t.String({ description: 'Source location of the event, such as a file and line' }),
      t.Null(),
    ]),
    platform: t.Union([
      t.String({ description: 'Platform of the event, such as python or javascript' }),
      t.Null(),
    ]),
    dateReceived: t.Union([
      t.Date({ description: 'When Sentry received the event (ISO 8601)' }),
      t.Null(),
    ]),
    size: t.Union([
      t.Integer({ maximum: 9007199254740991, description: 'Size of the event payload in bytes' }),
      t.Null(),
    ]),
    entries: t.Array(t.Unknown(), {
      description:
        'Event interfaces, such as exception, breadcrumbs and request, each with a type and data',
    }),
    dist: t.Union([
      t.String({ description: 'Distribution of the release the event was sent with' }),
      t.Null(),
    ]),
    packages: t.Record(t.String(), t.Union([t.String(), t.Null()]), {
      description:
        'Modules loaded when the event occurred, keyed by module name with their versions',
    }),
    type: t.UnionEnum(
      [
        'default',
        'error',
        'csp',
        'nel',
        'hpkp',
        'expectct',
        'expectstaple',
        'transaction',
        'generic',
        'feedback',
      ],
      { description: 'Event type, such as error, default or transaction', default: undefined },
    ),
    metadata: t.Object(
      {
        title: t.Optional(t.String({ description: 'Title of default and issue platform events' })),
        value: t.Optional(
          t.String({ description: 'Exception value, or the subtitle of an issue' }),
        ),
        type: t.Optional(t.String({ description: 'Exception type of error events' })),
        synthetic: t.Optional(
          t.Boolean({
            description:
              'Whether the SDK fabricated the exception to carry a stacktrace, so its type is a platform label rather than what went wrong',
          }),
        ),
        filename: t.Optional(
          t.String({ description: 'File of the frame where the error happened' }),
        ),
        function: t.Optional(
          t.String({ description: 'Function of the frame where the error happened' }),
        ),
        message: t.Optional(
          t.String({ description: 'Message of default, security and feedback events' }),
        ),
        uri: t.Optional(t.String({ description: 'URI that a CSP report blocked' })),
        directive: t.Optional(t.String({ description: 'CSP directive that was violated' })),
        origin: t.Optional(
          t.String({ description: 'Host name of HPKP, Expect-CT and Expect-Staple reports' }),
        ),
        name: t.Optional(t.String({ description: 'Name of the person who sent user feedback' })),
        contact_email: t.Optional(
          t.String({ description: 'Email of the person who sent user feedback' }),
        ),
        source: t.Optional(
          t.String({ description: 'Where user feedback came from, such as a widget' }),
        ),
        in_app_frame_mix: t.Optional(
          t.String({
            description: 'Whether the stacktrace has in-app frames, system frames or both',
          }),
        ),
        stripped_crash: t.Optional(
          t.Boolean({
            description:
              'Whether a crash report was dropped because the issue already stores the most allowed',
          }),
        ),
        sdk: t.Optional(
          t.Object(
            {
              name: t.String({ description: 'Name of the SDK, or unknown' }),
              name_normalized: t.String({
                description: 'Name of the SDK, normalized for grouping',
              }),
            },
            { description: "SDK of the issue's first event" },
          ),
        ),
        severity: t.Optional(
          t.Number({ format: 'double', description: "Severity score of the issue's first event" }),
        ),
        severity_reason: t.Optional(
          t.String({ description: 'Why the severity score is what it is' }),
        ),
        initial_priority: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Priority the issue was created with',
          }),
        ),
      },
      { description: 'Event metadata' },
    ),
    occurrence: t.Union(
      [
        t.Object(
          {
            id: t.String({ description: 'ID of the occurrence' }),
            projectId: t.Integer({ maximum: 9007199254740991, description: 'ID of the project' }),
            eventId: t.String({ description: 'ID of the event the occurrence belongs to' }),
            fingerprint: t.Array(t.String(), {
              description: 'Fingerprint that groups the occurrence into an issue',
            }),
            issueTitle: t.String({ description: 'Title of the issue' }),
            subtitle: t.String({ description: 'Subtitle of the issue' }),
            resourceId: t.Union([
              t.String({
                description:
                  'ID of the resource the occurrence is about, such as a monitor. Null when not set',
              }),
              t.Null(),
            ]),
            evidenceDisplay: t.Array(
              t.Object({
                name: t.String({ description: 'Name of the evidence' }),
                value: t.String({ description: 'Value of the evidence' }),
                important: t.Boolean({
                  description:
                    'Whether to show the evidence first. At most one evidence of an occurrence is important',
                }),
              }),
              { description: 'Evidence to show on the issue' },
            ),
            detectionTime: t.Number({
              format: 'double',
              description: 'When the problem was detected, as a Unix timestamp in seconds',
            }),
            level: t.Union([
              t.String({ description: 'Level of the occurrence, such as error or warning' }),
              t.Null(),
            ]),
            culprit: t.Union([t.String({ description: 'Culprit of the occurrence' }), t.Null()]),
            assignee: t.Union([
              t.String({ description: 'Actor the issue is assigned to, such as user:1 or team:1' }),
              t.Null(),
            ]),
            priority: t.Union([
              t.Integer({
                maximum: 9007199254740991,
                description: 'Initial priority of the issue: 25 low, 50 medium or 75 high',
              }),
              t.Null(),
            ]),
            type: t.Literal(8001, { description: 'Group type ID of metric issues, always 8001' }),
            evidenceData: t.Object(
              {
                detectorId: t.Integer({
                  maximum: 9007199254740991,
                  description: 'ID of the detector that created the occurrence',
                }),
                alertId: t.Union([
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      "ID of the metric alert rule the detector replaces. Null when there's none",
                  }),
                  t.Null(),
                ]),
                value: t.Union(
                  [
                    t.Number({ format: 'double' }),
                    t.Object({
                      value: t.Number({
                        format: 'double',
                        description: 'Metric value the anomaly detection model scored',
                      }),
                      sourceId: t.String({
                        description: 'ID of the data source that produced the value',
                      }),
                      subscriptionId: t.String({
                        description: 'ID of the query subscription that produced the value',
                      }),
                      timestamp: t.String({ description: 'When the value was measured' }),
                    }),
                    t.Union([t.Null(), t.Null()]),
                  ],
                  {
                    description:
                      'Metric value that triggered the detector, or the anomaly detection result for dynamic detectors',
                  },
                ),
                dataPacketSourceId: t.String({
                  description: 'ID of the query subscription that sent the data',
                }),
                conditions: t.Array(
                  t.Object({
                    id: t.Integer({
                      maximum: 9007199254740991,
                      description: 'ID of the detector condition',
                    }),
                    type: t.String({
                      description: 'Type of the condition, such as gt, lt or anomaly_detection',
                    }),
                    comparison: t.Union(
                      [
                        t.Number({ format: 'double' }),
                        t.Object({
                          sensitivity: t.UnionEnum(['low', 'medium', 'high'], {
                            description: 'How sensitive the anomaly detection is',
                            default: undefined,
                          }),
                          seasonality: t.UnionEnum(
                            [
                              'auto',
                              'hourly',
                              'daily',
                              'weekly',
                              'hourly_daily',
                              'hourly_weekly',
                              'hourly_daily_weekly',
                              'daily_weekly',
                            ],
                            {
                              description: 'Seasonality the anomaly detection model uses',
                              default: undefined,
                            },
                          ),
                          thresholdType: t.UnionEnum([0, 1, 2], {
                            description:
                              'Direction of anomalies to detect: 0 above, 1 below, 2 above and below',
                            default: undefined,
                          }),
                        }),
                      ],
                      {
                        description:
                          'Threshold the value is compared with, or the anomaly detection settings for an anomaly_detection condition',
                      },
                    ),
                    conditionResult: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'Priority the detector reports when the condition matches: 0 ok, 25 low, 50 medium or 75 high',
                    }),
                  }),
                  { description: 'Conditions of the detector' },
                ),
                config: t.Object(
                  {
                    detectionType: t.UnionEnum(['static', 'percent', 'dynamic'], {
                      description:
                        'How the detector evaluates the metric: static thresholds, percent change or dynamic anomaly detection',
                      default: undefined,
                    }),
                    comparisonDelta: t.Optional(
                      t.Union([
                        t.Integer({
                          maximum: 9007199254740991,
                          description:
                            'Time window in seconds that a percent change detector compares with',
                        }),
                        t.Null(),
                      ]),
                    ),
                  },
                  { description: 'Configuration of the detector' },
                ),
                dataSources: t.Array(
                  t.Object({
                    id: t.String({ description: 'ID of the data source' }),
                    organizationId: t.String({ description: 'ID of the organization' }),
                    type: t.String({
                      description: 'Type of the data source, such as snuba_query_subscription',
                    }),
                    sourceId: t.String({
                      description: 'ID of the source object, such as the query subscription',
                    }),
                    queryObj: t.Object(
                      {
                        id: t.String({ description: 'ID of the query subscription' }),
                        status: t.Integer({
                          maximum: 9007199254740991,
                          description:
                            'Status of the subscription: 0 active, 1 creating, 2 updating, 3 deleting or 4 disabled',
                        }),
                        subscription: t.Union([
                          t.String({
                            description:
                              "ID of the subscription in Snuba. Null while it's being created",
                          }),
                          t.Null(),
                        ]),
                        snubaQuery: t.Object(
                          {
                            id: t.String({ description: 'ID of the query' }),
                            dataset: t.String({
                              description:
                                'Dataset the query runs on, such as events or events_analytics_platform',
                            }),
                            query: t.String({ description: 'Search query that filters the data' }),
                            aggregate: t.String({
                              description: 'Aggregate function the query computes, such as count()',
                            }),
                            timeWindow: t.Integer({
                              maximum: 9007199254740991,
                              description: 'Time window of the query in seconds',
                            }),
                            environment: t.Union([
                              t.String({
                                description:
                                  'Environment the query is limited to. Null for all environments',
                              }),
                              t.Null(),
                            ]),
                            eventTypes: t.Array(t.String(), {
                              description:
                                'Event types the query includes, such as error or transaction',
                            }),
                            extrapolationMode: t.Union([
                              t.String({
                                description:
                                  'How sampled data is extrapolated, unknown, none, client_and_server_weighted or server_weighted. Null when not set',
                              }),
                              t.Null(),
                            ]),
                          },
                          { description: 'Query the subscription runs' },
                        ),
                      },
                      { description: 'Query subscription the data source reads' },
                    ),
                  }),
                  { description: 'Data sources of the detector' },
                ),
              },
              { description: 'Detector and query that created the occurrence' },
            ),
          },
          {
            description:
              'A metric issue occurrence. `evidenceData` describes the detector and query that fired.',
          },
        ),
        t.Object(
          {
            id: t.String({ description: 'ID of the occurrence' }),
            projectId: t.Integer({ maximum: 9007199254740991, description: 'ID of the project' }),
            eventId: t.String({ description: 'ID of the event the occurrence belongs to' }),
            fingerprint: t.Array(t.String(), {
              description: 'Fingerprint that groups the occurrence into an issue',
            }),
            issueTitle: t.String({ description: 'Title of the issue' }),
            subtitle: t.String({ description: 'Subtitle of the issue' }),
            resourceId: t.Union([
              t.String({
                description:
                  'ID of the resource the occurrence is about, such as a monitor. Null when not set',
              }),
              t.Null(),
            ]),
            evidenceDisplay: t.Array(
              t.Object({
                name: t.String({ description: 'Name of the evidence' }),
                value: t.String({ description: 'Value of the evidence' }),
                important: t.Boolean({
                  description:
                    'Whether to show the evidence first. At most one evidence of an occurrence is important',
                }),
              }),
              { description: 'Evidence to show on the issue' },
            ),
            detectionTime: t.Number({
              format: 'double',
              description: 'When the problem was detected, as a Unix timestamp in seconds',
            }),
            level: t.Union([
              t.String({ description: 'Level of the occurrence, such as error or warning' }),
              t.Null(),
            ]),
            culprit: t.Union([t.String({ description: 'Culprit of the occurrence' }), t.Null()]),
            assignee: t.Union([
              t.String({ description: 'Actor the issue is assigned to, such as user:1 or team:1' }),
              t.Null(),
            ]),
            priority: t.Union([
              t.Integer({
                maximum: 9007199254740991,
                description: 'Initial priority of the issue: 25 low, 50 medium or 75 high',
              }),
              t.Null(),
            ]),
            type: t.Integer({
              maximum: 9007199254740991,
              description: 'Group type ID of the occurrence',
            }),
            evidenceData: t.Record(t.String(), t.Unknown(), {
              description: 'Data of the occurrence. Its keys depend on the group type',
            }),
          },
          { description: 'An issue occurrence of any type. `evidenceData` keys are camelCase.' },
        ),
        t.Union([t.Null(), t.Null()]),
      ],
      {
        description:
          'Issue occurrence data for events in non-error issues, such as performance issues. Null otherwise',
      },
    ),
    _meta: t.Record(t.String(), t.Unknown(), {
      description:
        "Metadata about changes Sentry made to the event's fields, such as data scrubbing or trimming",
    }),
    user: t.Union([
      t.Object(
        {
          id: t.Optional(
            t.Union([t.String({ description: 'ID the SDK sent for the user' }), t.Null()]),
          ),
          email: t.Optional(
            t.Union([t.String({ description: 'Email address of the user' }), t.Null()]),
          ),
          username: t.Optional(
            t.Union([t.String({ description: 'Username of the user' }), t.Null()]),
          ),
          ip_address: t.Optional(
            t.Union([t.String({ description: 'IP address of the user' }), t.Null()]),
          ),
          name: t.Optional(t.Union([t.String({ description: 'Name of the user' }), t.Null()])),
          geo: t.Optional(
            t.Union([
              t.Record(t.String(), t.String(), {
                description:
                  'Location of the user, with keys such as country_code, city and region',
              }),
              t.Null(),
            ]),
          ),
          data: t.Optional(
            t.Union([
              t.Record(t.String(), t.Unknown(), {
                description: 'Extra data the SDK sent about the user',
              }),
              t.Null(),
            ]),
          ),
        },
        { description: 'User context of the event' },
      ),
      t.Null(),
    ]),
    tags: t.Array(
      t.Object({
        query: t.Optional(
          t.String({
            description:
              'Search query that matches this tag\'s user, such as user.email:"user@example.com". Only set for user tags',
          }),
        ),
        key: t.String({ description: 'Tag key' }),
        value: t.String({ description: 'Tag value' }),
      }),
      { description: 'Tags attached to the event' },
    ),
    contexts: t.Union([
      t.Record(
        t.String(),
        t.Union([
          t.Object(
            {
              app_build: t.Optional(
                t.Union([
                  t.String({ description: 'Internal build ID as it appears on the platform.' }),
                  t.Null(),
                ]),
              ),
              app_identifier: t.Optional(
                t.Union([
                  t.String({
                    description:
                      'Version-independent application identifier, often a dotted bundle ID.',
                  }),
                  t.Null(),
                ]),
              ),
              app_memory: t.Optional(
                t.Union(
                  [
                    t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }),
                    t.String(),
                    t.Union([t.Null(), t.Null()]),
                  ],
                  { description: 'Amount of memory used by the application in bytes.' },
                ),
              ),
              app_name: t.Optional(
                t.Union([
                  t.String({ description: 'Application name as it appears on the platform.' }),
                  t.Null(),
                ]),
              ),
              app_start_time: t.Optional(
                t.Union([
                  t.String({
                    description:
                      'Start time of the app.\n\n Formatted UTC timestamp when the user started the application.',
                  }),
                  t.Null(),
                ]),
              ),
              app_version: t.Optional(
                t.Union([
                  t.String({ description: 'Application version as it appears on the platform.' }),
                  t.Null(),
                ]),
              ),
              build_type: t.Optional(
                t.Union([
                  t.String({
                    description: 'String identifying the kind of build. For example, `testflight`.',
                  }),
                  t.Null(),
                ]),
              ),
              device_app_hash: t.Optional(
                t.Union([
                  t.String({ description: 'Application-specific device identifier.' }),
                  t.Null(),
                ]),
              ),
              in_foreground: t.Optional(
                t.Union([
                  t.Boolean({
                    description:
                      "A flag indicating whether the app is in foreground or not. An app is in foreground when it's visible to the user.",
                  }),
                  t.Null(),
                ]),
              ),
              view_names: t.Optional(
                t.Union([
                  t.Array(t.Union([t.String(), t.Null()]), {
                    description: 'The names of the currently visible views.',
                  }),
                  t.Null(),
                ]),
              ),
              type: t.Literal('app', { description: 'Type of the context' }),
            },
            {
              description:
                'Application information.\n\n App context describes the application. As opposed to the runtime, this is the actual\n application that was running and carries metadata about the current session.',
            },
          ),
          t.Object(
            {
              name: t.Optional(
                t.Union([
                  t.String({ description: 'Display name of the browser application.' }),
                  t.Null(),
                ]),
              ),
              version: t.Optional(
                t.Union([t.String({ description: 'Version string of the browser.' }), t.Null()]),
              ),
              type: t.Literal('browser', { description: 'Type of the context' }),
            },
            { description: 'Web browser information.' },
          ),
          t.Object({ type: t.Literal('default', { description: 'Type of the context' }) }),
          t.Object(
            {
              arch: t.Optional(
                t.Union([
                  t.String({ description: 'Native cpu architecture of the device.' }),
                  t.Null(),
                ]),
              ),
              battery_level: t.Optional(
                t.Union(
                  [t.Number({ format: 'double' }), t.String(), t.Union([t.Null(), t.Null()])],
                  {
                    description:
                      'Current battery level in %.\n\n If the device has a battery, this can be a floating point value defining the battery level\n (in the range 0-100).',
                  },
                ),
              ),
              battery_status: t.Optional(
                t.Union([
                  t.String({
                    description:
                      "Status of the device's battery.\n\n For example, `Unknown`, `Charging`, `Discharging`, `NotCharging`, `Full`.",
                  }),
                  t.Null(),
                ]),
              ),
              boot_time: t.Optional(
                t.Union([
                  t.String({ description: 'Indicator when the device was booted.' }),
                  t.Null(),
                ]),
              ),
              brand: t.Optional(
                t.Union([t.String({ description: 'Brand of the device.' }), t.Null()]),
              ),
              charging: t.Optional(
                t.Union([
                  t.Boolean({ description: 'Whether the device was charging or not.' }),
                  t.Null(),
                ]),
              ),
              cpu_description: t.Optional(
                t.Union([
                  t.String({
                    description:
                      'CPU description.\n\n For example, Intel(R) Core(TM)2 Quad CPU Q6600 @ 2.40GHz.',
                  }),
                  t.Null(),
                ]),
              ),
              device_type: t.Optional(
                t.Union([
                  t.String({
                    description:
                      'Kind of device the application is running on.\n\n For example, `Unknown`, `Handheld`, `Console`, `Desktop`.',
                  }),
                  t.Null(),
                ]),
              ),
              device_unique_identifier: t.Optional(
                t.Union([t.String({ description: 'Unique device identifier.' }), t.Null()]),
              ),
              external_free_storage: t.Optional(
                t.Union(
                  [
                    t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }),
                    t.String(),
                    t.Union([t.Null(), t.Null()]),
                  ],
                  {
                    description:
                      'Free size of the attached external storage in bytes (eg: android SDK card).',
                  },
                ),
              ),
              external_storage_size: t.Optional(
                t.Union(
                  [
                    t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }),
                    t.String(),
                    t.Union([t.Null(), t.Null()]),
                  ],
                  {
                    description:
                      'Total size of the attached external storage in bytes (eg: android SDK card).',
                  },
                ),
              ),
              family: t.Optional(
                t.Union([
                  t.String({
                    description:
                      'Family of the device model.\n\n This is usually the common part of model names across generations. For instance, `iPhone`\n would be a reasonable family, so would be `Samsung Galaxy`.',
                  }),
                  t.Null(),
                ]),
              ),
              free_memory: t.Optional(
                t.Union(
                  [
                    t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }),
                    t.String(),
                    t.Union([t.Null(), t.Null()]),
                  ],
                  { description: 'How much memory is still available in bytes.' },
                ),
              ),
              free_storage: t.Optional(
                t.Union(
                  [
                    t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }),
                    t.String(),
                    t.Union([t.Null(), t.Null()]),
                  ],
                  { description: 'How much storage is free in bytes.' },
                ),
              ),
              locale: t.Optional(
                t.Union([
                  t.String({ description: 'ISO 639-1 code of the locale the device is set to.' }),
                  t.Null(),
                ]),
              ),
              low_memory: t.Optional(
                t.Union([
                  t.Boolean({ description: 'Whether the device was low on memory.' }),
                  t.Null(),
                ]),
              ),
              manufacturer: t.Optional(
                t.Union([t.String({ description: 'Manufacturer of the device.' }), t.Null()]),
              ),
              memory_size: t.Optional(
                t.Union(
                  [
                    t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }),
                    t.String(),
                    t.Union([t.Null(), t.Null()]),
                  ],
                  { description: 'Total memory available in bytes.' },
                ),
              ),
              model: t.Optional(
                t.Union([
                  t.String({
                    description: 'Device model.\n\n This, for example, can be `Samsung Galaxy S3`.',
                  }),
                  t.Null(),
                ]),
              ),
              model_id: t.Optional(
                t.Union([
                  t.String({
                    description:
                      'Device model (internal identifier).\n\n An internal hardware revision to identify the device exactly.',
                  }),
                  t.Null(),
                ]),
              ),
              name: t.Optional(
                t.Union([t.String({ description: 'Name of the device.' }), t.Null()]),
              ),
              online: t.Optional(
                t.Union([
                  t.Boolean({ description: 'Whether the device was online or not.' }),
                  t.Null(),
                ]),
              ),
              orientation: t.Optional(
                t.Union([
                  t.String({
                    description:
                      'Current screen orientation.\n\n This can be a string `portrait` or `landscape` to define the orientation of a device.',
                  }),
                  t.Null(),
                ]),
              ),
              processor_count: t.Optional(
                t.Union(
                  [
                    t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }),
                    t.String(),
                    t.Union([t.Null(), t.Null()]),
                  ],
                  { description: 'Number of "logical processors".\n\n For example, 8.' },
                ),
              ),
              processor_frequency: t.Optional(
                t.Union(
                  [
                    t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }),
                    t.String(),
                    t.Union([t.Null(), t.Null()]),
                  ],
                  {
                    description:
                      'Processor frequency in MHz.\n\n Note that the actual CPU frequency might vary depending on current load and\n power conditions, especially on low-powered devices like phones and laptops.',
                  },
                ),
              ),
              screen_density: t.Optional(
                t.Union(
                  [t.Number({ format: 'double' }), t.String(), t.Union([t.Null(), t.Null()])],
                  { description: 'Device screen density.' },
                ),
              ),
              screen_dpi: t.Optional(
                t.Union(
                  [
                    t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }),
                    t.String(),
                    t.Union([t.Null(), t.Null()]),
                  ],
                  { description: 'Screen density as dots-per-inch.' },
                ),
              ),
              screen_height_pixels: t.Optional(
                t.Union(
                  [
                    t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }),
                    t.String(),
                    t.Union([t.Null(), t.Null()]),
                  ],
                  { description: 'Height of the screen in pixels.' },
                ),
              ),
              screen_resolution: t.Optional(
                t.Union([
                  t.String({
                    description: 'Device screen resolution.\n\n (e.g.: 800x600, 3040x1444)',
                  }),
                  t.Null(),
                ]),
              ),
              screen_width_pixels: t.Optional(
                t.Union(
                  [
                    t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }),
                    t.String(),
                    t.Union([t.Null(), t.Null()]),
                  ],
                  { description: 'Width of the screen in pixels.' },
                ),
              ),
              simulator: t.Optional(
                t.Union([t.Boolean({ description: 'Simulator/prod indicator.' }), t.Null()]),
              ),
              storage_size: t.Optional(
                t.Union(
                  [
                    t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }),
                    t.String(),
                    t.Union([t.Null(), t.Null()]),
                  ],
                  { description: 'Total storage size of the device in bytes.' },
                ),
              ),
              supports_accelerometer: t.Optional(
                t.Union([
                  t.Boolean({
                    description: 'Whether the accelerometer is available on the device.',
                  }),
                  t.Null(),
                ]),
              ),
              supports_audio: t.Optional(
                t.Union([
                  t.Boolean({ description: 'Whether audio is available on the device.' }),
                  t.Null(),
                ]),
              ),
              supports_gyroscope: t.Optional(
                t.Union([
                  t.Boolean({ description: 'Whether the gyroscope is available on the device.' }),
                  t.Null(),
                ]),
              ),
              supports_location_service: t.Optional(
                t.Union([
                  t.Boolean({
                    description: 'Whether location support is available on the device.',
                  }),
                  t.Null(),
                ]),
              ),
              supports_vibration: t.Optional(
                t.Union([
                  t.Boolean({ description: 'Whether vibration is available on the device.' }),
                  t.Null(),
                ]),
              ),
              timezone: t.Optional(
                t.Union([t.String({ description: 'Timezone of the device.' }), t.Null()]),
              ),
              usable_memory: t.Optional(
                t.Union(
                  [
                    t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }),
                    t.String(),
                    t.Union([t.Null(), t.Null()]),
                  ],
                  { description: 'How much memory is usable for the app in bytes.' },
                ),
              ),
              uuid: t.Optional(
                t.Union([
                  t.String({ format: 'uuid', description: 'UUID of the device.' }),
                  t.Null(),
                ]),
              ),
              type: t.Literal('device', { description: 'Type of the context' }),
            },
            {
              description:
                'Device information.\n\n Device context describes the device that caused the event. This is most appropriate for mobile\n applications.',
            },
          ),
          t.Object(
            {
              api_type: t.Optional(
                t.Union([
                  t.String({
                    description:
                      'The device low-level API type.\n\n Examples: `"Apple Metal"` or `"Direct3D11"`',
                  }),
                  t.Null(),
                ]),
              ),
              graphics_shader_level: t.Optional(
                t.Union([
                  t.String({
                    description:
                      'Approximate "shader capability" level of the graphics device.\n\n For Example: Shader Model 2.0, OpenGL ES 3.0, Metal / OpenGL ES 3.1, 27 (unknown)',
                  }),
                  t.Null(),
                ]),
              ),
              id: t.Optional(
                t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
                  description: 'The PCI identifier of the graphics device.',
                }),
              ),
              max_texture_size: t.Optional(
                t.Union(
                  [
                    t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }),
                    t.String(),
                    t.Union([t.Null(), t.Null()]),
                  ],
                  {
                    description:
                      'Largest size of a texture that is supported by the graphics hardware.\n\n For Example: 16384',
                  },
                ),
              ),
              memory_size: t.Optional(
                t.Union(
                  [
                    t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }),
                    t.String(),
                    t.Union([t.Null(), t.Null()]),
                  ],
                  { description: 'The total GPU memory available in Megabytes.' },
                ),
              ),
              multi_threaded_rendering: t.Optional(
                t.Union([
                  t.Boolean({
                    description: 'Whether the GPU has multi-threaded rendering or not.',
                  }),
                  t.Null(),
                ]),
              ),
              name: t.Optional(
                t.Union([t.String({ description: 'The name of the graphics device.' }), t.Null()]),
              ),
              npot_support: t.Optional(
                t.Union([t.String({ description: 'The Non-Power-Of-Two support.' }), t.Null()]),
              ),
              supports_compute_shaders: t.Optional(
                t.Union([
                  t.Boolean({
                    description: 'Whether compute shaders are available on the device.',
                  }),
                  t.Null(),
                ]),
              ),
              supports_draw_call_instancing: t.Optional(
                t.Union([
                  t.Boolean({ description: 'Whether GPU draw call instancing is supported.' }),
                  t.Null(),
                ]),
              ),
              supports_geometry_shaders: t.Optional(
                t.Union([
                  t.Boolean({
                    description: 'Whether geometry shaders are available on the device.',
                  }),
                  t.Null(),
                ]),
              ),
              supports_ray_tracing: t.Optional(
                t.Union([
                  t.Boolean({ description: 'Whether ray tracing is available on the device.' }),
                  t.Null(),
                ]),
              ),
              vendor_id: t.Optional(
                t.Union([
                  t.String({ description: 'The PCI vendor identifier of the graphics device.' }),
                  t.Null(),
                ]),
              ),
              vendor_name: t.Optional(
                t.Union([
                  t.String({ description: 'The vendor name as reported by the graphics device.' }),
                  t.Null(),
                ]),
              ),
              version: t.Optional(
                t.Union([
                  t.String({ description: 'The Version of the graphics device.' }),
                  t.Null(),
                ]),
              ),
              type: t.Literal('gpu', { description: 'Type of the context' }),
            },
            {
              description:
                'GPU information.\n\n Example:\n\n ```json\n "gpu": {\n   "name": "AMD Radeon Pro 560",\n   "vendor_name": "Apple",\n   "memory_size": 4096,\n   "api_type": "Metal",\n   "multi_threaded_rendering": true,\n   "version": "Metal",\n   "npot_support": "Full"\n }\n ```',
            },
          ),
          t.Object(
            { type: t.Literal('monitor', { description: 'Type of the context' }) },
            { description: 'Monitor information.' },
          ),
          t.Object(
            {
              build: t.Optional(
                t.Union([
                  t.String({ description: 'Internal build number of the operating system.' }),
                  t.Null(),
                ]),
              ),
              kernel_version: t.Optional(
                t.Union([
                  t.String({
                    description:
                      'Current kernel version.\n\n This is typically the entire output of the `uname` syscall.',
                  }),
                  t.Null(),
                ]),
              ),
              name: t.Optional(
                t.Union([t.String({ description: 'Name of the operating system.' }), t.Null()]),
              ),
              raw_description: t.Optional(
                t.Union([
                  t.String({
                    description:
                      'Unprocessed operating system info.\n\n An unprocessed description string obtained by the operating system. For some well-known\n runtimes, Sentry will attempt to parse `name` and `version` from this string, if they are\n not explicitly given.',
                  }),
                  t.Null(),
                ]),
              ),
              rooted: t.Optional(
                t.Union([
                  t.Boolean({ description: 'Indicator if the OS is rooted (mobile mostly).' }),
                  t.Null(),
                ]),
              ),
              version: t.Optional(
                t.Union([t.String({ description: 'Version of the operating system.' }), t.Null()]),
              ),
              type: t.Literal('os', { description: 'Type of the context' }),
            },
            {
              description:
                'Operating system information.\n\n OS context describes the operating system on which the event was created. In web contexts, this\n is the operating system of the browser (generally pulled from the User-Agent string).',
            },
          ),
          t.Object(
            {
              attributes: t.Optional(
                t.Union([
                  t.Record(
                    t.String(),
                    t.Union([
                      t.String(),
                      t.Boolean(),
                      t.Integer({ maximum: 9007199254740991 }),
                      t.Number(),
                      t.Array(
                        t.Union([
                          t.String(),
                          t.Boolean(),
                          t.Integer({ maximum: 9007199254740991 }),
                          t.Number(),
                        ]),
                      ),
                    ]),
                    {
                      description:
                        'Attributes of the OpenTelemetry span that maps to a Sentry event.\n\n <https://github.com/open-telemetry/opentelemetry-proto/blob/724e427879e3d2bae2edc0218fff06e37b9eb46e/opentelemetry/proto/trace/v1/trace.proto#L174-L186>',
                    },
                  ),
                  t.Null(),
                ]),
              ),
              resource: t.Optional(
                t.Union([
                  t.Record(
                    t.String(),
                    t.Union([
                      t.String(),
                      t.Boolean(),
                      t.Integer({ maximum: 9007199254740991 }),
                      t.Number(),
                      t.Array(
                        t.Union([
                          t.String(),
                          t.Boolean(),
                          t.Integer({ maximum: 9007199254740991 }),
                          t.Number(),
                        ]),
                      ),
                    ]),
                    {
                      description:
                        'Information about an OpenTelemetry resource.\n\n <https://github.com/open-telemetry/opentelemetry-proto/blob/724e427879e3d2bae2edc0218fff06e37b9eb46e/opentelemetry/proto/resource/v1/resource.proto>',
                    },
                  ),
                  t.Null(),
                ]),
              ),
              type: t.Literal('otel', { description: 'Type of the context' }),
            },
            {
              description:
                'OpenTelemetry Context\n\n If an event has this context, it was generated from an OpenTelemetry signal (trace, metric, log).',
            },
          ),
          t.Object(
            {
              build: t.Optional(
                t.Union([
                  t.String({
                    description: 'Application build string, if it is separate from the version.',
                  }),
                  t.Null(),
                ]),
              ),
              name: t.Optional(t.Union([t.String({ description: 'Runtime name.' }), t.Null()])),
              raw_description: t.Optional(
                t.Union([
                  t.String({
                    description:
                      'Unprocessed runtime info.\n\n An unprocessed description string obtained by the runtime. For some well-known runtimes,\n Sentry will attempt to parse `name` and `version` from this string, if they are not\n explicitly given.',
                  }),
                  t.Null(),
                ]),
              ),
              version: t.Optional(
                t.Union([t.String({ description: 'Runtime version string.' }), t.Null()]),
              ),
              type: t.Literal('runtime', { description: 'Type of the context' }),
            },
            {
              description:
                'Runtime information.\n\n Runtime context describes a runtime in more detail. Typically, this context is present in\n `contexts` multiple times if multiple runtimes are involved (for instance, if you have a\n JavaScript application running on top of JVM).',
            },
          ),
          t.Object(
            {
              client_sample_rate: t.Optional(
                t.Union(
                  [t.Number({ format: 'double' }), t.String(), t.Union([t.Null(), t.Null()])],
                  {
                    description:
                      "The client-side sample rate as reported in the envelope's `trace.sample_rate` header.\n\n The server takes this field from envelope headers and writes it back into the event. Clients\n should not ever send this value.",
                  },
                ),
              ),
              exclusive_time: t.Optional(
                t.Union(
                  [t.Number({ format: 'double' }), t.String(), t.Union([t.Null(), t.Null()])],
                  {
                    description:
                      'The amount of time in milliseconds spent in this transaction span,\n excluding its immediate child spans.',
                  },
                ),
              ),
              op: t.Optional(
                t.Union([
                  t.String({ description: 'Span type (see `OperationType` docs).' }),
                  t.Null(),
                ]),
              ),
              origin: t.Optional(
                t.Union([
                  t.String({
                    description:
                      'The origin of the trace indicates what created the trace (see [OriginType] docs).',
                  }),
                  t.Null(),
                ]),
              ),
              parent_span_id: t.Optional(
                t.Union([t.String(), t.Union([t.Null(), t.Null()])], {
                  description: 'The ID of the span enclosing this span.',
                }),
              ),
              sampled: t.Optional(
                t.Union([
                  t.Boolean({
                    description:
                      'Track whether the trace connected to this event has been sampled entirely.\n\n This flag only applies to events with [`Error`] type that have an associated dynamic sampling context.',
                  }),
                  t.Null(),
                ]),
              ),
              span_id: t.Optional(
                t.Union([t.String(), t.Union([t.Null(), t.Null()])], {
                  description: 'The ID of the span.',
                }),
              ),
              status: t.Optional(
                t.Union([
                  t.Union(
                    [
                      t.Literal('ok'),
                      t.Literal('cancelled'),
                      t.Literal('unknown'),
                      t.Literal('invalid_argument'),
                      t.Literal('deadline_exceeded'),
                      t.Literal('not_found'),
                      t.Literal('already_exists'),
                      t.Literal('permission_denied'),
                      t.Literal('resource_exhausted'),
                      t.Literal('failed_precondition'),
                      t.Literal('aborted'),
                      t.Literal('out_of_range'),
                      t.Literal('unimplemented'),
                      t.Literal('internal_error'),
                      t.Literal('unavailable'),
                      t.Literal('data_loss'),
                      t.Literal('unauthenticated'),
                      t.Null(),
                    ],
                    {
                      description:
                        'Whether the trace failed or succeeded. Currently only used to indicate status of individual\n transactions.',
                    },
                  ),
                  t.Null(),
                ]),
              ),
              trace_id: t.Optional(
                t.Union([t.String(), t.Union([t.Null(), t.Null()])], {
                  description: 'The trace ID.',
                }),
              ),
              type: t.Literal('trace', { description: 'Type of the context' }),
            },
            { description: 'Trace context' },
          ),
          t.Object({ type: t.Literal('unity', { description: 'Type of the context' }) }),
        ]),
        {
          description:
            'Contexts of the event, such as device, os, browser and runtime, keyed by alias',
        },
      ),
      t.Null(),
    ]),
    sdk: t.Union([
      t.Object(
        {
          name: t.Union([
            t.String({ description: 'Name of the SDK that sent the event, such as sentry.python' }),
            t.Null(),
          ]),
          version: t.Union([t.String({ description: 'Version of the SDK' }), t.Null()]),
        },
        { description: 'SDK that sent the event' },
      ),
      t.Null(),
    ]),
    context: t.Union([
      t.Record(t.String(), t.Unknown(), {
        description: 'Additional data sent with the event in its extra field',
      }),
      t.Null(),
    ]),
    errors: t.Array(
      t.Object({
        type: t.String({
          description: 'Type of the processing error, such as invalid_data or js_no_source',
        }),
        message: t.String({ description: 'Human-readable message of the error' }),
        data: t.Object(
          {
            name: t.Optional(
              t.Union([t.String({ description: 'Affected key or path in the event' }), t.Null()]),
            ),
            message: t.Optional(
              t.String({ description: 'Details of the error from the processor that hit it' }),
            ),
            url: t.Optional(
              t.String({ description: "URL that couldn't be fetched, such as a source file" }),
            ),
            image_path: t.Optional(
              t.String({ description: 'Path of the debug image the error is about' }),
            ),
            image_name: t.Optional(
              t.String({ description: 'Name of the debug image the error is about' }),
            ),
            image_uuid: t.Optional(
              t.String({ description: 'Debug ID of the image the error is about' }),
            ),
            image_arch: t.Optional(
              t.String({ description: 'CPU architecture of the image the error is about' }),
            ),
            symbolicator_type: t.Optional(
              t.String({ description: 'Error type Symbolicator reported, such as missing_source' }),
            ),
            source: t.Optional(t.String({ description: 'Source file or URL the error is about' })),
            sourcemap: t.Optional(t.String({ description: 'Source map the error is about' })),
            row: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: "Line of the location that couldn't be mapped",
              }),
            ),
            column: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: "Column of the location that couldn't be mapped",
              }),
            ),
            sdk_time: t.Optional(
              t.String({ description: 'Time the SDK reported, for clock drift errors' }),
            ),
            server_time: t.Optional(
              t.String({
                description: 'Time the server received the event, for clock drift errors',
              }),
            ),
          },
          {
            description:
              'Details of the error, such as the name of the invalid field. Other keys depend on the error type',
          },
        ),
      }),
      { description: 'Errors Sentry found while processing the event' },
    ),
    crashFile: t.Optional(
      t.Union([
        t.String({ description: 'Crash report attachment of the event, if any' }),
        t.Null(),
      ]),
    ),
    culprit: t.Optional(
      t.Union([t.String({ description: 'Function or module that caused the event' }), t.Null()]),
    ),
    dateCreated: t.Optional(t.Date({ description: 'When the event occurred (ISO 8601)' })),
    fingerprints: t.Optional(
      t.Array(t.String(), { description: 'Grouping hashes calculated for the event' }),
    ),
    groupingConfig: t.Optional(
      t.Object(
        {
          id: t.String({ description: 'ID of the grouping config, such as newstyle:2026-01-20' }),
          enhancements: t.String({
            description: 'Stack trace rules of the project, as an encoded string',
          }),
        },
        { description: 'Grouping configuration used to group the event' },
      ),
    ),
    startTimestamp: t.Optional(
      t.Number({
        format: 'double',
        description: 'When the transaction started, as a Unix timestamp in seconds',
      }),
    ),
    endTimestamp: t.Optional(
      t.Number({
        format: 'double',
        description: 'When the transaction ended, as a Unix timestamp in seconds',
      }),
    ),
    measurements: t.Optional(
      t.Union([
        t.Record(
          t.String(),
          t.Object({
            value: t.Number({ format: 'double', description: 'Measurement value' }),
            unit: t.Optional(
              t.Union([
                t.String({ description: 'Unit of the measurement, such as millisecond' }),
                t.Null(),
              ]),
            ),
          }),
          {
            description:
              'Measurements recorded for the transaction, such as web vitals, keyed by name',
          },
        ),
        t.Null(),
      ]),
    ),
    breakdowns: t.Optional(
      t.Union([
        t.Record(
          t.String(),
          t.Record(
            t.String(),
            t.Object({
              value: t.Number({ format: 'double', description: 'Measurement value' }),
              unit: t.Optional(
                t.Union([
                  t.String({ description: 'Unit of the measurement, such as millisecond' }),
                  t.Null(),
                ]),
              ),
            }),
          ),
          { description: 'Span operation breakdowns for the transaction, keyed by breakdown name' },
        ),
        t.Null(),
      ]),
    ),
    release: t.Union([
      t.Object(
        {
          id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Release ID' })),
          commitCount: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Number of commits in the release',
            }),
          ),
          data: t.Optional(
            t.Record(t.String(), t.Unknown(), { description: 'Extra data stored on the release' }),
          ),
          dateCreated: t.Optional(
            t.Date({ description: 'When the release was created (ISO 8601)' }),
          ),
          dateReleased: t.Optional(
            t.Union([t.Date({ description: 'When the release went live (ISO 8601)' }), t.Null()]),
          ),
          deployCount: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Number of deploys of the release',
            }),
          ),
          ref: t.Optional(
            t.Union([
              t.String({ description: 'Version control reference, such as a commit SHA or tag' }),
              t.Null(),
            ]),
          ),
          lastCommit: t.Optional(
            t.Union([
              t.Object(
                {
                  id: t.String({ description: 'Commit SHA' }),
                  message: t.Union([t.String({ description: 'Commit message' }), t.Null()]),
                  dateCreated: t.Date({ description: 'When the commit was made (ISO 8601)' }),
                  pullRequest: t.Union([
                    t.Object(
                      {
                        id: t.String({
                          description: 'Number or key of the pull request in the provider',
                        }),
                        title: t.Union([
                          t.String({ description: 'Title of the pull request' }),
                          t.Null(),
                        ]),
                        message: t.Union([
                          t.String({ description: 'Description of the pull request' }),
                          t.Null(),
                        ]),
                        dateCreated: t.Date({
                          description: 'When Sentry recorded the pull request (ISO 8601)',
                        }),
                        mergedAt: t.Union([
                          t.Date({
                            description:
                              "When the pull request was merged (ISO 8601). Null when it isn't merged",
                          }),
                          t.Null(),
                        ]),
                        status: t.Union([
                          t.Union(
                            [
                              t.Literal('merged'),
                              t.Literal('open'),
                              t.Literal('closed'),
                              t.Literal('draft'),
                              t.Literal('unknown'),
                              t.Null(),
                            ],
                            {
                              description:
                                'State of the pull request: merged, open, closed, draft or unknown. Null when not known',
                            },
                          ),
                          t.Null(),
                        ]),
                        repository: t.Object(
                          {
                            url: t.Optional(
                              t.Union([
                                t.String({ description: 'URL of the repository' }),
                                t.Null(),
                              ]),
                            ),
                            provider: t.Optional(
                              t.Record(t.String(), t.String(), {
                                description: 'Provider of the repository, with its id and name',
                              }),
                            ),
                            status: t.Optional(
                              t.UnionEnum(
                                ['active', 'disabled', 'pending_deletion', 'deletion_in_progress'],
                                { description: 'Status of the repository', default: undefined },
                              ),
                            ),
                            integrationId: t.Optional(
                              t.Union([
                                t.String({
                                  description:
                                    "ID of the repository's integration. Null for repositories added without an integration",
                                }),
                                t.Null(),
                              ]),
                            ),
                            externalSlug: t.Optional(
                              t.Union([
                                t.String({
                                  description:
                                    'Identifier of the repository in the provider, such as owner/name',
                                }),
                                t.Null(),
                              ]),
                            ),
                            externalId: t.Optional(
                              t.Union([
                                t.String({ description: 'ID of the repository in the provider' }),
                                t.Null(),
                              ]),
                            ),
                            settings: t.Optional(
                              t.Union([
                                t.Object(
                                  {
                                    enabledCodeReview: t.Boolean({
                                      description:
                                        'Whether AI code review is on for the repository',
                                    }),
                                    codeReviewTriggers: t.Array(t.String(), {
                                      description:
                                        'Pull request events that start a code review: on_new_commit or on_ready_for_review',
                                    }),
                                  },
                                  {
                                    description:
                                      'Settings of the repository. Only set when expand includes settings. Null when it has none',
                                  },
                                ),
                                t.Null(),
                              ]),
                            ),
                            id: t.String({ description: 'ID of the repository' }),
                            name: t.String({
                              description: 'Name of the repository, such as owner/name',
                            }),
                            dateCreated: t.Date({
                              description: 'When the repository was added to Sentry (ISO 8601)',
                            }),
                          },
                          { description: 'Repository of the pull request' },
                        ),
                        author: t.Union(
                          [
                            t.Object({
                              identities: t.Optional(
                                t.Array(
                                  t.Object({
                                    id: t.String({ description: 'SSO identity ID' }),
                                    name: t.String({
                                      description: "User's identifier at the auth provider",
                                    }),
                                    organization: t.Object(
                                      {
                                        slug: t.String({ description: 'Organization slug' }),
                                        name: t.String({ description: 'Organization name' }),
                                      },
                                      { description: 'Organization the auth provider belongs to' },
                                    ),
                                    provider: t.Object(
                                      {
                                        id: t.String({
                                          description: 'Auth provider key, such as google or saml2',
                                        }),
                                        name: t.String({
                                          description: 'Display name of the auth provider',
                                        }),
                                      },
                                      { description: 'Auth provider of the identity' },
                                    ),
                                    dateVerified: t.Date({
                                      description:
                                        'When the identity was last verified by signing in through the auth provider',
                                    }),
                                    dateSynced: t.Date({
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
                                        t.String({
                                          description:
                                            'URL of the avatar image, or null if none is set',
                                        }),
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
                                      description:
                                        'Authenticator type, such as totp, sms, u2f or recovery',
                                    }),
                                    name: t.String({
                                      description: 'Display name of the authenticator type',
                                    }),
                                    dateCreated: t.Date({
                                      description: 'When the authenticator was added',
                                    }),
                                    dateUsed: t.Union([
                                      t.Date({
                                        description:
                                          'When the authenticator was last used, or null',
                                      }),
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
                              avatarUrl: t.String({
                                description: 'Gravatar URL for the primary email address',
                              }),
                              isActive: t.Boolean({ description: 'Whether the account is active' }),
                              isSuspended: t.Boolean({
                                description:
                                  "Whether the account is suspended. Suspended users can't sign in",
                              }),
                              hasPasswordAuth: t.Boolean({
                                description: 'Whether the user has a password set',
                              }),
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
                                description:
                                  'Whether the user has two-factor authentication enabled',
                              }),
                              lastActive: t.Union([
                                t.Date({ description: 'When the user was last active, or null' }),
                                t.Null(),
                              ]),
                              isSuperuser: t.Boolean({
                                description: 'Whether the user is a superuser',
                              }),
                              isStaff: t.Boolean({
                                description: 'Whether the user has staff status',
                              }),
                              experiments: t.Record(t.String(), t.String(), {
                                description: 'Deprecated. Always an empty object',
                              }),
                              emails: t.Array(
                                t.Object({
                                  id: t.String({ description: 'Email ID' }),
                                  email: t.String({ description: 'Email address' }),
                                  is_verified: t.Boolean({
                                    description: 'Whether the email address is verified',
                                  }),
                                }),
                                {
                                  description:
                                    'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                                },
                              ),
                            }),
                            t.Object({
                              name: t.Union([
                                t.String({ description: 'Commit author name' }),
                                t.Null(),
                              ]),
                              email: t.String({ description: 'Commit author email' }),
                            }),
                            t.Object(
                              {},
                              {
                                maxProperties: 0,
                                description:
                                  "The commit and pull request serializers emit ``{}`` for ``author`` when there's\nno mapped author, so the published schema must allow an empty object alongside a\npopulated ``Author``.",
                              },
                            ),
                          ],
                          {
                            description:
                              'Author of the pull request, or an empty object when it has none',
                          },
                        ),
                        externalUrl: t.Union([
                          t.String({
                            description:
                              "URL of the pull request in the provider, or null when the provider can't build one",
                          }),
                          t.Null(),
                        ]),
                      },
                      { description: 'Pull request the commit belongs to' },
                    ),
                    t.Null(),
                  ]),
                  suspectCommitType: t.String({
                    description:
                      'How the commit was found as a suspect commit: via commit in release or via SCM integration. Empty for other commits',
                  }),
                  repository: t.Optional(
                    t.Object(
                      {
                        url: t.Optional(
                          t.Union([t.String({ description: 'URL of the repository' }), t.Null()]),
                        ),
                        provider: t.Optional(
                          t.Record(t.String(), t.String(), {
                            description: 'Provider of the repository, with its id and name',
                          }),
                        ),
                        status: t.Optional(
                          t.UnionEnum(
                            ['active', 'disabled', 'pending_deletion', 'deletion_in_progress'],
                            { description: 'Status of the repository', default: undefined },
                          ),
                        ),
                        integrationId: t.Optional(
                          t.Union([
                            t.String({
                              description:
                                "ID of the repository's integration. Null for repositories added without an integration",
                            }),
                            t.Null(),
                          ]),
                        ),
                        externalSlug: t.Optional(
                          t.Union([
                            t.String({
                              description:
                                'Identifier of the repository in the provider, such as owner/name',
                            }),
                            t.Null(),
                          ]),
                        ),
                        externalId: t.Optional(
                          t.Union([
                            t.String({ description: 'ID of the repository in the provider' }),
                            t.Null(),
                          ]),
                        ),
                        settings: t.Optional(
                          t.Union([
                            t.Object(
                              {
                                enabledCodeReview: t.Boolean({
                                  description: 'Whether AI code review is on for the repository',
                                }),
                                codeReviewTriggers: t.Array(t.String(), {
                                  description:
                                    'Pull request events that start a code review: on_new_commit or on_ready_for_review',
                                }),
                              },
                              {
                                description:
                                  'Settings of the repository. Only set when expand includes settings. Null when it has none',
                              },
                            ),
                            t.Null(),
                          ]),
                        ),
                        id: t.String({ description: 'ID of the repository' }),
                        name: t.String({
                          description: 'Name of the repository, such as owner/name',
                        }),
                        dateCreated: t.Date({
                          description: 'When the repository was added to Sentry (ISO 8601)',
                        }),
                      },
                      { description: 'Repository the commit belongs to' },
                    ),
                  ),
                  author: t.Optional(
                    t.Union(
                      [
                        t.Object({
                          identities: t.Optional(
                            t.Array(
                              t.Object({
                                id: t.String({ description: 'SSO identity ID' }),
                                name: t.String({
                                  description: "User's identifier at the auth provider",
                                }),
                                organization: t.Object(
                                  {
                                    slug: t.String({ description: 'Organization slug' }),
                                    name: t.String({ description: 'Organization name' }),
                                  },
                                  { description: 'Organization the auth provider belongs to' },
                                ),
                                provider: t.Object(
                                  {
                                    id: t.String({
                                      description: 'Auth provider key, such as google or saml2',
                                    }),
                                    name: t.String({
                                      description: 'Display name of the auth provider',
                                    }),
                                  },
                                  { description: 'Auth provider of the identity' },
                                ),
                                dateVerified: t.Date({
                                  description:
                                    'When the identity was last verified by signing in through the auth provider',
                                }),
                                dateSynced: t.Date({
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
                                    t.String({
                                      description:
                                        'URL of the avatar image, or null if none is set',
                                    }),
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
                                  description:
                                    'Authenticator type, such as totp, sms, u2f or recovery',
                                }),
                                name: t.String({
                                  description: 'Display name of the authenticator type',
                                }),
                                dateCreated: t.Date({
                                  description: 'When the authenticator was added',
                                }),
                                dateUsed: t.Union([
                                  t.Date({
                                    description: 'When the authenticator was last used, or null',
                                  }),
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
                          avatarUrl: t.String({
                            description: 'Gravatar URL for the primary email address',
                          }),
                          isActive: t.Boolean({ description: 'Whether the account is active' }),
                          isSuspended: t.Boolean({
                            description:
                              "Whether the account is suspended. Suspended users can't sign in",
                          }),
                          hasPasswordAuth: t.Boolean({
                            description: 'Whether the user has a password set',
                          }),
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
                          isSuperuser: t.Boolean({
                            description: 'Whether the user is a superuser',
                          }),
                          isStaff: t.Boolean({ description: 'Whether the user has staff status' }),
                          experiments: t.Record(t.String(), t.String(), {
                            description: 'Deprecated. Always an empty object',
                          }),
                          emails: t.Array(
                            t.Object({
                              id: t.String({ description: 'Email ID' }),
                              email: t.String({ description: 'Email address' }),
                              is_verified: t.Boolean({
                                description: 'Whether the email address is verified',
                              }),
                            }),
                            {
                              description:
                                'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                            },
                          ),
                        }),
                        t.Object({
                          name: t.Union([
                            t.String({ description: 'Commit author name' }),
                            t.Null(),
                          ]),
                          email: t.String({ description: 'Commit author email' }),
                        }),
                        t.Object(
                          {},
                          {
                            maxProperties: 0,
                            description:
                              "The commit and pull request serializers emit ``{}`` for ``author`` when there's\nno mapped author, so the published schema must allow an empty object alongside a\npopulated ``Author``.",
                          },
                        ),
                      ],
                      {
                        description:
                          'Author of the commit: a Sentry user when the email matches one, otherwise the name and email from the commit',
                      },
                    ),
                  ),
                },
                { description: 'Most recent commit in the release' },
              ),
              t.Null(),
            ]),
          ),
          lastDeploy: t.Optional(
            t.Union([
              t.Object(
                {
                  dateStarted: t.Optional(
                    t.Union([
                      t.Date({ description: 'When the deploy started (ISO 8601)' }),
                      t.Null(),
                    ]),
                  ),
                  url: t.Optional(
                    t.Union([t.String({ description: 'URL of the deploy' }), t.Null()]),
                  ),
                  id: t.String({ description: 'ID of the deploy' }),
                  environment: t.String({ description: 'Environment the release was deployed to' }),
                  dateFinished: t.Date({ description: 'When the deploy finished (ISO 8601)' }),
                  name: t.Union([t.String({ description: 'Name of the deploy' }), t.Null()]),
                },
                { description: 'Most recent deploy of the release' },
              ),
              t.Null(),
            ]),
          ),
          status: t.Optional(
            t.UnionEnum(['open', 'archived'], {
              description: 'Release status',
              default: undefined,
            }),
          ),
          url: t.Optional(t.Union([t.String({ description: 'Release URL' }), t.Null()])),
          userAgent: t.Optional(
            t.Union([
              t.String({ description: 'User agent of the client that created the release' }),
              t.Null(),
            ]),
          ),
          version: t.Optional(
            t.Union([t.String({ description: 'Version of the release' }), t.Null()]),
          ),
          versionInfo: t.Optional(
            t.Union([
              t.Object(
                {
                  description: t.Optional(
                    t.String({ description: 'Human-readable version, such as 1.0.0 (123)' }),
                  ),
                  package: t.Union([
                    t.String({
                      description:
                        'Package name parsed from the release version, such as com.example.app',
                    }),
                    t.Null(),
                  ]),
                  version: t.Object(
                    {
                      major: t.Optional(
                        t.Integer({ maximum: 9007199254740991, description: 'Major version' }),
                      ),
                      minor: t.Optional(
                        t.Integer({ maximum: 9007199254740991, description: 'Minor version' }),
                      ),
                      patch: t.Optional(
                        t.Integer({ maximum: 9007199254740991, description: 'Patch version' }),
                      ),
                      pre: t.Optional(
                        t.Union([
                          t.String({ description: 'Pre-release identifier, such as rc1' }),
                          t.Null(),
                        ]),
                      ),
                      buildCode: t.Optional(
                        t.Union([t.String({ description: 'Build code, such as 123' }), t.Null()]),
                      ),
                      components: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'Number of version components given',
                        }),
                      ),
                      raw: t.String({ description: 'Version string the release was created with' }),
                    },
                    {
                      description:
                        "Parsed version: the raw string, plus major, minor, patch, pre, buildCode and components when it's a semantic version",
                    },
                  ),
                  buildHash: t.Union([
                    t.String({ description: 'Build hash parsed from the release version' }),
                    t.Null(),
                  ]),
                },
                { description: 'Parsed version information' },
              ),
              t.Null(),
            ]),
          ),
        },
        { description: 'Release the event was sent with. Null when the event has no release' },
      ),
      t.Null(),
    ]),
    userReport: t.Union([
      t.Object(
        {
          id: t.String({ description: 'ID of the feedback' }),
          eventID: t.String({ description: 'ID of the event the feedback is attached to' }),
          name: t.Union([
            t.String({
              description:
                "Name of the user who submitted the feedback. Falls back to the feedback's email address, then to the event user's name",
            }),
            t.Null(),
          ]),
          email: t.Union([
            t.String({
              description:
                "Email address of the user who submitted the feedback. Falls back to the event user's email address",
            }),
            t.Null(),
          ]),
          comments: t.String({ description: 'Comments the user submitted' }),
          dateCreated: t.Date({ description: 'When the feedback was submitted (ISO 8601)' }),
          user: t.Union([
            t.Object(
              {
                id: t.String({ description: 'ID of the user, as sent with the event' }),
                username: t.Union([
                  t.String({ description: 'Username sent with the event' }),
                  t.Null(),
                ]),
                email: t.Union([
                  t.String({ description: 'Email address sent with the event' }),
                  t.Null(),
                ]),
                name: t.Union([
                  t.String({
                    description:
                      'Display name of the user: the name, email address or username sent with the event, whichever is set first',
                  }),
                  t.Null(),
                ]),
                ipAddress: t.Union([
                  t.String({ description: 'IP address sent with the event' }),
                  t.Null(),
                ]),
                avatarUrl: t.Union([
                  t.String({ description: "Gravatar URL for the user's email address" }),
                  t.Null(),
                ]),
              },
              {
                description:
                  "User recorded on the feedback's event. Null when the event isn't found or has no user",
              },
            ),
            t.Null(),
          ]),
          event: t.Object(
            {
              id: t.String({ description: 'ID of the event the feedback is attached to' }),
              eventID: t.String({ description: 'ID of the event the feedback is attached to' }),
            },
            { description: 'Event the feedback is attached to' },
          ),
        },
        { description: "User feedback submitted for the event. Null when there's none" },
      ),
      t.Null(),
    ]),
    sdkUpdates: t.Array(
      t.Union([
        t.Object({
          type: t.Literal('enableIntegration', { description: 'Kind of suggestion' }),
          integrationName: t.String({ description: 'Name of the SDK integration to enable' }),
          integrationUrl: t.String({ description: 'Documentation URL of the integration' }),
          enables: t.Array(
            t.Union([
              t.Object(
                {},
                {
                  description:
                    "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                },
              ),
              t.Object({
                type: t.Literal('updateSdk', { description: 'Kind of suggestion' }),
                sdkName: t.String({ description: 'Name of the SDK to update' }),
                newSdkVersion: t.Union([
                  t.String({ description: 'SDK version to update to' }),
                  t.Null(),
                ]),
                sdkUrl: t.Union([
                  t.String({
                    description: "Documentation URL of the SDK. Null when it isn't known",
                  }),
                  t.Null(),
                ]),
                enables: t.Array(
                  t.Union([
                    t.Object(
                      {},
                      {
                        description:
                          "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                      },
                    ),
                    t.Object(
                      {},
                      {
                        description:
                          "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                      },
                    ),
                    t.Object({
                      type: t.Literal('changeSdk', { description: 'Kind of suggestion' }),
                      newSdkName: t.String({ description: 'Name of the SDK to switch to' }),
                      sdkUrl: t.Union([
                        t.String({
                          description: "Documentation URL of the SDK. Null when it isn't known",
                        }),
                        t.Null(),
                      ]),
                      enables: t.Array(
                        t.Union([
                          t.Object(
                            {},
                            {
                              description:
                                "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                            },
                          ),
                          t.Object(
                            {},
                            {
                              description:
                                "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                            },
                          ),
                          t.Object(
                            {},
                            {
                              description:
                                "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                            },
                          ),
                        ]),
                        {
                          description: 'Suggestions that become possible after this one is applied',
                        },
                      ),
                    }),
                  ]),
                  { description: 'Suggestions that become possible after this one is applied' },
                ),
              }),
              t.Object({
                type: t.Literal('changeSdk', { description: 'Kind of suggestion' }),
                newSdkName: t.String({ description: 'Name of the SDK to switch to' }),
                sdkUrl: t.Union([
                  t.String({
                    description: "Documentation URL of the SDK. Null when it isn't known",
                  }),
                  t.Null(),
                ]),
                enables: t.Array(
                  t.Union([
                    t.Object(
                      {},
                      {
                        description:
                          "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                      },
                    ),
                    t.Object({
                      type: t.Literal('updateSdk', { description: 'Kind of suggestion' }),
                      sdkName: t.String({ description: 'Name of the SDK to update' }),
                      newSdkVersion: t.Union([
                        t.String({ description: 'SDK version to update to' }),
                        t.Null(),
                      ]),
                      sdkUrl: t.Union([
                        t.String({
                          description: "Documentation URL of the SDK. Null when it isn't known",
                        }),
                        t.Null(),
                      ]),
                      enables: t.Array(
                        t.Union([
                          t.Object(
                            {},
                            {
                              description:
                                "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                            },
                          ),
                          t.Object(
                            {},
                            {
                              description:
                                "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                            },
                          ),
                          t.Object(
                            {},
                            {
                              description:
                                "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                            },
                          ),
                        ]),
                        {
                          description: 'Suggestions that become possible after this one is applied',
                        },
                      ),
                    }),
                    t.Object(
                      {},
                      {
                        description:
                          "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                      },
                    ),
                  ]),
                  { description: 'Suggestions that become possible after this one is applied' },
                ),
              }),
            ]),
            { description: 'Suggestions that become possible after this one is applied' },
          ),
        }),
        t.Object({
          type: t.Literal('updateSdk', { description: 'Kind of suggestion' }),
          sdkName: t.String({ description: 'Name of the SDK to update' }),
          newSdkVersion: t.Union([t.String({ description: 'SDK version to update to' }), t.Null()]),
          sdkUrl: t.Union([
            t.String({ description: "Documentation URL of the SDK. Null when it isn't known" }),
            t.Null(),
          ]),
          enables: t.Array(
            t.Union([
              t.Object({
                type: t.Literal('enableIntegration', { description: 'Kind of suggestion' }),
                integrationName: t.String({ description: 'Name of the SDK integration to enable' }),
                integrationUrl: t.String({ description: 'Documentation URL of the integration' }),
                enables: t.Array(
                  t.Union([
                    t.Object(
                      {},
                      {
                        description:
                          "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                      },
                    ),
                    t.Object(
                      {},
                      {
                        description:
                          "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                      },
                    ),
                    t.Object({
                      type: t.Literal('changeSdk', { description: 'Kind of suggestion' }),
                      newSdkName: t.String({ description: 'Name of the SDK to switch to' }),
                      sdkUrl: t.Union([
                        t.String({
                          description: "Documentation URL of the SDK. Null when it isn't known",
                        }),
                        t.Null(),
                      ]),
                      enables: t.Array(
                        t.Union([
                          t.Object(
                            {},
                            {
                              description:
                                "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                            },
                          ),
                          t.Object(
                            {},
                            {
                              description:
                                "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                            },
                          ),
                          t.Object(
                            {},
                            {
                              description:
                                "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                            },
                          ),
                        ]),
                        {
                          description: 'Suggestions that become possible after this one is applied',
                        },
                      ),
                    }),
                  ]),
                  { description: 'Suggestions that become possible after this one is applied' },
                ),
              }),
              t.Object(
                {},
                {
                  description:
                    "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                },
              ),
              t.Object({
                type: t.Literal('changeSdk', { description: 'Kind of suggestion' }),
                newSdkName: t.String({ description: 'Name of the SDK to switch to' }),
                sdkUrl: t.Union([
                  t.String({
                    description: "Documentation URL of the SDK. Null when it isn't known",
                  }),
                  t.Null(),
                ]),
                enables: t.Array(
                  t.Union([
                    t.Object({
                      type: t.Literal('enableIntegration', { description: 'Kind of suggestion' }),
                      integrationName: t.String({
                        description: 'Name of the SDK integration to enable',
                      }),
                      integrationUrl: t.String({
                        description: 'Documentation URL of the integration',
                      }),
                      enables: t.Array(
                        t.Union([
                          t.Object(
                            {},
                            {
                              description:
                                "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                            },
                          ),
                          t.Object(
                            {},
                            {
                              description:
                                "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                            },
                          ),
                          t.Object(
                            {},
                            {
                              description:
                                "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                            },
                          ),
                        ]),
                        {
                          description: 'Suggestions that become possible after this one is applied',
                        },
                      ),
                    }),
                    t.Object(
                      {},
                      {
                        description:
                          "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                      },
                    ),
                    t.Object(
                      {},
                      {
                        description:
                          "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                      },
                    ),
                  ]),
                  { description: 'Suggestions that become possible after this one is applied' },
                ),
              }),
            ]),
            { description: 'Suggestions that become possible after this one is applied' },
          ),
        }),
        t.Object({
          type: t.Literal('changeSdk', { description: 'Kind of suggestion' }),
          newSdkName: t.String({ description: 'Name of the SDK to switch to' }),
          sdkUrl: t.Union([
            t.String({ description: "Documentation URL of the SDK. Null when it isn't known" }),
            t.Null(),
          ]),
          enables: t.Array(
            t.Union([
              t.Object({
                type: t.Literal('enableIntegration', { description: 'Kind of suggestion' }),
                integrationName: t.String({ description: 'Name of the SDK integration to enable' }),
                integrationUrl: t.String({ description: 'Documentation URL of the integration' }),
                enables: t.Array(
                  t.Union([
                    t.Object(
                      {},
                      {
                        description:
                          "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                      },
                    ),
                    t.Object({
                      type: t.Literal('updateSdk', { description: 'Kind of suggestion' }),
                      sdkName: t.String({ description: 'Name of the SDK to update' }),
                      newSdkVersion: t.Union([
                        t.String({ description: 'SDK version to update to' }),
                        t.Null(),
                      ]),
                      sdkUrl: t.Union([
                        t.String({
                          description: "Documentation URL of the SDK. Null when it isn't known",
                        }),
                        t.Null(),
                      ]),
                      enables: t.Array(
                        t.Union([
                          t.Object(
                            {},
                            {
                              description:
                                "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                            },
                          ),
                          t.Object(
                            {},
                            {
                              description:
                                "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                            },
                          ),
                          t.Object(
                            {},
                            {
                              description:
                                "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                            },
                          ),
                        ]),
                        {
                          description: 'Suggestions that become possible after this one is applied',
                        },
                      ),
                    }),
                    t.Object(
                      {},
                      {
                        description:
                          "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                      },
                    ),
                  ]),
                  { description: 'Suggestions that become possible after this one is applied' },
                ),
              }),
              t.Object({
                type: t.Literal('updateSdk', { description: 'Kind of suggestion' }),
                sdkName: t.String({ description: 'Name of the SDK to update' }),
                newSdkVersion: t.Union([
                  t.String({ description: 'SDK version to update to' }),
                  t.Null(),
                ]),
                sdkUrl: t.Union([
                  t.String({
                    description: "Documentation URL of the SDK. Null when it isn't known",
                  }),
                  t.Null(),
                ]),
                enables: t.Array(
                  t.Union([
                    t.Object({
                      type: t.Literal('enableIntegration', { description: 'Kind of suggestion' }),
                      integrationName: t.String({
                        description: 'Name of the SDK integration to enable',
                      }),
                      integrationUrl: t.String({
                        description: 'Documentation URL of the integration',
                      }),
                      enables: t.Array(
                        t.Union([
                          t.Object(
                            {},
                            {
                              description:
                                "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                            },
                          ),
                          t.Object(
                            {},
                            {
                              description:
                                "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                            },
                          ),
                          t.Object(
                            {},
                            {
                              description:
                                "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                            },
                          ),
                        ]),
                        {
                          description: 'Suggestions that become possible after this one is applied',
                        },
                      ),
                    }),
                    t.Object(
                      {},
                      {
                        description:
                          "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                      },
                    ),
                    t.Object(
                      {},
                      {
                        description:
                          "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                      },
                    ),
                  ]),
                  { description: 'Suggestions that become possible after this one is applied' },
                ),
              }),
              t.Object(
                {},
                {
                  description:
                    "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                },
              ),
            ]),
            { description: 'Suggestions that become possible after this one is applied' },
          ),
        }),
      ]),
      { description: 'Suggested updates for the SDK that sent the event' },
    ),
    resolvedWith: t.Array(t.String(), {
      description:
        "How the event's stack frames were resolved during processing, such as which source map lookup method was used",
    }),
    nextEventID: t.Union([
      t.String({
        description:
          'ID of the next event in the issue. Null for the latest event or when adjacentEvents is collapsed',
      }),
      t.Null(),
    ]),
    previousEventID: t.Union([
      t.String({
        description:
          'ID of the previous event in the issue. Null for the first event or when adjacentEvents is collapsed',
      }),
      t.Null(),
    ]),
  }),
  listProjectEventAttachmentsParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    event_id: t.String({ pattern: '^[0-9a-f]{32}$' }),
  }),
  listProjectEventAttachmentsQuery: t.Object({
    query: t.Optional(t.String()),
    cursor: t.Optional(t.String({ minLength: 1 })),
  }),
  listProjectEventAttachmentsResponse200: t.Array(
    t.Object({
      id: t.String({ description: 'ID of the attachment' }),
      event_id: t.String({ description: 'ID of the event the attachment belongs to' }),
      type: t.String({
        description: 'Type of the attachment, such as event.attachment or event.minidump',
      }),
      name: t.String({ description: 'File name of the attachment' }),
      mimetype: t.Union([t.String({ description: 'MIME type of the attachment' }), t.Null()]),
      dateCreated: t.Date({ description: 'When the attachment was stored (ISO 8601)' }),
      size: t.Integer({
        maximum: 9007199254740991,
        description: 'Size of the attachment in bytes',
      }),
      headers: t.Record(t.String(), t.Union([t.String(), t.Null()]), {
        description: 'Legacy field. Only contains Content-Type, which matches mimetype',
      }),
      sha1: t.Union([t.String({ description: 'Legacy field, always null' }), t.Null()]),
    }),
  ),
  getProjectEventAttachmentParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    event_id: t.String({ pattern: '^[0-9a-f]{32}$' }),
    attachment_id: t.String(),
  }),
  getProjectEventAttachmentQuery: t.Object({ download: t.Optional(t.String()) }),
  getProjectEventAttachmentResponse200: t.Object({
    id: t.String({ description: 'ID of the attachment' }),
    event_id: t.String({ description: 'ID of the event the attachment belongs to' }),
    type: t.String({
      description: 'Type of the attachment, such as event.attachment or event.minidump',
    }),
    name: t.String({ description: 'File name of the attachment' }),
    mimetype: t.Union([t.String({ description: 'MIME type of the attachment' }), t.Null()]),
    dateCreated: t.Date({ description: 'When the attachment was stored (ISO 8601)' }),
    size: t.Integer({ maximum: 9007199254740991, description: 'Size of the attachment in bytes' }),
    headers: t.Record(t.String(), t.Union([t.String(), t.Null()]), {
      description: 'Legacy field. Only contains Content-Type, which matches mimetype',
    }),
    sha1: t.Union([t.String({ description: 'Legacy field, always null' }), t.Null()]),
  }),
  getProjectEventSourceMapDebugParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    event_id: t.String({ pattern: '^[0-9a-f]{32}$' }),
  }),
  getProjectEventSourceMapDebugResponse200: t.Object({
    dist: t.Union([t.String({ description: 'Distribution of the event' }), t.Null()]),
    release: t.Union([t.String({ description: 'Release of the event' }), t.Null()]),
    exceptions: t.Array(
      t.Object({
        frames: t.Array(
          t.Object({
            debug_id_process: t.Object(
              {
                debug_id: t.Union([
                  t.String({
                    description:
                      "Debug ID of the frame's source file. Null when the frame has none",
                  }),
                  t.Null(),
                ]),
                uploaded_source_file_with_correct_debug_id: t.Boolean({
                  description: "Whether a source file with the frame's debug ID was uploaded",
                }),
                uploaded_source_map_with_correct_debug_id: t.Boolean({
                  description: "Whether a source map with the frame's debug ID was uploaded",
                }),
              },
              { description: 'Results of resolving the frame with debug IDs' },
            ),
            release_process: t.Union([
              t.Object(
                {
                  abs_path: t.String({ description: "Absolute path of the frame's file" }),
                  matching_source_file_names: t.Array(t.String(), {
                    description: "Uploaded file names that could match the frame's file",
                  }),
                  matching_source_map_name: t.Union([
                    t.String({
                      description: "Name of the uploaded source map that matches the frame's file",
                    }),
                    t.Null(),
                  ]),
                  source_map_reference: t.Union([
                    t.String({
                      description:
                        'Source map the source file refers to, from its sourceMappingURL or SourceMap header',
                    }),
                    t.Null(),
                  ]),
                  source_file_lookup_result: t.UnionEnum(['found', 'wrong-dist', 'unsuccessful'], {
                    description:
                      'Result of looking up the source file in the release: found, wrong-dist or unsuccessful',
                    default: undefined,
                  }),
                  source_map_lookup_result: t.UnionEnum(['found', 'wrong-dist', 'unsuccessful'], {
                    description:
                      'Result of looking up the source map in the release: found, wrong-dist or unsuccessful',
                    default: undefined,
                  }),
                },
                {
                  description:
                    'Results of resolving the frame with release artifacts. Null when the event has no release',
                },
              ),
              t.Null(),
            ]),
            scraping_process: t.Object(
              {
                source_file: t.Union(
                  [
                    t.Object({
                      url: t.String({ format: 'uri', description: 'URL Sentry fetched' }),
                      status: t.Literal('success', {
                        description: 'Result of fetching the file, always success',
                      }),
                    }),
                    t.Object({
                      url: t.String({ format: 'uri', description: "URL Sentry didn't fetch" }),
                      status: t.Literal('not_attempted', {
                        description: 'Result of fetching the file, always not_attempted',
                      }),
                    }),
                    t.Object({
                      url: t.String({ format: 'uri', description: 'URL Sentry failed to fetch' }),
                      status: t.Literal('failure', {
                        description: 'Result of fetching the file, always failure',
                      }),
                      reason: t.UnionEnum(
                        [
                          'not_found',
                          'disabled',
                          'invalid_host',
                          'permission_denied',
                          'timeout',
                          'download_error',
                          'other',
                        ],
                        {
                          description:
                            'Why fetching failed, such as not_found, disabled, invalid_host, permission_denied or timeout',
                          default: undefined,
                        },
                      ),
                      details: t.Union([
                        t.String({ description: 'More details about the failure' }),
                        t.Null(),
                      ]),
                    }),
                    t.Union([t.Null(), t.Null()]),
                  ],
                  {
                    description:
                      "Result of fetching the frame's source file from the web. Null when there's no data",
                  },
                ),
                source_map: t.Union(
                  [
                    t.Object({
                      url: t.String({ format: 'uri', description: 'URL Sentry fetched' }),
                      status: t.Literal('success', {
                        description: 'Result of fetching the file, always success',
                      }),
                    }),
                    t.Object({
                      url: t.String({ format: 'uri', description: "URL Sentry didn't fetch" }),
                      status: t.Literal('not_attempted', {
                        description: 'Result of fetching the file, always not_attempted',
                      }),
                    }),
                    t.Object({
                      url: t.String({ format: 'uri', description: 'URL Sentry failed to fetch' }),
                      status: t.Literal('failure', {
                        description: 'Result of fetching the file, always failure',
                      }),
                      reason: t.UnionEnum(
                        [
                          'not_found',
                          'disabled',
                          'invalid_host',
                          'permission_denied',
                          'timeout',
                          'download_error',
                          'other',
                        ],
                        {
                          description:
                            'Why fetching failed, such as not_found, disabled, invalid_host, permission_denied or timeout',
                          default: undefined,
                        },
                      ),
                      details: t.Union([
                        t.String({ description: 'More details about the failure' }),
                        t.Null(),
                      ]),
                    }),
                    t.Union([t.Null(), t.Null()]),
                  ],
                  {
                    description:
                      "Result of fetching the frame's source map from the web. Null when there's no data",
                  },
                ),
              },
              { description: "Results of fetching the frame's files from the web" },
            ),
          }),
          { description: 'Source map debug results for each frame of the exception' },
        ),
      }),
      { description: 'Source map debug results for each exception in the event' },
    ),
    has_debug_ids: t.Boolean({ description: 'Whether the event has debug IDs' }),
    min_debug_id_sdk_version: t.Union([
      t.String({
        description: "Minimum SDK version that supports debug IDs. Null when there's none",
      }),
      t.Null(),
    ]),
    sdk_version: t.Union([
      t.String({ description: 'Version of the SDK that sent the event' }),
      t.Null(),
    ]),
    project_has_some_artifact_bundle: t.Boolean({
      description: 'Whether the project has any artifact bundles',
    }),
    release_has_some_artifact: t.Boolean({
      description: "Whether the event's release has any uploaded artifacts",
    }),
    has_uploaded_some_artifact_with_a_debug_id: t.Boolean({
      description: 'Whether any artifact with a debug ID was uploaded for the project',
    }),
    sdk_debug_id_support: t.UnionEnum(
      ['not-supported', 'unofficial-sdk', 'needs-upgrade', 'full'],
      {
        description:
          "Whether the event's SDK supports debug IDs: not-supported, unofficial-sdk, needs-upgrade or full",
        default: undefined,
      },
    ),
    has_scraping_data: t.Boolean({
      description: 'Whether the event has data about fetching source files from the web',
    }),
  }),
  assembleProjectDebugFilesParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  assembleProjectDebugFilesBody: t.Record(
    t.String(),
    t.Object({
      name: t.String({
        description:
          'The file name. A ProGuard mapping without `debug_id` can carry it in the name, as in `/proguard/mapping-<uuid>.txt`.',
      }),
      chunks: t.Array(t.String({ pattern: '^[0-9a-f]{40}$' }), {
        description:
          "The SHA-1 checksums of the file's chunks, in order. Upload missing chunks with the chunk upload endpoint. Send an empty list to poll the file's state.",
      }),
      debug_id: t.Optional(
        t.String({
          pattern: '^[A-Fa-f0-9-]+$',
          description:
            'The debug ID to store the file under, overriding the one read from the file.',
        }),
      ),
    }),
    { description: 'The files to assemble, keyed by the SHA-1 checksum of each whole file.' },
  ),
  assembleProjectDebugFilesResponse200: t.Record(
    t.String(),
    t.Object({
      state: t.String({
        description: 'State of the file: ok, not_found, created, assembling or error',
      }),
      missingChunks: t.Array(t.String(), {
        description: "Checksums of the chunks the server doesn't have yet",
      }),
      detail: t.Optional(
        t.Union([t.String({ description: 'Error message when the state is error' }), t.Null()]),
      ),
      dif: t.Optional(
        t.Object(
          {
            id: t.String({ description: 'ID of the debug file' }),
            uuid: t.String({ description: 'Debug ID without the age suffix, as a UUID' }),
            debugId: t.String({ description: 'Debug ID of the file' }),
            codeId: t.Union([
              t.String({
                description:
                  'Code ID of the file, such as the GNU build ID. Null when the file has none',
              }),
              t.Null(),
            ]),
            cpuName: t.String({
              description: 'CPU architecture of the file, such as x86_64 or arm64',
            }),
            objectName: t.String({ description: 'Name of the object file' }),
            symbolType: t.String({
              description: 'Format of the file, such as macho, elf, pe, pdb, breakpad or proguard',
            }),
            headers: t.Record(t.String(), t.String(), {
              description: 'HTTP headers to download the file with, such as Content-Type',
            }),
            size: t.Integer({
              maximum: 9007199254740991,
              description: 'Size of the file in bytes',
            }),
            sha1: t.String({ description: 'SHA-1 checksum of the file' }),
            dateCreated: t.Date({ description: 'When the file was uploaded (ISO 8601)' }),
            data: t.Object(
              {
                type: t.Optional(
                  t.String({
                    description:
                      'Kind of the object, such as executable, debug companion or library. Left out for mapping files',
                  }),
                ),
                features: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'Debug features the file provides, such as symtab, debug, unwind, sources or mapping',
                  }),
                ),
              },
              {
                description:
                  'Extra data about the file, such as its features. Empty when not known',
              },
            ),
          },
          { description: 'Debug file created from the chunks. Only set when the state is ok' },
        ),
      ),
    }),
  ),
  listProjectDebugFilesParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  listProjectDebugFilesQuery: t.Object({
    query: t.Optional(t.String()),
    debug_id: t.Optional(t.String()),
    code_id: t.Optional(t.String()),
    file_formats: t.Optional(t.Array(t.String())),
    cursor: t.Optional(t.String({ minLength: 1 })),
  }),
  listProjectDebugFilesResponse200: t.Array(
    t.Object({
      id: t.String({ description: 'ID of the debug file' }),
      uuid: t.String({ description: 'Debug ID without the age suffix, as a UUID' }),
      debugId: t.String({ description: 'Debug ID of the file' }),
      codeId: t.Union([
        t.String({
          description: 'Code ID of the file, such as the GNU build ID. Null when the file has none',
        }),
        t.Null(),
      ]),
      cpuName: t.String({ description: 'CPU architecture of the file, such as x86_64 or arm64' }),
      objectName: t.String({ description: 'Name of the object file' }),
      symbolType: t.String({
        description: 'Format of the file, such as macho, elf, pe, pdb, breakpad or proguard',
      }),
      headers: t.Record(t.String(), t.String(), {
        description: 'HTTP headers to download the file with, such as Content-Type',
      }),
      size: t.Integer({ maximum: 9007199254740991, description: 'Size of the file in bytes' }),
      sha1: t.String({ description: 'SHA-1 checksum of the file' }),
      dateCreated: t.Date({ description: 'When the file was uploaded (ISO 8601)' }),
      data: t.Object(
        {
          type: t.Optional(
            t.String({
              description:
                'Kind of the object, such as executable, debug companion or library. Left out for mapping files',
            }),
          ),
          features: t.Optional(
            t.Array(t.String(), {
              description:
                'Debug features the file provides, such as symtab, debug, unwind, sources or mapping',
            }),
          ),
        },
        { description: 'Extra data about the file, such as its features. Empty when not known' },
      ),
    }),
  ),
  assembleProjectPreprodArtifactParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  assembleProjectPreprodArtifactBody: t.Object(
    {
      checksum: t.String({
        pattern: '^[0-9a-f]{40}$',
        description: 'SHA-1 checksum of the whole build file.',
      }),
      chunks: t.Array(t.String({ pattern: '^[0-9a-f]{40}$' }), {
        description:
          "SHA-1 checksums of the file's chunks, in order. Upload missing chunks with the chunk upload endpoint first.",
      }),
      build_configuration: t.Optional(
        t.String({ description: 'Name of the build configuration, such as `Release` or `Debug`.' }),
      ),
      release_notes: t.Optional(t.String({ description: 'Release notes to show with the build.' })),
      install_groups: t.Optional(
        t.Array(t.String({ minLength: 1, maxLength: 255 }), {
          minItems: 1,
          maxItems: 16,
          uniqueItems: true,
          description: 'Install groups that can install the build.',
        }),
      ),
      head_sha: t.Optional(
        t.String({
          pattern: '^(|[0-9a-f]{40})$',
          description: 'SHA of the commit the build was made from.',
        }),
      ),
      base_sha: t.Optional(
        t.String({
          pattern: '^(|[0-9a-f]{40})$',
          description:
            'SHA of the commit to compare against, such as the merge base of a pull request. Requires `head_sha`.',
        }),
      ),
      provider: t.Optional(
        t.String({
          maxLength: 255,
          description: 'VCS provider of the repository, such as `github`.',
        }),
      ),
      head_repo_name: t.Optional(
        t.String({
          maxLength: 255,
          description: 'Name of the repository the build was made from, such as `owner/repo`.',
        }),
      ),
      base_repo_name: t.Optional(
        t.String({
          maxLength: 255,
          description: 'Name of the repository of the base commit, such as `owner/repo`.',
        }),
      ),
      head_ref: t.Optional(
        t.String({
          pattern:
            '^(?:(?!/)(?!.*/$)(?!.*\\.$)(?!.*//)(?!.*\\.\\.)(?!(?:.*/)?\\.)(?!.*\\.lock(?:/|$))(?!.*@\\{)(?!@$)[^\\x00-\\x20\\x7f~^:?*\\[\\\\]+)?$',
          maxLength: 255,
          description: 'Branch or ref the build was made from, such as `feature/xyz`.',
        }),
      ),
      base_ref: t.Optional(
        t.String({
          pattern:
            '^(?:(?!/)(?!.*/$)(?!.*\\.$)(?!.*//)(?!.*\\.\\.)(?!(?:.*/)?\\.)(?!.*\\.lock(?:/|$))(?!.*@\\{)(?!@$)[^\\x00-\\x20\\x7f~^:?*\\[\\\\]+)?$',
          maxLength: 255,
          description: 'Branch or ref of the base commit, such as `main`.',
        }),
      ),
      pr_number: t.Optional(
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          description: 'Number of the pull request the build belongs to.',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  assembleProjectPreprodArtifactResponse200: t.Object({
    state: t.String({
      description:
        'State of the build file: not_found if chunks are missing or none were sent, created once the build is queued for assembly',
    }),
    missingChunks: t.Array(t.String(), {
      description: "Checksums of the chunks the server doesn't have yet",
    }),
    artifactUrl: t.Optional(
      t.String({
        format: 'uri',
        description: 'URL of the build in Sentry. Only set when the state is created',
      }),
    ),
  }),
  listProjectFiltersParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  listProjectFiltersResponse200: t.Array(
    t.Object({
      id: t.String({
        description: 'ID of the inbound filter, such as browser-extensions or legacy-browsers',
      }),
      active: t.Union([t.Boolean(), t.Array(t.String())], {
        description:
          'Whether the filter is on. For legacy-browsers, the list of browsers it filters',
      }),
    }),
  ),
  updateProjectFilterParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    filter_id: t.String(),
  }),
  updateProjectFilterBody: t.Object({
    active: t.Optional(
      t.Boolean({
        description:
          'Toggle the browser-extensions, localhost, filtered-transaction, or web-crawlers filter on or off.',
      }),
    ),
    subfilters: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'ie',
            'edge',
            'safari',
            'firefox',
            'chrome',
            'opera',
            'android',
            'opera_mini',
            'ie_pre_9',
            'ie9',
            'ie10',
            'ie11',
            'opera_pre_15',
            'android_pre_4',
            'safari_pre_6',
            'opera_mini_pre_8',
            'edge_pre_79',
          ],
          {
            description:
              '* `ie`\n* `edge`\n* `safari`\n* `firefox`\n* `chrome`\n* `opera`\n* `android`\n* `opera_mini`\n* `ie_pre_9`\n* `ie9`\n* `ie10`\n* `ie11`\n* `opera_pre_15`\n* `android_pre_4`\n* `safari_pre_6`\n* `opera_mini_pre_8`\n* `edge_pre_79`',
            default: undefined,
          },
        ),
        {
          description:
            '\nSpecifies which legacy browser filters should be active. Anything excluded from the list will be\ndisabled. The options are:\n- `ie` - Internet Explorer Version 11 and lower\n- `edge` - Edge Version 110 and lower\n- `safari` - Safari Version 15 and lower\n- `firefox` - Firefox Version 110 and lower\n- `chrome` - Chrome Version 110 and lower\n- `opera` - Opera Version 99 and lower\n- `android` - Android Version 3 and lower\n- `opera_mini` - Opera Mini Version 34 and lower\n\nDeprecated options:\n- `ie_pre_9` - Internet Explorer Version 8 and lower\n- `ie9` - Internet Explorer Version 9\n- `ie10` - Internet Explorer Version 10\n- `ie11` - Internet Explorer Version 11\n- `safari_pre_6` - Safari Version 5 and lower\n- `opera_pre_15` - Opera Version 14 and lower\n- `opera_mini_pre_8` - Opera Mini Version 8 and lower\n- `android_pre_4` - Android Version 3 and lower\n- `edge_pre_79` - Edge Version 18 and lower (non Chromium based)\n',
        },
      ),
    ),
  }),
  listProjectKeysParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  listProjectKeysQuery: t.Object({
    cursor: t.Optional(t.String({ minLength: 1 })),
    status: t.Optional(t.String()),
  }),
  listProjectKeysResponse200: t.Array(
    t.Object(
      {
        id: t.String({ description: 'ID of the client key, same as its public key' }),
        name: t.String({ description: 'Name of the client key' }),
        label: t.String({ description: 'Name of the client key, same as name' }),
        public: t.Union([t.String({ description: 'Public key' }), t.Null()]),
        secret: t.Union([t.String({ description: 'Secret key' }), t.Null()]),
        projectId: t.Integer({
          maximum: 9007199254740991,
          description: 'ID of the project the key belongs to',
        }),
        isActive: t.Boolean({ description: 'Whether the client key accepts events' }),
        rateLimit: t.Union([
          t.Object(
            {
              window: t.Integer({
                maximum: 9007199254740991,
                description: 'Rate limit window in seconds',
              }),
              count: t.Integer({
                maximum: 9007199254740991,
                description: 'Number of events accepted per window',
              }),
            },
            { description: "Rate limit for events sent with the key. Null when there's none" },
          ),
          t.Null(),
        ]),
        dsn: t.Object(
          {
            secret: t.String({ format: 'uri', description: 'DSN that includes the secret key' }),
            public: t.String({ format: 'uri', description: 'Public DSN to configure SDKs with' }),
            csp: t.String({
              format: 'uri',
              description: 'Endpoint for Content Security Policy reports',
            }),
            security: t.String({ format: 'uri', description: 'Endpoint for security reports' }),
            minidump: t.String({
              format: 'uri',
              description: 'Endpoint for minidump crash reports',
            }),
            nel: t.String({
              format: 'uri',
              description: 'Endpoint for Network Error Logging reports',
            }),
            unreal: t.String({
              format: 'uri',
              description: 'Endpoint for Unreal Engine crash reports',
            }),
            crons: t.String({ format: 'uri', description: 'Endpoint for cron monitor check-ins' }),
            cdn: t.String({
              format: 'uri',
              description: 'URL of the JavaScript SDK Loader script',
            }),
            playstation: t.String({
              format: 'uri',
              description: 'Endpoint for PlayStation crash reports',
            }),
            integration: t.String({
              format: 'uri',
              description:
                'Base URL for integration endpoints, such as the OpenTelemetry endpoints',
            }),
            otlp_traces: t.String({
              format: 'uri',
              description: 'OpenTelemetry (OTLP) endpoint for traces',
            }),
            otlp_logs: t.String({
              format: 'uri',
              description: 'OpenTelemetry (OTLP) endpoint for logs',
            }),
          },
          { description: 'DSN and ingestion endpoints for the key' },
        ),
        browserSdkVersion: t.String({ description: 'JavaScript SDK version the Loader serves' }),
        browserSdk: t.Object(
          {
            choices: t.Array(t.Array(t.String()), {
              description: 'JavaScript SDK versions the Loader can serve, as [value, label] pairs',
            }),
          },
          { description: 'JavaScript SDK versions the Loader can serve' },
        ),
        dateCreated: t.Union([
          t.Date({ description: 'When the client key was created (ISO 8601)' }),
          t.Null(),
        ]),
        dynamicSdkLoaderOptions: t.Object(
          {
            hasReplay: t.Boolean({ description: 'Whether the Loader enables Session Replay' }),
            hasPerformance: t.Boolean({ description: 'Whether the Loader enables tracing' }),
            hasDebug: t.Boolean({ description: 'Whether the Loader loads the debug bundle' }),
            hasFeedback: t.Boolean({ description: 'Whether the Loader enables User Feedback' }),
            hasLogsAndMetrics: t.Boolean({
              description: 'Whether the Loader enables logs and metrics',
            }),
          },
          { description: 'Features the JavaScript SDK Loader enables' },
        ),
        useCase: t.Optional(
          t.String({
            description:
              'What the key is used for, such as user or profiling. Only included for superusers',
          }),
        ),
      },
      { description: 'This represents a Sentry Project Client Key.' },
    ),
  ),
  createProjectKeyParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  createProjectKeyBody: t.Object({
    name: t.Optional(
      t.Union([
        t.String({
          maxLength: 64,
          description:
            'The optional name of the key. If not provided it will be automatically generated.',
        }),
        t.Null(),
      ]),
    ),
    rateLimit: t.Optional(
      t.Object(
        {
          count: t.Optional(
            t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
          ),
          window: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 86400 }), t.Null()])),
        },
        {
          description:
            'Applies a rate limit to cap the number of errors accepted during a given time window. To\ndisable entirely set `rateLimit` to null.\n```json\n{\n    "rateLimit": {\n        "window": 7200, // time in seconds\n        "count": 1000 // error cap\n    }\n}\n```',
        },
      ),
    ),
    useCase: t.Optional(
      t.UnionEnum(['user', 'profiling', 'tempest', 'demo'], {
        description: '* `user`\n* `profiling`\n* `tempest`\n* `demo`',
        default: 'user',
      }),
    ),
  }),
  createProjectKeyResponse201: t.Object(
    {
      id: t.String({ description: 'ID of the client key, same as its public key' }),
      name: t.String({ description: 'Name of the client key' }),
      label: t.String({ description: 'Name of the client key, same as name' }),
      public: t.Union([t.String({ description: 'Public key' }), t.Null()]),
      secret: t.Union([t.String({ description: 'Secret key' }), t.Null()]),
      projectId: t.Integer({
        maximum: 9007199254740991,
        description: 'ID of the project the key belongs to',
      }),
      isActive: t.Boolean({ description: 'Whether the client key accepts events' }),
      rateLimit: t.Union([
        t.Object(
          {
            window: t.Integer({
              maximum: 9007199254740991,
              description: 'Rate limit window in seconds',
            }),
            count: t.Integer({
              maximum: 9007199254740991,
              description: 'Number of events accepted per window',
            }),
          },
          { description: "Rate limit for events sent with the key. Null when there's none" },
        ),
        t.Null(),
      ]),
      dsn: t.Object(
        {
          secret: t.String({ format: 'uri', description: 'DSN that includes the secret key' }),
          public: t.String({ format: 'uri', description: 'Public DSN to configure SDKs with' }),
          csp: t.String({
            format: 'uri',
            description: 'Endpoint for Content Security Policy reports',
          }),
          security: t.String({ format: 'uri', description: 'Endpoint for security reports' }),
          minidump: t.String({ format: 'uri', description: 'Endpoint for minidump crash reports' }),
          nel: t.String({
            format: 'uri',
            description: 'Endpoint for Network Error Logging reports',
          }),
          unreal: t.String({
            format: 'uri',
            description: 'Endpoint for Unreal Engine crash reports',
          }),
          crons: t.String({ format: 'uri', description: 'Endpoint for cron monitor check-ins' }),
          cdn: t.String({ format: 'uri', description: 'URL of the JavaScript SDK Loader script' }),
          playstation: t.String({
            format: 'uri',
            description: 'Endpoint for PlayStation crash reports',
          }),
          integration: t.String({
            format: 'uri',
            description: 'Base URL for integration endpoints, such as the OpenTelemetry endpoints',
          }),
          otlp_traces: t.String({
            format: 'uri',
            description: 'OpenTelemetry (OTLP) endpoint for traces',
          }),
          otlp_logs: t.String({
            format: 'uri',
            description: 'OpenTelemetry (OTLP) endpoint for logs',
          }),
        },
        { description: 'DSN and ingestion endpoints for the key' },
      ),
      browserSdkVersion: t.String({ description: 'JavaScript SDK version the Loader serves' }),
      browserSdk: t.Object(
        {
          choices: t.Array(t.Array(t.String()), {
            description: 'JavaScript SDK versions the Loader can serve, as [value, label] pairs',
          }),
        },
        { description: 'JavaScript SDK versions the Loader can serve' },
      ),
      dateCreated: t.Union([
        t.Date({ description: 'When the client key was created (ISO 8601)' }),
        t.Null(),
      ]),
      dynamicSdkLoaderOptions: t.Object(
        {
          hasReplay: t.Boolean({ description: 'Whether the Loader enables Session Replay' }),
          hasPerformance: t.Boolean({ description: 'Whether the Loader enables tracing' }),
          hasDebug: t.Boolean({ description: 'Whether the Loader loads the debug bundle' }),
          hasFeedback: t.Boolean({ description: 'Whether the Loader enables User Feedback' }),
          hasLogsAndMetrics: t.Boolean({
            description: 'Whether the Loader enables logs and metrics',
          }),
        },
        { description: 'Features the JavaScript SDK Loader enables' },
      ),
      useCase: t.Optional(
        t.String({
          description:
            'What the key is used for, such as user or profiling. Only included for superusers',
        }),
      ),
    },
    { description: 'This represents a Sentry Project Client Key.' },
  ),
  getProjectKeyParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    key_id: t.String(),
  }),
  getProjectKeyResponse200: t.Object(
    {
      id: t.String({ description: 'ID of the client key, same as its public key' }),
      name: t.String({ description: 'Name of the client key' }),
      label: t.String({ description: 'Name of the client key, same as name' }),
      public: t.Union([t.String({ description: 'Public key' }), t.Null()]),
      secret: t.Union([t.String({ description: 'Secret key' }), t.Null()]),
      projectId: t.Integer({
        maximum: 9007199254740991,
        description: 'ID of the project the key belongs to',
      }),
      isActive: t.Boolean({ description: 'Whether the client key accepts events' }),
      rateLimit: t.Union([
        t.Object(
          {
            window: t.Integer({
              maximum: 9007199254740991,
              description: 'Rate limit window in seconds',
            }),
            count: t.Integer({
              maximum: 9007199254740991,
              description: 'Number of events accepted per window',
            }),
          },
          { description: "Rate limit for events sent with the key. Null when there's none" },
        ),
        t.Null(),
      ]),
      dsn: t.Object(
        {
          secret: t.String({ format: 'uri', description: 'DSN that includes the secret key' }),
          public: t.String({ format: 'uri', description: 'Public DSN to configure SDKs with' }),
          csp: t.String({
            format: 'uri',
            description: 'Endpoint for Content Security Policy reports',
          }),
          security: t.String({ format: 'uri', description: 'Endpoint for security reports' }),
          minidump: t.String({ format: 'uri', description: 'Endpoint for minidump crash reports' }),
          nel: t.String({
            format: 'uri',
            description: 'Endpoint for Network Error Logging reports',
          }),
          unreal: t.String({
            format: 'uri',
            description: 'Endpoint for Unreal Engine crash reports',
          }),
          crons: t.String({ format: 'uri', description: 'Endpoint for cron monitor check-ins' }),
          cdn: t.String({ format: 'uri', description: 'URL of the JavaScript SDK Loader script' }),
          playstation: t.String({
            format: 'uri',
            description: 'Endpoint for PlayStation crash reports',
          }),
          integration: t.String({
            format: 'uri',
            description: 'Base URL for integration endpoints, such as the OpenTelemetry endpoints',
          }),
          otlp_traces: t.String({
            format: 'uri',
            description: 'OpenTelemetry (OTLP) endpoint for traces',
          }),
          otlp_logs: t.String({
            format: 'uri',
            description: 'OpenTelemetry (OTLP) endpoint for logs',
          }),
        },
        { description: 'DSN and ingestion endpoints for the key' },
      ),
      browserSdkVersion: t.String({ description: 'JavaScript SDK version the Loader serves' }),
      browserSdk: t.Object(
        {
          choices: t.Array(t.Array(t.String()), {
            description: 'JavaScript SDK versions the Loader can serve, as [value, label] pairs',
          }),
        },
        { description: 'JavaScript SDK versions the Loader can serve' },
      ),
      dateCreated: t.Union([
        t.Date({ description: 'When the client key was created (ISO 8601)' }),
        t.Null(),
      ]),
      dynamicSdkLoaderOptions: t.Object(
        {
          hasReplay: t.Boolean({ description: 'Whether the Loader enables Session Replay' }),
          hasPerformance: t.Boolean({ description: 'Whether the Loader enables tracing' }),
          hasDebug: t.Boolean({ description: 'Whether the Loader loads the debug bundle' }),
          hasFeedback: t.Boolean({ description: 'Whether the Loader enables User Feedback' }),
          hasLogsAndMetrics: t.Boolean({
            description: 'Whether the Loader enables logs and metrics',
          }),
        },
        { description: 'Features the JavaScript SDK Loader enables' },
      ),
      useCase: t.Optional(
        t.String({
          description:
            'What the key is used for, such as user or profiling. Only included for superusers',
        }),
      ),
    },
    { description: 'This represents a Sentry Project Client Key.' },
  ),
  updateProjectKeyParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    key_id: t.String(),
  }),
  updateProjectKeyBody: t.Object({
    name: t.Optional(t.String({ description: 'The name for the client key' })),
    isActive: t.Optional(t.Boolean({ description: 'Activate or deactivate the client key.' })),
    rateLimit: t.Optional(
      t.Object(
        {
          count: t.Optional(
            t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
          ),
          window: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 86400 }), t.Null()])),
        },
        {
          description:
            'Applies a rate limit to cap the number of errors accepted during a given time window. To\ndisable entirely set `rateLimit` to null.\n```json\n{\n    "rateLimit": {\n        "window": 7200, // time in seconds\n        "count": 1000 // error cap\n    }\n}\n```',
        },
      ),
    ),
    browserSdkVersion: t.Optional(
      t.UnionEnum(['latest', '7.x'], {
        description:
          'The Sentry Javascript SDK version to use. The currently supported options are:\n\n* `latest` - Most recent version\n* `7.x` - Version 7 releases',
        default: undefined,
      }),
    ),
    dynamicSdkLoaderOptions: t.Optional(
      t.Object(
        {
          hasReplay: t.Optional(t.Boolean()),
          hasPerformance: t.Optional(t.Boolean()),
          hasDebug: t.Optional(t.Boolean()),
          hasFeedback: t.Optional(t.Boolean()),
          hasLogsAndMetrics: t.Optional(t.Boolean()),
        },
        {
          description:
            'Configures multiple options for the Javascript Loader Script.\n- `Performance Monitoring`\n- `Debug Bundles & Logging`\n- `Session Replay` - Note that the loader will load the ES6 bundle instead of the ES5 bundle.\n- `User Feedback` - Note that the loader will load the ES6 bundle instead of the ES5 bundle.\n- `Logs and Metrics` - Note that the loader will load the ES6 bundle instead of the ES5 bundle. Requires SDK >= 10.0.0.\n```json\n{\n    "dynamicSdkLoaderOptions": {\n        "hasReplay": true,\n        "hasPerformance": true,\n        "hasDebug": true,\n        "hasFeedback": true,\n        "hasLogsAndMetrics": true\n    }\n}\n```',
        },
      ),
    ),
  }),
  updateProjectKeyResponse200: t.Object(
    {
      id: t.String({ description: 'ID of the client key, same as its public key' }),
      name: t.String({ description: 'Name of the client key' }),
      label: t.String({ description: 'Name of the client key, same as name' }),
      public: t.Union([t.String({ description: 'Public key' }), t.Null()]),
      secret: t.Union([t.String({ description: 'Secret key' }), t.Null()]),
      projectId: t.Integer({
        maximum: 9007199254740991,
        description: 'ID of the project the key belongs to',
      }),
      isActive: t.Boolean({ description: 'Whether the client key accepts events' }),
      rateLimit: t.Union([
        t.Object(
          {
            window: t.Integer({
              maximum: 9007199254740991,
              description: 'Rate limit window in seconds',
            }),
            count: t.Integer({
              maximum: 9007199254740991,
              description: 'Number of events accepted per window',
            }),
          },
          { description: "Rate limit for events sent with the key. Null when there's none" },
        ),
        t.Null(),
      ]),
      dsn: t.Object(
        {
          secret: t.String({ format: 'uri', description: 'DSN that includes the secret key' }),
          public: t.String({ format: 'uri', description: 'Public DSN to configure SDKs with' }),
          csp: t.String({
            format: 'uri',
            description: 'Endpoint for Content Security Policy reports',
          }),
          security: t.String({ format: 'uri', description: 'Endpoint for security reports' }),
          minidump: t.String({ format: 'uri', description: 'Endpoint for minidump crash reports' }),
          nel: t.String({
            format: 'uri',
            description: 'Endpoint for Network Error Logging reports',
          }),
          unreal: t.String({
            format: 'uri',
            description: 'Endpoint for Unreal Engine crash reports',
          }),
          crons: t.String({ format: 'uri', description: 'Endpoint for cron monitor check-ins' }),
          cdn: t.String({ format: 'uri', description: 'URL of the JavaScript SDK Loader script' }),
          playstation: t.String({
            format: 'uri',
            description: 'Endpoint for PlayStation crash reports',
          }),
          integration: t.String({
            format: 'uri',
            description: 'Base URL for integration endpoints, such as the OpenTelemetry endpoints',
          }),
          otlp_traces: t.String({
            format: 'uri',
            description: 'OpenTelemetry (OTLP) endpoint for traces',
          }),
          otlp_logs: t.String({
            format: 'uri',
            description: 'OpenTelemetry (OTLP) endpoint for logs',
          }),
        },
        { description: 'DSN and ingestion endpoints for the key' },
      ),
      browserSdkVersion: t.String({ description: 'JavaScript SDK version the Loader serves' }),
      browserSdk: t.Object(
        {
          choices: t.Array(t.Array(t.String()), {
            description: 'JavaScript SDK versions the Loader can serve, as [value, label] pairs',
          }),
        },
        { description: 'JavaScript SDK versions the Loader can serve' },
      ),
      dateCreated: t.Union([
        t.Date({ description: 'When the client key was created (ISO 8601)' }),
        t.Null(),
      ]),
      dynamicSdkLoaderOptions: t.Object(
        {
          hasReplay: t.Boolean({ description: 'Whether the Loader enables Session Replay' }),
          hasPerformance: t.Boolean({ description: 'Whether the Loader enables tracing' }),
          hasDebug: t.Boolean({ description: 'Whether the Loader loads the debug bundle' }),
          hasFeedback: t.Boolean({ description: 'Whether the Loader enables User Feedback' }),
          hasLogsAndMetrics: t.Boolean({
            description: 'Whether the Loader enables logs and metrics',
          }),
        },
        { description: 'Features the JavaScript SDK Loader enables' },
      ),
      useCase: t.Optional(
        t.String({
          description:
            'What the key is used for, such as user or profiling. Only included for superusers',
        }),
      ),
    },
    { description: 'This represents a Sentry Project Client Key.' },
  ),
  deleteProjectKeyParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    key_id: t.String(),
  }),
  listProjectMembersParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  listProjectMembersResponse200: t.Array(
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
      id: t.String({ description: 'Organization member ID' }),
      email: t.String({
        description:
          "Email address of the member's user, or the invited email address if they have no account yet",
      }),
      name: t.String({
        description:
          "Display name of the member's user, or their email address if they have no account yet",
      }),
      user: t.Union([
        t.Object(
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
          {
            description:
              "The member's user. Null for invited members without an account, or if the user can't be found",
          },
        ),
        t.Null(),
      ]),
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
    }),
  ),
  getProjectMonitorParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    monitor_id_or_slug: t.String(),
  }),
  getProjectMonitorResponse200: t.Object({
    id: t.String({ description: 'ID of the monitor' }),
    name: t.String({ description: 'Name of the monitor' }),
    slug: t.String({ description: 'Slug that identifies the monitor in the organization' }),
    status: t.UnionEnum(['active', 'disabled', 'pending_deletion', 'deletion_in_progress'], {
      description: "Status of the monitor. Disabled monitors don't accept check-ins",
      default: undefined,
    }),
    isMuted: t.Boolean({
      description: "Whether incidents are muted in all of the monitor's environments",
    }),
    isUpserting: t.Boolean({
      description: 'Whether the most recent check-in was an upsert check-in',
    }),
    config: t.Object(
      {
        schedule_type: t.UnionEnum(['crontab', 'interval'], {
          description: 'Type of schedule: crontab or interval',
          default: undefined,
        }),
        schedule: t.Union(
          [
            t.String(),
            t.Array(
              t.Union([
                t.Integer({ maximum: 9007199254740991 }),
                t.UnionEnum(['year', 'month', 'week', 'day', 'hour', 'minute'], {
                  default: undefined,
                }),
              ]),
            ),
          ],
          {
            description:
              'Schedule of the monitor: a crontab string, or a [value, unit] pair for intervals, such as [1, "day"]',
          },
        ),
        checkin_margin: t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description:
              'How long in minutes after the expected check-in time to wait before the check-in counts as missed',
          }),
          t.Null(),
        ]),
        max_runtime: t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description:
              'How long in minutes a check-in can stay in progress before it counts as failed',
          }),
          t.Null(),
        ]),
        timezone: t.Union([
          t.String({ description: 'Timezone the schedule is evaluated in, as a tz database name' }),
          t.Null(),
        ]),
        failure_issue_threshold: t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description:
              'Number of consecutive missed or failed check-ins before an issue is created',
          }),
          t.Null(),
        ]),
        recovery_threshold: t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'Number of consecutive successful check-ins before the issue is resolved',
          }),
          t.Null(),
        ]),
        alert_rule_id: t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'ID of the alert rule linked to the monitor',
          }),
          t.Null(),
        ]),
      },
      { description: 'Configuration of the monitor' },
    ),
    dateCreated: t.Date({ description: 'When the monitor was created (ISO 8601)' }),
    project: t.Object(
      {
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
          description: 'Whether the project has sent trace metrics. Always true outside sentry.io',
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
      },
      { description: 'Project the monitor belongs to' },
    ),
    environments: t.Array(
      t.Object({
        name: t.String({ description: 'Name of the environment' }),
        status: t.UnionEnum(
          ['active', 'disabled', 'pending_deletion', 'deletion_in_progress', 'ok', 'error'],
          { description: 'Status of the monitor in the environment', default: undefined },
        ),
        isMuted: t.Boolean({
          description: 'Whether incidents are muted for the monitor in the environment',
        }),
        dateCreated: t.Date({ description: 'When the monitor was created (ISO 8601)' }),
        lastCheckIn: t.Union([
          t.Date({
            description:
              'When the most recent check-in was received, not counting missed check-ins (ISO 8601)',
          }),
          t.Null(),
        ]),
        nextCheckIn: t.Union([
          t.Date({ description: 'When the next check-in is expected (ISO 8601)' }),
          t.Null(),
        ]),
        nextCheckInLatest: t.Union([
          t.Date({
            description:
              'Latest time the next check-in can arrive before it counts as missed (ISO 8601)',
          }),
          t.Null(),
        ]),
        activeIncident: t.Union([
          t.Object(
            {
              startingTimestamp: t.Union([
                t.Date({ description: 'When the incident started (ISO 8601)' }),
                t.Null(),
              ]),
              resolvingTimestamp: t.Union([
                t.Date({ description: 'When the incident was resolved (ISO 8601)' }),
                t.Null(),
              ]),
              brokenNotice: t.Union([
                t.Object(
                  {
                    userNotifiedTimestamp: t.Union([
                      t.Date({
                        description:
                          'When users were notified that the monitor environment looks broken (ISO 8601)',
                      }),
                      t.Null(),
                    ]),
                    environmentMutedTimestamp: t.Union([
                      t.Date({
                        description: 'When the broken monitor environment was muted (ISO 8601)',
                      }),
                      t.Null(),
                    ]),
                  },
                  {
                    description:
                      "Details of the broken monitor notice for the incident. Null when there's none",
                  },
                ),
                t.Null(),
              ]),
            },
            {
              description:
                "Unresolved incident for the monitor in the environment. Null when there's none",
            },
          ),
          t.Null(),
        ]),
      }),
      { description: 'Environments the monitor has received check-ins for' },
    ),
    owner: t.Union([
      t.Object(
        {
          type: t.UnionEnum(['user', 'team'], {
            description: 'Whether the actor is a user or a team',
            default: undefined,
          }),
          id: t.String({ description: 'ID of the user or team' }),
          name: t.String({ description: 'Display name of the user, or slug of the team' }),
          email: t.Optional(
            t.String({ description: 'Email address of the user. Only set for users' }),
          ),
        },
        { description: "Team or user that owns the monitor. Null when there's no owner" },
      ),
      t.Null(),
    ]),
  }),
  updateProjectMonitorParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    monitor_id_or_slug: t.String(),
  }),
  updateProjectMonitorBody: t.Object(
    {
      project: t.String({ description: 'The project ID or slug to associate the monitor to.' }),
      name: t.String({
        maxLength: 128,
        description:
          'Name of the monitor. Used for notifications. If not set the slug will be derived from your monitor name.',
      }),
      config: t.Object({
        schedule_type: t.Optional(
          t.UnionEnum(['crontab', 'interval'], {
            description: 'Currently supports "crontab" or "interval"\n\n* `crontab`\n* `interval`',
            default: undefined,
          }),
        ),
        schedule: t.Unknown(),
        checkin_margin: t.Optional(
          t.Union([
            t.Integer({
              minimum: 1,
              maximum: 40320,
              description:
                'How long (in minutes) after the expected checkin time will we wait until we consider the checkin to have been missed.',
            }),
            t.Null(),
          ]),
        ),
        max_runtime: t.Optional(
          t.Union([
            t.Integer({
              minimum: 1,
              maximum: 10080,
              description:
                'How long (in minutes) is the checkin allowed to run for in CheckInStatus.IN_PROGRESS before it is considered failed. Maximum 10080 (7 days).',
            }),
            t.Null(),
          ]),
        ),
        timezone: t.Optional(
          t.UnionEnum(
            [
              'Africa/Abidjan',
              'Africa/Accra',
              'Africa/Addis_Ababa',
              'Africa/Algiers',
              'Africa/Asmara',
              'Africa/Asmera',
              'Africa/Bamako',
              'Africa/Bangui',
              'Africa/Banjul',
              'Africa/Bissau',
              'Africa/Blantyre',
              'Africa/Brazzaville',
              'Africa/Bujumbura',
              'Africa/Cairo',
              'Africa/Casablanca',
              'Africa/Ceuta',
              'Africa/Conakry',
              'Africa/Dakar',
              'Africa/Dar_es_Salaam',
              'Africa/Djibouti',
              'Africa/Douala',
              'Africa/El_Aaiun',
              'Africa/Freetown',
              'Africa/Gaborone',
              'Africa/Harare',
              'Africa/Johannesburg',
              'Africa/Juba',
              'Africa/Kampala',
              'Africa/Khartoum',
              'Africa/Kigali',
              'Africa/Kinshasa',
              'Africa/Lagos',
              'Africa/Libreville',
              'Africa/Lome',
              'Africa/Luanda',
              'Africa/Lubumbashi',
              'Africa/Lusaka',
              'Africa/Malabo',
              'Africa/Maputo',
              'Africa/Maseru',
              'Africa/Mbabane',
              'Africa/Mogadishu',
              'Africa/Monrovia',
              'Africa/Nairobi',
              'Africa/Ndjamena',
              'Africa/Niamey',
              'Africa/Nouakchott',
              'Africa/Ouagadougou',
              'Africa/Porto-Novo',
              'Africa/Sao_Tome',
              'Africa/Timbuktu',
              'Africa/Tripoli',
              'Africa/Tunis',
              'Africa/Windhoek',
              'America/Adak',
              'America/Anchorage',
              'America/Anguilla',
              'America/Antigua',
              'America/Araguaina',
              'America/Argentina/Buenos_Aires',
              'America/Argentina/Catamarca',
              'America/Argentina/ComodRivadavia',
              'America/Argentina/Cordoba',
              'America/Argentina/Jujuy',
              'America/Argentina/La_Rioja',
              'America/Argentina/Mendoza',
              'America/Argentina/Rio_Gallegos',
              'America/Argentina/Salta',
              'America/Argentina/San_Juan',
              'America/Argentina/San_Luis',
              'America/Argentina/Tucuman',
              'America/Argentina/Ushuaia',
              'America/Aruba',
              'America/Asuncion',
              'America/Atikokan',
              'America/Atka',
              'America/Bahia',
              'America/Bahia_Banderas',
              'America/Barbados',
              'America/Belem',
              'America/Belize',
              'America/Blanc-Sablon',
              'America/Boa_Vista',
              'America/Bogota',
              'America/Boise',
              'America/Buenos_Aires',
              'America/Cambridge_Bay',
              'America/Campo_Grande',
              'America/Cancun',
              'America/Caracas',
              'America/Catamarca',
              'America/Cayenne',
              'America/Cayman',
              'America/Chicago',
              'America/Chihuahua',
              'America/Ciudad_Juarez',
              'America/Coral_Harbour',
              'America/Cordoba',
              'America/Costa_Rica',
              'America/Coyhaique',
              'America/Creston',
              'America/Cuiaba',
              'America/Curacao',
              'America/Danmarkshavn',
              'America/Dawson',
              'America/Dawson_Creek',
              'America/Denver',
              'America/Detroit',
              'America/Dominica',
              'America/Edmonton',
              'America/Eirunepe',
              'America/El_Salvador',
              'America/Ensenada',
              'America/Fort_Nelson',
              'America/Fort_Wayne',
              'America/Fortaleza',
              'America/Glace_Bay',
              'America/Godthab',
              'America/Goose_Bay',
              'America/Grand_Turk',
              'America/Grenada',
              'America/Guadeloupe',
              'America/Guatemala',
              'America/Guayaquil',
              'America/Guyana',
              'America/Halifax',
              'America/Havana',
              'America/Hermosillo',
              'America/Indiana/Indianapolis',
              'America/Indiana/Knox',
              'America/Indiana/Marengo',
              'America/Indiana/Petersburg',
              'America/Indiana/Tell_City',
              'America/Indiana/Vevay',
              'America/Indiana/Vincennes',
              'America/Indiana/Winamac',
              'America/Indianapolis',
              'America/Inuvik',
              'America/Iqaluit',
              'America/Jamaica',
              'America/Jujuy',
              'America/Juneau',
              'America/Kentucky/Louisville',
              'America/Kentucky/Monticello',
              'America/Knox_IN',
              'America/Kralendijk',
              'America/La_Paz',
              'America/Lima',
              'America/Los_Angeles',
              'America/Louisville',
              'America/Lower_Princes',
              'America/Maceio',
              'America/Managua',
              'America/Manaus',
              'America/Marigot',
              'America/Martinique',
              'America/Matamoros',
              'America/Mazatlan',
              'America/Mendoza',
              'America/Menominee',
              'America/Merida',
              'America/Metlakatla',
              'America/Mexico_City',
              'America/Miquelon',
              'America/Moncton',
              'America/Monterrey',
              'America/Montevideo',
              'America/Montreal',
              'America/Montserrat',
              'America/Nassau',
              'America/New_York',
              'America/Nipigon',
              'America/Nome',
              'America/Noronha',
              'America/North_Dakota/Beulah',
              'America/North_Dakota/Center',
              'America/North_Dakota/New_Salem',
              'America/Nuuk',
              'America/Ojinaga',
              'America/Panama',
              'America/Pangnirtung',
              'America/Paramaribo',
              'America/Phoenix',
              'America/Port-au-Prince',
              'America/Port_of_Spain',
              'America/Porto_Acre',
              'America/Porto_Velho',
              'America/Puerto_Rico',
              'America/Punta_Arenas',
              'America/Rainy_River',
              'America/Rankin_Inlet',
              'America/Recife',
              'America/Regina',
              'America/Resolute',
              'America/Rio_Branco',
              'America/Rosario',
              'America/Santa_Isabel',
              'America/Santarem',
              'America/Santiago',
              'America/Santo_Domingo',
              'America/Sao_Paulo',
              'America/Scoresbysund',
              'America/Shiprock',
              'America/Sitka',
              'America/St_Barthelemy',
              'America/St_Johns',
              'America/St_Kitts',
              'America/St_Lucia',
              'America/St_Thomas',
              'America/St_Vincent',
              'America/Swift_Current',
              'America/Tegucigalpa',
              'America/Thule',
              'America/Thunder_Bay',
              'America/Tijuana',
              'America/Toronto',
              'America/Tortola',
              'America/Vancouver',
              'America/Virgin',
              'America/Whitehorse',
              'America/Winnipeg',
              'America/Yakutat',
              'America/Yellowknife',
              'Antarctica/Casey',
              'Antarctica/Davis',
              'Antarctica/DumontDUrville',
              'Antarctica/Macquarie',
              'Antarctica/Mawson',
              'Antarctica/McMurdo',
              'Antarctica/Palmer',
              'Antarctica/Rothera',
              'Antarctica/South_Pole',
              'Antarctica/Syowa',
              'Antarctica/Troll',
              'Antarctica/Vostok',
              'Arctic/Longyearbyen',
              'Asia/Aden',
              'Asia/Almaty',
              'Asia/Amman',
              'Asia/Anadyr',
              'Asia/Aqtau',
              'Asia/Aqtobe',
              'Asia/Ashgabat',
              'Asia/Ashkhabad',
              'Asia/Atyrau',
              'Asia/Baghdad',
              'Asia/Bahrain',
              'Asia/Baku',
              'Asia/Bangkok',
              'Asia/Barnaul',
              'Asia/Beirut',
              'Asia/Bishkek',
              'Asia/Brunei',
              'Asia/Calcutta',
              'Asia/Chita',
              'Asia/Choibalsan',
              'Asia/Chongqing',
              'Asia/Chungking',
              'Asia/Colombo',
              'Asia/Dacca',
              'Asia/Damascus',
              'Asia/Dhaka',
              'Asia/Dili',
              'Asia/Dubai',
              'Asia/Dushanbe',
              'Asia/Famagusta',
              'Asia/Gaza',
              'Asia/Harbin',
              'Asia/Hebron',
              'Asia/Ho_Chi_Minh',
              'Asia/Hong_Kong',
              'Asia/Hovd',
              'Asia/Irkutsk',
              'Asia/Istanbul',
              'Asia/Jakarta',
              'Asia/Jayapura',
              'Asia/Jerusalem',
              'Asia/Kabul',
              'Asia/Kamchatka',
              'Asia/Karachi',
              'Asia/Kashgar',
              'Asia/Kathmandu',
              'Asia/Katmandu',
              'Asia/Khandyga',
              'Asia/Kolkata',
              'Asia/Krasnoyarsk',
              'Asia/Kuala_Lumpur',
              'Asia/Kuching',
              'Asia/Kuwait',
              'Asia/Macao',
              'Asia/Macau',
              'Asia/Magadan',
              'Asia/Makassar',
              'Asia/Manila',
              'Asia/Muscat',
              'Asia/Nicosia',
              'Asia/Novokuznetsk',
              'Asia/Novosibirsk',
              'Asia/Omsk',
              'Asia/Oral',
              'Asia/Phnom_Penh',
              'Asia/Pontianak',
              'Asia/Pyongyang',
              'Asia/Qatar',
              'Asia/Qostanay',
              'Asia/Qyzylorda',
              'Asia/Rangoon',
              'Asia/Riyadh',
              'Asia/Saigon',
              'Asia/Sakhalin',
              'Asia/Samarkand',
              'Asia/Seoul',
              'Asia/Shanghai',
              'Asia/Singapore',
              'Asia/Srednekolymsk',
              'Asia/Taipei',
              'Asia/Tashkent',
              'Asia/Tbilisi',
              'Asia/Tehran',
              'Asia/Tel_Aviv',
              'Asia/Thimbu',
              'Asia/Thimphu',
              'Asia/Tokyo',
              'Asia/Tomsk',
              'Asia/Ujung_Pandang',
              'Asia/Ulaanbaatar',
              'Asia/Ulan_Bator',
              'Asia/Urumqi',
              'Asia/Ust-Nera',
              'Asia/Vientiane',
              'Asia/Vladivostok',
              'Asia/Yakutsk',
              'Asia/Yangon',
              'Asia/Yekaterinburg',
              'Asia/Yerevan',
              'Atlantic/Azores',
              'Atlantic/Bermuda',
              'Atlantic/Canary',
              'Atlantic/Cape_Verde',
              'Atlantic/Faeroe',
              'Atlantic/Faroe',
              'Atlantic/Jan_Mayen',
              'Atlantic/Madeira',
              'Atlantic/Reykjavik',
              'Atlantic/South_Georgia',
              'Atlantic/St_Helena',
              'Atlantic/Stanley',
              'Australia/ACT',
              'Australia/Adelaide',
              'Australia/Brisbane',
              'Australia/Broken_Hill',
              'Australia/Canberra',
              'Australia/Currie',
              'Australia/Darwin',
              'Australia/Eucla',
              'Australia/Hobart',
              'Australia/LHI',
              'Australia/Lindeman',
              'Australia/Lord_Howe',
              'Australia/Melbourne',
              'Australia/NSW',
              'Australia/North',
              'Australia/Perth',
              'Australia/Queensland',
              'Australia/South',
              'Australia/Sydney',
              'Australia/Tasmania',
              'Australia/Victoria',
              'Australia/West',
              'Australia/Yancowinna',
              'Brazil/Acre',
              'Brazil/DeNoronha',
              'Brazil/East',
              'Brazil/West',
              'CET',
              'CST6CDT',
              'Canada/Atlantic',
              'Canada/Central',
              'Canada/Eastern',
              'Canada/Mountain',
              'Canada/Newfoundland',
              'Canada/Pacific',
              'Canada/Saskatchewan',
              'Canada/Yukon',
              'Chile/Continental',
              'Chile/EasterIsland',
              'Cuba',
              'EET',
              'EST',
              'EST5EDT',
              'Egypt',
              'Eire',
              'Etc/GMT',
              'Etc/GMT+0',
              'Etc/GMT+1',
              'Etc/GMT+10',
              'Etc/GMT+11',
              'Etc/GMT+12',
              'Etc/GMT+2',
              'Etc/GMT+3',
              'Etc/GMT+4',
              'Etc/GMT+5',
              'Etc/GMT+6',
              'Etc/GMT+7',
              'Etc/GMT+8',
              'Etc/GMT+9',
              'Etc/GMT-0',
              'Etc/GMT-1',
              'Etc/GMT-10',
              'Etc/GMT-11',
              'Etc/GMT-12',
              'Etc/GMT-13',
              'Etc/GMT-14',
              'Etc/GMT-2',
              'Etc/GMT-3',
              'Etc/GMT-4',
              'Etc/GMT-5',
              'Etc/GMT-6',
              'Etc/GMT-7',
              'Etc/GMT-8',
              'Etc/GMT-9',
              'Etc/GMT0',
              'Etc/Greenwich',
              'Etc/UCT',
              'Etc/UTC',
              'Etc/Universal',
              'Etc/Zulu',
              'Europe/Amsterdam',
              'Europe/Andorra',
              'Europe/Astrakhan',
              'Europe/Athens',
              'Europe/Belfast',
              'Europe/Belgrade',
              'Europe/Berlin',
              'Europe/Bratislava',
              'Europe/Brussels',
              'Europe/Bucharest',
              'Europe/Budapest',
              'Europe/Busingen',
              'Europe/Chisinau',
              'Europe/Copenhagen',
              'Europe/Dublin',
              'Europe/Gibraltar',
              'Europe/Guernsey',
              'Europe/Helsinki',
              'Europe/Isle_of_Man',
              'Europe/Istanbul',
              'Europe/Jersey',
              'Europe/Kaliningrad',
              'Europe/Kiev',
              'Europe/Kirov',
              'Europe/Kyiv',
              'Europe/Lisbon',
              'Europe/Ljubljana',
              'Europe/London',
              'Europe/Luxembourg',
              'Europe/Madrid',
              'Europe/Malta',
              'Europe/Mariehamn',
              'Europe/Minsk',
              'Europe/Monaco',
              'Europe/Moscow',
              'Europe/Nicosia',
              'Europe/Oslo',
              'Europe/Paris',
              'Europe/Podgorica',
              'Europe/Prague',
              'Europe/Riga',
              'Europe/Rome',
              'Europe/Samara',
              'Europe/San_Marino',
              'Europe/Sarajevo',
              'Europe/Saratov',
              'Europe/Simferopol',
              'Europe/Skopje',
              'Europe/Sofia',
              'Europe/Stockholm',
              'Europe/Tallinn',
              'Europe/Tirane',
              'Europe/Tiraspol',
              'Europe/Ulyanovsk',
              'Europe/Uzhgorod',
              'Europe/Vaduz',
              'Europe/Vatican',
              'Europe/Vienna',
              'Europe/Vilnius',
              'Europe/Volgograd',
              'Europe/Warsaw',
              'Europe/Zagreb',
              'Europe/Zaporozhye',
              'Europe/Zurich',
              'GB',
              'GB-Eire',
              'GMT',
              'GMT+0',
              'GMT-0',
              'GMT0',
              'Greenwich',
              'HST',
              'Hongkong',
              'Iceland',
              'Indian/Antananarivo',
              'Indian/Chagos',
              'Indian/Christmas',
              'Indian/Cocos',
              'Indian/Comoro',
              'Indian/Kerguelen',
              'Indian/Mahe',
              'Indian/Maldives',
              'Indian/Mauritius',
              'Indian/Mayotte',
              'Indian/Reunion',
              'Iran',
              'Israel',
              'Jamaica',
              'Japan',
              'Kwajalein',
              'Libya',
              'MET',
              'MST',
              'MST7MDT',
              'Mexico/BajaNorte',
              'Mexico/BajaSur',
              'Mexico/General',
              'NZ',
              'NZ-CHAT',
              'Navajo',
              'PRC',
              'PST8PDT',
              'Pacific/Apia',
              'Pacific/Auckland',
              'Pacific/Bougainville',
              'Pacific/Chatham',
              'Pacific/Chuuk',
              'Pacific/Easter',
              'Pacific/Efate',
              'Pacific/Enderbury',
              'Pacific/Fakaofo',
              'Pacific/Fiji',
              'Pacific/Funafuti',
              'Pacific/Galapagos',
              'Pacific/Gambier',
              'Pacific/Guadalcanal',
              'Pacific/Guam',
              'Pacific/Honolulu',
              'Pacific/Johnston',
              'Pacific/Kanton',
              'Pacific/Kiritimati',
              'Pacific/Kosrae',
              'Pacific/Kwajalein',
              'Pacific/Majuro',
              'Pacific/Marquesas',
              'Pacific/Midway',
              'Pacific/Nauru',
              'Pacific/Niue',
              'Pacific/Norfolk',
              'Pacific/Noumea',
              'Pacific/Pago_Pago',
              'Pacific/Palau',
              'Pacific/Pitcairn',
              'Pacific/Pohnpei',
              'Pacific/Ponape',
              'Pacific/Port_Moresby',
              'Pacific/Rarotonga',
              'Pacific/Saipan',
              'Pacific/Samoa',
              'Pacific/Tahiti',
              'Pacific/Tarawa',
              'Pacific/Tongatapu',
              'Pacific/Truk',
              'Pacific/Wake',
              'Pacific/Wallis',
              'Pacific/Yap',
              'Poland',
              'Portugal',
              'ROC',
              'ROK',
              'Singapore',
              'Turkey',
              'UCT',
              'US/Alaska',
              'US/Aleutian',
              'US/Arizona',
              'US/Central',
              'US/East-Indiana',
              'US/Eastern',
              'US/Hawaii',
              'US/Indiana-Starke',
              'US/Michigan',
              'US/Mountain',
              'US/Pacific',
              'US/Samoa',
              'UTC',
              'Universal',
              'W-SU',
              'WET',
              'Zulu',
              'localtime',
              '',
            ],
            {
              description:
                'tz database style timezone string\n\n* `Africa/Abidjan`\n* `Africa/Accra`\n* `Africa/Addis_Ababa`\n* `Africa/Algiers`\n* `Africa/Asmara`\n* `Africa/Asmera`\n* `Africa/Bamako`\n* `Africa/Bangui`\n* `Africa/Banjul`\n* `Africa/Bissau`\n* `Africa/Blantyre`\n* `Africa/Brazzaville`\n* `Africa/Bujumbura`\n* `Africa/Cairo`\n* `Africa/Casablanca`\n* `Africa/Ceuta`\n* `Africa/Conakry`\n* `Africa/Dakar`\n* `Africa/Dar_es_Salaam`\n* `Africa/Djibouti`\n* `Africa/Douala`\n* `Africa/El_Aaiun`\n* `Africa/Freetown`\n* `Africa/Gaborone`\n* `Africa/Harare`\n* `Africa/Johannesburg`\n* `Africa/Juba`\n* `Africa/Kampala`\n* `Africa/Khartoum`\n* `Africa/Kigali`\n* `Africa/Kinshasa`\n* `Africa/Lagos`\n* `Africa/Libreville`\n* `Africa/Lome`\n* `Africa/Luanda`\n* `Africa/Lubumbashi`\n* `Africa/Lusaka`\n* `Africa/Malabo`\n* `Africa/Maputo`\n* `Africa/Maseru`\n* `Africa/Mbabane`\n* `Africa/Mogadishu`\n* `Africa/Monrovia`\n* `Africa/Nairobi`\n* `Africa/Ndjamena`\n* `Africa/Niamey`\n* `Africa/Nouakchott`\n* `Africa/Ouagadougou`\n* `Africa/Porto-Novo`\n* `Africa/Sao_Tome`\n* `Africa/Timbuktu`\n* `Africa/Tripoli`\n* `Africa/Tunis`\n* `Africa/Windhoek`\n* `America/Adak`\n* `America/Anchorage`\n* `America/Anguilla`\n* `America/Antigua`\n* `America/Araguaina`\n* `America/Argentina/Buenos_Aires`\n* `America/Argentina/Catamarca`\n* `America/Argentina/ComodRivadavia`\n* `America/Argentina/Cordoba`\n* `America/Argentina/Jujuy`\n* `America/Argentina/La_Rioja`\n* `America/Argentina/Mendoza`\n* `America/Argentina/Rio_Gallegos`\n* `America/Argentina/Salta`\n* `America/Argentina/San_Juan`\n* `America/Argentina/San_Luis`\n* `America/Argentina/Tucuman`\n* `America/Argentina/Ushuaia`\n* `America/Aruba`\n* `America/Asuncion`\n* `America/Atikokan`\n* `America/Atka`\n* `America/Bahia`\n* `America/Bahia_Banderas`\n* `America/Barbados`\n* `America/Belem`\n* `America/Belize`\n* `America/Blanc-Sablon`\n* `America/Boa_Vista`\n* `America/Bogota`\n* `America/Boise`\n* `America/Buenos_Aires`\n* `America/Cambridge_Bay`\n* `America/Campo_Grande`\n* `America/Cancun`\n* `America/Caracas`\n* `America/Catamarca`\n* `America/Cayenne`\n* `America/Cayman`\n* `America/Chicago`\n* `America/Chihuahua`\n* `America/Ciudad_Juarez`\n* `America/Coral_Harbour`\n* `America/Cordoba`\n* `America/Costa_Rica`\n* `America/Coyhaique`\n* `America/Creston`\n* `America/Cuiaba`\n* `America/Curacao`\n* `America/Danmarkshavn`\n* `America/Dawson`\n* `America/Dawson_Creek`\n* `America/Denver`\n* `America/Detroit`\n* `America/Dominica`\n* `America/Edmonton`\n* `America/Eirunepe`\n* `America/El_Salvador`\n* `America/Ensenada`\n* `America/Fort_Nelson`\n* `America/Fort_Wayne`\n* `America/Fortaleza`\n* `America/Glace_Bay`\n* `America/Godthab`\n* `America/Goose_Bay`\n* `America/Grand_Turk`\n* `America/Grenada`\n* `America/Guadeloupe`\n* `America/Guatemala`\n* `America/Guayaquil`\n* `America/Guyana`\n* `America/Halifax`\n* `America/Havana`\n* `America/Hermosillo`\n* `America/Indiana/Indianapolis`\n* `America/Indiana/Knox`\n* `America/Indiana/Marengo`\n* `America/Indiana/Petersburg`\n* `America/Indiana/Tell_City`\n* `America/Indiana/Vevay`\n* `America/Indiana/Vincennes`\n* `America/Indiana/Winamac`\n* `America/Indianapolis`\n* `America/Inuvik`\n* `America/Iqaluit`\n* `America/Jamaica`\n* `America/Jujuy`\n* `America/Juneau`\n* `America/Kentucky/Louisville`\n* `America/Kentucky/Monticello`\n* `America/Knox_IN`\n* `America/Kralendijk`\n* `America/La_Paz`\n* `America/Lima`\n* `America/Los_Angeles`\n* `America/Louisville`\n* `America/Lower_Princes`\n* `America/Maceio`\n* `America/Managua`\n* `America/Manaus`\n* `America/Marigot`\n* `America/Martinique`\n* `America/Matamoros`\n* `America/Mazatlan`\n* `America/Mendoza`\n* `America/Menominee`\n* `America/Merida`\n* `America/Metlakatla`\n* `America/Mexico_City`\n* `America/Miquelon`\n* `America/Moncton`\n* `America/Monterrey`\n* `America/Montevideo`\n* `America/Montreal`\n* `America/Montserrat`\n* `America/Nassau`\n* `America/New_York`\n* `America/Nipigon`\n* `America/Nome`\n* `America/Noronha`\n* `America/North_Dakota/Beulah`\n* `America/North_Dakota/Center`\n* `America/North_Dakota/New_Salem`\n* `America/Nuuk`\n* `America/Ojinaga`\n* `America/Panama`\n* `America/Pangnirtung`\n* `America/Paramaribo`\n* `America/Phoenix`\n* `America/Port-au-Prince`\n* `America/Port_of_Spain`\n* `America/Porto_Acre`\n* `America/Porto_Velho`\n* `America/Puerto_Rico`\n* `America/Punta_Arenas`\n* `America/Rainy_River`\n* `America/Rankin_Inlet`\n* `America/Recife`\n* `America/Regina`\n* `America/Resolute`\n* `America/Rio_Branco`\n* `America/Rosario`\n* `America/Santa_Isabel`\n* `America/Santarem`\n* `America/Santiago`\n* `America/Santo_Domingo`\n* `America/Sao_Paulo`\n* `America/Scoresbysund`\n* `America/Shiprock`\n* `America/Sitka`\n* `America/St_Barthelemy`\n* `America/St_Johns`\n* `America/St_Kitts`\n* `America/St_Lucia`\n* `America/St_Thomas`\n* `America/St_Vincent`\n* `America/Swift_Current`\n* `America/Tegucigalpa`\n* `America/Thule`\n* `America/Thunder_Bay`\n* `America/Tijuana`\n* `America/Toronto`\n* `America/Tortola`\n* `America/Vancouver`\n* `America/Virgin`\n* `America/Whitehorse`\n* `America/Winnipeg`\n* `America/Yakutat`\n* `America/Yellowknife`\n* `Antarctica/Casey`\n* `Antarctica/Davis`\n* `Antarctica/DumontDUrville`\n* `Antarctica/Macquarie`\n* `Antarctica/Mawson`\n* `Antarctica/McMurdo`\n* `Antarctica/Palmer`\n* `Antarctica/Rothera`\n* `Antarctica/South_Pole`\n* `Antarctica/Syowa`\n* `Antarctica/Troll`\n* `Antarctica/Vostok`\n* `Arctic/Longyearbyen`\n* `Asia/Aden`\n* `Asia/Almaty`\n* `Asia/Amman`\n* `Asia/Anadyr`\n* `Asia/Aqtau`\n* `Asia/Aqtobe`\n* `Asia/Ashgabat`\n* `Asia/Ashkhabad`\n* `Asia/Atyrau`\n* `Asia/Baghdad`\n* `Asia/Bahrain`\n* `Asia/Baku`\n* `Asia/Bangkok`\n* `Asia/Barnaul`\n* `Asia/Beirut`\n* `Asia/Bishkek`\n* `Asia/Brunei`\n* `Asia/Calcutta`\n* `Asia/Chita`\n* `Asia/Choibalsan`\n* `Asia/Chongqing`\n* `Asia/Chungking`\n* `Asia/Colombo`\n* `Asia/Dacca`\n* `Asia/Damascus`\n* `Asia/Dhaka`\n* `Asia/Dili`\n* `Asia/Dubai`\n* `Asia/Dushanbe`\n* `Asia/Famagusta`\n* `Asia/Gaza`\n* `Asia/Harbin`\n* `Asia/Hebron`\n* `Asia/Ho_Chi_Minh`\n* `Asia/Hong_Kong`\n* `Asia/Hovd`\n* `Asia/Irkutsk`\n* `Asia/Istanbul`\n* `Asia/Jakarta`\n* `Asia/Jayapura`\n* `Asia/Jerusalem`\n* `Asia/Kabul`\n* `Asia/Kamchatka`\n* `Asia/Karachi`\n* `Asia/Kashgar`\n* `Asia/Kathmandu`\n* `Asia/Katmandu`\n* `Asia/Khandyga`\n* `Asia/Kolkata`\n* `Asia/Krasnoyarsk`\n* `Asia/Kuala_Lumpur`\n* `Asia/Kuching`\n* `Asia/Kuwait`\n* `Asia/Macao`\n* `Asia/Macau`\n* `Asia/Magadan`\n* `Asia/Makassar`\n* `Asia/Manila`\n* `Asia/Muscat`\n* `Asia/Nicosia`\n* `Asia/Novokuznetsk`\n* `Asia/Novosibirsk`\n* `Asia/Omsk`\n* `Asia/Oral`\n* `Asia/Phnom_Penh`\n* `Asia/Pontianak`\n* `Asia/Pyongyang`\n* `Asia/Qatar`\n* `Asia/Qostanay`\n* `Asia/Qyzylorda`\n* `Asia/Rangoon`\n* `Asia/Riyadh`\n* `Asia/Saigon`\n* `Asia/Sakhalin`\n* `Asia/Samarkand`\n* `Asia/Seoul`\n* `Asia/Shanghai`\n* `Asia/Singapore`\n* `Asia/Srednekolymsk`\n* `Asia/Taipei`\n* `Asia/Tashkent`\n* `Asia/Tbilisi`\n* `Asia/Tehran`\n* `Asia/Tel_Aviv`\n* `Asia/Thimbu`\n* `Asia/Thimphu`\n* `Asia/Tokyo`\n* `Asia/Tomsk`\n* `Asia/Ujung_Pandang`\n* `Asia/Ulaanbaatar`\n* `Asia/Ulan_Bator`\n* `Asia/Urumqi`\n* `Asia/Ust-Nera`\n* `Asia/Vientiane`\n* `Asia/Vladivostok`\n* `Asia/Yakutsk`\n* `Asia/Yangon`\n* `Asia/Yekaterinburg`\n* `Asia/Yerevan`\n* `Atlantic/Azores`\n* `Atlantic/Bermuda`\n* `Atlantic/Canary`\n* `Atlantic/Cape_Verde`\n* `Atlantic/Faeroe`\n* `Atlantic/Faroe`\n* `Atlantic/Jan_Mayen`\n* `Atlantic/Madeira`\n* `Atlantic/Reykjavik`\n* `Atlantic/South_Georgia`\n* `Atlantic/St_Helena`\n* `Atlantic/Stanley`\n* `Australia/ACT`\n* `Australia/Adelaide`\n* `Australia/Brisbane`\n* `Australia/Broken_Hill`\n* `Australia/Canberra`\n* `Australia/Currie`\n* `Australia/Darwin`\n* `Australia/Eucla`\n* `Australia/Hobart`\n* `Australia/LHI`\n* `Australia/Lindeman`\n* `Australia/Lord_Howe`\n* `Australia/Melbourne`\n* `Australia/NSW`\n* `Australia/North`\n* `Australia/Perth`\n* `Australia/Queensland`\n* `Australia/South`\n* `Australia/Sydney`\n* `Australia/Tasmania`\n* `Australia/Victoria`\n* `Australia/West`\n* `Australia/Yancowinna`\n* `Brazil/Acre`\n* `Brazil/DeNoronha`\n* `Brazil/East`\n* `Brazil/West`\n* `CET`\n* `CST6CDT`\n* `Canada/Atlantic`\n* `Canada/Central`\n* `Canada/Eastern`\n* `Canada/Mountain`\n* `Canada/Newfoundland`\n* `Canada/Pacific`\n* `Canada/Saskatchewan`\n* `Canada/Yukon`\n* `Chile/Continental`\n* `Chile/EasterIsland`\n* `Cuba`\n* `EET`\n* `EST`\n* `EST5EDT`\n* `Egypt`\n* `Eire`\n* `Etc/GMT`\n* `Etc/GMT+0`\n* `Etc/GMT+1`\n* `Etc/GMT+10`\n* `Etc/GMT+11`\n* `Etc/GMT+12`\n* `Etc/GMT+2`\n* `Etc/GMT+3`\n* `Etc/GMT+4`\n* `Etc/GMT+5`\n* `Etc/GMT+6`\n* `Etc/GMT+7`\n* `Etc/GMT+8`\n* `Etc/GMT+9`\n* `Etc/GMT-0`\n* `Etc/GMT-1`\n* `Etc/GMT-10`\n* `Etc/GMT-11`\n* `Etc/GMT-12`\n* `Etc/GMT-13`\n* `Etc/GMT-14`\n* `Etc/GMT-2`\n* `Etc/GMT-3`\n* `Etc/GMT-4`\n* `Etc/GMT-5`\n* `Etc/GMT-6`\n* `Etc/GMT-7`\n* `Etc/GMT-8`\n* `Etc/GMT-9`\n* `Etc/GMT0`\n* `Etc/Greenwich`\n* `Etc/UCT`\n* `Etc/UTC`\n* `Etc/Universal`\n* `Etc/Zulu`\n* `Europe/Amsterdam`\n* `Europe/Andorra`\n* `Europe/Astrakhan`\n* `Europe/Athens`\n* `Europe/Belfast`\n* `Europe/Belgrade`\n* `Europe/Berlin`\n* `Europe/Bratislava`\n* `Europe/Brussels`\n* `Europe/Bucharest`\n* `Europe/Budapest`\n* `Europe/Busingen`\n* `Europe/Chisinau`\n* `Europe/Copenhagen`\n* `Europe/Dublin`\n* `Europe/Gibraltar`\n* `Europe/Guernsey`\n* `Europe/Helsinki`\n* `Europe/Isle_of_Man`\n* `Europe/Istanbul`\n* `Europe/Jersey`\n* `Europe/Kaliningrad`\n* `Europe/Kiev`\n* `Europe/Kirov`\n* `Europe/Kyiv`\n* `Europe/Lisbon`\n* `Europe/Ljubljana`\n* `Europe/London`\n* `Europe/Luxembourg`\n* `Europe/Madrid`\n* `Europe/Malta`\n* `Europe/Mariehamn`\n* `Europe/Minsk`\n* `Europe/Monaco`\n* `Europe/Moscow`\n* `Europe/Nicosia`\n* `Europe/Oslo`\n* `Europe/Paris`\n* `Europe/Podgorica`\n* `Europe/Prague`\n* `Europe/Riga`\n* `Europe/Rome`\n* `Europe/Samara`\n* `Europe/San_Marino`\n* `Europe/Sarajevo`\n* `Europe/Saratov`\n* `Europe/Simferopol`\n* `Europe/Skopje`\n* `Europe/Sofia`\n* `Europe/Stockholm`\n* `Europe/Tallinn`\n* `Europe/Tirane`\n* `Europe/Tiraspol`\n* `Europe/Ulyanovsk`\n* `Europe/Uzhgorod`\n* `Europe/Vaduz`\n* `Europe/Vatican`\n* `Europe/Vienna`\n* `Europe/Vilnius`\n* `Europe/Volgograd`\n* `Europe/Warsaw`\n* `Europe/Zagreb`\n* `Europe/Zaporozhye`\n* `Europe/Zurich`\n* `GB`\n* `GB-Eire`\n* `GMT`\n* `GMT+0`\n* `GMT-0`\n* `GMT0`\n* `Greenwich`\n* `HST`\n* `Hongkong`\n* `Iceland`\n* `Indian/Antananarivo`\n* `Indian/Chagos`\n* `Indian/Christmas`\n* `Indian/Cocos`\n* `Indian/Comoro`\n* `Indian/Kerguelen`\n* `Indian/Mahe`\n* `Indian/Maldives`\n* `Indian/Mauritius`\n* `Indian/Mayotte`\n* `Indian/Reunion`\n* `Iran`\n* `Israel`\n* `Jamaica`\n* `Japan`\n* `Kwajalein`\n* `Libya`\n* `MET`\n* `MST`\n* `MST7MDT`\n* `Mexico/BajaNorte`\n* `Mexico/BajaSur`\n* `Mexico/General`\n* `NZ`\n* `NZ-CHAT`\n* `Navajo`\n* `PRC`\n* `PST8PDT`\n* `Pacific/Apia`\n* `Pacific/Auckland`\n* `Pacific/Bougainville`\n* `Pacific/Chatham`\n* `Pacific/Chuuk`\n* `Pacific/Easter`\n* `Pacific/Efate`\n* `Pacific/Enderbury`\n* `Pacific/Fakaofo`\n* `Pacific/Fiji`\n* `Pacific/Funafuti`\n* `Pacific/Galapagos`\n* `Pacific/Gambier`\n* `Pacific/Guadalcanal`\n* `Pacific/Guam`\n* `Pacific/Honolulu`\n* `Pacific/Johnston`\n* `Pacific/Kanton`\n* `Pacific/Kiritimati`\n* `Pacific/Kosrae`\n* `Pacific/Kwajalein`\n* `Pacific/Majuro`\n* `Pacific/Marquesas`\n* `Pacific/Midway`\n* `Pacific/Nauru`\n* `Pacific/Niue`\n* `Pacific/Norfolk`\n* `Pacific/Noumea`\n* `Pacific/Pago_Pago`\n* `Pacific/Palau`\n* `Pacific/Pitcairn`\n* `Pacific/Pohnpei`\n* `Pacific/Ponape`\n* `Pacific/Port_Moresby`\n* `Pacific/Rarotonga`\n* `Pacific/Saipan`\n* `Pacific/Samoa`\n* `Pacific/Tahiti`\n* `Pacific/Tarawa`\n* `Pacific/Tongatapu`\n* `Pacific/Truk`\n* `Pacific/Wake`\n* `Pacific/Wallis`\n* `Pacific/Yap`\n* `Poland`\n* `Portugal`\n* `ROC`\n* `ROK`\n* `Singapore`\n* `Turkey`\n* `UCT`\n* `US/Alaska`\n* `US/Aleutian`\n* `US/Arizona`\n* `US/Central`\n* `US/East-Indiana`\n* `US/Eastern`\n* `US/Hawaii`\n* `US/Indiana-Starke`\n* `US/Michigan`\n* `US/Mountain`\n* `US/Pacific`\n* `US/Samoa`\n* `UTC`\n* `Universal`\n* `W-SU`\n* `WET`\n* `Zulu`\n* `localtime`',
              default: undefined,
            },
          ),
        ),
        failure_issue_threshold: t.Optional(
          t.Union([
            t.Integer({
              minimum: 1,
              maximum: 720,
              description:
                'How many consecutive missed or failed check-ins in a row before creating a new issue.',
            }),
            t.Null(),
          ]),
        ),
        recovery_threshold: t.Optional(
          t.Union([
            t.Integer({
              minimum: 1,
              maximum: 720,
              description: 'How many successful check-ins in a row before resolving an issue.',
            }),
            t.Null(),
          ]),
        ),
      }),
      slug: t.Optional(
        t.String({
          pattern: '^(?![0-9]+$)[a-z0-9_\\-]+$',
          maxLength: 50,
          description:
            'Uniquely identifies your monitor within your organization. Changing this slug will require updates to any instrumented check-in calls.',
        }),
      ),
      status: t.Optional(
        t.UnionEnum(['active', 'disabled'], {
          description:
            'Status of the monitor. Disabled monitors will not accept events and will not count towards the monitor quota.\n\n* `active`\n* `disabled`',
          default: 'active',
        }),
      ),
      owner: t.Optional(
        t.Union([
          t.String({
            description:
              'The ID of the team or user that owns the monitor. (eg. user:51 or team:6)',
          }),
          t.Null(),
        ]),
      ),
      is_muted: t.Optional(t.Boolean({ description: 'Disable creation of monitor incidents' })),
    },
    {
      description:
        'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
    },
  ),
  updateProjectMonitorResponse200: t.Object({
    id: t.String({ description: 'ID of the monitor' }),
    name: t.String({ description: 'Name of the monitor' }),
    slug: t.String({ description: 'Slug that identifies the monitor in the organization' }),
    status: t.UnionEnum(['active', 'disabled', 'pending_deletion', 'deletion_in_progress'], {
      description: "Status of the monitor. Disabled monitors don't accept check-ins",
      default: undefined,
    }),
    isMuted: t.Boolean({
      description: "Whether incidents are muted in all of the monitor's environments",
    }),
    isUpserting: t.Boolean({
      description: 'Whether the most recent check-in was an upsert check-in',
    }),
    config: t.Object(
      {
        schedule_type: t.UnionEnum(['crontab', 'interval'], {
          description: 'Type of schedule: crontab or interval',
          default: undefined,
        }),
        schedule: t.Union(
          [
            t.String(),
            t.Array(
              t.Union([
                t.Integer({ maximum: 9007199254740991 }),
                t.UnionEnum(['year', 'month', 'week', 'day', 'hour', 'minute'], {
                  default: undefined,
                }),
              ]),
            ),
          ],
          {
            description:
              'Schedule of the monitor: a crontab string, or a [value, unit] pair for intervals, such as [1, "day"]',
          },
        ),
        checkin_margin: t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description:
              'How long in minutes after the expected check-in time to wait before the check-in counts as missed',
          }),
          t.Null(),
        ]),
        max_runtime: t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description:
              'How long in minutes a check-in can stay in progress before it counts as failed',
          }),
          t.Null(),
        ]),
        timezone: t.Union([
          t.String({ description: 'Timezone the schedule is evaluated in, as a tz database name' }),
          t.Null(),
        ]),
        failure_issue_threshold: t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description:
              'Number of consecutive missed or failed check-ins before an issue is created',
          }),
          t.Null(),
        ]),
        recovery_threshold: t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'Number of consecutive successful check-ins before the issue is resolved',
          }),
          t.Null(),
        ]),
        alert_rule_id: t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'ID of the alert rule linked to the monitor',
          }),
          t.Null(),
        ]),
      },
      { description: 'Configuration of the monitor' },
    ),
    dateCreated: t.Date({ description: 'When the monitor was created (ISO 8601)' }),
    project: t.Object(
      {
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
          description: 'Whether the project has sent trace metrics. Always true outside sentry.io',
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
      },
      { description: 'Project the monitor belongs to' },
    ),
    environments: t.Array(
      t.Object({
        name: t.String({ description: 'Name of the environment' }),
        status: t.UnionEnum(
          ['active', 'disabled', 'pending_deletion', 'deletion_in_progress', 'ok', 'error'],
          { description: 'Status of the monitor in the environment', default: undefined },
        ),
        isMuted: t.Boolean({
          description: 'Whether incidents are muted for the monitor in the environment',
        }),
        dateCreated: t.Date({ description: 'When the monitor was created (ISO 8601)' }),
        lastCheckIn: t.Union([
          t.Date({
            description:
              'When the most recent check-in was received, not counting missed check-ins (ISO 8601)',
          }),
          t.Null(),
        ]),
        nextCheckIn: t.Union([
          t.Date({ description: 'When the next check-in is expected (ISO 8601)' }),
          t.Null(),
        ]),
        nextCheckInLatest: t.Union([
          t.Date({
            description:
              'Latest time the next check-in can arrive before it counts as missed (ISO 8601)',
          }),
          t.Null(),
        ]),
        activeIncident: t.Union([
          t.Object(
            {
              startingTimestamp: t.Union([
                t.Date({ description: 'When the incident started (ISO 8601)' }),
                t.Null(),
              ]),
              resolvingTimestamp: t.Union([
                t.Date({ description: 'When the incident was resolved (ISO 8601)' }),
                t.Null(),
              ]),
              brokenNotice: t.Union([
                t.Object(
                  {
                    userNotifiedTimestamp: t.Union([
                      t.Date({
                        description:
                          'When users were notified that the monitor environment looks broken (ISO 8601)',
                      }),
                      t.Null(),
                    ]),
                    environmentMutedTimestamp: t.Union([
                      t.Date({
                        description: 'When the broken monitor environment was muted (ISO 8601)',
                      }),
                      t.Null(),
                    ]),
                  },
                  {
                    description:
                      "Details of the broken monitor notice for the incident. Null when there's none",
                  },
                ),
                t.Null(),
              ]),
            },
            {
              description:
                "Unresolved incident for the monitor in the environment. Null when there's none",
            },
          ),
          t.Null(),
        ]),
      }),
      { description: 'Environments the monitor has received check-ins for' },
    ),
    owner: t.Union([
      t.Object(
        {
          type: t.UnionEnum(['user', 'team'], {
            description: 'Whether the actor is a user or a team',
            default: undefined,
          }),
          id: t.String({ description: 'ID of the user or team' }),
          name: t.String({ description: 'Display name of the user, or slug of the team' }),
          email: t.Optional(
            t.String({ description: 'Email address of the user. Only set for users' }),
          ),
        },
        { description: "Team or user that owns the monitor. Null when there's no owner" },
      ),
      t.Null(),
    ]),
  }),
  deleteProjectMonitorParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    monitor_id_or_slug: t.String(),
  }),
  deleteProjectMonitorQuery: t.Object({ environment: t.Optional(t.Array(t.String())) }),
  listProjectMonitorCheckinsParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    monitor_id_or_slug: t.String(),
  }),
  listProjectMonitorCheckinsResponse200: t.Array(
    t.Object({
      groups: t.Optional(
        t.Array(t.String(), {
          description:
            "Issues linked to the check-in's trace. Only included when requested with expand=groups",
        }),
      ),
      id: t.String({ description: 'ID of the check-in' }),
      environment: t.String({ description: 'Name of the environment the check-in belongs to' }),
      status: t.UnionEnum(['unknown', 'ok', 'error', 'in_progress', 'missed', 'timeout'], {
        description: 'Status of the check-in',
        default: undefined,
      }),
      duration: t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Duration of the job run in milliseconds',
        }),
        t.Null(),
      ]),
      dateCreated: t.Union([
        t.Date({ description: 'When the check-in was stored (ISO 8601)' }),
        t.Null(),
      ]),
      dateAdded: t.Date({ description: 'When the check-in was received (ISO 8601)' }),
      dateUpdated: t.Date({ description: 'When the check-in was last updated (ISO 8601)' }),
      dateInProgress: t.Union([
        t.Date({
          description:
            'When the first in_progress check-in was received (ISO 8601). Null when none was sent',
        }),
        t.Null(),
      ]),
      dateClock: t.Union([
        t.Date({
          description:
            'Clock time the check-in was processed at, relative to other check-in tasks (ISO 8601)',
        }),
        t.Null(),
      ]),
      expectedTime: t.Union([
        t.Date({ description: 'When the check-in was expected (ISO 8601)' }),
        t.Null(),
      ]),
      monitorConfig: t.Object(
        {
          schedule_type: t.UnionEnum(['crontab', 'interval'], {
            description: 'Type of schedule: crontab or interval',
            default: undefined,
          }),
          schedule: t.Union(
            [
              t.String(),
              t.Array(
                t.Union([
                  t.Integer({ maximum: 9007199254740991 }),
                  t.UnionEnum(['year', 'month', 'week', 'day', 'hour', 'minute'], {
                    default: undefined,
                  }),
                ]),
              ),
            ],
            {
              description:
                'Schedule of the monitor: a crontab string, or a [value, unit] pair for intervals, such as [1, "day"]',
            },
          ),
          checkin_margin: t.Union([
            t.Integer({
              maximum: 9007199254740991,
              description:
                'How long in minutes after the expected check-in time to wait before the check-in counts as missed',
            }),
            t.Null(),
          ]),
          max_runtime: t.Union([
            t.Integer({
              maximum: 9007199254740991,
              description:
                'How long in minutes a check-in can stay in progress before it counts as failed',
            }),
            t.Null(),
          ]),
          timezone: t.Union([
            t.String({
              description: 'Timezone the schedule is evaluated in, as a tz database name',
            }),
            t.Null(),
          ]),
          failure_issue_threshold: t.Union([
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Number of consecutive missed or failed check-ins before an issue is created',
            }),
            t.Null(),
          ]),
          recovery_threshold: t.Union([
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Number of consecutive successful check-ins before the issue is resolved',
            }),
            t.Null(),
          ]),
          alert_rule_id: t.Union([
            t.Integer({
              maximum: 9007199254740991,
              description: 'ID of the alert rule linked to the monitor',
            }),
            t.Null(),
          ]),
        },
        { description: 'Monitor configuration when the check-in was received' },
      ),
    }),
  ),
  getProjectOwnershipParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  getProjectOwnershipResponse200: t.Object({
    schema: t.Optional(
      t.Union([
        t.Object(
          {
            $version: t.Integer({
              maximum: 9007199254740991,
              description: 'Version of the ownership rules schema',
            }),
            rules: t.Array(
              t.Object({
                matcher: t.Object(
                  {
                    type: t.String({
                      description:
                        'What the rule matches on, path, module, url, codeowners or tags.<key>',
                    }),
                    pattern: t.String({ description: 'Pattern the value is matched against' }),
                  },
                  { description: 'What the rule matches' },
                ),
                owners: t.Array(
                  t.Object(
                    {
                      type: t.String({ description: 'Whether the owner is a user or a team' }),
                      name: t.String({ description: 'Email of the user, or slug of the team' }),
                      id: t.Optional(
                        t.String({
                          description:
                            'ID of the user or team. Only set when the owner was resolved',
                        }),
                      ),
                    },
                    {
                      description:
                        'Owner as it appears in the API response (after identifier->name rename).',
                    },
                  ),
                  { description: 'Owners the rule assigns' },
                ),
              }),
              { description: 'Ownership rules, in order' },
            ),
          },
          { description: 'Parsed ownership rules. Null when there are no rules' },
        ),
        t.Null(),
      ]),
    ),
    raw: t.Union([t.String({ description: 'Ownership rules as text' }), t.Null()]),
    fallthrough: t.Boolean({
      description: 'Whether issues that match no rule are assigned to all project members',
    }),
    dateCreated: t.Union([
      t.Date({ description: 'When the ownership rules were created (ISO 8601)' }),
      t.Null(),
    ]),
    lastUpdated: t.Union([
      t.Date({ description: 'When the ownership rules were last updated (ISO 8601)' }),
      t.Null(),
    ]),
    isActive: t.Boolean({ description: 'Whether the ownership rules are active' }),
    autoAssignment: t.String({
      description:
        'Auto-assignment setting: Auto Assign to Suspect Commits, Auto Assign to Issue Owner or Turn off Auto-Assignment',
    }),
    codeownersAutoSync: t.Union([
      t.Boolean({ description: 'Whether CODEOWNERS files sync automatically when they change' }),
      t.Null(),
    ]),
  }),
  updateProjectOwnershipParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  updateProjectOwnershipBody: t.Object({
    raw: t.Optional(
      t.String({
        description:
          'Raw input for ownership configuration. See the [Ownership Rules Documentation](/product/issues/ownership-rules/) to learn more.',
      }),
    ),
    fallthrough: t.Optional(
      t.Boolean({
        description:
          'A boolean determining who to assign ownership to when an ownership rule has no match. If set to `True`, all project members are made owners. Otherwise, no owners are set.',
      }),
    ),
    autoAssignment: t.Optional(
      t.String({
        description:
          'Auto-assignment settings. The available options are:\n- Auto Assign to Issue Owner\n- Auto Assign to Suspect Commits\n- Turn off Auto-Assignment',
      }),
    ),
    codeownersAutoSync: t.Optional(
      t.Boolean({
        description: 'Set to `True` to sync issue owners with CODEOWNERS updates in a release.',
        default: true,
      }),
    ),
  }),
  updateProjectOwnershipResponse200: t.Object({
    schema: t.Optional(
      t.Union([
        t.Object(
          {
            $version: t.Integer({
              maximum: 9007199254740991,
              description: 'Version of the ownership rules schema',
            }),
            rules: t.Array(
              t.Object({
                matcher: t.Object(
                  {
                    type: t.String({
                      description:
                        'What the rule matches on, path, module, url, codeowners or tags.<key>',
                    }),
                    pattern: t.String({ description: 'Pattern the value is matched against' }),
                  },
                  { description: 'What the rule matches' },
                ),
                owners: t.Array(
                  t.Object(
                    {
                      type: t.String({ description: 'Whether the owner is a user or a team' }),
                      name: t.String({ description: 'Email of the user, or slug of the team' }),
                      id: t.Optional(
                        t.String({
                          description:
                            'ID of the user or team. Only set when the owner was resolved',
                        }),
                      ),
                    },
                    {
                      description:
                        'Owner as it appears in the API response (after identifier->name rename).',
                    },
                  ),
                  { description: 'Owners the rule assigns' },
                ),
              }),
              { description: 'Ownership rules, in order' },
            ),
          },
          { description: 'Parsed ownership rules. Null when there are no rules' },
        ),
        t.Null(),
      ]),
    ),
    raw: t.Union([t.String({ description: 'Ownership rules as text' }), t.Null()]),
    fallthrough: t.Boolean({
      description: 'Whether issues that match no rule are assigned to all project members',
    }),
    dateCreated: t.Union([
      t.Date({ description: 'When the ownership rules were created (ISO 8601)' }),
      t.Null(),
    ]),
    lastUpdated: t.Union([
      t.Date({ description: 'When the ownership rules were last updated (ISO 8601)' }),
      t.Null(),
    ]),
    isActive: t.Boolean({ description: 'Whether the ownership rules are active' }),
    autoAssignment: t.String({
      description:
        'Auto-assignment setting: Auto Assign to Suspect Commits, Auto Assign to Issue Owner or Turn off Auto-Assignment',
    }),
    codeownersAutoSync: t.Union([
      t.Boolean({ description: 'Whether CODEOWNERS files sync automatically when they change' }),
      t.Null(),
    ]),
  }),
  getProjectPreprodSizeAnalysisStatusCheckRulesParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  getProjectPreprodSizeAnalysisStatusCheckRulesResponse200: t.Object({
    enabled: t.Boolean({ description: 'Whether size status checks are enabled for the project' }),
    rules: t.Array(
      t.Object({
        id: t.String({ description: 'ID of the rule' }),
        metric: t.UnionEnum(['install_size', 'download_size'], {
          description: 'Size metric the rule checks: install_size or download_size',
          default: undefined,
        }),
        measurement: t.UnionEnum(['absolute', 'absolute_diff', 'relative_diff'], {
          description:
            'How the rule measures size: absolute (size in bytes), absolute_diff (increase in bytes) or relative_diff (increase in percent)',
          default: undefined,
        }),
        value: t.String({
          description:
            'Threshold that makes the status check fail, in bytes or percent depending on measurement',
        }),
        filterQuery: t.String({
          description: 'Search query that selects the builds the rule applies to',
        }),
        filters: t.Union([
          t.Array(
            t.Object({
              key: t.UnionEnum(
                ['app_id', 'build_configuration_name', 'git_head_ref', 'platform_name'],
                {
                  description:
                    'Build field the filter checks: app_id, build_configuration_name, git_head_ref or platform_name',
                  default: undefined,
                },
              ),
              conditions: t.Array(
                t.Object({
                  operator: t.UnionEnum(
                    [
                      'contains',
                      'endsWith',
                      'equals',
                      'in',
                      'matches',
                      'notContains',
                      'notEndsWith',
                      'notEquals',
                      'notIn',
                      'notMatches',
                      'notStartsWith',
                      'startsWith',
                    ],
                    {
                      description:
                        "How the condition compares the build's value, such as equals or startsWith",
                      default: undefined,
                    },
                  ),
                  values: t.Array(t.String(), {
                    description: 'Values the condition compares against',
                  }),
                }),
                { description: 'Conditions on the field' },
              ),
            }),
            { description: "filterQuery parsed into filters. Null when the query can't be parsed" },
          ),
          t.Null(),
        ]),
        artifactType: t.UnionEnum(
          [
            'main_artifact',
            'watch_artifact',
            'android_dynamic_feature_artifact',
            'app_clip_artifact',
            'all_artifacts',
          ],
          {
            description: 'Components the rule applies to, such as main_artifact or all_artifacts',
            default: undefined,
          },
        ),
      }),
      { description: 'Rules that make the size status check fail' },
    ),
  }),
  createProjectPreprodSizeAnalysisSkippedStatusCheckParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  createProjectPreprodSizeAnalysisSkippedStatusCheckBody: t.Object({
    sha: t.String({
      pattern: '^[0-9a-f]{40}$',
      maxLength: 40,
      description: 'The full 40-character lowercase commit SHA.',
    }),
    repository: t.String({
      maxLength: 255,
      description: 'The repository name in `owner/name` format.',
    }),
    provider: t.UnionEnum(['github', 'github_enterprise'], {
      description: 'The repository integration provider.\n\n* `github`\n* `github_enterprise`',
      default: undefined,
    }),
  }),
  getProjectPreprodSnapshotStatusCheckRulesParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  getProjectPreprodSnapshotStatusCheckRulesResponse200: t.Object({
    enabled: t.Boolean({
      description: 'Whether snapshot status checks are enabled for the project',
    }),
    rules: t.Object(
      {
        failOnAdded: t.Boolean({
          description: 'Whether the snapshot status check fails when snapshots are added',
        }),
        failOnRemoved: t.Boolean({
          description: 'Whether the snapshot status check fails when snapshots are removed',
        }),
        failOnChanged: t.Boolean({
          description: 'Whether the snapshot status check fails when snapshots change',
        }),
        failOnRenamed: t.Boolean({
          description: 'Whether the snapshot status check fails when snapshots are renamed',
        }),
      },
      { description: 'Which snapshot changes make the status check fail' },
    ),
  }),
  createProjectPreprodSnapshotSkippedStatusCheckParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  createProjectPreprodSnapshotSkippedStatusCheckBody: t.Object({
    sha: t.String({
      pattern: '^[0-9a-f]{40}$',
      maxLength: 40,
      description: 'The full 40-character lowercase commit SHA.',
    }),
    repository: t.String({
      maxLength: 255,
      description: 'The repository name in `owner/name` format.',
    }),
    provider: t.UnionEnum(['github', 'github_enterprise'], {
      description: 'The repository integration provider.\n\n* `github`\n* `github_enterprise`',
      default: undefined,
    }),
  }),
  getProjectInstallableBuildLatestParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  getProjectInstallableBuildLatestQuery: t.Object({
    appId: t.String({ minLength: 1 }),
    platform: t.UnionEnum(['apple', 'android'], { default: undefined }),
    buildVersion: t.Optional(t.String({ minLength: 1 })),
    buildNumber: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()])),
    mainBinaryIdentifier: t.Optional(t.String({ minLength: 1 })),
    buildConfiguration: t.Optional(t.String({ minLength: 1 })),
    codesigningType: t.Optional(t.String({ minLength: 1 })),
    installGroups: t.Optional(t.Array(t.String())),
  }),
  getProjectInstallableBuildLatestResponse200: t.Object({
    latestArtifact: t.Union([
      t.Object(
        {
          buildId: t.String({ description: 'ID of the build' }),
          state: t.UnionEnum(['UPLOADING', 'UPLOADED', 'PROCESSED', 'FAILED'], {
            description: 'State of the build',
            default: undefined,
          }),
          appInfo: t.Object(
            {
              appId: t.Union([t.String({ description: 'App identifier of the build' }), t.Null()]),
              name: t.Union([t.String({ description: 'App name' }), t.Null()]),
              version: t.Union([t.String({ description: 'Version of the build' }), t.Null()]),
              buildNumber: t.Union([
                t.Integer({ maximum: 9007199254740991, description: 'Build number' }),
                t.Null(),
              ]),
              artifactType: t.Union([
                t.Union([t.Literal('XCARCHIVE'), t.Literal('AAB'), t.Literal('APK'), t.Null()], {
                  description: 'Type of the build file',
                }),
                t.Null(),
              ]),
              dateAdded: t.Union([
                t.Date({ description: 'When the build was uploaded (ISO 8601)' }),
                t.Null(),
              ]),
              dateBuilt: t.Union([
                t.Date({ description: 'When the build was built (ISO 8601)' }),
                t.Null(),
              ]),
            },
            { description: 'App details of the build' },
          ),
          gitInfo: t.Union([
            t.Object(
              {
                headSha: t.Union([t.String({ description: 'Commit SHA of the build' }), t.Null()]),
                baseSha: t.Union([
                  t.String({ description: 'Commit SHA of the base the build is compared against' }),
                  t.Null(),
                ]),
                provider: t.Union([
                  t.String({ description: 'Version control provider, such as github' }),
                  t.Null(),
                ]),
                headRepoName: t.Union([
                  t.String({ description: 'Repository name of the head commit' }),
                  t.Null(),
                ]),
                baseRepoName: t.Union([
                  t.String({ description: 'Repository name of the base commit' }),
                  t.Null(),
                ]),
                headRef: t.Union([
                  t.String({
                    pattern:
                      '^(?:(?!/)(?!.*/$)(?!.*\\.$)(?!.*//)(?!.*\\.\\.)(?!(?:.*/)?\\.)(?!.*\\.lock(?:/|$))(?!.*@\\{)(?!@$)[^\\x00-\\x20\\x7f~^:?*\\[\\\\]+)?$',
                    maxLength: 255,
                    description: 'Branch or ref of the head commit',
                  }),
                  t.Null(),
                ]),
                baseRef: t.Union([
                  t.String({
                    pattern:
                      '^(?:(?!/)(?!.*/$)(?!.*\\.$)(?!.*//)(?!.*\\.\\.)(?!(?:.*/)?\\.)(?!.*\\.lock(?:/|$))(?!.*@\\{)(?!@$)[^\\x00-\\x20\\x7f~^:?*\\[\\\\]+)?$',
                    maxLength: 255,
                    description: 'Branch or ref of the base commit',
                  }),
                  t.Null(),
                ]),
                prNumber: t.Union([
                  t.Integer({ maximum: 9007199254740991, description: 'Pull request number' }),
                  t.Null(),
                ]),
              },
              { description: 'Version control details of the build. Null when the build has none' },
            ),
            t.Null(),
          ]),
          platform: t.Union([
            t.String({ description: 'Platform of the build, in uppercase' }),
            t.Null(),
          ]),
          projectId: t.String({ description: 'ID of the project the build belongs to' }),
          projectSlug: t.String({ description: 'Slug of the project the build belongs to' }),
          buildConfiguration: t.Union([
            t.String({ description: 'Name of the build configuration, such as Release' }),
            t.Null(),
          ]),
          isInstallable: t.Boolean({ description: 'Whether the build can be installed' }),
          installUrl: t.Union([
            t.String({
              format: 'uri',
              description: "URL to install the build. Null when the build isn't installable",
            }),
            t.Null(),
          ]),
          installUrlExpiresAt: t.Union([
            t.Date({ description: 'When installUrl expires (ISO 8601)' }),
            t.Null(),
          ]),
          downloadCount: t.Integer({
            maximum: 9007199254740991,
            description: 'Number of times the build was downloaded',
          }),
          releaseNotes: t.Union([
            t.String({ description: 'Release notes uploaded with the build' }),
            t.Null(),
          ]),
          installGroups: t.Union([
            t.Array(t.String(), { description: 'Install groups the build belongs to' }),
            t.Null(),
          ]),
          isCodeSignatureValid: t.Union([
            t.Boolean({
              description: "Whether the build's code signature is valid. Only set for Apple builds",
            }),
            t.Null(),
          ]),
          profileName: t.Union([
            t.String({
              description: 'Name of the provisioning profile. Only set for Apple builds',
            }),
            t.Null(),
          ]),
          codesigningType: t.Union([
            t.String({
              description:
                'Code signing type, such as development or app-store. Only set for Apple builds',
            }),
            t.Null(),
          ]),
        },
        {
          description: "Latest installable build that matches the filters. Null when there's none",
        },
      ),
      t.Null(),
    ]),
    currentArtifact: t.Union([
      t.Object(
        {
          buildId: t.String({ description: 'ID of the build' }),
          state: t.UnionEnum(['UPLOADING', 'UPLOADED', 'PROCESSED', 'FAILED'], {
            description: 'State of the build',
            default: undefined,
          }),
          appInfo: t.Object(
            {
              appId: t.Union([t.String({ description: 'App identifier of the build' }), t.Null()]),
              name: t.Union([t.String({ description: 'App name' }), t.Null()]),
              version: t.Union([t.String({ description: 'Version of the build' }), t.Null()]),
              buildNumber: t.Union([
                t.Integer({ maximum: 9007199254740991, description: 'Build number' }),
                t.Null(),
              ]),
              artifactType: t.Union([
                t.Union([t.Literal('XCARCHIVE'), t.Literal('AAB'), t.Literal('APK'), t.Null()], {
                  description: 'Type of the build file',
                }),
                t.Null(),
              ]),
              dateAdded: t.Union([
                t.Date({ description: 'When the build was uploaded (ISO 8601)' }),
                t.Null(),
              ]),
              dateBuilt: t.Union([
                t.Date({ description: 'When the build was built (ISO 8601)' }),
                t.Null(),
              ]),
            },
            { description: 'App details of the build' },
          ),
          gitInfo: t.Union([
            t.Object(
              {
                headSha: t.Union([t.String({ description: 'Commit SHA of the build' }), t.Null()]),
                baseSha: t.Union([
                  t.String({ description: 'Commit SHA of the base the build is compared against' }),
                  t.Null(),
                ]),
                provider: t.Union([
                  t.String({ description: 'Version control provider, such as github' }),
                  t.Null(),
                ]),
                headRepoName: t.Union([
                  t.String({ description: 'Repository name of the head commit' }),
                  t.Null(),
                ]),
                baseRepoName: t.Union([
                  t.String({ description: 'Repository name of the base commit' }),
                  t.Null(),
                ]),
                headRef: t.Union([
                  t.String({
                    pattern:
                      '^(?:(?!/)(?!.*/$)(?!.*\\.$)(?!.*//)(?!.*\\.\\.)(?!(?:.*/)?\\.)(?!.*\\.lock(?:/|$))(?!.*@\\{)(?!@$)[^\\x00-\\x20\\x7f~^:?*\\[\\\\]+)?$',
                    maxLength: 255,
                    description: 'Branch or ref of the head commit',
                  }),
                  t.Null(),
                ]),
                baseRef: t.Union([
                  t.String({
                    pattern:
                      '^(?:(?!/)(?!.*/$)(?!.*\\.$)(?!.*//)(?!.*\\.\\.)(?!(?:.*/)?\\.)(?!.*\\.lock(?:/|$))(?!.*@\\{)(?!@$)[^\\x00-\\x20\\x7f~^:?*\\[\\\\]+)?$',
                    maxLength: 255,
                    description: 'Branch or ref of the base commit',
                  }),
                  t.Null(),
                ]),
                prNumber: t.Union([
                  t.Integer({ maximum: 9007199254740991, description: 'Pull request number' }),
                  t.Null(),
                ]),
              },
              { description: 'Version control details of the build. Null when the build has none' },
            ),
            t.Null(),
          ]),
          platform: t.Union([
            t.String({ description: 'Platform of the build, in uppercase' }),
            t.Null(),
          ]),
          projectId: t.String({ description: 'ID of the project the build belongs to' }),
          projectSlug: t.String({ description: 'Slug of the project the build belongs to' }),
          buildConfiguration: t.Union([
            t.String({ description: 'Name of the build configuration, such as Release' }),
            t.Null(),
          ]),
          isInstallable: t.Boolean({ description: 'Whether the build can be installed' }),
          installUrl: t.Union([
            t.String({
              format: 'uri',
              description: "URL to install the build. Null when the build isn't installable",
            }),
            t.Null(),
          ]),
          installUrlExpiresAt: t.Union([
            t.Date({ description: 'When installUrl expires (ISO 8601)' }),
            t.Null(),
          ]),
          downloadCount: t.Integer({
            maximum: 9007199254740991,
            description: 'Number of times the build was downloaded',
          }),
          releaseNotes: t.Union([
            t.String({ description: 'Release notes uploaded with the build' }),
            t.Null(),
          ]),
          installGroups: t.Union([
            t.Array(t.String(), { description: 'Install groups the build belongs to' }),
            t.Null(),
          ]),
          isCodeSignatureValid: t.Union([
            t.Boolean({
              description: "Whether the build's code signature is valid. Only set for Apple builds",
            }),
            t.Null(),
          ]),
          profileName: t.Union([
            t.String({
              description: 'Name of the provisioning profile. Only set for Apple builds',
            }),
            t.Null(),
          ]),
          codesigningType: t.Union([
            t.String({
              description:
                'Code signing type, such as development or app-store. Only set for Apple builds',
            }),
            t.Null(),
          ]),
        },
        {
          description:
            "Build that matches the given buildVersion. Null when buildVersion isn't given or no build matches",
        },
      ),
      t.Null(),
    ]),
  }),
  uploadProjectPreprodArtifactSnapshotParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  uploadProjectPreprodArtifactSnapshotBody: t.Object({
    app_id: t.String({
      maxLength: 255,
      description: 'ID of the app the snapshot belongs to, such as `com.example.app`.',
    }),
    images: t.Record(
      t.String(),
      t.Object({
        content_hash: t.String({
          description: 'Hash of the uploaded image file, which identifies the image.',
        }),
        display_name: t.Optional(
          t.Union([t.String({ description: 'Name to show for the image.' }), t.Null()]),
        ),
        group: t.Optional(
          t.Union([
            t.String({ description: 'Group to show the image in, such as a device name.' }),
            t.Null(),
          ]),
        ),
        width: t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Width in pixels.',
        }),
        height: t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Height in pixels.',
        }),
        diff_threshold: t.Optional(
          t.Union([
            t.Number({
              minimum: 0,
              exclusiveMaximum: 1,
              description: "Overrides the snapshot's `diff_threshold` for this image.",
            }),
            t.Null(),
          ]),
        ),
        description: t.Optional(
          t.Union([t.String({ description: 'Description of the image.' }), t.Null()]),
        ),
        tags: t.Optional(
          t.Union([
            t.Union([t.Record(t.String(), t.String()), t.Array(t.String())], {
              description: 'Tags of the image, as an object of names to values or a list of names.',
            }),
            t.Null(),
          ]),
        ),
        canvas_theme: t.Optional(
          t.Union([
            t.Union([t.Literal('light'), t.Literal('dark'), t.Null()], {
              description: 'Theme the image was rendered in. Other values count as not set.',
            }),
            t.Null(),
          ]),
        ),
      }),
      {
        maxProperties: 100000,
        description: "Metadata of the snapshot's images, keyed by image file name.",
      },
    ),
    diff_threshold: t.Optional(
      t.Number({
        minimum: 0,
        exclusiveMaximum: 1,
        description:
          'Fraction of changed pixels, from 0 up to but not including 1, above which an image counts as changed. Images can override it.',
      }),
    ),
    selective: t.Optional(
      t.Boolean({
        description:
          "Whether the snapshot holds only some of the app's images. Requires `base_sha`.",
      }),
    ),
    all_image_file_names: t.Optional(
      t.Array(t.String(), {
        maxItems: 100000,
        description:
          "File names of all the app's images, including the ones a selective snapshot leaves out. Requires `selective`, and must include every key of `images`.",
      }),
    ),
    head_sha: t.Optional(
      t.String({
        pattern: '^(|[0-9a-f]{40})$',
        description: 'SHA of the commit the build was made from.',
      }),
    ),
    base_sha: t.Optional(
      t.String({
        pattern: '^(|[0-9a-f]{40})$',
        description:
          'SHA of the commit to compare against, such as the merge base of a pull request. Requires `head_sha`.',
      }),
    ),
    provider: t.Optional(
      t.String({
        maxLength: 255,
        description: 'VCS provider of the repository, such as `github`.',
      }),
    ),
    head_repo_name: t.Optional(
      t.String({
        maxLength: 255,
        description: 'Name of the repository the build was made from, such as `owner/repo`.',
      }),
    ),
    base_repo_name: t.Optional(
      t.String({
        maxLength: 255,
        description: 'Name of the repository of the base commit, such as `owner/repo`.',
      }),
    ),
    head_ref: t.Optional(
      t.String({
        pattern:
          '^(?:(?!/)(?!.*/$)(?!.*\\.$)(?!.*//)(?!.*\\.\\.)(?!(?:.*/)?\\.)(?!.*\\.lock(?:/|$))(?!.*@\\{)(?!@$)[^\\x00-\\x20\\x7f~^:?*\\[\\\\]+)?$',
        maxLength: 255,
        description: 'Branch or ref the build was made from, such as `feature/xyz`.',
      }),
    ),
    base_ref: t.Optional(
      t.String({
        pattern:
          '^(?:(?!/)(?!.*/$)(?!.*\\.$)(?!.*//)(?!.*\\.\\.)(?!(?:.*/)?\\.)(?!.*\\.lock(?:/|$))(?!.*@\\{)(?!@$)[^\\x00-\\x20\\x7f~^:?*\\[\\\\]+)?$',
        maxLength: 255,
        description: 'Branch or ref of the base commit, such as `main`.',
      }),
    ),
    pr_number: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Number of the pull request the build belongs to.',
      }),
    ),
  }),
  uploadProjectPreprodArtifactSnapshotResponse200: t.Object({
    artifactId: t.String({ description: 'ID of the build created for the snapshot' }),
    snapshotMetricsId: t.String({ description: 'ID of the snapshot' }),
    imageCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of images in the snapshot',
    }),
    snapshotUrl: t.String({ format: 'uri', description: 'URL of the snapshot in Sentry' }),
  }),
  getProjectProfilingProfileParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    profile_id: t.String(),
  }),
  getProjectProfilingProfileResponse200: t.Record(t.String(), t.Unknown()),
  listProjectReleasesParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  listProjectReleasesQuery: t.Object({
    environment: t.Optional(t.Array(t.String())),
    query: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cursor: t.Optional(t.String({ minLength: 1 })),
  }),
  listProjectReleasesResponse200: t.Array(
    t.Object({
      ref: t.Optional(
        t.Union([
          t.String({ description: 'Version control reference, such as a commit SHA or tag' }),
          t.Null(),
        ]),
      ),
      url: t.Optional(t.Union([t.String({ description: 'Release URL' }), t.Null()])),
      dateReleased: t.Optional(
        t.Union([t.Date({ description: 'When the release went live (ISO 8601)' }), t.Null()]),
      ),
      dateCreated: t.Optional(
        t.Union([t.Date({ description: 'When the release was created (ISO 8601)' }), t.Null()]),
      ),
      dateStarted: t.Optional(
        t.Union([t.Date({ description: 'When the release started (ISO 8601)' }), t.Null()]),
      ),
      owner: t.Optional(
        t.Union([
          t.Object(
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
                        t.String({
                          description: 'URL of the avatar image, or null if none is set',
                        }),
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
            { description: 'Release owner' },
          ),
          t.Null(),
        ]),
      ),
      lastCommit: t.Optional(
        t.Union([
          t.Object(
            {
              id: t.String({ description: 'Commit SHA' }),
              message: t.Union([t.String({ description: 'Commit message' }), t.Null()]),
              dateCreated: t.Date({ description: 'When the commit was made (ISO 8601)' }),
              pullRequest: t.Union([
                t.Object(
                  {
                    id: t.String({
                      description: 'Number or key of the pull request in the provider',
                    }),
                    title: t.Union([
                      t.String({ description: 'Title of the pull request' }),
                      t.Null(),
                    ]),
                    message: t.Union([
                      t.String({ description: 'Description of the pull request' }),
                      t.Null(),
                    ]),
                    dateCreated: t.Date({
                      description: 'When Sentry recorded the pull request (ISO 8601)',
                    }),
                    mergedAt: t.Union([
                      t.Date({
                        description:
                          "When the pull request was merged (ISO 8601). Null when it isn't merged",
                      }),
                      t.Null(),
                    ]),
                    status: t.Union([
                      t.Union(
                        [
                          t.Literal('merged'),
                          t.Literal('open'),
                          t.Literal('closed'),
                          t.Literal('draft'),
                          t.Literal('unknown'),
                          t.Null(),
                        ],
                        {
                          description:
                            'State of the pull request: merged, open, closed, draft or unknown. Null when not known',
                        },
                      ),
                      t.Null(),
                    ]),
                    repository: t.Object(
                      {
                        url: t.Optional(
                          t.Union([t.String({ description: 'URL of the repository' }), t.Null()]),
                        ),
                        provider: t.Optional(
                          t.Record(t.String(), t.String(), {
                            description: 'Provider of the repository, with its id and name',
                          }),
                        ),
                        status: t.Optional(
                          t.UnionEnum(
                            ['active', 'disabled', 'pending_deletion', 'deletion_in_progress'],
                            { description: 'Status of the repository', default: undefined },
                          ),
                        ),
                        integrationId: t.Optional(
                          t.Union([
                            t.String({
                              description:
                                "ID of the repository's integration. Null for repositories added without an integration",
                            }),
                            t.Null(),
                          ]),
                        ),
                        externalSlug: t.Optional(
                          t.Union([
                            t.String({
                              description:
                                'Identifier of the repository in the provider, such as owner/name',
                            }),
                            t.Null(),
                          ]),
                        ),
                        externalId: t.Optional(
                          t.Union([
                            t.String({ description: 'ID of the repository in the provider' }),
                            t.Null(),
                          ]),
                        ),
                        settings: t.Optional(
                          t.Union([
                            t.Object(
                              {
                                enabledCodeReview: t.Boolean({
                                  description: 'Whether AI code review is on for the repository',
                                }),
                                codeReviewTriggers: t.Array(t.String(), {
                                  description:
                                    'Pull request events that start a code review: on_new_commit or on_ready_for_review',
                                }),
                              },
                              {
                                description:
                                  'Settings of the repository. Only set when expand includes settings. Null when it has none',
                              },
                            ),
                            t.Null(),
                          ]),
                        ),
                        id: t.String({ description: 'ID of the repository' }),
                        name: t.String({
                          description: 'Name of the repository, such as owner/name',
                        }),
                        dateCreated: t.Date({
                          description: 'When the repository was added to Sentry (ISO 8601)',
                        }),
                      },
                      { description: 'Repository of the pull request' },
                    ),
                    author: t.Union(
                      [
                        t.Object({
                          identities: t.Optional(
                            t.Array(
                              t.Object({
                                id: t.String({ description: 'SSO identity ID' }),
                                name: t.String({
                                  description: "User's identifier at the auth provider",
                                }),
                                organization: t.Object(
                                  {
                                    slug: t.String({ description: 'Organization slug' }),
                                    name: t.String({ description: 'Organization name' }),
                                  },
                                  { description: 'Organization the auth provider belongs to' },
                                ),
                                provider: t.Object(
                                  {
                                    id: t.String({
                                      description: 'Auth provider key, such as google or saml2',
                                    }),
                                    name: t.String({
                                      description: 'Display name of the auth provider',
                                    }),
                                  },
                                  { description: 'Auth provider of the identity' },
                                ),
                                dateVerified: t.Date({
                                  description:
                                    'When the identity was last verified by signing in through the auth provider',
                                }),
                                dateSynced: t.Date({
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
                                    t.String({
                                      description:
                                        'URL of the avatar image, or null if none is set',
                                    }),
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
                                  description:
                                    'Authenticator type, such as totp, sms, u2f or recovery',
                                }),
                                name: t.String({
                                  description: 'Display name of the authenticator type',
                                }),
                                dateCreated: t.Date({
                                  description: 'When the authenticator was added',
                                }),
                                dateUsed: t.Union([
                                  t.Date({
                                    description: 'When the authenticator was last used, or null',
                                  }),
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
                          avatarUrl: t.String({
                            description: 'Gravatar URL for the primary email address',
                          }),
                          isActive: t.Boolean({ description: 'Whether the account is active' }),
                          isSuspended: t.Boolean({
                            description:
                              "Whether the account is suspended. Suspended users can't sign in",
                          }),
                          hasPasswordAuth: t.Boolean({
                            description: 'Whether the user has a password set',
                          }),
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
                          isSuperuser: t.Boolean({
                            description: 'Whether the user is a superuser',
                          }),
                          isStaff: t.Boolean({ description: 'Whether the user has staff status' }),
                          experiments: t.Record(t.String(), t.String(), {
                            description: 'Deprecated. Always an empty object',
                          }),
                          emails: t.Array(
                            t.Object({
                              id: t.String({ description: 'Email ID' }),
                              email: t.String({ description: 'Email address' }),
                              is_verified: t.Boolean({
                                description: 'Whether the email address is verified',
                              }),
                            }),
                            {
                              description:
                                'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                            },
                          ),
                        }),
                        t.Object({
                          name: t.Union([
                            t.String({ description: 'Commit author name' }),
                            t.Null(),
                          ]),
                          email: t.String({ description: 'Commit author email' }),
                        }),
                        t.Object(
                          {},
                          {
                            maxProperties: 0,
                            description:
                              "The commit and pull request serializers emit ``{}`` for ``author`` when there's\nno mapped author, so the published schema must allow an empty object alongside a\npopulated ``Author``.",
                          },
                        ),
                      ],
                      {
                        description:
                          'Author of the pull request, or an empty object when it has none',
                      },
                    ),
                    externalUrl: t.Union([
                      t.String({
                        description:
                          "URL of the pull request in the provider, or null when the provider can't build one",
                      }),
                      t.Null(),
                    ]),
                  },
                  { description: 'Pull request the commit belongs to' },
                ),
                t.Null(),
              ]),
              suspectCommitType: t.String({
                description:
                  'How the commit was found as a suspect commit: via commit in release or via SCM integration. Empty for other commits',
              }),
              repository: t.Optional(
                t.Object(
                  {
                    url: t.Optional(
                      t.Union([t.String({ description: 'URL of the repository' }), t.Null()]),
                    ),
                    provider: t.Optional(
                      t.Record(t.String(), t.String(), {
                        description: 'Provider of the repository, with its id and name',
                      }),
                    ),
                    status: t.Optional(
                      t.UnionEnum(
                        ['active', 'disabled', 'pending_deletion', 'deletion_in_progress'],
                        { description: 'Status of the repository', default: undefined },
                      ),
                    ),
                    integrationId: t.Optional(
                      t.Union([
                        t.String({
                          description:
                            "ID of the repository's integration. Null for repositories added without an integration",
                        }),
                        t.Null(),
                      ]),
                    ),
                    externalSlug: t.Optional(
                      t.Union([
                        t.String({
                          description:
                            'Identifier of the repository in the provider, such as owner/name',
                        }),
                        t.Null(),
                      ]),
                    ),
                    externalId: t.Optional(
                      t.Union([
                        t.String({ description: 'ID of the repository in the provider' }),
                        t.Null(),
                      ]),
                    ),
                    settings: t.Optional(
                      t.Union([
                        t.Object(
                          {
                            enabledCodeReview: t.Boolean({
                              description: 'Whether AI code review is on for the repository',
                            }),
                            codeReviewTriggers: t.Array(t.String(), {
                              description:
                                'Pull request events that start a code review: on_new_commit or on_ready_for_review',
                            }),
                          },
                          {
                            description:
                              'Settings of the repository. Only set when expand includes settings. Null when it has none',
                          },
                        ),
                        t.Null(),
                      ]),
                    ),
                    id: t.String({ description: 'ID of the repository' }),
                    name: t.String({ description: 'Name of the repository, such as owner/name' }),
                    dateCreated: t.Date({
                      description: 'When the repository was added to Sentry (ISO 8601)',
                    }),
                  },
                  { description: 'Repository the commit belongs to' },
                ),
              ),
              author: t.Optional(
                t.Union(
                  [
                    t.Object({
                      identities: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.String({ description: 'SSO identity ID' }),
                            name: t.String({
                              description: "User's identifier at the auth provider",
                            }),
                            organization: t.Object(
                              {
                                slug: t.String({ description: 'Organization slug' }),
                                name: t.String({ description: 'Organization name' }),
                              },
                              { description: 'Organization the auth provider belongs to' },
                            ),
                            provider: t.Object(
                              {
                                id: t.String({
                                  description: 'Auth provider key, such as google or saml2',
                                }),
                                name: t.String({
                                  description: 'Display name of the auth provider',
                                }),
                              },
                              { description: 'Auth provider of the identity' },
                            ),
                            dateVerified: t.Date({
                              description:
                                'When the identity was last verified by signing in through the auth provider',
                            }),
                            dateSynced: t.Date({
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
                                t.String({
                                  description: 'URL of the avatar image, or null if none is set',
                                }),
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
                            name: t.String({
                              description: 'Display name of the authenticator type',
                            }),
                            dateCreated: t.Date({
                              description: 'When the authenticator was added',
                            }),
                            dateUsed: t.Union([
                              t.Date({
                                description: 'When the authenticator was last used, or null',
                              }),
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
                      avatarUrl: t.String({
                        description: 'Gravatar URL for the primary email address',
                      }),
                      isActive: t.Boolean({ description: 'Whether the account is active' }),
                      isSuspended: t.Boolean({
                        description:
                          "Whether the account is suspended. Suspended users can't sign in",
                      }),
                      hasPasswordAuth: t.Boolean({
                        description: 'Whether the user has a password set',
                      }),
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
                          is_verified: t.Boolean({
                            description: 'Whether the email address is verified',
                          }),
                        }),
                        {
                          description:
                            'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                        },
                      ),
                    }),
                    t.Object({
                      name: t.Union([t.String({ description: 'Commit author name' }), t.Null()]),
                      email: t.String({ description: 'Commit author email' }),
                    }),
                    t.Object(
                      {},
                      {
                        maxProperties: 0,
                        description:
                          "The commit and pull request serializers emit ``{}`` for ``author`` when there's\nno mapped author, so the published schema must allow an empty object alongside a\npopulated ``Author``.",
                      },
                    ),
                  ],
                  {
                    description:
                      'Author of the commit: a Sentry user when the email matches one, otherwise the name and email from the commit',
                  },
                ),
              ),
            },
            { description: 'Most recent commit in the release' },
          ),
          t.Null(),
        ]),
      ),
      lastDeploy: t.Optional(
        t.Union([
          t.Object(
            {
              dateStarted: t.Optional(
                t.Union([t.Date({ description: 'When the deploy started (ISO 8601)' }), t.Null()]),
              ),
              url: t.Optional(t.Union([t.String({ description: 'URL of the deploy' }), t.Null()])),
              id: t.String({ description: 'ID of the deploy' }),
              environment: t.String({ description: 'Environment the release was deployed to' }),
              dateFinished: t.Date({ description: 'When the deploy finished (ISO 8601)' }),
              name: t.Union([t.String({ description: 'Name of the deploy' }), t.Null()]),
            },
            { description: 'Most recent deploy of the release' },
          ),
          t.Null(),
        ]),
      ),
      firstEvent: t.Optional(
        t.Union([
          t.Date({ description: 'When the release received its first event (ISO 8601)' }),
          t.Null(),
        ]),
      ),
      lastEvent: t.Optional(
        t.Union([
          t.Date({ description: 'When the release received its most recent event (ISO 8601)' }),
          t.Null(),
        ]),
      ),
      currentProjectMeta: t.Optional(
        t.Union([
          t.Object(
            {
              sessionsLowerBound: t.Optional(
                t.Union([
                  t.String({
                    description: "Start of the release's sessions in the project (ISO 8601)",
                  }),
                  t.Null(),
                ]),
              ),
              sessionsUpperBound: t.Optional(
                t.Union([
                  t.String({
                    description: "End of the release's sessions in the project (ISO 8601)",
                  }),
                  t.Null(),
                ]),
              ),
              nextReleaseVersion: t.Optional(
                t.Union([
                  t.String({ description: 'Version of the next release in the project' }),
                  t.Null(),
                ]),
              ),
              prevReleaseVersion: t.Optional(
                t.Union([
                  t.String({ description: 'Version of the previous release in the project' }),
                  t.Null(),
                ]),
              ),
              firstReleaseVersion: t.Optional(
                t.Union([
                  t.String({ description: 'Version of the first release in the project' }),
                  t.Null(),
                ]),
              ),
              lastReleaseVersion: t.Optional(
                t.Union([
                  t.String({ description: 'Version of the latest release in the project' }),
                  t.Null(),
                ]),
              ),
            },
            {
              description:
                'Session bounds and neighboring release versions in the current project, when a project is requested',
            },
          ),
          t.Null(),
        ]),
      ),
      userAgent: t.Optional(
        t.Union([
          t.String({ description: 'User agent of the client that created the release' }),
          t.Null(),
        ]),
      ),
      adoptionStages: t.Optional(
        t.Union([
          t.Record(
            t.String(),
            t.Object({
              stage: t.UnionEnum(['adopted', 'low_adoption', 'replaced'], {
                description: 'Adoption stage of the release',
                default: undefined,
              }),
              adopted: t.Union([
                t.Date({ description: 'When the release was adopted (ISO 8601)' }),
                t.Null(),
              ]),
              unadopted: t.Union([
                t.Date({ description: 'When the release stopped being adopted (ISO 8601)' }),
                t.Null(),
              ]),
            }),
            { description: 'Adoption stage of the release in each project, keyed by project slug' },
          ),
          t.Null(),
        ]),
      ),
      id: t.Integer({ maximum: 9007199254740991, description: 'Release ID' }),
      version: t.String({ description: 'Version of the release' }),
      newGroups: t.Integer({
        maximum: 9007199254740991,
        description: 'Number of new issues first seen in the release',
      }),
      status: t.UnionEnum(['open', 'archived'], {
        description: 'Release status',
        default: undefined,
      }),
      shortVersion: t.String({ description: 'Shortened release version' }),
      versionInfo: t.Union([
        t.Object(
          {
            description: t.Optional(
              t.String({ description: 'Human-readable version, such as 1.0.0 (123)' }),
            ),
            package: t.Union([
              t.String({
                description:
                  'Package name parsed from the release version, such as com.example.app',
              }),
              t.Null(),
            ]),
            version: t.Object(
              {
                major: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Major version' }),
                ),
                minor: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Minor version' }),
                ),
                patch: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Patch version' }),
                ),
                pre: t.Optional(
                  t.Union([
                    t.String({ description: 'Pre-release identifier, such as rc1' }),
                    t.Null(),
                  ]),
                ),
                buildCode: t.Optional(
                  t.Union([t.String({ description: 'Build code, such as 123' }), t.Null()]),
                ),
                components: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Number of version components given',
                  }),
                ),
                raw: t.String({ description: 'Version string the release was created with' }),
              },
              {
                description:
                  "Parsed version: the raw string, plus major, minor, patch, pre, buildCode and components when it's a semantic version",
              },
            ),
            buildHash: t.Union([
              t.String({ description: 'Build hash parsed from the release version' }),
              t.Null(),
            ]),
          },
          { description: 'Parsed version information' },
        ),
        t.Null(),
      ]),
      data: t.Record(t.String(), t.Unknown(), { description: 'Extra data stored on the release' }),
      commitCount: t.Integer({
        maximum: 9007199254740991,
        description: 'Number of commits in the release',
      }),
      deployCount: t.Integer({
        maximum: 9007199254740991,
        description: 'Number of deploys of the release',
      }),
      authors: t.Array(
        t.Union([
          t.Object({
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
          }),
          t.Object({
            name: t.Union([t.String({ description: 'Commit author name' }), t.Null()]),
            email: t.String({ description: 'Commit author email' }),
          }),
        ]),
        { description: "Authors of the release's commits" },
      ),
      projects: t.Array(
        t.Object({
          healthData: t.Optional(
            t.Union([
              t.Object(
                {
                  durationP50: t.Optional(
                    t.Union([
                      t.Number({
                        format: 'double',
                        description: 'Median session duration in seconds',
                      }),
                      t.Null(),
                    ]),
                  ),
                  durationP90: t.Optional(
                    t.Union([
                      t.Number({
                        format: 'double',
                        description: '90th percentile session duration in seconds',
                      }),
                      t.Null(),
                    ]),
                  ),
                  crashFreeUsers: t.Optional(
                    t.Union([
                      t.Number({
                        format: 'double',
                        description: "Percentage of users who didn't experience a crash",
                      }),
                      t.Null(),
                    ]),
                  ),
                  crashFreeSessions: t.Optional(
                    t.Union([
                      t.Number({
                        format: 'double',
                        description: "Percentage of sessions that didn't crash",
                      }),
                      t.Null(),
                    ]),
                  ),
                  totalUsers: t.Optional(
                    t.Union([
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'Total number of users in the release',
                      }),
                      t.Null(),
                    ]),
                  ),
                  totalUsers24h: t.Optional(
                    t.Union([
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'Number of users in the release over the last 24 hours',
                      }),
                      t.Null(),
                    ]),
                  ),
                  totalProjectUsers24h: t.Optional(
                    t.Union([
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'Number of users in the project over the last 24 hours',
                      }),
                      t.Null(),
                    ]),
                  ),
                  totalSessions: t.Optional(
                    t.Union([
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'Total number of sessions in the release',
                      }),
                      t.Null(),
                    ]),
                  ),
                  totalSessions24h: t.Optional(
                    t.Union([
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'Number of sessions in the release over the last 24 hours',
                      }),
                      t.Null(),
                    ]),
                  ),
                  totalProjectSessions24h: t.Optional(
                    t.Union([
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'Number of sessions in the project over the last 24 hours',
                      }),
                      t.Null(),
                    ]),
                  ),
                  adoption: t.Optional(
                    t.Union([
                      t.Number({
                        format: 'double',
                        description:
                          "Percentage of the project's users over the last 24 hours that were on the release",
                      }),
                      t.Null(),
                    ]),
                  ),
                  sessionsAdoption: t.Optional(
                    t.Union([
                      t.Number({
                        format: 'double',
                        description:
                          "Percentage of the project's sessions over the last 24 hours that were on the release",
                      }),
                      t.Null(),
                    ]),
                  ),
                  sessionsCrashed: t.Integer({
                    maximum: 9007199254740991,
                    description: 'Number of crashed sessions',
                  }),
                  sessionsErrored: t.Integer({
                    maximum: 9007199254740991,
                    description: 'Number of sessions with errors',
                  }),
                  hasHealthData: t.Boolean({ description: 'Whether the release has session data' }),
                  stats: t.Record(
                    t.String(),
                    t.Array(t.Array(t.Integer({ maximum: 9007199254740991 }))),
                    { description: 'Session or user counts over time, keyed by stats period' },
                  ),
                },
                {
                  description:
                    'Release health data for the project. Only included when health data is requested',
                },
              ),
              t.Null(),
            ]),
          ),
          dateReleased: t.Optional(
            t.Union([
              t.Date({ description: 'When the release was released in the project (ISO 8601)' }),
              t.Null(),
            ]),
          ),
          dateCreated: t.Optional(
            t.Union([t.Date({ description: 'When the release was created (ISO 8601)' }), t.Null()]),
          ),
          dateStarted: t.Optional(
            t.Union([
              t.Date({ description: 'When work on the release started (ISO 8601)' }),
              t.Null(),
            ]),
          ),
          id: t.Integer({ maximum: 9007199254740991, description: 'ID of the project' }),
          slug: t.String({ description: 'Slug of the project' }),
          name: t.String({ description: 'Name of the project' }),
          platform: t.Union([t.String({ description: 'Platform of the project' }), t.Null()]),
          platforms: t.Union([
            t.Array(t.String(), { description: 'Platforms of the project' }),
            t.Null(),
          ]),
          hasHealthData: t.Boolean({
            description: 'Whether the release has session data in the project',
          }),
          newGroups: t.Integer({
            maximum: 9007199254740991,
            description: 'Number of new issues first seen in the release in the project',
          }),
        }),
        { description: 'Projects in the release' },
      ),
    }),
  ),
  listProjectReleaseCommitsParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    version: t.String(),
  }),
  listProjectReleaseCommitsQuery: t.Object({ cursor: t.Optional(t.String({ minLength: 1 })) }),
  listProjectReleaseCommitsResponse200: t.Array(
    t.Object({
      id: t.String({ description: 'Commit SHA' }),
      message: t.Union([t.String({ description: 'Commit message' }), t.Null()]),
      dateCreated: t.Date({ description: 'When the commit was made (ISO 8601)' }),
      pullRequest: t.Union([
        t.Object(
          {
            id: t.String({ description: 'Number or key of the pull request in the provider' }),
            title: t.Union([t.String({ description: 'Title of the pull request' }), t.Null()]),
            message: t.Union([
              t.String({ description: 'Description of the pull request' }),
              t.Null(),
            ]),
            dateCreated: t.Date({
              description: 'When Sentry recorded the pull request (ISO 8601)',
            }),
            mergedAt: t.Union([
              t.Date({
                description:
                  "When the pull request was merged (ISO 8601). Null when it isn't merged",
              }),
              t.Null(),
            ]),
            status: t.Union([
              t.Union(
                [
                  t.Literal('merged'),
                  t.Literal('open'),
                  t.Literal('closed'),
                  t.Literal('draft'),
                  t.Literal('unknown'),
                  t.Null(),
                ],
                {
                  description:
                    'State of the pull request: merged, open, closed, draft or unknown. Null when not known',
                },
              ),
              t.Null(),
            ]),
            repository: t.Object(
              {
                url: t.Optional(
                  t.Union([t.String({ description: 'URL of the repository' }), t.Null()]),
                ),
                provider: t.Optional(
                  t.Record(t.String(), t.String(), {
                    description: 'Provider of the repository, with its id and name',
                  }),
                ),
                status: t.Optional(
                  t.UnionEnum(['active', 'disabled', 'pending_deletion', 'deletion_in_progress'], {
                    description: 'Status of the repository',
                    default: undefined,
                  }),
                ),
                integrationId: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        "ID of the repository's integration. Null for repositories added without an integration",
                    }),
                    t.Null(),
                  ]),
                ),
                externalSlug: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'Identifier of the repository in the provider, such as owner/name',
                    }),
                    t.Null(),
                  ]),
                ),
                externalId: t.Optional(
                  t.Union([
                    t.String({ description: 'ID of the repository in the provider' }),
                    t.Null(),
                  ]),
                ),
                settings: t.Optional(
                  t.Union([
                    t.Object(
                      {
                        enabledCodeReview: t.Boolean({
                          description: 'Whether AI code review is on for the repository',
                        }),
                        codeReviewTriggers: t.Array(t.String(), {
                          description:
                            'Pull request events that start a code review: on_new_commit or on_ready_for_review',
                        }),
                      },
                      {
                        description:
                          'Settings of the repository. Only set when expand includes settings. Null when it has none',
                      },
                    ),
                    t.Null(),
                  ]),
                ),
                id: t.String({ description: 'ID of the repository' }),
                name: t.String({ description: 'Name of the repository, such as owner/name' }),
                dateCreated: t.Date({
                  description: 'When the repository was added to Sentry (ISO 8601)',
                }),
              },
              { description: 'Repository of the pull request' },
            ),
            author: t.Union(
              [
                t.Object({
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
                            id: t.String({
                              description: 'Auth provider key, such as google or saml2',
                            }),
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
                            t.String({
                              description: 'URL of the avatar image, or null if none is set',
                            }),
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
                  avatarUrl: t.String({
                    description: 'Gravatar URL for the primary email address',
                  }),
                  isActive: t.Boolean({ description: 'Whether the account is active' }),
                  isSuspended: t.Boolean({
                    description: "Whether the account is suspended. Suspended users can't sign in",
                  }),
                  hasPasswordAuth: t.Boolean({
                    description: 'Whether the user has a password set',
                  }),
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
                      is_verified: t.Boolean({
                        description: 'Whether the email address is verified',
                      }),
                    }),
                    {
                      description:
                        'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                    },
                  ),
                }),
                t.Object({
                  name: t.Union([t.String({ description: 'Commit author name' }), t.Null()]),
                  email: t.String({ description: 'Commit author email' }),
                }),
                t.Object(
                  {},
                  {
                    maxProperties: 0,
                    description:
                      "The commit and pull request serializers emit ``{}`` for ``author`` when there's\nno mapped author, so the published schema must allow an empty object alongside a\npopulated ``Author``.",
                  },
                ),
              ],
              { description: 'Author of the pull request, or an empty object when it has none' },
            ),
            externalUrl: t.Union([
              t.String({
                description:
                  "URL of the pull request in the provider, or null when the provider can't build one",
              }),
              t.Null(),
            ]),
          },
          { description: 'Pull request the commit belongs to' },
        ),
        t.Null(),
      ]),
      suspectCommitType: t.String({
        description:
          'How the commit was found as a suspect commit: via commit in release or via SCM integration. Empty for other commits',
      }),
      repository: t.Optional(
        t.Object(
          {
            url: t.Optional(
              t.Union([t.String({ description: 'URL of the repository' }), t.Null()]),
            ),
            provider: t.Optional(
              t.Record(t.String(), t.String(), {
                description: 'Provider of the repository, with its id and name',
              }),
            ),
            status: t.Optional(
              t.UnionEnum(['active', 'disabled', 'pending_deletion', 'deletion_in_progress'], {
                description: 'Status of the repository',
                default: undefined,
              }),
            ),
            integrationId: t.Optional(
              t.Union([
                t.String({
                  description:
                    "ID of the repository's integration. Null for repositories added without an integration",
                }),
                t.Null(),
              ]),
            ),
            externalSlug: t.Optional(
              t.Union([
                t.String({
                  description: 'Identifier of the repository in the provider, such as owner/name',
                }),
                t.Null(),
              ]),
            ),
            externalId: t.Optional(
              t.Union([
                t.String({ description: 'ID of the repository in the provider' }),
                t.Null(),
              ]),
            ),
            settings: t.Optional(
              t.Union([
                t.Object(
                  {
                    enabledCodeReview: t.Boolean({
                      description: 'Whether AI code review is on for the repository',
                    }),
                    codeReviewTriggers: t.Array(t.String(), {
                      description:
                        'Pull request events that start a code review: on_new_commit or on_ready_for_review',
                    }),
                  },
                  {
                    description:
                      'Settings of the repository. Only set when expand includes settings. Null when it has none',
                  },
                ),
                t.Null(),
              ]),
            ),
            id: t.String({ description: 'ID of the repository' }),
            name: t.String({ description: 'Name of the repository, such as owner/name' }),
            dateCreated: t.Date({
              description: 'When the repository was added to Sentry (ISO 8601)',
            }),
          },
          { description: 'Repository the commit belongs to' },
        ),
      ),
      author: t.Optional(
        t.Union(
          [
            t.Object({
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
                        t.String({
                          description: 'URL of the avatar image, or null if none is set',
                        }),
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
            }),
            t.Object({
              name: t.Union([t.String({ description: 'Commit author name' }), t.Null()]),
              email: t.String({ description: 'Commit author email' }),
            }),
            t.Object(
              {},
              {
                maxProperties: 0,
                description:
                  "The commit and pull request serializers emit ``{}`` for ``author`` when there's\nno mapped author, so the published schema must allow an empty object alongside a\npopulated ``Author``.",
              },
            ),
          ],
          {
            description:
              'Author of the commit: a Sentry user when the email matches one, otherwise the name and email from the commit',
          },
        ),
      ),
      releases: t.Array(
        t.Object({
          version: t.String({ description: 'Version of the release' }),
          shortVersion: t.String({ description: 'Short version of the release' }),
          ref: t.Union([t.String({ description: 'Commit ref of the release' }), t.Null()]),
          url: t.Union([t.String({ description: 'URL of the release' }), t.Null()]),
          dateReleased: t.Union([
            t.Date({ description: 'When the release was released (ISO 8601)' }),
            t.Null(),
          ]),
          dateCreated: t.Date({ description: 'When the release was created (ISO 8601)' }),
        }),
        { description: 'Releases that contain the commit' },
      ),
    }),
  ),
  listProjectReleaseFilesParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    version: t.String(),
  }),
  listProjectReleaseFilesQuery: t.Object({
    query: t.Optional(t.Array(t.String())),
    checksum: t.Optional(t.Array(t.String())),
    cursor: t.Optional(t.String({ minLength: 1 })),
  }),
  listProjectReleaseFilesResponse200: t.Array(
    t.Object({
      id: t.Union([t.String(), t.File(), t.Union([t.Null(), t.Null()])], {
        description:
          'ID of the release file. Files that only exist in an artifact bundle get a base64-encoded ID built from the dist and file name',
      }),
      name: t.String({ description: 'Name of the file, usually its URL' }),
      dist: t.Union([
        t.String({ description: 'Name of the distribution the file belongs to' }),
        t.Null(),
      ]),
      headers: t.Record(t.String(), t.String(), {
        description: 'HTTP headers stored with the file, such as Content-Type and Sourcemap',
      }),
      size: t.Union([
        t.Integer({ maximum: 9007199254740991, description: 'Size of the file in bytes' }),
        t.Null(),
      ]),
      sha1: t.Union([t.String({ description: 'SHA-1 checksum of the file' }), t.Null()]),
      dateCreated: t.Date({ description: 'When the file was uploaded (ISO 8601)' }),
    }),
  ),
  uploadProjectReleaseFileParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    version: t.String(),
  }),
  uploadProjectReleaseFileBody: t.Form(
    {
      file: t.String({
        format: 'uri',
        description: 'The multipart-encoded file contents to upload.',
      }),
      name: t.Optional(
        t.String({
          description:
            "The name (full path) the file will be referenced as, e.g. the full web URI of a JavaScript file. Defaults to the uploaded file's name.",
        }),
      ),
      dist: t.Optional(
        t.String({ description: 'The name of the distribution to associate the file with.' }),
      ),
      header: t.Optional(
        t.ArrayQuery(t.String(), {
          description:
            'Headers to attach to the file, each formatted as a `"key:value"` string (for example, to define a content type). May be supplied multiple times.',
        }),
      ),
    },
    {
      description:
        'Documents the multipart/form-data body of the release file upload endpoints.\n\nThe endpoints read the upload directly off ``request.data``; this serializer\nexists to describe the request body in the OpenAPI schema.',
    },
  ),
  uploadProjectReleaseFileResponse201: t.Object({
    id: t.Union([t.String(), t.File(), t.Union([t.Null(), t.Null()])], {
      description:
        'ID of the release file. Files that only exist in an artifact bundle get a base64-encoded ID built from the dist and file name',
    }),
    name: t.String({ description: 'Name of the file, usually its URL' }),
    dist: t.Union([
      t.String({ description: 'Name of the distribution the file belongs to' }),
      t.Null(),
    ]),
    headers: t.Record(t.String(), t.String(), {
      description: 'HTTP headers stored with the file, such as Content-Type and Sourcemap',
    }),
    size: t.Union([
      t.Integer({ maximum: 9007199254740991, description: 'Size of the file in bytes' }),
      t.Null(),
    ]),
    sha1: t.Union([t.String({ description: 'SHA-1 checksum of the file' }), t.Null()]),
    dateCreated: t.Date({ description: 'When the file was uploaded (ISO 8601)' }),
  }),
  getProjectReleaseFileParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    version: t.String(),
    file_id: t.String(),
  }),
  getProjectReleaseFileQuery: t.Object({ download: t.Optional(t.String()) }),
  getProjectReleaseFileResponse200: t.Object({
    id: t.Union([t.String(), t.File(), t.Union([t.Null(), t.Null()])], {
      description:
        'ID of the release file. Files that only exist in an artifact bundle get a base64-encoded ID built from the dist and file name',
    }),
    name: t.String({ description: 'Name of the file, usually its URL' }),
    dist: t.Union([
      t.String({ description: 'Name of the distribution the file belongs to' }),
      t.Null(),
    ]),
    headers: t.Record(t.String(), t.String(), {
      description: 'HTTP headers stored with the file, such as Content-Type and Sourcemap',
    }),
    size: t.Union([
      t.Integer({ maximum: 9007199254740991, description: 'Size of the file in bytes' }),
      t.Null(),
    ]),
    sha1: t.Union([t.String({ description: 'SHA-1 checksum of the file' }), t.Null()]),
    dateCreated: t.Date({ description: 'When the file was uploaded (ISO 8601)' }),
  }),
  updateProjectReleaseFileParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    version: t.String(),
    file_id: t.String(),
  }),
  updateProjectReleaseFileBody: t.Object({
    name: t.String({ maxLength: 200, description: 'The new name (full path) of the file.' }),
  }),
  updateProjectReleaseFileResponse200: t.Object({
    id: t.Union([t.String(), t.File(), t.Union([t.Null(), t.Null()])], {
      description:
        'ID of the release file. Files that only exist in an artifact bundle get a base64-encoded ID built from the dist and file name',
    }),
    name: t.String({ description: 'Name of the file, usually its URL' }),
    dist: t.Union([
      t.String({ description: 'Name of the distribution the file belongs to' }),
      t.Null(),
    ]),
    headers: t.Record(t.String(), t.String(), {
      description: 'HTTP headers stored with the file, such as Content-Type and Sourcemap',
    }),
    size: t.Union([
      t.Integer({ maximum: 9007199254740991, description: 'Size of the file in bytes' }),
      t.Null(),
    ]),
    sha1: t.Union([t.String({ description: 'SHA-1 checksum of the file' }), t.Null()]),
    dateCreated: t.Date({ description: 'When the file was uploaded (ISO 8601)' }),
  }),
  deleteProjectReleaseFileParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    version: t.String(),
    file_id: t.String(),
  }),
  getProjectReleaseSetupCompletionParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  getProjectReleaseSetupCompletionResponse200: t.Array(
    t.Object({
      step: t.UnionEnum(['tag', 'repo', 'commit', 'deploy'], {
        description: 'Setup step: tag, repo, commit or deploy',
        default: undefined,
      }),
      complete: t.Boolean({ description: 'Whether the project completed the step' }),
    }),
  ),
  deleteProjectReplayParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    replay_id: t.String({ pattern: '^[0-9a-f]{32}$' }),
  }),
  listProjectReplayClicksParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    replay_id: t.String({ pattern: '^[0-9a-f]{32}$' }),
  }),
  listProjectReplayClicksQuery: t.Object({
    cursor: t.Optional(t.String({ minLength: 1 })),
    environment: t.Optional(t.Array(t.String())),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    query: t.Optional(t.String()),
  }),
  listProjectReplayClicksResponse200: t.Object({
    data: t.Array(
      t.Object({
        node_id: t.Integer({
          maximum: 9007199254740991,
          description: 'RRWeb DOM node ID of the clicked element',
        }),
        timestamp: t.Date({ description: 'When the element was clicked' }),
      }),
      { description: 'Clicks that match the query, in time order' },
    ),
  }),
  listProjectReplayRecordingSegmentsParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    replay_id: t.String({ pattern: '^[0-9a-f]{32}$' }),
  }),
  listProjectReplayRecordingSegmentsQuery: t.Object({
    cursor: t.Optional(t.String({ minLength: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listProjectReplayRecordingSegmentsResponse200: t.Array(
    t.Array(t.Record(t.String(), t.Unknown())),
  ),
  getProjectReplayRecordingSegmentParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    replay_id: t.String({ pattern: '^[0-9a-f]{32}$' }),
    segment_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getProjectReplayRecordingSegmentResponse200: t.Object({
    data: t.Object(
      {
        replayId: t.String({ description: 'ID of the replay the segment belongs to' }),
        segmentId: t.Integer({
          maximum: 9007199254740991,
          description: 'ID of the segment within the replay',
        }),
        projectId: t.String({ description: 'ID of the project the replay belongs to' }),
        dateAdded: t.Union([
          t.String({ description: 'When the segment was stored (ISO 8601), or null if unknown' }),
          t.Null(),
        ]),
      },
      { description: 'Metadata of the recording segment' },
    ),
  }),
  listProjectReplayViewedByParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    replay_id: t.String({ pattern: '^[0-9a-f]{32}$' }),
  }),
  listProjectReplayViewedByResponse200: t.Object({
    data: t.Object(
      {
        viewed_by: t.Array(
          t.Object({
            id: t.String({ pattern: '^[0-9]+$', description: 'User ID' }),
            name: t.String({ description: 'Display name of the user' }),
            username: t.String({ description: 'Username' }),
            email: t.String({ description: 'Primary email address' }),
            avatarUrl: t.String({ description: 'Gravatar URL for the primary email address' }),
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
              { description: 'User avatar' },
            ),
            isActive: t.Boolean({ description: 'Whether the account is active' }),
            hasPasswordAuth: t.Boolean({ description: 'Whether the user has a password set' }),
            isManaged: t.Boolean({
              description:
                'Whether the account is managed, which stops the user from changing their username, password and similar details',
            }),
            dateJoined: t.Date({ description: 'When the account was created (ISO 8601)' }),
            lastLogin: t.Union([
              t.Date({ description: 'When the user last signed in (ISO 8601), or null' }),
              t.Null(),
            ]),
            has2fa: t.Boolean({ description: 'Whether the user has two-factor authentication on' }),
            lastActive: t.Union([
              t.Date({ description: 'When the user was last active (ISO 8601), or null' }),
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
            type: t.Literal('user', { description: 'Kind of viewer. Always user' }),
          }),
          { description: 'Users who have viewed the replay' },
        ),
      },
      { description: 'Viewers of the replay' },
    ),
  }),
  listProjectReplayDeletionJobsParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  listProjectReplayDeletionJobsResponse200: t.Object({
    data: t.Array(
      t.Object({
        id: t.Integer({ maximum: 9007199254740991, description: 'ID of the deletion job' }),
        dateCreated: t.Date({ description: 'When the job was created' }),
        dateUpdated: t.Date({ description: 'When the job was last updated' }),
        rangeStart: t.Date({ description: 'Earliest UTC timestamp in the deletion range' }),
        rangeEnd: t.Date({ description: 'Latest UTC timestamp in the deletion range' }),
        environments: t.Array(t.String(), {
          description: 'Environments of the replays to delete. Empty means all environments',
        }),
        status: t.String({
          description: 'Status of the job: `pending`, `in-progress`, `completed` or `failed`',
        }),
        query: t.String({ description: 'Search query that matches the replays to delete' }),
        countDeleted: t.Integer({
          maximum: 9007199254740991,
          description: 'Number of replays the job has deleted',
        }),
      }),
      { description: 'Deletion jobs of the project' },
    ),
  }),
  createProjectReplayDeletionJobParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  createProjectReplayDeletionJobBody: t.Object({
    data: t.Object({
      rangeStart: t.Date(),
      rangeEnd: t.Date(),
      environments: t.Array(t.String()),
      query: t.Union([t.String(), t.Null()]),
    }),
  }),
  createProjectReplayDeletionJobResponse201: t.Object({
    data: t.Object(
      {
        id: t.Integer({ maximum: 9007199254740991, description: 'ID of the deletion job' }),
        dateCreated: t.Date({ description: 'When the job was created' }),
        dateUpdated: t.Date({ description: 'When the job was last updated' }),
        rangeStart: t.Date({ description: 'Earliest UTC timestamp in the deletion range' }),
        rangeEnd: t.Date({ description: 'Latest UTC timestamp in the deletion range' }),
        environments: t.Array(t.String(), {
          description: 'Environments of the replays to delete. Empty means all environments',
        }),
        status: t.String({
          description: 'Status of the job: `pending`, `in-progress`, `completed` or `failed`',
        }),
        query: t.String({ description: 'Search query that matches the replays to delete' }),
        countDeleted: t.Integer({
          maximum: 9007199254740991,
          description: 'Number of replays the job has deleted',
        }),
      },
      { description: 'The deletion job' },
    ),
  }),
  getProjectReplayDeletionJobParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    job_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getProjectReplayDeletionJobResponse200: t.Object({
    data: t.Object(
      {
        id: t.Integer({ maximum: 9007199254740991, description: 'ID of the deletion job' }),
        dateCreated: t.Date({ description: 'When the job was created' }),
        dateUpdated: t.Date({ description: 'When the job was last updated' }),
        rangeStart: t.Date({ description: 'Earliest UTC timestamp in the deletion range' }),
        rangeEnd: t.Date({ description: 'Latest UTC timestamp in the deletion range' }),
        environments: t.Array(t.String(), {
          description: 'Environments of the replays to delete. Empty means all environments',
        }),
        status: t.String({
          description: 'Status of the job: `pending`, `in-progress`, `completed` or `failed`',
        }),
        query: t.String({ description: 'Search query that matches the replays to delete' }),
        countDeleted: t.Integer({
          maximum: 9007199254740991,
          description: 'Number of replays the job has deleted',
        }),
      },
      { description: 'The deletion job' },
    ),
  }),
  listProjectRepositoriesParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  listProjectRepositoriesQuery: t.Object({ includeMappingCount: t.Optional(t.String()) }),
  listProjectRepositoriesResponse200: t.Array(
    t.Object({
      id: t.String({ description: 'ID of the link between the project and the repository' }),
      integrationId: t.Union([
        t.String({ description: "ID of the repository's integration" }),
        t.Null(),
      ]),
      externalId: t.Union([
        t.String({ description: 'ID of the repository in the provider' }),
        t.Null(),
      ]),
      projectId: t.String({ description: 'ID of the project' }),
      repositoryId: t.String({ description: 'ID of the repository' }),
      repoName: t.String({ description: 'Name of the repository' }),
      source: t.String({
        description:
          'How the link was made: manual, scm_onboarding, auto_event, auto_name_match or seer_preference',
      }),
      providerKey: t.Union([
        t.String({ description: "Key of the repository's provider, such as github" }),
        t.Null(),
      ]),
      mappingCount: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Number of code mappings between the project and the repository',
        }),
      ),
    }),
  ),
  linkProjectRepositoryParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  linkProjectRepositoryBody: t.Object({
    repositoryId: t.Integer({
      maximum: 9007199254740991,
      description: 'The ID of the repository to link.',
    }),
  }),
  linkProjectRepositoryResponse201: t.Object({
    id: t.String({ description: 'ID of the link between the project and the repository.' }),
    projectId: t.String({ description: 'ID of the project.' }),
    repositoryId: t.String({ description: 'ID of the repository.' }),
    source: t.String({
      description:
        'How the link was made: manual, scm_onboarding, auto_event, auto_name_match or seer_preference.',
    }),
    created: t.Boolean({
      description: 'Whether the request created the link. False when it already existed.',
    }),
  }),
  listProjectSeerRepositoriesParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  listProjectSeerRepositoriesQuery: t.Object({
    query: t.Optional(t.String()),
    sortBy: t.Optional(
      t.UnionEnum(['-name', '-provider', 'name', 'provider'], { default: undefined }),
    ),
    cursor: t.Optional(t.String({ minLength: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listProjectSeerRepositoriesResponse200: t.Array(
    t.Object({
      id: t.String({ description: 'ID of the link between the project and the repository' }),
      repositoryId: t.String({ description: 'ID of the repository' }),
      organizationId: t.String({ description: 'ID of the organization' }),
      provider: t.String({
        description: 'Provider of the repository, such as integrations:github',
      }),
      owner: t.String({ description: 'Owner of the repository' }),
      name: t.String({ description: 'Name of the repository, without the owner' }),
      externalId: t.String({ description: 'ID of the repository in the provider' }),
      integrationId: t.Union([
        t.String({ description: "ID of the repository's integration" }),
        t.Null(),
      ]),
      branchName: t.Union([
        t.String({
          description: 'Branch Seer uses instead of the default branch. Null when not set',
        }),
        t.Null(),
      ]),
      branchOverrides: t.Array(
        t.Object({
          id: t.String({ description: 'ID of the branch override' }),
          tagName: t.String({ description: 'Event tag key to match' }),
          tagValue: t.String({ description: 'Event tag value to match' }),
          branchName: t.String({
            description: 'Branch Seer uses for issues whose events have this tag value',
          }),
        }),
        { description: 'Deprecated. Branches Seer uses for issues with matching event tags' },
      ),
      instructions: t.Union([
        t.String({ description: 'Instructions Seer follows when working with the repository' }),
        t.Null(),
      ]),
    }),
  ),
  replaceProjectSeerRepositoriesParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  replaceProjectSeerRepositoriesBody: t.Object(
    {
      repos: t.Array(
        t.Object(
          {
            repository_id: t.Integer({
              maximum: 9007199254740991,
              description: 'The ID of an active, supported repository in the organization.',
            }),
            branch_name: t.Optional(
              t.Union([
                t.String({
                  description:
                    "The branch Seer works from in this repository. Leave empty to use the repository's default branch.",
                }),
                t.Null(),
              ]),
            ),
            instructions: t.Optional(
              t.Union([
                t.String({
                  description: 'Extra context Seer should use when working with this repository.',
                }),
                t.Null(),
              ]),
            ),
            branch_overrides: t.Optional(
              t.Array(
                t.Object(
                  {
                    tag_name: t.String({ description: 'Event tag key to match.' }),
                    tag_value: t.String({ description: 'Event tag value to match.' }),
                    branch_name: t.String({
                      description:
                        'The repository branch Seer uses for issues whose events have this tag value.',
                    }),
                  },
                  {
                    description:
                      'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                  },
                ),
                {
                  description: 'Deprecated. Branch overrides selected by matching tags.',
                  deprecated: true,
                },
              ),
            ),
          },
          {
            description:
              'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
          },
        ),
        { description: 'Repositories to link and configure for Seer in this project.' },
      ),
    },
    {
      description:
        'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
    },
  ),
  addProjectSeerRepositoriesParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  addProjectSeerRepositoriesBody: t.Object(
    {
      repos: t.Array(
        t.Object(
          {
            repository_id: t.Integer({
              maximum: 9007199254740991,
              description: 'The ID of an active, supported repository in the organization.',
            }),
            branch_name: t.Optional(
              t.Union([
                t.String({
                  description:
                    "The branch Seer works from in this repository. Leave empty to use the repository's default branch.",
                }),
                t.Null(),
              ]),
            ),
            instructions: t.Optional(
              t.Union([
                t.String({
                  description: 'Extra context Seer should use when working with this repository.',
                }),
                t.Null(),
              ]),
            ),
            branch_overrides: t.Optional(
              t.Array(
                t.Object(
                  {
                    tag_name: t.String({ description: 'Event tag key to match.' }),
                    tag_value: t.String({ description: 'Event tag value to match.' }),
                    branch_name: t.String({
                      description:
                        'The repository branch Seer uses for issues whose events have this tag value.',
                    }),
                  },
                  {
                    description:
                      'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                  },
                ),
                {
                  description: 'Deprecated. Branch overrides selected by matching tags.',
                  deprecated: true,
                },
              ),
            ),
          },
          {
            description:
              'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
          },
        ),
        { description: 'Repositories to link and configure for Seer in this project.' },
      ),
    },
    {
      description:
        'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
    },
  ),
  getProjectStacktraceLinkParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  getProjectStacktraceLinkQuery: t.Object({
    file: t.String(),
    platform: t.Optional(t.String()),
    absPath: t.Optional(t.String()),
    commitId: t.Optional(t.String()),
    sdkName: t.Optional(t.String()),
    module: t.Optional(t.String()),
    package: t.Optional(t.String()),
    lineNo: t.Optional(t.String()),
    groupId: t.Optional(t.String()),
  }),
  getProjectStacktraceLinkResponse200: t.Object({
    sourcePath: t.Optional(
      t.Union([
        t.String({
          description: 'Path of the file in the repository after the code mapping is applied',
        }),
        t.Null(),
      ]),
    ),
    attemptedUrl: t.Optional(
      t.Union([
        t.String({ description: "URL Sentry tried when it couldn't find the file" }),
        t.Null(),
      ]),
    ),
    error: t.Union([
      t.String({
        description:
          'Why no link was found, such as no_code_mappings_for_project, stack_root_mismatch or file_not_found. Null when a link was found',
      }),
      t.Null(),
    ]),
    config: t.Union([
      t.Object(
        {
          id: t.String({ description: 'ID of the code mapping' }),
          projectId: t.String({ description: 'ID of the project' }),
          projectSlug: t.String({ description: 'Slug of the project' }),
          repoId: t.String({ description: 'ID of the repository' }),
          repoName: t.String({ description: 'Name of the repository' }),
          integrationId: t.Union([
            t.String({ description: "ID of the repository's integration" }),
            t.Null(),
          ]),
          provider: t.Union([
            t.Object(
              {
                key: t.String({ description: 'Key of the integration provider, such as github' }),
                slug: t.String({ description: 'Slug of the integration provider, same as key' }),
                name: t.String({ description: 'Display name of the integration provider' }),
                canAdd: t.Boolean({
                  description: 'Whether the integration can be installed from Sentry',
                }),
                canDisable: t.Boolean({
                  description:
                    'Whether the integration must be uninstalled from the provider instead of in Sentry',
                }),
                features: t.Array(t.String(), {
                  description:
                    'Features the integration provider supports, such as issue-basic or commits',
                }),
                aspects: t.Object(
                  {
                    alerts: t.Optional(
                      t.Array(
                        t.Object({
                          type: t.String({ description: 'Style of the alert, such as warning' }),
                          icon: t.String({
                            description: 'Icon shown with the alert, such as icon-warning-sm',
                          }),
                          text: t.String({ description: 'Text of the alert, in Markdown' }),
                        }),
                        { description: 'Alerts shown during setup' },
                      ),
                    ),
                    configure_integration: t.Optional(
                      t.Object(
                        { title: t.String({ description: 'Title of the configuration step' }) },
                        { description: 'Configuration step after install' },
                      ),
                    ),
                    directEnable: t.Optional(
                      t.Boolean({
                        description: 'Whether the integration is enabled without an install flow',
                      }),
                    ),
                    disable_dialog: t.Optional(
                      t.Object(
                        {
                          actionText: t.String({
                            description: "Label of the dialog's confirm button",
                          }),
                          body: t.String({ description: 'Text of the dialog' }),
                        },
                        { description: 'Dialog shown before the integration is disabled' },
                      ),
                    ),
                    externalInstall: t.Optional(
                      t.Object(
                        {
                          url: t.String({
                            description:
                              'URL to install the integration from, such as a marketplace',
                          }),
                          buttonText: t.String({ description: 'Label of the install button' }),
                          noticeText: t.String({
                            description: 'Notice shown before the user leaves Sentry',
                          }),
                        },
                        {
                          description:
                            "Where to install the integration when it's installed outside Sentry",
                        },
                      ),
                    ),
                    removal_dialog: t.Optional(
                      t.Object(
                        {
                          actionText: t.String({
                            description: "Label of the dialog's confirm button",
                          }),
                          body: t.String({ description: 'Text of the dialog' }),
                        },
                        { description: 'Dialog shown before the integration is removed' },
                      ),
                    ),
                  },
                  {
                    description:
                      'Extra provider details shown during setup, such as alerts and configuration instructions',
                  },
                ),
              },
              { description: "Provider of the repository's integration" },
            ),
            t.Null(),
          ]),
          stackRoot: t.String({ description: 'Stack trace path prefix that the mapping replaces' }),
          sourceRoot: t.String({
            description: 'Repository path prefix that replaces the stack root',
          }),
          defaultBranch: t.Union([
            t.String({ description: 'Branch to link source files on' }),
            t.Null(),
          ]),
          automaticallyGenerated: t.Boolean({
            description: 'Whether Sentry created the mapping automatically',
          }),
          hasCodeOwner: t.Boolean({
            description: 'Whether the mapping has a CODEOWNERS file linked',
          }),
        },
        { description: 'Code mapping used for the link. Null when no code mapping matches' },
      ),
      t.Null(),
    ]),
    sourceUrl: t.Union([
      t.String({ description: 'URL of the file in the repository. Null when no link was found' }),
      t.Null(),
    ]),
    integrations: t.Array(
      t.Object({
        id: t.String({ description: 'ID of the integration' }),
        name: t.String({
          description: 'Name of the integration, usually the connected account or workspace',
        }),
        icon: t.Union([t.String({ description: "URL of the connected account's icon" }), t.Null()]),
        domainName: t.Union([
          t.String({
            description: 'Domain of the connected account, such as github.com/example-org',
          }),
          t.Null(),
        ]),
        accountType: t.Union([
          t.String({ description: 'Type of the connected account, such as Organization or User' }),
          t.Null(),
        ]),
        scopes: t.Union([
          t.Array(t.String(), { description: 'Permission scopes granted to the integration' }),
          t.Null(),
        ]),
        outOfDate: t.Union([
          t.Boolean({
            description:
              'Whether the installation lacks permissions the latest version of the integration needs. Null for providers without a permissions model',
          }),
          t.Null(),
        ]),
        missingFeatures: t.Union([
          t.Array(
            t.Object(
              {
                key: t.String({ description: 'Key of the missing feature' }),
                description: t.String({ description: 'Description of the missing feature' }),
              },
              {
                description:
                  'A feature the installation can no longer support, named by the permission\ntier it falls short of, so the update-permissions modal can list them.',
              },
            ),
            {
              description:
                "Features the installation can't support because of missing permissions. Null for providers without a permissions model",
            },
          ),
          t.Null(),
        ]),
        status: t.UnionEnum(['active', 'disabled', 'pending_deletion', 'deletion_in_progress'], {
          description: 'Status of the integration',
          default: undefined,
        }),
        provider: t.Object(
          {
            key: t.String({ description: 'Key of the integration provider, such as github' }),
            slug: t.String({ description: 'Slug of the integration provider, same as key' }),
            name: t.String({ description: 'Display name of the integration provider' }),
            canAdd: t.Boolean({
              description: 'Whether the integration can be installed from Sentry',
            }),
            canDisable: t.Boolean({
              description:
                'Whether the integration must be uninstalled from the provider instead of in Sentry',
            }),
            features: t.Array(t.String(), {
              description:
                'Features the integration provider supports, such as issue-basic or commits',
            }),
            aspects: t.Object(
              {
                alerts: t.Optional(
                  t.Array(
                    t.Object({
                      type: t.String({ description: 'Style of the alert, such as warning' }),
                      icon: t.String({
                        description: 'Icon shown with the alert, such as icon-warning-sm',
                      }),
                      text: t.String({ description: 'Text of the alert, in Markdown' }),
                    }),
                    { description: 'Alerts shown during setup' },
                  ),
                ),
                configure_integration: t.Optional(
                  t.Object(
                    { title: t.String({ description: 'Title of the configuration step' }) },
                    { description: 'Configuration step after install' },
                  ),
                ),
                directEnable: t.Optional(
                  t.Boolean({
                    description: 'Whether the integration is enabled without an install flow',
                  }),
                ),
                disable_dialog: t.Optional(
                  t.Object(
                    {
                      actionText: t.String({ description: "Label of the dialog's confirm button" }),
                      body: t.String({ description: 'Text of the dialog' }),
                    },
                    { description: 'Dialog shown before the integration is disabled' },
                  ),
                ),
                externalInstall: t.Optional(
                  t.Object(
                    {
                      url: t.String({
                        description: 'URL to install the integration from, such as a marketplace',
                      }),
                      buttonText: t.String({ description: 'Label of the install button' }),
                      noticeText: t.String({
                        description: 'Notice shown before the user leaves Sentry',
                      }),
                    },
                    {
                      description:
                        "Where to install the integration when it's installed outside Sentry",
                    },
                  ),
                ),
                removal_dialog: t.Optional(
                  t.Object(
                    {
                      actionText: t.String({ description: "Label of the dialog's confirm button" }),
                      body: t.String({ description: 'Text of the dialog' }),
                    },
                    { description: 'Dialog shown before the integration is removed' },
                  ),
                ),
              },
              {
                description:
                  'Extra provider details shown during setup, such as alerts and configuration instructions',
              },
            ),
          },
          { description: 'Integration provider details' },
        ),
      }),
      { description: 'Source code integrations of the organization' },
    ),
  }),
  listProjectStatsParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  listProjectStatsQuery: t.Object({
    stat: t.Optional(
      t.UnionEnum(['blacklisted', 'generated', 'received', 'rejected'], { default: undefined }),
    ),
    since: t.Optional(t.Number({ format: 'double' })),
    until: t.Optional(t.Number({ format: 'double' })),
    resolution: t.Optional(t.UnionEnum(['10s', '1d', '1h'], { default: undefined })),
  }),
  listProjectStatsResponse200: t.Array(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  listProjectSymbolSourcesParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  listProjectSymbolSourcesQuery: t.Object({ id: t.Optional(t.String()) }),
  listProjectSymbolSourcesResponse200: t.Array(
    t.Union([
      t.Object(
        {
          type: t.Literal('http', { description: 'The source type, always `http`.' }),
          url: t.String({ description: 'The base URL of the symbol server.' }),
          username: t.Optional(
            t.String({
              description: 'The user name for HTTP basic authentication with the symbol server.',
            }),
          ),
          password: t.Optional(
            t.Object(
              {
                'hidden-secret': t.Optional(
                  t.Literal(true, {
                    description: 'Always `true`. Marks a stored secret whose value is hidden.',
                  }),
                ),
              },
              { description: 'A secret that is set. Its value is never returned.' },
            ),
          ),
          id: t.String({ minLength: 1, description: 'The ID of the source.' }),
          name: t.Optional(t.String({ description: 'The human-readable name of the source.' })),
          layout: t.Object(
            {
              type: t.UnionEnum(
                [
                  'native',
                  'symstore',
                  'symstore_index2',
                  'ssqp',
                  'unified',
                  'debuginfod',
                  'slashsymbols',
                  'nnsymstore',
                ],
                {
                  description: 'The directory layout, for example `native` or `symstore`.',
                  default: undefined,
                },
              ),
              casing: t.Optional(
                t.UnionEnum(['lowercase', 'uppercase', 'default'], {
                  description: 'The casing applied to file paths on the source.',
                  default: undefined,
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'The directory layout the source uses to store debug files.',
            },
          ),
          filters: t.Optional(
            t.Object(
              {
                filetypes: t.Optional(
                  t.Array(
                    t.UnionEnum(
                      [
                        'pe',
                        'pdb',
                        'portablepdb',
                        'mach_debug',
                        'mach_code',
                        'elf_debug',
                        'elf_code',
                        'wasm_debug',
                        'wasm_code',
                        'breakpad',
                        'sourcebundle',
                        'uuidmap',
                        'bcsymbolmap',
                        'il2cpp',
                        'proguard',
                        'dartsymbolmap',
                      ],
                      { default: undefined },
                    ),
                    {
                      description:
                        'The file types requested from the source. Empty means all file types.',
                    },
                  ),
                ),
                path_patterns: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                  }),
                ),
                requires_checksum: t.Optional(
                  t.Boolean({
                    description: 'Whether requests to the source must include a debug checksum.',
                  }),
                ),
              },
              {
                additionalProperties: false,
                description: 'Restrictions on which debug files are requested from the source.',
              },
            ),
          ),
          is_public: t.Optional(
            t.Boolean({ description: 'Whether the source is a public symbol server.' }),
          ),
          has_index: t.Optional(
            t.Boolean({
              description:
                'Whether the source provides an index of its debug files to Symbolicator.',
            }),
          ),
          platforms: t.Optional(
            t.Array(t.String(), {
              description:
                'The platforms an organization needs access to before the source is used.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
      t.Object(
        {
          type: t.Literal('s3', { description: 'The source type, always `s3`.' }),
          bucket: t.String({ description: 'The name of the S3 bucket.' }),
          region: t.String({ description: 'The AWS region of the S3 bucket.' }),
          access_key: t.String({ description: 'The AWS access key ID.' }),
          secret_key: t.Object(
            {
              'hidden-secret': t.Optional(
                t.Literal(true, {
                  description: 'Always `true`. Marks a stored secret whose value is hidden.',
                }),
              ),
            },
            { description: 'A secret that is set. Its value is never returned.' },
          ),
          prefix: t.Optional(
            t.String({
              description:
                'The path prefix under which debug files are stored in the bucket or container.',
            }),
          ),
          id: t.String({ minLength: 1, description: 'The ID of the source.' }),
          name: t.Optional(t.String({ description: 'The human-readable name of the source.' })),
          layout: t.Object(
            {
              type: t.UnionEnum(
                [
                  'native',
                  'symstore',
                  'symstore_index2',
                  'ssqp',
                  'unified',
                  'debuginfod',
                  'slashsymbols',
                  'nnsymstore',
                ],
                {
                  description: 'The directory layout, for example `native` or `symstore`.',
                  default: undefined,
                },
              ),
              casing: t.Optional(
                t.UnionEnum(['lowercase', 'uppercase', 'default'], {
                  description: 'The casing applied to file paths on the source.',
                  default: undefined,
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'The directory layout the source uses to store debug files.',
            },
          ),
          filters: t.Optional(
            t.Object(
              {
                filetypes: t.Optional(
                  t.Array(
                    t.UnionEnum(
                      [
                        'pe',
                        'pdb',
                        'portablepdb',
                        'mach_debug',
                        'mach_code',
                        'elf_debug',
                        'elf_code',
                        'wasm_debug',
                        'wasm_code',
                        'breakpad',
                        'sourcebundle',
                        'uuidmap',
                        'bcsymbolmap',
                        'il2cpp',
                        'proguard',
                        'dartsymbolmap',
                      ],
                      { default: undefined },
                    ),
                    {
                      description:
                        'The file types requested from the source. Empty means all file types.',
                    },
                  ),
                ),
                path_patterns: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                  }),
                ),
                requires_checksum: t.Optional(
                  t.Boolean({
                    description: 'Whether requests to the source must include a debug checksum.',
                  }),
                ),
              },
              {
                additionalProperties: false,
                description: 'Restrictions on which debug files are requested from the source.',
              },
            ),
          ),
          is_public: t.Optional(
            t.Boolean({ description: 'Whether the source is a public symbol server.' }),
          ),
          has_index: t.Optional(
            t.Boolean({
              description:
                'Whether the source provides an index of its debug files to Symbolicator.',
            }),
          ),
          platforms: t.Optional(
            t.Array(t.String(), {
              description:
                'The platforms an organization needs access to before the source is used.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
      t.Object(
        {
          type: t.Literal('gcs', { description: 'The source type, always `gcs`.' }),
          bucket: t.String({ description: 'The name of the Google Cloud Storage bucket.' }),
          client_email: t.String({
            description: 'The email address of the service account used for authentication.',
          }),
          private_key: t.Object(
            {
              'hidden-secret': t.Optional(
                t.Literal(true, {
                  description: 'Always `true`. Marks a stored secret whose value is hidden.',
                }),
              ),
            },
            { description: 'A secret that is set. Its value is never returned.' },
          ),
          prefix: t.Optional(
            t.String({
              description:
                'The path prefix under which debug files are stored in the bucket or container.',
            }),
          ),
          id: t.String({ minLength: 1, description: 'The ID of the source.' }),
          name: t.Optional(t.String({ description: 'The human-readable name of the source.' })),
          layout: t.Object(
            {
              type: t.UnionEnum(
                [
                  'native',
                  'symstore',
                  'symstore_index2',
                  'ssqp',
                  'unified',
                  'debuginfod',
                  'slashsymbols',
                  'nnsymstore',
                ],
                {
                  description: 'The directory layout, for example `native` or `symstore`.',
                  default: undefined,
                },
              ),
              casing: t.Optional(
                t.UnionEnum(['lowercase', 'uppercase', 'default'], {
                  description: 'The casing applied to file paths on the source.',
                  default: undefined,
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'The directory layout the source uses to store debug files.',
            },
          ),
          filters: t.Optional(
            t.Object(
              {
                filetypes: t.Optional(
                  t.Array(
                    t.UnionEnum(
                      [
                        'pe',
                        'pdb',
                        'portablepdb',
                        'mach_debug',
                        'mach_code',
                        'elf_debug',
                        'elf_code',
                        'wasm_debug',
                        'wasm_code',
                        'breakpad',
                        'sourcebundle',
                        'uuidmap',
                        'bcsymbolmap',
                        'il2cpp',
                        'proguard',
                        'dartsymbolmap',
                      ],
                      { default: undefined },
                    ),
                    {
                      description:
                        'The file types requested from the source. Empty means all file types.',
                    },
                  ),
                ),
                path_patterns: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                  }),
                ),
                requires_checksum: t.Optional(
                  t.Boolean({
                    description: 'Whether requests to the source must include a debug checksum.',
                  }),
                ),
              },
              {
                additionalProperties: false,
                description: 'Restrictions on which debug files are requested from the source.',
              },
            ),
          ),
          is_public: t.Optional(
            t.Boolean({ description: 'Whether the source is a public symbol server.' }),
          ),
          has_index: t.Optional(
            t.Boolean({
              description:
                'Whether the source provides an index of its debug files to Symbolicator.',
            }),
          ),
          platforms: t.Optional(
            t.Array(t.String(), {
              description:
                'The platforms an organization needs access to before the source is used.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
      t.Object(
        {
          type: t.Literal('azure', { description: 'The source type, always `azure`.' }),
          account: t.String({
            pattern: '^[a-z0-9]{3,24}$',
            description: 'The name of the Azure storage account.',
          }),
          container: t.String({ description: 'The name of the Azure blob container.' }),
          tenant_id: t.String({ description: 'The Microsoft Entra tenant ID.' }),
          client_id: t.String({ description: 'The Microsoft Entra application (client) ID.' }),
          client_secret: t.Object(
            {
              'hidden-secret': t.Optional(
                t.Literal(true, {
                  description: 'Always `true`. Marks a stored secret whose value is hidden.',
                }),
              ),
            },
            { description: 'A secret that is set. Its value is never returned.' },
          ),
          prefix: t.Optional(
            t.String({
              description:
                'The path prefix under which debug files are stored in the bucket or container.',
            }),
          ),
          id: t.String({ minLength: 1, description: 'The ID of the source.' }),
          name: t.Optional(t.String({ description: 'The human-readable name of the source.' })),
          layout: t.Object(
            {
              type: t.UnionEnum(
                [
                  'native',
                  'symstore',
                  'symstore_index2',
                  'ssqp',
                  'unified',
                  'debuginfod',
                  'slashsymbols',
                  'nnsymstore',
                ],
                {
                  description: 'The directory layout, for example `native` or `symstore`.',
                  default: undefined,
                },
              ),
              casing: t.Optional(
                t.UnionEnum(['lowercase', 'uppercase', 'default'], {
                  description: 'The casing applied to file paths on the source.',
                  default: undefined,
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'The directory layout the source uses to store debug files.',
            },
          ),
          filters: t.Optional(
            t.Object(
              {
                filetypes: t.Optional(
                  t.Array(
                    t.UnionEnum(
                      [
                        'pe',
                        'pdb',
                        'portablepdb',
                        'mach_debug',
                        'mach_code',
                        'elf_debug',
                        'elf_code',
                        'wasm_debug',
                        'wasm_code',
                        'breakpad',
                        'sourcebundle',
                        'uuidmap',
                        'bcsymbolmap',
                        'il2cpp',
                        'proguard',
                        'dartsymbolmap',
                      ],
                      { default: undefined },
                    ),
                    {
                      description:
                        'The file types requested from the source. Empty means all file types.',
                    },
                  ),
                ),
                path_patterns: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                  }),
                ),
                requires_checksum: t.Optional(
                  t.Boolean({
                    description: 'Whether requests to the source must include a debug checksum.',
                  }),
                ),
              },
              {
                additionalProperties: false,
                description: 'Restrictions on which debug files are requested from the source.',
              },
            ),
          ),
          is_public: t.Optional(
            t.Boolean({ description: 'Whether the source is a public symbol server.' }),
          ),
          has_index: t.Optional(
            t.Boolean({
              description:
                'Whether the source provides an index of its debug files to Symbolicator.',
            }),
          ),
          platforms: t.Optional(
            t.Array(t.String(), {
              description:
                'The platforms an organization needs access to before the source is used.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
      t.Object(
        {
          type: t.Literal('appStoreConnect', {
            description: 'The source type, always `appStoreConnect`.',
          }),
          id: t.String({ minLength: 1, description: 'The ID of the source.' }),
          name: t.String({ description: 'The human-readable name of the source.' }),
          appconnectIssuer: t.String({
            minLength: 36,
            maxLength: 36,
            description: 'The issuer ID of the App Store Connect API key.',
          }),
          appconnectKey: t.String({
            minLength: 2,
            maxLength: 20,
            description: 'The key ID of the App Store Connect API key.',
          }),
          appconnectPrivateKey: t.String({
            description: 'The private key of the App Store Connect API key.',
          }),
          appName: t.String({
            minLength: 1,
            maxLength: 512,
            description: 'The name of the app in App Store Connect.',
          }),
          appId: t.String({ minLength: 1, description: 'The ID of the app in App Store Connect.' }),
          bundleId: t.String({ minLength: 1, description: 'The bundle ID of the app.' }),
        },
        { additionalProperties: false },
      ),
    ]),
  ),
  updateProjectSymbolSourceParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  updateProjectSymbolSourceQuery: t.Object({ id: t.String() }),
  updateProjectSymbolSourceBody: t.Object({
    type: t.UnionEnum(['http', 'gcs', 's3', 'azure'], {
      description:
        'The type of the source.\n\n* `http` - SymbolServer (HTTP)\n* `gcs` - Google Cloud Storage\n* `s3` - Amazon S3\n* `azure` - Azure Blob Storage',
      default: undefined,
    }),
    name: t.String({ description: 'The human-readable name of the source.' }),
    id: t.Optional(
      t.String({
        description:
          "The internal ID of the source. Must be distinct from all other source IDs and cannot start with '`sentry:`'. If this is not provided, a new UUID will be generated.",
      }),
    ),
    layout: t.Optional(
      t.Object(
        {
          type: t.UnionEnum(
            [
              'native',
              'symstore',
              'symstore_index2',
              'ssqp',
              'unified',
              'debuginfod',
              'slashsymbols',
              'nnsymstore',
            ],
            {
              description:
                "The source's layout type.\n\n* `native`\n* `symstore`\n* `symstore_index2`\n* `ssqp`\n* `unified`\n* `debuginfod`\n* `slashsymbols`\n* `nnsymstore`",
              default: undefined,
            },
          ),
          casing: t.UnionEnum(['lowercase', 'uppercase', 'default'], {
            description: "The source's casing rules.\n\n* `lowercase`\n* `uppercase`\n* `default`",
            default: undefined,
          }),
        },
        {
          description:
            'Layout settings for the source. This is required for HTTP, GCS, and S3 sources.\n\n**`type`** ***(string)*** - The layout of the folder structure. The options are:\n- `native` - Platform-Specific (SymStore / GDB / LLVM)\n- `symstore` - Microsoft SymStore\n- `symstore_index2` - Microsoft SymStore (with index2.txt)\n- `ssqp` - Microsoft SSQP\n- `unified` - Unified Symbol Server Layout\n- `debuginfod` - debuginfod\n- `nnsymstore` - Nintendo Symbol Store\n\n**`casing`** ***(string)*** - The layout of the folder structure. The options are:\n- `default` - Default (mixed case)\n- `uppercase` - Uppercase\n- `lowercase` - Lowercase\n\n```json\n{\n    "layout": {\n        "type": "native"\n        "casing": "default"\n    }\n}\n```',
        },
      ),
    ),
    filters: t.Optional(
      t.Object(
        {
          filetypes: t.Optional(
            t.Array(
              t.UnionEnum(
                [
                  'pe',
                  'pdb',
                  'portablepdb',
                  'mach_debug',
                  'mach_code',
                  'elf_debug',
                  'elf_code',
                  'wasm_debug',
                  'wasm_code',
                  'breakpad',
                  'sourcebundle',
                  'uuidmap',
                  'bcsymbolmap',
                  'il2cpp',
                  'proguard',
                  'dartsymbolmap',
                ],
                {
                  description:
                    '* `pe`\n* `pdb`\n* `portablepdb`\n* `mach_debug`\n* `mach_code`\n* `elf_debug`\n* `elf_code`\n* `wasm_debug`\n* `wasm_code`\n* `breakpad`\n* `sourcebundle`\n* `uuidmap`\n* `bcsymbolmap`\n* `il2cpp`\n* `proguard`\n* `dartsymbolmap`',
                  default: undefined,
                },
              ),
              { description: 'The file types enabled for the source.' },
            ),
          ),
          path_patterns: t.Optional(
            t.Array(t.String(), {
              description: 'The debug and code file paths enabled for the source.',
            }),
          ),
          requires_checksum: t.Optional(
            t.Boolean({ description: 'Whether the source requires debug checksums.' }),
          ),
        },
        {
          description:
            'Filter settings for the source. This is optional for all sources.\n\n**`filetypes`** ***(list)*** - A list of file types that can be found on this source. If this is left empty, all file types will be enabled. The options are:\n- `pe` - Windows executable files\n- `pdb` - Windows debug files\n- `portablepdb` - .NET portable debug files\n- `mach_code` - MacOS executable files\n- `mach_debug` - MacOS debug files\n- `elf_code` - ELF executable files\n- `elf_debug` - ELF debug files\n- `wasm_code` - WASM executable files\n- `wasm_debug` - WASM debug files\n- `breakpad` - Breakpad symbol files\n- `sourcebundle` - Source code bundles\n- `uuidmap` - Apple UUID mapping files\n- `bcsymbolmap` - Apple bitcode symbol maps\n- `il2cpp` - Unity IL2CPP mapping files\n- `proguard` - ProGuard mapping files\n\n**`path_patterns`** ***(list)*** - A list of glob patterns to check against the debug and code file paths of debug files. Only files that match one of these patterns will be requested from the source. If this is left empty, no path-based filtering takes place.\n\n**`requires_checksum`** ***(boolean)*** - Whether this source requires a debug checksum to be sent with each request. Defaults to `false`.\n\n```json\n{\n    "filters": {\n        "filetypes": ["pe", "pdb", "portablepdb"],\n        "path_patterns": ["*ffmpeg*"]\n    }\n}\n```',
        },
      ),
    ),
    url: t.Optional(
      t.String({
        description: "The source's URL. Optional for HTTP sources, invalid for all others.",
      }),
    ),
    username: t.Optional(
      t.String({
        description:
          'The user name for accessing the source. Optional for HTTP sources, invalid for all others.',
      }),
    ),
    password: t.Optional(
      t.String({
        description:
          'The password for accessing the source. Optional for HTTP sources, invalid for all others.',
      }),
    ),
    bucket: t.Optional(
      t.String({
        description:
          'The GCS or S3 bucket where the source resides. Required for GCS and S3 source, invalid for HTTP sources.',
      }),
    ),
    region: t.Optional(
      t.UnionEnum(
        [
          'us-east-2',
          'us-east-1',
          'us-west-1',
          'us-west-2',
          'ap-east-1',
          'ap-south-1',
          'ap-northeast-2',
          'ap-southeast-1',
          'ap-southeast-2',
          'ap-northeast-1',
          'ca-central-1',
          'cn-north-1',
          'cn-northwest-1',
          'eu-central-1',
          'eu-west-1',
          'eu-west-2',
          'eu-west-3',
          'eu-north-1',
          'sa-east-1',
          'us-gov-east-1',
          'us-gov-west-1',
        ],
        {
          description:
            "The source's [S3 region](https://docs.aws.amazon.com/general/latest/gr/s3.html). Required for S3 sources, invalid for all others.\n\n* `us-east-2` - US East (Ohio)\n* `us-east-1` - US East (N. Virginia)\n* `us-west-1` - US West (N. California)\n* `us-west-2` - US West (Oregon)\n* `ap-east-1` - Asia Pacific (Hong Kong)\n* `ap-south-1` - Asia Pacific (Mumbai)\n* `ap-northeast-2` - Asia Pacific (Seoul)\n* `ap-southeast-1` - Asia Pacific (Singapore)\n* `ap-southeast-2` - Asia Pacific (Sydney)\n* `ap-northeast-1` - Asia Pacific (Tokyo)\n* `ca-central-1` - Canada (Central)\n* `cn-north-1` - China (Beijing)\n* `cn-northwest-1` - China (Ningxia)\n* `eu-central-1` - EU (Frankfurt)\n* `eu-west-1` - EU (Ireland)\n* `eu-west-2` - EU (London)\n* `eu-west-3` - EU (Paris)\n* `eu-north-1` - EU (Stockholm)\n* `sa-east-1` - South America (São Paulo)\n* `us-gov-east-1` - AWS GovCloud (US-East)\n* `us-gov-west-1` - AWS GovCloud (US)",
          default: undefined,
        },
      ),
    ),
    access_key: t.Optional(
      t.String({
        description:
          'The [AWS Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
      }),
    ),
    secret_key: t.Optional(
      t.String({
        description:
          'The [AWS Secret Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
      }),
    ),
    prefix: t.Optional(
      t.String({
        description:
          'The GCS, Azure or [S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html) prefix. Optional for GCS, Azure and S3 sources, invalid for HTTP.',
      }),
    ),
    client_email: t.Optional(
      t.String({
        description:
          'The GCS email address for authentication. Required for GCS sources, invalid for all others.',
      }),
    ),
    private_key: t.Optional(
      t.String({
        description:
          'The GCS private key. Required for GCS sources if not using impersonated tokens. Invalid for all others.',
      }),
    ),
    account: t.Optional(
      t.String({
        description:
          'The Azure storage account name. Required for Azure sources, invalid for all others.',
      }),
    ),
    container: t.Optional(
      t.String({
        description:
          'The Azure blob container name. Required for Azure sources, invalid for all others.',
      }),
    ),
    tenant_id: t.Optional(
      t.String({
        description:
          'The Microsoft Entra tenant ID. Required for Azure sources, invalid for all others.',
      }),
    ),
    client_id: t.Optional(
      t.String({
        description:
          'The Microsoft Entra application (client) ID. Required for Azure sources, invalid for all others.',
      }),
    ),
    client_secret: t.Optional(
      t.String({
        description:
          'The Microsoft Entra client secret. Required for Azure sources, invalid for all others.',
      }),
    ),
  }),
  updateProjectSymbolSourceResponse200: t.Union([
    t.Object(
      {
        type: t.Literal('http', { description: 'The source type, always `http`.' }),
        url: t.String({ description: 'The base URL of the symbol server.' }),
        username: t.Optional(
          t.String({
            description: 'The user name for HTTP basic authentication with the symbol server.',
          }),
        ),
        password: t.Optional(
          t.Object(
            {
              'hidden-secret': t.Optional(
                t.Literal(true, {
                  description: 'Always `true`. Marks a stored secret whose value is hidden.',
                }),
              ),
            },
            { description: 'A secret that is set. Its value is never returned.' },
          ),
        ),
        id: t.String({ minLength: 1, description: 'The ID of the source.' }),
        name: t.Optional(t.String({ description: 'The human-readable name of the source.' })),
        layout: t.Object(
          {
            type: t.UnionEnum(
              [
                'native',
                'symstore',
                'symstore_index2',
                'ssqp',
                'unified',
                'debuginfod',
                'slashsymbols',
                'nnsymstore',
              ],
              {
                description: 'The directory layout, for example `native` or `symstore`.',
                default: undefined,
              },
            ),
            casing: t.Optional(
              t.UnionEnum(['lowercase', 'uppercase', 'default'], {
                description: 'The casing applied to file paths on the source.',
                default: undefined,
              }),
            ),
          },
          {
            additionalProperties: false,
            description: 'The directory layout the source uses to store debug files.',
          },
        ),
        filters: t.Optional(
          t.Object(
            {
              filetypes: t.Optional(
                t.Array(
                  t.UnionEnum(
                    [
                      'pe',
                      'pdb',
                      'portablepdb',
                      'mach_debug',
                      'mach_code',
                      'elf_debug',
                      'elf_code',
                      'wasm_debug',
                      'wasm_code',
                      'breakpad',
                      'sourcebundle',
                      'uuidmap',
                      'bcsymbolmap',
                      'il2cpp',
                      'proguard',
                      'dartsymbolmap',
                    ],
                    { default: undefined },
                  ),
                  {
                    description:
                      'The file types requested from the source. Empty means all file types.',
                  },
                ),
              ),
              path_patterns: t.Optional(
                t.Array(t.String(), {
                  description:
                    'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                }),
              ),
              requires_checksum: t.Optional(
                t.Boolean({
                  description: 'Whether requests to the source must include a debug checksum.',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'Restrictions on which debug files are requested from the source.',
            },
          ),
        ),
        is_public: t.Optional(
          t.Boolean({ description: 'Whether the source is a public symbol server.' }),
        ),
        has_index: t.Optional(
          t.Boolean({
            description: 'Whether the source provides an index of its debug files to Symbolicator.',
          }),
        ),
        platforms: t.Optional(
          t.Array(t.String(), {
            description: 'The platforms an organization needs access to before the source is used.',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        type: t.Literal('s3', { description: 'The source type, always `s3`.' }),
        bucket: t.String({ description: 'The name of the S3 bucket.' }),
        region: t.String({ description: 'The AWS region of the S3 bucket.' }),
        access_key: t.String({ description: 'The AWS access key ID.' }),
        secret_key: t.Object(
          {
            'hidden-secret': t.Optional(
              t.Literal(true, {
                description: 'Always `true`. Marks a stored secret whose value is hidden.',
              }),
            ),
          },
          { description: 'A secret that is set. Its value is never returned.' },
        ),
        prefix: t.Optional(
          t.String({
            description:
              'The path prefix under which debug files are stored in the bucket or container.',
          }),
        ),
        id: t.String({ minLength: 1, description: 'The ID of the source.' }),
        name: t.Optional(t.String({ description: 'The human-readable name of the source.' })),
        layout: t.Object(
          {
            type: t.UnionEnum(
              [
                'native',
                'symstore',
                'symstore_index2',
                'ssqp',
                'unified',
                'debuginfod',
                'slashsymbols',
                'nnsymstore',
              ],
              {
                description: 'The directory layout, for example `native` or `symstore`.',
                default: undefined,
              },
            ),
            casing: t.Optional(
              t.UnionEnum(['lowercase', 'uppercase', 'default'], {
                description: 'The casing applied to file paths on the source.',
                default: undefined,
              }),
            ),
          },
          {
            additionalProperties: false,
            description: 'The directory layout the source uses to store debug files.',
          },
        ),
        filters: t.Optional(
          t.Object(
            {
              filetypes: t.Optional(
                t.Array(
                  t.UnionEnum(
                    [
                      'pe',
                      'pdb',
                      'portablepdb',
                      'mach_debug',
                      'mach_code',
                      'elf_debug',
                      'elf_code',
                      'wasm_debug',
                      'wasm_code',
                      'breakpad',
                      'sourcebundle',
                      'uuidmap',
                      'bcsymbolmap',
                      'il2cpp',
                      'proguard',
                      'dartsymbolmap',
                    ],
                    { default: undefined },
                  ),
                  {
                    description:
                      'The file types requested from the source. Empty means all file types.',
                  },
                ),
              ),
              path_patterns: t.Optional(
                t.Array(t.String(), {
                  description:
                    'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                }),
              ),
              requires_checksum: t.Optional(
                t.Boolean({
                  description: 'Whether requests to the source must include a debug checksum.',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'Restrictions on which debug files are requested from the source.',
            },
          ),
        ),
        is_public: t.Optional(
          t.Boolean({ description: 'Whether the source is a public symbol server.' }),
        ),
        has_index: t.Optional(
          t.Boolean({
            description: 'Whether the source provides an index of its debug files to Symbolicator.',
          }),
        ),
        platforms: t.Optional(
          t.Array(t.String(), {
            description: 'The platforms an organization needs access to before the source is used.',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        type: t.Literal('gcs', { description: 'The source type, always `gcs`.' }),
        bucket: t.String({ description: 'The name of the Google Cloud Storage bucket.' }),
        client_email: t.String({
          description: 'The email address of the service account used for authentication.',
        }),
        private_key: t.Object(
          {
            'hidden-secret': t.Optional(
              t.Literal(true, {
                description: 'Always `true`. Marks a stored secret whose value is hidden.',
              }),
            ),
          },
          { description: 'A secret that is set. Its value is never returned.' },
        ),
        prefix: t.Optional(
          t.String({
            description:
              'The path prefix under which debug files are stored in the bucket or container.',
          }),
        ),
        id: t.String({ minLength: 1, description: 'The ID of the source.' }),
        name: t.Optional(t.String({ description: 'The human-readable name of the source.' })),
        layout: t.Object(
          {
            type: t.UnionEnum(
              [
                'native',
                'symstore',
                'symstore_index2',
                'ssqp',
                'unified',
                'debuginfod',
                'slashsymbols',
                'nnsymstore',
              ],
              {
                description: 'The directory layout, for example `native` or `symstore`.',
                default: undefined,
              },
            ),
            casing: t.Optional(
              t.UnionEnum(['lowercase', 'uppercase', 'default'], {
                description: 'The casing applied to file paths on the source.',
                default: undefined,
              }),
            ),
          },
          {
            additionalProperties: false,
            description: 'The directory layout the source uses to store debug files.',
          },
        ),
        filters: t.Optional(
          t.Object(
            {
              filetypes: t.Optional(
                t.Array(
                  t.UnionEnum(
                    [
                      'pe',
                      'pdb',
                      'portablepdb',
                      'mach_debug',
                      'mach_code',
                      'elf_debug',
                      'elf_code',
                      'wasm_debug',
                      'wasm_code',
                      'breakpad',
                      'sourcebundle',
                      'uuidmap',
                      'bcsymbolmap',
                      'il2cpp',
                      'proguard',
                      'dartsymbolmap',
                    ],
                    { default: undefined },
                  ),
                  {
                    description:
                      'The file types requested from the source. Empty means all file types.',
                  },
                ),
              ),
              path_patterns: t.Optional(
                t.Array(t.String(), {
                  description:
                    'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                }),
              ),
              requires_checksum: t.Optional(
                t.Boolean({
                  description: 'Whether requests to the source must include a debug checksum.',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'Restrictions on which debug files are requested from the source.',
            },
          ),
        ),
        is_public: t.Optional(
          t.Boolean({ description: 'Whether the source is a public symbol server.' }),
        ),
        has_index: t.Optional(
          t.Boolean({
            description: 'Whether the source provides an index of its debug files to Symbolicator.',
          }),
        ),
        platforms: t.Optional(
          t.Array(t.String(), {
            description: 'The platforms an organization needs access to before the source is used.',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        type: t.Literal('azure', { description: 'The source type, always `azure`.' }),
        account: t.String({
          pattern: '^[a-z0-9]{3,24}$',
          description: 'The name of the Azure storage account.',
        }),
        container: t.String({ description: 'The name of the Azure blob container.' }),
        tenant_id: t.String({ description: 'The Microsoft Entra tenant ID.' }),
        client_id: t.String({ description: 'The Microsoft Entra application (client) ID.' }),
        client_secret: t.Object(
          {
            'hidden-secret': t.Optional(
              t.Literal(true, {
                description: 'Always `true`. Marks a stored secret whose value is hidden.',
              }),
            ),
          },
          { description: 'A secret that is set. Its value is never returned.' },
        ),
        prefix: t.Optional(
          t.String({
            description:
              'The path prefix under which debug files are stored in the bucket or container.',
          }),
        ),
        id: t.String({ minLength: 1, description: 'The ID of the source.' }),
        name: t.Optional(t.String({ description: 'The human-readable name of the source.' })),
        layout: t.Object(
          {
            type: t.UnionEnum(
              [
                'native',
                'symstore',
                'symstore_index2',
                'ssqp',
                'unified',
                'debuginfod',
                'slashsymbols',
                'nnsymstore',
              ],
              {
                description: 'The directory layout, for example `native` or `symstore`.',
                default: undefined,
              },
            ),
            casing: t.Optional(
              t.UnionEnum(['lowercase', 'uppercase', 'default'], {
                description: 'The casing applied to file paths on the source.',
                default: undefined,
              }),
            ),
          },
          {
            additionalProperties: false,
            description: 'The directory layout the source uses to store debug files.',
          },
        ),
        filters: t.Optional(
          t.Object(
            {
              filetypes: t.Optional(
                t.Array(
                  t.UnionEnum(
                    [
                      'pe',
                      'pdb',
                      'portablepdb',
                      'mach_debug',
                      'mach_code',
                      'elf_debug',
                      'elf_code',
                      'wasm_debug',
                      'wasm_code',
                      'breakpad',
                      'sourcebundle',
                      'uuidmap',
                      'bcsymbolmap',
                      'il2cpp',
                      'proguard',
                      'dartsymbolmap',
                    ],
                    { default: undefined },
                  ),
                  {
                    description:
                      'The file types requested from the source. Empty means all file types.',
                  },
                ),
              ),
              path_patterns: t.Optional(
                t.Array(t.String(), {
                  description:
                    'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                }),
              ),
              requires_checksum: t.Optional(
                t.Boolean({
                  description: 'Whether requests to the source must include a debug checksum.',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'Restrictions on which debug files are requested from the source.',
            },
          ),
        ),
        is_public: t.Optional(
          t.Boolean({ description: 'Whether the source is a public symbol server.' }),
        ),
        has_index: t.Optional(
          t.Boolean({
            description: 'Whether the source provides an index of its debug files to Symbolicator.',
          }),
        ),
        platforms: t.Optional(
          t.Array(t.String(), {
            description: 'The platforms an organization needs access to before the source is used.',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        type: t.Literal('appStoreConnect', {
          description: 'The source type, always `appStoreConnect`.',
        }),
        id: t.String({ minLength: 1, description: 'The ID of the source.' }),
        name: t.String({ description: 'The human-readable name of the source.' }),
        appconnectIssuer: t.String({
          minLength: 36,
          maxLength: 36,
          description: 'The issuer ID of the App Store Connect API key.',
        }),
        appconnectKey: t.String({
          minLength: 2,
          maxLength: 20,
          description: 'The key ID of the App Store Connect API key.',
        }),
        appconnectPrivateKey: t.String({
          description: 'The private key of the App Store Connect API key.',
        }),
        appName: t.String({
          minLength: 1,
          maxLength: 512,
          description: 'The name of the app in App Store Connect.',
        }),
        appId: t.String({ minLength: 1, description: 'The ID of the app in App Store Connect.' }),
        bundleId: t.String({ minLength: 1, description: 'The bundle ID of the app.' }),
      },
      { additionalProperties: false },
    ),
  ]),
  addProjectSymbolSourceParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  addProjectSymbolSourceBody: t.Object({
    type: t.UnionEnum(['http', 'gcs', 's3', 'azure'], {
      description:
        'The type of the source.\n\n* `http` - SymbolServer (HTTP)\n* `gcs` - Google Cloud Storage\n* `s3` - Amazon S3\n* `azure` - Azure Blob Storage',
      default: undefined,
    }),
    name: t.String({ description: 'The human-readable name of the source.' }),
    id: t.Optional(
      t.String({
        description:
          "The internal ID of the source. Must be distinct from all other source IDs and cannot start with '`sentry:`'. If this is not provided, a new UUID will be generated.",
      }),
    ),
    layout: t.Optional(
      t.Object(
        {
          type: t.UnionEnum(
            [
              'native',
              'symstore',
              'symstore_index2',
              'ssqp',
              'unified',
              'debuginfod',
              'slashsymbols',
              'nnsymstore',
            ],
            {
              description:
                "The source's layout type.\n\n* `native`\n* `symstore`\n* `symstore_index2`\n* `ssqp`\n* `unified`\n* `debuginfod`\n* `slashsymbols`\n* `nnsymstore`",
              default: undefined,
            },
          ),
          casing: t.UnionEnum(['lowercase', 'uppercase', 'default'], {
            description: "The source's casing rules.\n\n* `lowercase`\n* `uppercase`\n* `default`",
            default: undefined,
          }),
        },
        {
          description:
            'Layout settings for the source. This is required for HTTP, GCS, and S3 sources.\n\n**`type`** ***(string)*** - The layout of the folder structure. The options are:\n- `native` - Platform-Specific (SymStore / GDB / LLVM)\n- `symstore` - Microsoft SymStore\n- `symstore_index2` - Microsoft SymStore (with index2.txt)\n- `ssqp` - Microsoft SSQP\n- `unified` - Unified Symbol Server Layout\n- `debuginfod` - debuginfod\n- `nnsymstore` - Nintendo Symbol Store\n\n**`casing`** ***(string)*** - The layout of the folder structure. The options are:\n- `default` - Default (mixed case)\n- `uppercase` - Uppercase\n- `lowercase` - Lowercase\n\n```json\n{\n    "layout": {\n        "type": "native"\n        "casing": "default"\n    }\n}\n```',
        },
      ),
    ),
    filters: t.Optional(
      t.Object(
        {
          filetypes: t.Optional(
            t.Array(
              t.UnionEnum(
                [
                  'pe',
                  'pdb',
                  'portablepdb',
                  'mach_debug',
                  'mach_code',
                  'elf_debug',
                  'elf_code',
                  'wasm_debug',
                  'wasm_code',
                  'breakpad',
                  'sourcebundle',
                  'uuidmap',
                  'bcsymbolmap',
                  'il2cpp',
                  'proguard',
                  'dartsymbolmap',
                ],
                {
                  description:
                    '* `pe`\n* `pdb`\n* `portablepdb`\n* `mach_debug`\n* `mach_code`\n* `elf_debug`\n* `elf_code`\n* `wasm_debug`\n* `wasm_code`\n* `breakpad`\n* `sourcebundle`\n* `uuidmap`\n* `bcsymbolmap`\n* `il2cpp`\n* `proguard`\n* `dartsymbolmap`',
                  default: undefined,
                },
              ),
              { description: 'The file types enabled for the source.' },
            ),
          ),
          path_patterns: t.Optional(
            t.Array(t.String(), {
              description: 'The debug and code file paths enabled for the source.',
            }),
          ),
          requires_checksum: t.Optional(
            t.Boolean({ description: 'Whether the source requires debug checksums.' }),
          ),
        },
        {
          description:
            'Filter settings for the source. This is optional for all sources.\n\n**`filetypes`** ***(list)*** - A list of file types that can be found on this source. If this is left empty, all file types will be enabled. The options are:\n- `pe` - Windows executable files\n- `pdb` - Windows debug files\n- `portablepdb` - .NET portable debug files\n- `mach_code` - MacOS executable files\n- `mach_debug` - MacOS debug files\n- `elf_code` - ELF executable files\n- `elf_debug` - ELF debug files\n- `wasm_code` - WASM executable files\n- `wasm_debug` - WASM debug files\n- `breakpad` - Breakpad symbol files\n- `sourcebundle` - Source code bundles\n- `uuidmap` - Apple UUID mapping files\n- `bcsymbolmap` - Apple bitcode symbol maps\n- `il2cpp` - Unity IL2CPP mapping files\n- `proguard` - ProGuard mapping files\n\n**`path_patterns`** ***(list)*** - A list of glob patterns to check against the debug and code file paths of debug files. Only files that match one of these patterns will be requested from the source. If this is left empty, no path-based filtering takes place.\n\n**`requires_checksum`** ***(boolean)*** - Whether this source requires a debug checksum to be sent with each request. Defaults to `false`.\n\n```json\n{\n    "filters": {\n        "filetypes": ["pe", "pdb", "portablepdb"],\n        "path_patterns": ["*ffmpeg*"]\n    }\n}\n```',
        },
      ),
    ),
    url: t.Optional(
      t.String({
        description: "The source's URL. Optional for HTTP sources, invalid for all others.",
      }),
    ),
    username: t.Optional(
      t.String({
        description:
          'The user name for accessing the source. Optional for HTTP sources, invalid for all others.',
      }),
    ),
    password: t.Optional(
      t.String({
        description:
          'The password for accessing the source. Optional for HTTP sources, invalid for all others.',
      }),
    ),
    bucket: t.Optional(
      t.String({
        description:
          'The GCS or S3 bucket where the source resides. Required for GCS and S3 source, invalid for HTTP sources.',
      }),
    ),
    region: t.Optional(
      t.UnionEnum(
        [
          'us-east-2',
          'us-east-1',
          'us-west-1',
          'us-west-2',
          'ap-east-1',
          'ap-south-1',
          'ap-northeast-2',
          'ap-southeast-1',
          'ap-southeast-2',
          'ap-northeast-1',
          'ca-central-1',
          'cn-north-1',
          'cn-northwest-1',
          'eu-central-1',
          'eu-west-1',
          'eu-west-2',
          'eu-west-3',
          'eu-north-1',
          'sa-east-1',
          'us-gov-east-1',
          'us-gov-west-1',
        ],
        {
          description:
            "The source's [S3 region](https://docs.aws.amazon.com/general/latest/gr/s3.html). Required for S3 sources, invalid for all others.\n\n* `us-east-2` - US East (Ohio)\n* `us-east-1` - US East (N. Virginia)\n* `us-west-1` - US West (N. California)\n* `us-west-2` - US West (Oregon)\n* `ap-east-1` - Asia Pacific (Hong Kong)\n* `ap-south-1` - Asia Pacific (Mumbai)\n* `ap-northeast-2` - Asia Pacific (Seoul)\n* `ap-southeast-1` - Asia Pacific (Singapore)\n* `ap-southeast-2` - Asia Pacific (Sydney)\n* `ap-northeast-1` - Asia Pacific (Tokyo)\n* `ca-central-1` - Canada (Central)\n* `cn-north-1` - China (Beijing)\n* `cn-northwest-1` - China (Ningxia)\n* `eu-central-1` - EU (Frankfurt)\n* `eu-west-1` - EU (Ireland)\n* `eu-west-2` - EU (London)\n* `eu-west-3` - EU (Paris)\n* `eu-north-1` - EU (Stockholm)\n* `sa-east-1` - South America (São Paulo)\n* `us-gov-east-1` - AWS GovCloud (US-East)\n* `us-gov-west-1` - AWS GovCloud (US)",
          default: undefined,
        },
      ),
    ),
    access_key: t.Optional(
      t.String({
        description:
          'The [AWS Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
      }),
    ),
    secret_key: t.Optional(
      t.String({
        description:
          'The [AWS Secret Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
      }),
    ),
    prefix: t.Optional(
      t.String({
        description:
          'The GCS, Azure or [S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html) prefix. Optional for GCS, Azure and S3 sources, invalid for HTTP.',
      }),
    ),
    client_email: t.Optional(
      t.String({
        description:
          'The GCS email address for authentication. Required for GCS sources, invalid for all others.',
      }),
    ),
    private_key: t.Optional(
      t.String({
        description:
          'The GCS private key. Required for GCS sources if not using impersonated tokens. Invalid for all others.',
      }),
    ),
    account: t.Optional(
      t.String({
        description:
          'The Azure storage account name. Required for Azure sources, invalid for all others.',
      }),
    ),
    container: t.Optional(
      t.String({
        description:
          'The Azure blob container name. Required for Azure sources, invalid for all others.',
      }),
    ),
    tenant_id: t.Optional(
      t.String({
        description:
          'The Microsoft Entra tenant ID. Required for Azure sources, invalid for all others.',
      }),
    ),
    client_id: t.Optional(
      t.String({
        description:
          'The Microsoft Entra application (client) ID. Required for Azure sources, invalid for all others.',
      }),
    ),
    client_secret: t.Optional(
      t.String({
        description:
          'The Microsoft Entra client secret. Required for Azure sources, invalid for all others.',
      }),
    ),
  }),
  addProjectSymbolSourceResponse201: t.Union([
    t.Object(
      {
        type: t.Literal('http', { description: 'The source type, always `http`.' }),
        url: t.String({ description: 'The base URL of the symbol server.' }),
        username: t.Optional(
          t.String({
            description: 'The user name for HTTP basic authentication with the symbol server.',
          }),
        ),
        password: t.Optional(
          t.Object(
            {
              'hidden-secret': t.Optional(
                t.Literal(true, {
                  description: 'Always `true`. Marks a stored secret whose value is hidden.',
                }),
              ),
            },
            { description: 'A secret that is set. Its value is never returned.' },
          ),
        ),
        id: t.String({ minLength: 1, description: 'The ID of the source.' }),
        name: t.Optional(t.String({ description: 'The human-readable name of the source.' })),
        layout: t.Object(
          {
            type: t.UnionEnum(
              [
                'native',
                'symstore',
                'symstore_index2',
                'ssqp',
                'unified',
                'debuginfod',
                'slashsymbols',
                'nnsymstore',
              ],
              {
                description: 'The directory layout, for example `native` or `symstore`.',
                default: undefined,
              },
            ),
            casing: t.Optional(
              t.UnionEnum(['lowercase', 'uppercase', 'default'], {
                description: 'The casing applied to file paths on the source.',
                default: undefined,
              }),
            ),
          },
          {
            additionalProperties: false,
            description: 'The directory layout the source uses to store debug files.',
          },
        ),
        filters: t.Optional(
          t.Object(
            {
              filetypes: t.Optional(
                t.Array(
                  t.UnionEnum(
                    [
                      'pe',
                      'pdb',
                      'portablepdb',
                      'mach_debug',
                      'mach_code',
                      'elf_debug',
                      'elf_code',
                      'wasm_debug',
                      'wasm_code',
                      'breakpad',
                      'sourcebundle',
                      'uuidmap',
                      'bcsymbolmap',
                      'il2cpp',
                      'proguard',
                      'dartsymbolmap',
                    ],
                    { default: undefined },
                  ),
                  {
                    description:
                      'The file types requested from the source. Empty means all file types.',
                  },
                ),
              ),
              path_patterns: t.Optional(
                t.Array(t.String(), {
                  description:
                    'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                }),
              ),
              requires_checksum: t.Optional(
                t.Boolean({
                  description: 'Whether requests to the source must include a debug checksum.',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'Restrictions on which debug files are requested from the source.',
            },
          ),
        ),
        is_public: t.Optional(
          t.Boolean({ description: 'Whether the source is a public symbol server.' }),
        ),
        has_index: t.Optional(
          t.Boolean({
            description: 'Whether the source provides an index of its debug files to Symbolicator.',
          }),
        ),
        platforms: t.Optional(
          t.Array(t.String(), {
            description: 'The platforms an organization needs access to before the source is used.',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        type: t.Literal('s3', { description: 'The source type, always `s3`.' }),
        bucket: t.String({ description: 'The name of the S3 bucket.' }),
        region: t.String({ description: 'The AWS region of the S3 bucket.' }),
        access_key: t.String({ description: 'The AWS access key ID.' }),
        secret_key: t.Object(
          {
            'hidden-secret': t.Optional(
              t.Literal(true, {
                description: 'Always `true`. Marks a stored secret whose value is hidden.',
              }),
            ),
          },
          { description: 'A secret that is set. Its value is never returned.' },
        ),
        prefix: t.Optional(
          t.String({
            description:
              'The path prefix under which debug files are stored in the bucket or container.',
          }),
        ),
        id: t.String({ minLength: 1, description: 'The ID of the source.' }),
        name: t.Optional(t.String({ description: 'The human-readable name of the source.' })),
        layout: t.Object(
          {
            type: t.UnionEnum(
              [
                'native',
                'symstore',
                'symstore_index2',
                'ssqp',
                'unified',
                'debuginfod',
                'slashsymbols',
                'nnsymstore',
              ],
              {
                description: 'The directory layout, for example `native` or `symstore`.',
                default: undefined,
              },
            ),
            casing: t.Optional(
              t.UnionEnum(['lowercase', 'uppercase', 'default'], {
                description: 'The casing applied to file paths on the source.',
                default: undefined,
              }),
            ),
          },
          {
            additionalProperties: false,
            description: 'The directory layout the source uses to store debug files.',
          },
        ),
        filters: t.Optional(
          t.Object(
            {
              filetypes: t.Optional(
                t.Array(
                  t.UnionEnum(
                    [
                      'pe',
                      'pdb',
                      'portablepdb',
                      'mach_debug',
                      'mach_code',
                      'elf_debug',
                      'elf_code',
                      'wasm_debug',
                      'wasm_code',
                      'breakpad',
                      'sourcebundle',
                      'uuidmap',
                      'bcsymbolmap',
                      'il2cpp',
                      'proguard',
                      'dartsymbolmap',
                    ],
                    { default: undefined },
                  ),
                  {
                    description:
                      'The file types requested from the source. Empty means all file types.',
                  },
                ),
              ),
              path_patterns: t.Optional(
                t.Array(t.String(), {
                  description:
                    'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                }),
              ),
              requires_checksum: t.Optional(
                t.Boolean({
                  description: 'Whether requests to the source must include a debug checksum.',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'Restrictions on which debug files are requested from the source.',
            },
          ),
        ),
        is_public: t.Optional(
          t.Boolean({ description: 'Whether the source is a public symbol server.' }),
        ),
        has_index: t.Optional(
          t.Boolean({
            description: 'Whether the source provides an index of its debug files to Symbolicator.',
          }),
        ),
        platforms: t.Optional(
          t.Array(t.String(), {
            description: 'The platforms an organization needs access to before the source is used.',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        type: t.Literal('gcs', { description: 'The source type, always `gcs`.' }),
        bucket: t.String({ description: 'The name of the Google Cloud Storage bucket.' }),
        client_email: t.String({
          description: 'The email address of the service account used for authentication.',
        }),
        private_key: t.Object(
          {
            'hidden-secret': t.Optional(
              t.Literal(true, {
                description: 'Always `true`. Marks a stored secret whose value is hidden.',
              }),
            ),
          },
          { description: 'A secret that is set. Its value is never returned.' },
        ),
        prefix: t.Optional(
          t.String({
            description:
              'The path prefix under which debug files are stored in the bucket or container.',
          }),
        ),
        id: t.String({ minLength: 1, description: 'The ID of the source.' }),
        name: t.Optional(t.String({ description: 'The human-readable name of the source.' })),
        layout: t.Object(
          {
            type: t.UnionEnum(
              [
                'native',
                'symstore',
                'symstore_index2',
                'ssqp',
                'unified',
                'debuginfod',
                'slashsymbols',
                'nnsymstore',
              ],
              {
                description: 'The directory layout, for example `native` or `symstore`.',
                default: undefined,
              },
            ),
            casing: t.Optional(
              t.UnionEnum(['lowercase', 'uppercase', 'default'], {
                description: 'The casing applied to file paths on the source.',
                default: undefined,
              }),
            ),
          },
          {
            additionalProperties: false,
            description: 'The directory layout the source uses to store debug files.',
          },
        ),
        filters: t.Optional(
          t.Object(
            {
              filetypes: t.Optional(
                t.Array(
                  t.UnionEnum(
                    [
                      'pe',
                      'pdb',
                      'portablepdb',
                      'mach_debug',
                      'mach_code',
                      'elf_debug',
                      'elf_code',
                      'wasm_debug',
                      'wasm_code',
                      'breakpad',
                      'sourcebundle',
                      'uuidmap',
                      'bcsymbolmap',
                      'il2cpp',
                      'proguard',
                      'dartsymbolmap',
                    ],
                    { default: undefined },
                  ),
                  {
                    description:
                      'The file types requested from the source. Empty means all file types.',
                  },
                ),
              ),
              path_patterns: t.Optional(
                t.Array(t.String(), {
                  description:
                    'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                }),
              ),
              requires_checksum: t.Optional(
                t.Boolean({
                  description: 'Whether requests to the source must include a debug checksum.',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'Restrictions on which debug files are requested from the source.',
            },
          ),
        ),
        is_public: t.Optional(
          t.Boolean({ description: 'Whether the source is a public symbol server.' }),
        ),
        has_index: t.Optional(
          t.Boolean({
            description: 'Whether the source provides an index of its debug files to Symbolicator.',
          }),
        ),
        platforms: t.Optional(
          t.Array(t.String(), {
            description: 'The platforms an organization needs access to before the source is used.',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        type: t.Literal('azure', { description: 'The source type, always `azure`.' }),
        account: t.String({
          pattern: '^[a-z0-9]{3,24}$',
          description: 'The name of the Azure storage account.',
        }),
        container: t.String({ description: 'The name of the Azure blob container.' }),
        tenant_id: t.String({ description: 'The Microsoft Entra tenant ID.' }),
        client_id: t.String({ description: 'The Microsoft Entra application (client) ID.' }),
        client_secret: t.Object(
          {
            'hidden-secret': t.Optional(
              t.Literal(true, {
                description: 'Always `true`. Marks a stored secret whose value is hidden.',
              }),
            ),
          },
          { description: 'A secret that is set. Its value is never returned.' },
        ),
        prefix: t.Optional(
          t.String({
            description:
              'The path prefix under which debug files are stored in the bucket or container.',
          }),
        ),
        id: t.String({ minLength: 1, description: 'The ID of the source.' }),
        name: t.Optional(t.String({ description: 'The human-readable name of the source.' })),
        layout: t.Object(
          {
            type: t.UnionEnum(
              [
                'native',
                'symstore',
                'symstore_index2',
                'ssqp',
                'unified',
                'debuginfod',
                'slashsymbols',
                'nnsymstore',
              ],
              {
                description: 'The directory layout, for example `native` or `symstore`.',
                default: undefined,
              },
            ),
            casing: t.Optional(
              t.UnionEnum(['lowercase', 'uppercase', 'default'], {
                description: 'The casing applied to file paths on the source.',
                default: undefined,
              }),
            ),
          },
          {
            additionalProperties: false,
            description: 'The directory layout the source uses to store debug files.',
          },
        ),
        filters: t.Optional(
          t.Object(
            {
              filetypes: t.Optional(
                t.Array(
                  t.UnionEnum(
                    [
                      'pe',
                      'pdb',
                      'portablepdb',
                      'mach_debug',
                      'mach_code',
                      'elf_debug',
                      'elf_code',
                      'wasm_debug',
                      'wasm_code',
                      'breakpad',
                      'sourcebundle',
                      'uuidmap',
                      'bcsymbolmap',
                      'il2cpp',
                      'proguard',
                      'dartsymbolmap',
                    ],
                    { default: undefined },
                  ),
                  {
                    description:
                      'The file types requested from the source. Empty means all file types.',
                  },
                ),
              ),
              path_patterns: t.Optional(
                t.Array(t.String(), {
                  description:
                    'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                }),
              ),
              requires_checksum: t.Optional(
                t.Boolean({
                  description: 'Whether requests to the source must include a debug checksum.',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'Restrictions on which debug files are requested from the source.',
            },
          ),
        ),
        is_public: t.Optional(
          t.Boolean({ description: 'Whether the source is a public symbol server.' }),
        ),
        has_index: t.Optional(
          t.Boolean({
            description: 'Whether the source provides an index of its debug files to Symbolicator.',
          }),
        ),
        platforms: t.Optional(
          t.Array(t.String(), {
            description: 'The platforms an organization needs access to before the source is used.',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        type: t.Literal('appStoreConnect', {
          description: 'The source type, always `appStoreConnect`.',
        }),
        id: t.String({ minLength: 1, description: 'The ID of the source.' }),
        name: t.String({ description: 'The human-readable name of the source.' }),
        appconnectIssuer: t.String({
          minLength: 36,
          maxLength: 36,
          description: 'The issuer ID of the App Store Connect API key.',
        }),
        appconnectKey: t.String({
          minLength: 2,
          maxLength: 20,
          description: 'The key ID of the App Store Connect API key.',
        }),
        appconnectPrivateKey: t.String({
          description: 'The private key of the App Store Connect API key.',
        }),
        appName: t.String({
          minLength: 1,
          maxLength: 512,
          description: 'The name of the app in App Store Connect.',
        }),
        appId: t.String({ minLength: 1, description: 'The ID of the app in App Store Connect.' }),
        bundleId: t.String({ minLength: 1, description: 'The bundle ID of the app.' }),
      },
      { additionalProperties: false },
    ),
  ]),
  deleteProjectSymbolSourceParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  deleteProjectSymbolSourceQuery: t.Object({ id: t.String() }),
  listProjectTeamsParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  listProjectTeamsQuery: t.Object({ cursor: t.Optional(t.String({ minLength: 1 })) }),
  listProjectTeamsResponse200: t.Array(
    t.Object({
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
    }),
  ),
  addProjectTeamParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    team_id_or_slug: t.String(),
  }),
  addProjectTeamResponse201: t.Object({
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
      description: 'Hex color code for the project, derived from its slug unless set explicitly',
    }),
    status: t.String({ description: 'Status of the project: active, deleted, or unknown' }),
    team: t.Optional(
      t.Object(
        {
          id: t.String({ pattern: '^[0-9]+$', description: 'ID of the team' }),
          name: t.String({ description: 'Name of the team' }),
          slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', description: 'Slug of the team' }),
        },
        { description: 'First team with access to the project; use teams instead' },
      ),
    ),
    teams: t.Array(
      t.Object({
        id: t.String({ pattern: '^[0-9]+$', description: 'ID of the team' }),
        name: t.String({ description: 'Name of the team' }),
        slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', description: 'Slug of the team' }),
      }),
      { description: 'Teams with access to the project' },
    ),
  }),
  deleteProjectTeamParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    team_id_or_slug: t.String(),
  }),
  deleteProjectTeamResponse200: t.Object({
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
      description: 'Hex color code for the project, derived from its slug unless set explicitly',
    }),
    status: t.String({ description: 'Status of the project: active, deleted, or unknown' }),
    team: t.Optional(
      t.Object(
        {
          id: t.String({ pattern: '^[0-9]+$', description: 'ID of the team' }),
          name: t.String({ description: 'Name of the team' }),
          slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', description: 'Slug of the team' }),
        },
        { description: 'First team with access to the project; use teams instead' },
      ),
    ),
    teams: t.Array(
      t.Object({
        id: t.String({ pattern: '^[0-9]+$', description: 'ID of the team' }),
        name: t.String({ description: 'Name of the team' }),
        slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', description: 'Slug of the team' }),
      }),
      { description: 'Teams with access to the project' },
    ),
  }),
  retrieveProjectTraceItemParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    item_id: t.String(),
  }),
  retrieveProjectTraceItemQuery: t.Object({
    trace_id: t.String(),
    item_type: t.UnionEnum(
      [
        'attachments',
        'logs',
        'occurrences',
        'preprod',
        'processing_errors',
        'profile_functions',
        'spans',
        'tracemetrics',
        'uptime_results',
      ],
      { default: undefined },
    ),
    routing_hint: t.Optional(t.String()),
    timestamp: t.Optional(t.Date()),
    statsPeriod: t.Optional(t.String()),
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
  }),
  retrieveProjectTraceItemResponse200: t.Object({
    itemId: t.String({
      description: 'The ID of the item. For a span, this is the 16-character span ID',
    }),
    timestamp: t.String({
      description: 'When the item happened, as an RFC 3339 UTC timestamp ending in `Z`',
    }),
    attributes: t.Array(
      t.Object({
        name: t.String({
          description:
            'The public name of the attribute, such as `severity`. A custom number or boolean attribute is named `tags[<name>,number]` or `tags[<name>,boolean]`',
        }),
        rawName: t.Optional(t.String({ description: 'The name the attribute is stored under' })),
        type: t.Union(
          [
            t.UnionEnum(['str', 'int', 'float', 'bool'], { default: undefined }),
            t.Literal('array'),
          ],
          {
            description:
              'The type of the attribute value: `str`, `int`, `float`, `bool` or `array`',
          },
        ),
        value: t.Union(
          [
            t.Number({ format: 'double' }),
            t.Boolean(),
            t.String(),
            t.Array(t.Union([t.Number({ format: 'double' }), t.Boolean(), t.String()])),
          ],
          {
            description:
              'The attribute value. An `int` value is a string, so 64-bit integers keep their precision. An `array` value is a list of values of one type',
          },
        ),
      }),
      { description: 'The attributes of the item, sorted by type and then by name' },
    ),
    meta: t.Record(
      t.String(),
      t.Union(
        [
          t.Union([t.Object({}), t.Null()]),
          t.Array(t.Unknown()),
          t.String(),
          t.Number(),
          t.Boolean(),
        ],
        { description: 'Any JSON value' },
      ),
      {
        description:
          'Processing metadata, keyed by attribute name, for attributes that were changed during ingestion, such as a value that was trimmed for length',
      },
    ),
    links: t.Union([
      t.Array(
        t.Object({
          itemId: t.String({ description: 'The ID of the linked span' }),
          traceId: t.String({ description: 'The ID of the trace the linked span belongs to' }),
          sampled: t.Optional(t.Boolean({ description: 'Whether the linked span was sampled' })),
          attributes: t.Optional(
            t.Array(
              t.Object({
                name: t.String({
                  description: 'The name of the link attribute, such as `sentry.link.type`',
                }),
                value: t.Union(
                  [
                    t.String(),
                    t.Integer({ maximum: 9007199254740991 }),
                    t.Number({ format: 'double' }),
                    t.Boolean(),
                  ],
                  { description: 'The link attribute value' },
                ),
                type: t.UnionEnum(['str', 'int', 'float', 'bool'], {
                  description: 'The type of the link attribute value',
                  default: undefined,
                }),
              }),
              {
                description:
                  "The attributes of the link. Attributes with values that aren't a string, number or boolean are left out",
              },
            ),
          ),
        }),
        { description: 'The span links of the item, or null if it has none' },
      ),
      t.Null(),
    ]),
    event: t.Optional(
      t.Object(
        {
          contexts: t.Optional(
            t.Union(
              [
                t.Union([t.Object({}), t.Null()]),
                t.Array(t.Unknown()),
                t.String(),
                t.Number(),
                t.Boolean(),
              ],
              { description: 'The contexts of the event the item came from' },
            ),
          ),
          extra: t.Optional(
            t.Union(
              [
                t.Union([t.Object({}), t.Null()]),
                t.Array(t.Unknown()),
                t.String(),
                t.Number(),
                t.Boolean(),
              ],
              { description: 'The extra data of the event the item came from' },
            ),
          ),
          breadcrumbs: t.Optional(
            t.Union(
              [
                t.Union([t.Object({}), t.Null()]),
                t.Array(t.Unknown()),
                t.String(),
                t.Number(),
                t.Boolean(),
              ],
              {
                description:
                  'The breadcrumbs of the event the item came from. Breadcrumb timestamps are ISO 8601 strings',
              },
            ),
          ),
        },
        {
          description:
            'Fields of the event the item came from that are stored with it. Only present when at least one of them is',
        },
      ),
    ),
  }),
  ListAProjectSUserFeedbackParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  ListAProjectSUserFeedbackQuery: t.Object({ cursor: t.Optional(t.String({ minLength: 1 })) }),
  ListAProjectSUserFeedbackResponse200: t.Array(
    t.Object({
      id: t.String({ description: 'ID of the feedback' }),
      eventID: t.String({ description: 'ID of the event the feedback is attached to' }),
      name: t.Union([
        t.String({
          description:
            "Name of the user who submitted the feedback. Falls back to the feedback's email address, then to the event user's name",
        }),
        t.Null(),
      ]),
      email: t.Union([
        t.String({
          description:
            "Email address of the user who submitted the feedback. Falls back to the event user's email address",
        }),
        t.Null(),
      ]),
      comments: t.String({ description: 'Comments the user submitted' }),
      dateCreated: t.Date({ description: 'When the feedback was submitted (ISO 8601)' }),
      user: t.Union([
        t.Object(
          {
            id: t.String({ description: 'ID of the user, as sent with the event' }),
            username: t.Union([
              t.String({ description: 'Username sent with the event' }),
              t.Null(),
            ]),
            email: t.Union([
              t.String({ description: 'Email address sent with the event' }),
              t.Null(),
            ]),
            name: t.Union([
              t.String({
                description:
                  'Display name of the user: the name, email address or username sent with the event, whichever is set first',
              }),
              t.Null(),
            ]),
            ipAddress: t.Union([
              t.String({ description: 'IP address sent with the event' }),
              t.Null(),
            ]),
            avatarUrl: t.Union([
              t.String({ description: "Gravatar URL for the user's email address" }),
              t.Null(),
            ]),
          },
          {
            description:
              "User recorded on the feedback's event. Null when the event isn't found or has no user",
          },
        ),
        t.Null(),
      ]),
      event: t.Object(
        {
          id: t.String({ description: 'ID of the event the feedback is attached to' }),
          eventID: t.String({ description: 'ID of the event the feedback is attached to' }),
        },
        { description: 'Event the feedback is attached to' },
      ),
      issue: t.Union([
        t.Object(
          {
            isUnhandled: t.Optional(
              t.Boolean({ description: 'Whether the issue includes unhandled events' }),
            ),
            count: t.Optional(t.String({ description: 'Total number of events in the issue' })),
            userCount: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Number of users affected by the issue',
              }),
            ),
            firstSeen: t.Optional(
              t.Union([
                t.Date({ description: 'When the issue was first seen (ISO 8601)' }),
                t.Null(),
              ]),
            ),
            lastSeen: t.Optional(
              t.Union([
                t.Date({ description: 'When the issue was last seen (ISO 8601)' }),
                t.Null(),
              ]),
            ),
            derivedData: t.Optional(
              t.Object(
                {
                  blocker: t.String({
                    description:
                      'Action that blocks progress on the issue: none, approve_root_cause, approve_plan, approve_code_changes or merge_pr',
                  }),
                  progress: t.String({
                    description:
                      'How far the issue is toward resolution: identified, assigned, diagnosed, fix_proposed or fix_applied',
                  }),
                  status: t.String({
                    description: 'Status of the issue from its action log: open or closed',
                  }),
                  viewCount: t.Integer({
                    maximum: 9007199254740991,
                    description: 'Number of times the issue was viewed',
                  }),
                  hasOpenFixPr: t.Boolean({
                    description: 'Whether an open pull request is linked to the issue',
                  }),
                  isAssigned: t.Boolean({ description: 'Whether the issue has an assignee' }),
                  hasRootCause: t.Boolean({
                    description: 'Whether a root cause was found for the issue',
                  }),
                  lastCompletedAutofixStep: t.String({
                    description:
                      'Furthest Autofix step completed: none, root_cause, solution, code_changes, pr_created or pr_iteration',
                  }),
                  lastProgressedAt: t.Union([
                    t.Date({ description: "When the issue's progress last advanced (ISO 8601)" }),
                    t.Null(),
                  ]),
                  impact: t.Optional(
                    t.Union([
                      t.Object(
                        {
                          score: t.Union([
                            t.Number({
                              format: 'double',
                              description:
                                "Estimated per-occurrence impact on the end user's capability from 0 to 100",
                            }),
                            t.Null(),
                          ]),
                          level: t.Union([
                            t.Union(
                              [
                                t.Literal('super_low'),
                                t.Literal('low'),
                                t.Literal('moderate'),
                                t.Literal('high'),
                                t.Literal('super_high'),
                                t.Null(),
                              ],
                              { description: 'Impact level derived from the assessment score' },
                            ),
                            t.Null(),
                          ]),
                          description: t.String({
                            description:
                              'Human-readable description of the capability affected by the issue',
                          }),
                          citations: t.Array(
                            t.Object({
                              reference: t.String({
                                description:
                                  'Stable identifier for the evidence supporting this claim',
                              }),
                              claim: t.String({
                                description:
                                  'Concise explanation of what the cited evidence establishes',
                              }),
                              source: t.String({
                                description:
                                  'The category of evidence cited, such as an event, trace, replay, or log',
                              }),
                            }),
                            {
                              description:
                                'Evidence-backed claims supporting the impact assessment',
                            },
                          ),
                          sourceEventId: t.String({
                            description:
                              'ID of the issue event used to generate the impact assessment',
                          }),
                        },
                        {
                          description:
                            "The issue's impact assessment, or null when no assessment is available",
                        },
                      ),
                      t.Null(),
                    ]),
                  ),
                },
                {
                  description:
                    'Additional data derived for the issue. Only included when requested with expand',
                },
              ),
            ),
            id: t.String({ pattern: '^[0-9]+$', description: 'ID of the issue' }),
            shareId: t.Union([
              t.String({
                description:
                  "ID used in the issue's public share URL. Null when the issue isn't shared",
              }),
              t.Null(),
            ]),
            shortId: t.Union([
              t.String({ description: 'Short ID of the issue, such as PROJECT-1A' }),
              t.Null(),
            ]),
            title: t.String({ description: 'Title of the issue' }),
            culprit: t.Union([
              t.String({ description: 'Function or module where the issue occurs' }),
              t.Null(),
            ]),
            permalink: t.String({ format: 'uri', description: 'URL of the issue in Sentry' }),
            logger: t.Union([t.String({ description: "Logger of the issue's events" }), t.Null()]),
            level: t.UnionEnum(
              ['sample', 'debug', 'info', 'warning', 'error', 'fatal', 'unknown'],
              { description: 'Severity level of the issue', default: undefined },
            ),
            status: t.UnionEnum(
              [
                'resolved',
                'ignored',
                'pending_deletion',
                'pending_merge',
                'reprocessing',
                'unresolved',
              ],
              { description: 'Issue status', default: undefined },
            ),
            statusDetails: t.Object(
              {
                ignoreCount: t.Optional(
                  t.Union([
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'Number of additional events after which the issue stops being ignored',
                    }),
                    t.Null(),
                  ]),
                ),
                ignoreUntil: t.Optional(
                  t.Union([
                    t.Date({ description: 'When the issue stops being ignored (ISO 8601)' }),
                    t.Null(),
                  ]),
                ),
                ignoreUserCount: t.Optional(
                  t.Union([
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'Number of additional affected users after which the issue stops being ignored',
                    }),
                    t.Null(),
                  ]),
                ),
                ignoreUserWindow: t.Optional(
                  t.Union([
                    t.Integer({
                      maximum: 9007199254740991,
                      description: 'Time window in minutes for ignoreUserCount',
                    }),
                    t.Null(),
                  ]),
                ),
                ignoreWindow: t.Optional(
                  t.Union([
                    t.Integer({
                      maximum: 9007199254740991,
                      description: 'Time window in minutes for ignoreCount',
                    }),
                    t.Null(),
                  ]),
                ),
                actor: t.Optional(
                  t.Union([
                    t.Object(
                      {
                        identities: t.Optional(
                          t.Array(
                            t.Object({
                              id: t.String({ description: 'SSO identity ID' }),
                              name: t.String({
                                description: "User's identifier at the auth provider",
                              }),
                              organization: t.Object(
                                {
                                  slug: t.String({ description: 'Organization slug' }),
                                  name: t.String({ description: 'Organization name' }),
                                },
                                { description: 'Organization the auth provider belongs to' },
                              ),
                              provider: t.Object(
                                {
                                  id: t.String({
                                    description: 'Auth provider key, such as google or saml2',
                                  }),
                                  name: t.String({
                                    description: 'Display name of the auth provider',
                                  }),
                                },
                                { description: 'Auth provider of the identity' },
                              ),
                              dateVerified: t.Date({
                                description:
                                  'When the identity was last verified by signing in through the auth provider',
                              }),
                              dateSynced: t.Date({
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
                                  t.String({
                                    description: 'URL of the avatar image, or null if none is set',
                                  }),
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
                                description:
                                  'Authenticator type, such as totp, sms, u2f or recovery',
                              }),
                              name: t.String({
                                description: 'Display name of the authenticator type',
                              }),
                              dateCreated: t.Date({
                                description: 'When the authenticator was added',
                              }),
                              dateUsed: t.Union([
                                t.Date({
                                  description: 'When the authenticator was last used, or null',
                                }),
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
                        avatarUrl: t.String({
                          description: 'Gravatar URL for the primary email address',
                        }),
                        isActive: t.Boolean({ description: 'Whether the account is active' }),
                        isSuspended: t.Boolean({
                          description:
                            "Whether the account is suspended. Suspended users can't sign in",
                        }),
                        hasPasswordAuth: t.Boolean({
                          description: 'Whether the user has a password set',
                        }),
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
                            is_verified: t.Boolean({
                              description: 'Whether the email address is verified',
                            }),
                          }),
                          {
                            description:
                              'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                          },
                        ),
                      },
                      { description: 'User who ignored or resolved the issue' },
                    ),
                    t.Null(),
                  ]),
                ),
                inNextRelease: t.Optional(
                  t.Boolean({ description: 'Whether the issue is resolved in the next release' }),
                ),
                inRelease: t.Optional(
                  t.String({ description: 'Version of the release the issue is resolved in' }),
                ),
                inCommit: t.Optional(t.String({ description: 'Commit the issue is resolved in' })),
                pendingEvents: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Number of events still waiting to be reprocessed',
                  }),
                ),
                info: t.Optional(
                  t.Union([
                    t.Object(
                      {
                        dateCreated: t.String({
                          description: 'When reprocessing started (ISO 8601)',
                        }),
                        syncCount: t.Integer({
                          maximum: 9007199254740991,
                          description: 'Number of events in the issue when reprocessing started',
                        }),
                        totalEvents: t.Integer({
                          maximum: 9007199254740991,
                          description:
                            'Number of events to reprocess, at most the requested maximum',
                        }),
                      },
                      { description: 'Reprocessing progress details' },
                    ),
                    t.Null(),
                  ]),
                ),
              },
              {
                description:
                  "Details of the issue's status, such as when an ignore expires or which release resolves it",
              },
            ),
            substatus: t.Union([
              t.Union(
                [
                  t.Literal('archived_until_escalating'),
                  t.Literal('archived_until_condition_met'),
                  t.Literal('archived_forever'),
                  t.Literal('escalating'),
                  t.Literal('ongoing'),
                  t.Literal('regressed'),
                  t.Literal('new'),
                  t.Null(),
                ],
                { description: 'Substatus of the issue, such as ongoing, regressed or escalating' },
              ),
              t.Null(),
            ]),
            isPublic: t.Boolean({ description: 'Whether the issue is shared publicly' }),
            platform: t.Union([
              t.String({ description: "Platform of the issue's events" }),
              t.Null(),
            ]),
            priority: t.Union([
              t.Union([t.Literal('low'), t.Literal('medium'), t.Literal('high'), t.Null()], {
                description: 'Priority of the issue: high, medium or low',
              }),
              t.Null(),
            ]),
            priorityLockedAt: t.Union([
              t.Date({
                description:
                  'When the priority was last set manually, which stops automatic priority updates (ISO 8601)',
              }),
              t.Null(),
            ]),
            seerFixabilityScore: t.Union([
              t.Number({
                format: 'double',
                description: "Seer's score for how likely the issue is to be fixable",
              }),
              t.Null(),
            ]),
            seerAutofixLastTriggered: t.Union([
              t.Date({
                description: 'When Seer Autofix was last triggered for the issue (ISO 8601)',
              }),
              t.Null(),
            ]),
            seerExplorerAutofixLastTriggered: t.Union([
              t.Date({
                description:
                  'When the Seer explorer agent last completed an Autofix step for the issue (ISO 8601)',
              }),
              t.Null(),
            ]),
            project: t.Object(
              {
                id: t.String({ pattern: '^[0-9]+$', description: 'ID of the project' }),
                name: t.String({ description: 'Name of the project' }),
                slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', description: 'Slug of the project' }),
                platform: t.Union([t.String({ description: 'Platform of the project' }), t.Null()]),
              },
              { description: 'Project the issue belongs to' },
            ),
            type: t.UnionEnum(
              [
                'default',
                'error',
                'csp',
                'nel',
                'hpkp',
                'expectct',
                'expectstaple',
                'transaction',
                'generic',
                'feedback',
              ],
              {
                description: 'Event type of the issue, such as error or default',
                default: undefined,
              },
            ),
            issueType: t.String({
              description: 'Issue type, such as error or performance_n_plus_one_db_queries',
            }),
            issueCategory: t.String({
              description: 'Issue category, such as error or performance',
            }),
            metadata: t.Object(
              {
                title: t.Optional(
                  t.String({ description: 'Title of default and issue platform events' }),
                ),
                value: t.Optional(
                  t.String({ description: 'Exception value, or the subtitle of an issue' }),
                ),
                type: t.Optional(t.String({ description: 'Exception type of error events' })),
                synthetic: t.Optional(
                  t.Boolean({
                    description:
                      'Whether the SDK fabricated the exception to carry a stacktrace, so its type is a platform label rather than what went wrong',
                  }),
                ),
                filename: t.Optional(
                  t.String({ description: 'File of the frame where the error happened' }),
                ),
                function: t.Optional(
                  t.String({ description: 'Function of the frame where the error happened' }),
                ),
                message: t.Optional(
                  t.String({ description: 'Message of default, security and feedback events' }),
                ),
                uri: t.Optional(t.String({ description: 'URI that a CSP report blocked' })),
                directive: t.Optional(t.String({ description: 'CSP directive that was violated' })),
                origin: t.Optional(
                  t.String({
                    description: 'Host name of HPKP, Expect-CT and Expect-Staple reports',
                  }),
                ),
                name: t.Optional(
                  t.String({ description: 'Name of the person who sent user feedback' }),
                ),
                contact_email: t.Optional(
                  t.String({ description: 'Email of the person who sent user feedback' }),
                ),
                source: t.Optional(
                  t.String({ description: 'Where user feedback came from, such as a widget' }),
                ),
                in_app_frame_mix: t.Optional(
                  t.String({
                    description: 'Whether the stacktrace has in-app frames, system frames or both',
                  }),
                ),
                stripped_crash: t.Optional(
                  t.Boolean({
                    description:
                      'Whether a crash report was dropped because the issue already stores the most allowed',
                  }),
                ),
                sdk: t.Optional(
                  t.Object(
                    {
                      name: t.String({ description: 'Name of the SDK, or unknown' }),
                      name_normalized: t.String({
                        description: 'Name of the SDK, normalized for grouping',
                      }),
                    },
                    { description: "SDK of the issue's first event" },
                  ),
                ),
                severity: t.Optional(
                  t.Number({
                    format: 'double',
                    description: "Severity score of the issue's first event",
                  }),
                ),
                severity_reason: t.Optional(
                  t.String({ description: 'Why the severity score is what it is' }),
                ),
                initial_priority: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Priority the issue was created with',
                  }),
                ),
              },
              { description: 'Issue metadata' },
            ),
            numComments: t.Integer({
              maximum: 9007199254740991,
              description: 'Number of comments on the issue',
            }),
            assignedTo: t.Union([
              t.Object(
                {
                  type: t.UnionEnum(['user', 'team'], {
                    description: 'Whether the actor is a user or a team',
                    default: undefined,
                  }),
                  id: t.String({ description: 'ID of the user or team' }),
                  name: t.String({ description: 'Display name of the user, or slug of the team' }),
                  email: t.Optional(
                    t.String({ description: 'Email address of the user. Only set for users' }),
                  ),
                },
                { description: 'User or team the issue is assigned to' },
              ),
              t.Null(),
            ]),
            isBookmarked: t.Boolean({
              description: 'Whether the requesting user bookmarked the issue',
            }),
            isSubscribed: t.Boolean({
              description: 'Whether the requesting user is subscribed to the issue',
            }),
            subscriptionDetails: t.Union([
              t.Object(
                {
                  disabled: t.Optional(
                    t.Boolean({
                      description:
                        'Whether the requesting user turned off notifications for the issue',
                    }),
                  ),
                  reason: t.Optional(
                    t.String({
                      description:
                        'Why the requesting user is subscribed: commented, assigned, bookmarked, changed_status, mentioned or unknown',
                    }),
                  ),
                },
                { description: 'Why the requesting user is subscribed to the issue' },
              ),
              t.Null(),
            ]),
            hasSeen: t.Boolean({
              description: 'Whether the requesting user has seen the issue since it last occurred',
            }),
            annotations: t.Array(
              t.Object({
                displayName: t.String({ description: 'Display name of the linked external issue' }),
                url: t.String({ description: 'URL of the linked external issue' }),
              }),
              { description: 'External issues linked to the issue' },
            ),
          },
          {
            description:
              "Issue the feedback's event belongs to. Null when the feedback isn't linked to an issue",
          },
        ),
        t.Null(),
      ]),
    }),
  ),
  SubmitUserFeedbackParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  SubmitUserFeedbackBody: t.Object({
    name: t.String({ maxLength: 128, description: "User's name." }),
    email: t.String({ format: 'email', maxLength: 75, description: "User's email address." }),
    comments: t.String({ maxLength: 4096, description: 'Comments supplied by user.' }),
    event_id: t.String({
      maxLength: 32,
      description:
        'The event ID. This can be retrieved from the [beforeSend callback](https://docs.sentry.io/platforms/javascript/configuration/filtering/#using-beforesend).',
    }),
  }),
  SubmitUserFeedbackResponse200: t.Object({
    id: t.String({ description: 'ID of the feedback' }),
    eventID: t.String({ description: 'ID of the event the feedback is attached to' }),
    name: t.Union([
      t.String({
        description:
          "Name of the user who submitted the feedback. Falls back to the feedback's email address, then to the event user's name",
      }),
      t.Null(),
    ]),
    email: t.Union([
      t.String({
        description:
          "Email address of the user who submitted the feedback. Falls back to the event user's email address",
      }),
      t.Null(),
    ]),
    comments: t.String({ description: 'Comments the user submitted' }),
    dateCreated: t.Date({ description: 'When the feedback was submitted (ISO 8601)' }),
    user: t.Union([
      t.Object(
        {
          id: t.String({ description: 'ID of the user, as sent with the event' }),
          username: t.Union([t.String({ description: 'Username sent with the event' }), t.Null()]),
          email: t.Union([
            t.String({ description: 'Email address sent with the event' }),
            t.Null(),
          ]),
          name: t.Union([
            t.String({
              description:
                'Display name of the user: the name, email address or username sent with the event, whichever is set first',
            }),
            t.Null(),
          ]),
          ipAddress: t.Union([
            t.String({ description: 'IP address sent with the event' }),
            t.Null(),
          ]),
          avatarUrl: t.Union([
            t.String({ description: "Gravatar URL for the user's email address" }),
            t.Null(),
          ]),
        },
        {
          description:
            "User recorded on the feedback's event. Null when the event isn't found or has no user",
        },
      ),
      t.Null(),
    ]),
    event: t.Object(
      {
        id: t.String({ description: 'ID of the event the feedback is attached to' }),
        eventID: t.String({ description: 'ID of the event the feedback is attached to' }),
      },
      { description: 'Event the feedback is attached to' },
    ),
    issue: t.Union([
      t.Object(
        {
          isUnhandled: t.Optional(
            t.Boolean({ description: 'Whether the issue includes unhandled events' }),
          ),
          count: t.Optional(t.String({ description: 'Total number of events in the issue' })),
          userCount: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Number of users affected by the issue',
            }),
          ),
          firstSeen: t.Optional(
            t.Union([
              t.Date({ description: 'When the issue was first seen (ISO 8601)' }),
              t.Null(),
            ]),
          ),
          lastSeen: t.Optional(
            t.Union([t.Date({ description: 'When the issue was last seen (ISO 8601)' }), t.Null()]),
          ),
          derivedData: t.Optional(
            t.Object(
              {
                blocker: t.String({
                  description:
                    'Action that blocks progress on the issue: none, approve_root_cause, approve_plan, approve_code_changes or merge_pr',
                }),
                progress: t.String({
                  description:
                    'How far the issue is toward resolution: identified, assigned, diagnosed, fix_proposed or fix_applied',
                }),
                status: t.String({
                  description: 'Status of the issue from its action log: open or closed',
                }),
                viewCount: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Number of times the issue was viewed',
                }),
                hasOpenFixPr: t.Boolean({
                  description: 'Whether an open pull request is linked to the issue',
                }),
                isAssigned: t.Boolean({ description: 'Whether the issue has an assignee' }),
                hasRootCause: t.Boolean({
                  description: 'Whether a root cause was found for the issue',
                }),
                lastCompletedAutofixStep: t.String({
                  description:
                    'Furthest Autofix step completed: none, root_cause, solution, code_changes, pr_created or pr_iteration',
                }),
                lastProgressedAt: t.Union([
                  t.Date({ description: "When the issue's progress last advanced (ISO 8601)" }),
                  t.Null(),
                ]),
                impact: t.Optional(
                  t.Union([
                    t.Object(
                      {
                        score: t.Union([
                          t.Number({
                            format: 'double',
                            description:
                              "Estimated per-occurrence impact on the end user's capability from 0 to 100",
                          }),
                          t.Null(),
                        ]),
                        level: t.Union([
                          t.Union(
                            [
                              t.Literal('super_low'),
                              t.Literal('low'),
                              t.Literal('moderate'),
                              t.Literal('high'),
                              t.Literal('super_high'),
                              t.Null(),
                            ],
                            { description: 'Impact level derived from the assessment score' },
                          ),
                          t.Null(),
                        ]),
                        description: t.String({
                          description:
                            'Human-readable description of the capability affected by the issue',
                        }),
                        citations: t.Array(
                          t.Object({
                            reference: t.String({
                              description:
                                'Stable identifier for the evidence supporting this claim',
                            }),
                            claim: t.String({
                              description:
                                'Concise explanation of what the cited evidence establishes',
                            }),
                            source: t.String({
                              description:
                                'The category of evidence cited, such as an event, trace, replay, or log',
                            }),
                          }),
                          {
                            description: 'Evidence-backed claims supporting the impact assessment',
                          },
                        ),
                        sourceEventId: t.String({
                          description:
                            'ID of the issue event used to generate the impact assessment',
                        }),
                      },
                      {
                        description:
                          "The issue's impact assessment, or null when no assessment is available",
                      },
                    ),
                    t.Null(),
                  ]),
                ),
              },
              {
                description:
                  'Additional data derived for the issue. Only included when requested with expand',
              },
            ),
          ),
          id: t.String({ pattern: '^[0-9]+$', description: 'ID of the issue' }),
          shareId: t.Union([
            t.String({
              description:
                "ID used in the issue's public share URL. Null when the issue isn't shared",
            }),
            t.Null(),
          ]),
          shortId: t.Union([
            t.String({ description: 'Short ID of the issue, such as PROJECT-1A' }),
            t.Null(),
          ]),
          title: t.String({ description: 'Title of the issue' }),
          culprit: t.Union([
            t.String({ description: 'Function or module where the issue occurs' }),
            t.Null(),
          ]),
          permalink: t.String({ format: 'uri', description: 'URL of the issue in Sentry' }),
          logger: t.Union([t.String({ description: "Logger of the issue's events" }), t.Null()]),
          level: t.UnionEnum(['sample', 'debug', 'info', 'warning', 'error', 'fatal', 'unknown'], {
            description: 'Severity level of the issue',
            default: undefined,
          }),
          status: t.UnionEnum(
            [
              'resolved',
              'ignored',
              'pending_deletion',
              'pending_merge',
              'reprocessing',
              'unresolved',
            ],
            { description: 'Issue status', default: undefined },
          ),
          statusDetails: t.Object(
            {
              ignoreCount: t.Optional(
                t.Union([
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'Number of additional events after which the issue stops being ignored',
                  }),
                  t.Null(),
                ]),
              ),
              ignoreUntil: t.Optional(
                t.Union([
                  t.Date({ description: 'When the issue stops being ignored (ISO 8601)' }),
                  t.Null(),
                ]),
              ),
              ignoreUserCount: t.Optional(
                t.Union([
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'Number of additional affected users after which the issue stops being ignored',
                  }),
                  t.Null(),
                ]),
              ),
              ignoreUserWindow: t.Optional(
                t.Union([
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Time window in minutes for ignoreUserCount',
                  }),
                  t.Null(),
                ]),
              ),
              ignoreWindow: t.Optional(
                t.Union([
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Time window in minutes for ignoreCount',
                  }),
                  t.Null(),
                ]),
              ),
              actor: t.Optional(
                t.Union([
                  t.Object(
                    {
                      identities: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.String({ description: 'SSO identity ID' }),
                            name: t.String({
                              description: "User's identifier at the auth provider",
                            }),
                            organization: t.Object(
                              {
                                slug: t.String({ description: 'Organization slug' }),
                                name: t.String({ description: 'Organization name' }),
                              },
                              { description: 'Organization the auth provider belongs to' },
                            ),
                            provider: t.Object(
                              {
                                id: t.String({
                                  description: 'Auth provider key, such as google or saml2',
                                }),
                                name: t.String({
                                  description: 'Display name of the auth provider',
                                }),
                              },
                              { description: 'Auth provider of the identity' },
                            ),
                            dateVerified: t.Date({
                              description:
                                'When the identity was last verified by signing in through the auth provider',
                            }),
                            dateSynced: t.Date({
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
                                t.String({
                                  description: 'URL of the avatar image, or null if none is set',
                                }),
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
                            name: t.String({
                              description: 'Display name of the authenticator type',
                            }),
                            dateCreated: t.Date({
                              description: 'When the authenticator was added',
                            }),
                            dateUsed: t.Union([
                              t.Date({
                                description: 'When the authenticator was last used, or null',
                              }),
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
                      avatarUrl: t.String({
                        description: 'Gravatar URL for the primary email address',
                      }),
                      isActive: t.Boolean({ description: 'Whether the account is active' }),
                      isSuspended: t.Boolean({
                        description:
                          "Whether the account is suspended. Suspended users can't sign in",
                      }),
                      hasPasswordAuth: t.Boolean({
                        description: 'Whether the user has a password set',
                      }),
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
                          is_verified: t.Boolean({
                            description: 'Whether the email address is verified',
                          }),
                        }),
                        {
                          description:
                            'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                        },
                      ),
                    },
                    { description: 'User who ignored or resolved the issue' },
                  ),
                  t.Null(),
                ]),
              ),
              inNextRelease: t.Optional(
                t.Boolean({ description: 'Whether the issue is resolved in the next release' }),
              ),
              inRelease: t.Optional(
                t.String({ description: 'Version of the release the issue is resolved in' }),
              ),
              inCommit: t.Optional(t.String({ description: 'Commit the issue is resolved in' })),
              pendingEvents: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Number of events still waiting to be reprocessed',
                }),
              ),
              info: t.Optional(
                t.Union([
                  t.Object(
                    {
                      dateCreated: t.String({
                        description: 'When reprocessing started (ISO 8601)',
                      }),
                      syncCount: t.Integer({
                        maximum: 9007199254740991,
                        description: 'Number of events in the issue when reprocessing started',
                      }),
                      totalEvents: t.Integer({
                        maximum: 9007199254740991,
                        description: 'Number of events to reprocess, at most the requested maximum',
                      }),
                    },
                    { description: 'Reprocessing progress details' },
                  ),
                  t.Null(),
                ]),
              ),
            },
            {
              description:
                "Details of the issue's status, such as when an ignore expires or which release resolves it",
            },
          ),
          substatus: t.Union([
            t.Union(
              [
                t.Literal('archived_until_escalating'),
                t.Literal('archived_until_condition_met'),
                t.Literal('archived_forever'),
                t.Literal('escalating'),
                t.Literal('ongoing'),
                t.Literal('regressed'),
                t.Literal('new'),
                t.Null(),
              ],
              { description: 'Substatus of the issue, such as ongoing, regressed or escalating' },
            ),
            t.Null(),
          ]),
          isPublic: t.Boolean({ description: 'Whether the issue is shared publicly' }),
          platform: t.Union([
            t.String({ description: "Platform of the issue's events" }),
            t.Null(),
          ]),
          priority: t.Union([
            t.Union([t.Literal('low'), t.Literal('medium'), t.Literal('high'), t.Null()], {
              description: 'Priority of the issue: high, medium or low',
            }),
            t.Null(),
          ]),
          priorityLockedAt: t.Union([
            t.Date({
              description:
                'When the priority was last set manually, which stops automatic priority updates (ISO 8601)',
            }),
            t.Null(),
          ]),
          seerFixabilityScore: t.Union([
            t.Number({
              format: 'double',
              description: "Seer's score for how likely the issue is to be fixable",
            }),
            t.Null(),
          ]),
          seerAutofixLastTriggered: t.Union([
            t.Date({
              description: 'When Seer Autofix was last triggered for the issue (ISO 8601)',
            }),
            t.Null(),
          ]),
          seerExplorerAutofixLastTriggered: t.Union([
            t.Date({
              description:
                'When the Seer explorer agent last completed an Autofix step for the issue (ISO 8601)',
            }),
            t.Null(),
          ]),
          project: t.Object(
            {
              id: t.String({ pattern: '^[0-9]+$', description: 'ID of the project' }),
              name: t.String({ description: 'Name of the project' }),
              slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', description: 'Slug of the project' }),
              platform: t.Union([t.String({ description: 'Platform of the project' }), t.Null()]),
            },
            { description: 'Project the issue belongs to' },
          ),
          type: t.UnionEnum(
            [
              'default',
              'error',
              'csp',
              'nel',
              'hpkp',
              'expectct',
              'expectstaple',
              'transaction',
              'generic',
              'feedback',
            ],
            {
              description: 'Event type of the issue, such as error or default',
              default: undefined,
            },
          ),
          issueType: t.String({
            description: 'Issue type, such as error or performance_n_plus_one_db_queries',
          }),
          issueCategory: t.String({ description: 'Issue category, such as error or performance' }),
          metadata: t.Object(
            {
              title: t.Optional(
                t.String({ description: 'Title of default and issue platform events' }),
              ),
              value: t.Optional(
                t.String({ description: 'Exception value, or the subtitle of an issue' }),
              ),
              type: t.Optional(t.String({ description: 'Exception type of error events' })),
              synthetic: t.Optional(
                t.Boolean({
                  description:
                    'Whether the SDK fabricated the exception to carry a stacktrace, so its type is a platform label rather than what went wrong',
                }),
              ),
              filename: t.Optional(
                t.String({ description: 'File of the frame where the error happened' }),
              ),
              function: t.Optional(
                t.String({ description: 'Function of the frame where the error happened' }),
              ),
              message: t.Optional(
                t.String({ description: 'Message of default, security and feedback events' }),
              ),
              uri: t.Optional(t.String({ description: 'URI that a CSP report blocked' })),
              directive: t.Optional(t.String({ description: 'CSP directive that was violated' })),
              origin: t.Optional(
                t.String({ description: 'Host name of HPKP, Expect-CT and Expect-Staple reports' }),
              ),
              name: t.Optional(
                t.String({ description: 'Name of the person who sent user feedback' }),
              ),
              contact_email: t.Optional(
                t.String({ description: 'Email of the person who sent user feedback' }),
              ),
              source: t.Optional(
                t.String({ description: 'Where user feedback came from, such as a widget' }),
              ),
              in_app_frame_mix: t.Optional(
                t.String({
                  description: 'Whether the stacktrace has in-app frames, system frames or both',
                }),
              ),
              stripped_crash: t.Optional(
                t.Boolean({
                  description:
                    'Whether a crash report was dropped because the issue already stores the most allowed',
                }),
              ),
              sdk: t.Optional(
                t.Object(
                  {
                    name: t.String({ description: 'Name of the SDK, or unknown' }),
                    name_normalized: t.String({
                      description: 'Name of the SDK, normalized for grouping',
                    }),
                  },
                  { description: "SDK of the issue's first event" },
                ),
              ),
              severity: t.Optional(
                t.Number({
                  format: 'double',
                  description: "Severity score of the issue's first event",
                }),
              ),
              severity_reason: t.Optional(
                t.String({ description: 'Why the severity score is what it is' }),
              ),
              initial_priority: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Priority the issue was created with',
                }),
              ),
            },
            { description: 'Issue metadata' },
          ),
          numComments: t.Integer({
            maximum: 9007199254740991,
            description: 'Number of comments on the issue',
          }),
          assignedTo: t.Union([
            t.Object(
              {
                type: t.UnionEnum(['user', 'team'], {
                  description: 'Whether the actor is a user or a team',
                  default: undefined,
                }),
                id: t.String({ description: 'ID of the user or team' }),
                name: t.String({ description: 'Display name of the user, or slug of the team' }),
                email: t.Optional(
                  t.String({ description: 'Email address of the user. Only set for users' }),
                ),
              },
              { description: 'User or team the issue is assigned to' },
            ),
            t.Null(),
          ]),
          isBookmarked: t.Boolean({
            description: 'Whether the requesting user bookmarked the issue',
          }),
          isSubscribed: t.Boolean({
            description: 'Whether the requesting user is subscribed to the issue',
          }),
          subscriptionDetails: t.Union([
            t.Object(
              {
                disabled: t.Optional(
                  t.Boolean({
                    description:
                      'Whether the requesting user turned off notifications for the issue',
                  }),
                ),
                reason: t.Optional(
                  t.String({
                    description:
                      'Why the requesting user is subscribed: commented, assigned, bookmarked, changed_status, mentioned or unknown',
                  }),
                ),
              },
              { description: 'Why the requesting user is subscribed to the issue' },
            ),
            t.Null(),
          ]),
          hasSeen: t.Boolean({
            description: 'Whether the requesting user has seen the issue since it last occurred',
          }),
          annotations: t.Array(
            t.Object({
              displayName: t.String({ description: 'Display name of the linked external issue' }),
              url: t.String({ description: 'URL of the linked external issue' }),
            }),
            { description: 'External issues linked to the issue' },
          ),
        },
        {
          description:
            "Issue the feedback's event belongs to. Null when the feedback isn't linked to an issue",
        },
      ),
      t.Null(),
    ]),
  }),
  listProjectUsersParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  listProjectUsersQuery: t.Object({
    query: t.Optional(t.String()),
    cursor: t.Optional(t.String({ minLength: 1 })),
  }),
  listProjectUsersResponse200: t.Array(
    t.Object({
      id: t.Union([
        t.String({
          description: 'ID of the legacy EventUser record. Null for users built from events',
        }),
        t.Null(),
      ]),
      tagValue: t.Union([
        t.String({
          description:
            'Value of the user tag that matches the user, such as id:123 or email:jane@example.com',
        }),
        t.Null(),
      ]),
      identifier: t.Union(
        [t.Integer({ maximum: 9007199254740991 }), t.String(), t.Union([t.Null(), t.Null()])],
        { description: 'ID the SDK sent for the user' },
      ),
      username: t.Union([
        t.String({ description: 'Username the SDK sent for the user' }),
        t.Null(),
      ]),
      email: t.Union([
        t.String({ description: 'Email address the SDK sent for the user' }),
        t.Null(),
      ]),
      name: t.Union([t.String({ description: 'Display name of the user' }), t.Null()]),
      ipAddress: t.Union([t.String({ description: 'IP address of the user' }), t.Null()]),
      avatarUrl: t.String({ description: "Gravatar URL of the user's email address" }),
      hash: t.Union([
        t.String({
          description:
            'MD5 hash of the first set user attribute: id, username, email or IP address',
        }),
        t.Null(),
      ]),
      dateCreated: t.Union([t.Date({ description: 'Legacy field, always null' }), t.Null()]),
    }),
  ),
  ListATagSValuesParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    key: t.String(),
  }),
  ListATagSValuesQuery: t.Object({ cursor: t.Optional(t.String()) }),
  ListATagSValuesResponse200: t.Array(
    t.Object({
      name: t.String({
        description:
          'The display label of the tag value. For the `sentry:user` tag, the `id:`, `email:`, `username:` or `ip:` prefix is removed.',
      }),
    }),
  ),
  ListAProjectSServiceHooksParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  ListAProjectSServiceHooksQuery: t.Object({ cursor: t.Optional(t.String()) }),
  ListAProjectSServiceHooksResponse200: t.Array(
    t.Object({
      dateCreated: t.String({ description: 'When the service hook was created (ISO 8601).' }),
      events: t.Array(t.String(), {
        description:
          'The events the service hook is subscribed to, such as `event.alert` and `event.created`.',
      }),
      id: t.String({ description: 'The ID of the service hook.' }),
      secret: t.String({
        description: 'The secret used to sign the requests that Sentry sends to the hook URL.',
      }),
      status: t.String({
        description: 'The status of the service hook, such as `active` or `disabled`.',
      }),
      url: t.String({ description: 'The URL that receives the service hook requests.' }),
    }),
  ),
  RegisterANewServiceHookParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  RegisterANewServiceHookBody: t.Object({
    url: t.String({ description: 'The URL for the webhook.' }),
    events: t.Array(t.String(), { description: 'The events to subscribe to.' }),
  }),
  RegisterANewServiceHookResponse201: t.Object({
    dateCreated: t.String({ description: 'When the service hook was created (ISO 8601).' }),
    events: t.Array(t.String(), {
      description:
        'The events the service hook is subscribed to, such as `event.alert` and `event.created`.',
    }),
    id: t.String({ description: 'The ID of the service hook.' }),
    secret: t.String({
      description: 'The secret used to sign the requests that Sentry sends to the hook URL.',
    }),
    status: t.String({
      description: 'The status of the service hook, such as `active` or `disabled`.',
    }),
    url: t.String({ description: 'The URL that receives the service hook requests.' }),
  }),
  RetrieveAServiceHookParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    hook_id: t.String(),
  }),
  RetrieveAServiceHookResponse200: t.Object({
    dateCreated: t.String({ description: 'When the service hook was created (ISO 8601).' }),
    events: t.Array(t.String(), {
      description:
        'The events the service hook is subscribed to, such as `event.alert` and `event.created`.',
    }),
    id: t.String({ description: 'The ID of the service hook.' }),
    secret: t.String({
      description: 'The secret used to sign the requests that Sentry sends to the hook URL.',
    }),
    status: t.String({
      description: 'The status of the service hook, such as `active` or `disabled`.',
    }),
    url: t.String({ description: 'The URL that receives the service hook requests.' }),
  }),
  UpdateAServiceHookParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    hook_id: t.String(),
  }),
  UpdateAServiceHookBody: t.Object({
    url: t.String({ description: 'The URL for the webhook.' }),
    events: t.Array(t.String(), { description: 'The events to subscribe to.' }),
  }),
  UpdateAServiceHookResponse200: t.Object({
    dateCreated: t.String({ description: 'When the service hook was created (ISO 8601).' }),
    events: t.Array(t.String(), {
      description:
        'The events the service hook is subscribed to, such as `event.alert` and `event.created`.',
    }),
    id: t.String({ description: 'The ID of the service hook.' }),
    secret: t.String({
      description: 'The secret used to sign the requests that Sentry sends to the hook URL.',
    }),
    status: t.String({
      description: 'The status of the service hook, such as `active` or `disabled`.',
    }),
    url: t.String({ description: 'The URL that receives the service hook requests.' }),
  }),
  RemoveAServiceHookParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
    hook_id: t.String(),
  }),
  ListAProjectSIssuesParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  ListAProjectSIssuesQuery: t.Object({
    statsPeriod: t.Optional(t.String()),
    shortIdLookup: t.Optional(t.UnionEnum(['1', '0'], { default: undefined })),
    query: t.Optional(t.String()),
    hashes: t.Optional(t.String()),
    sort: t.Optional(
      t.UnionEnum(['date', 'new', 'trends', 'freq', 'user', 'recommended'], { default: 'date' }),
    ),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
    cursor: t.Optional(t.String()),
  }),
  ListAProjectSIssuesResponse200: t.Array(
    t.Object({
      annotations: t.Array(t.String(), {
        description: 'Annotations on the issue, such as links to external issues.',
      }),
      assignedTo: t.Union([
        t.Object(
          {
            type: t.UnionEnum(['user', 'team'], {
              description: 'Whether the assignee is a user or a team.',
              default: undefined,
            }),
            id: t.String({ description: 'The ID of the user or team.' }),
            name: t.String({
              description: 'The display name of the user, or the slug of the team.',
            }),
            email: t.Optional(
              t.String({ description: 'The email address of the user. Only set for users.' }),
            ),
          },
          {
            description:
              'The user or team the issue is assigned to. Null when the issue is unassigned.',
          },
        ),
        t.Null(),
      ]),
      count: t.String({ description: 'The total number of events in the issue.' }),
      culprit: t.String({ description: 'The function or module where the issue occurs.' }),
      firstSeen: t.String({ description: 'When the issue was first seen (ISO 8601).' }),
      hasSeen: t.Boolean({
        description: 'Whether the requesting user has seen the issue since it last occurred.',
      }),
      id: t.String({ description: 'The ID of the issue.' }),
      isBookmarked: t.Boolean({ description: 'Whether the requesting user bookmarked the issue.' }),
      isPublic: t.Boolean({ description: 'Whether the issue is shared publicly.' }),
      isSubscribed: t.Boolean({
        description: 'Whether the requesting user is subscribed to the issue.',
      }),
      lastSeen: t.String({ description: 'When the issue was last seen (ISO 8601).' }),
      level: t.String({
        description: 'The severity level of the issue, such as `error` or `warning`.',
      }),
      logger: t.Union([t.String({ description: "The logger of the issue's events." }), t.Null()]),
      metadata: t.Union(
        [
          t.Object({
            filename: t.String({ description: 'The file where the error was raised.' }),
            type: t.String({ description: 'The type of the error.' }),
            value: t.String({ description: 'The error message.' }),
          }),
          t.Object({ title: t.String({ description: 'The title of the issue.' }) }),
        ],
        { description: 'Metadata of the issue. Its keys depend on the issue type.' },
      ),
      numComments: t.Integer({
        maximum: 9007199254740991,
        description: 'The number of comments on the issue.',
      }),
      permalink: t.String({ description: 'The URL of the issue in Sentry.' }),
      project: t.Object(
        {
          id: t.Optional(t.String({ description: 'The ID of the project.' })),
          name: t.Optional(t.String({ description: 'The name of the project.' })),
          slug: t.Optional(t.String({ description: 'The slug of the project.' })),
        },
        { description: 'The project the issue belongs to.' },
      ),
      shareId: t.Union([
        t.String({
          description:
            "The ID used in the issue's public share URL. Null when the issue isn't shared.",
        }),
        t.Null(),
      ]),
      shortId: t.String({ description: 'The short ID of the issue, such as `PROJECT-1A`.' }),
      stats: t.Object(
        {
          '24h': t.Optional(
            t.Array(t.Array(t.Number()), {
              description:
                'Hourly event counts for the last 24 hours, as [timestamp, count] pairs.',
            }),
          ),
        },
        { description: 'Event counts for the issue over time.' },
      ),
      status: t.UnionEnum(['resolved', 'unresolved', 'ignored'], {
        description: 'The status of the issue.',
        default: undefined,
      }),
      statusDetails: t.Object(
        {
          ignoreCount: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'Number of additional events after which the issue stops being ignored.',
              }),
              t.Null(),
            ]),
          ),
          ignoreUntil: t.Optional(
            t.Union([t.Date({ description: 'When the issue stops being ignored.' }), t.Null()]),
          ),
          ignoreUserCount: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'Number of additional affected users after which the issue stops being ignored.',
              }),
              t.Null(),
            ]),
          ),
          ignoreUserWindow: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                description: 'Time window in minutes for ignoreUserCount.',
              }),
              t.Null(),
            ]),
          ),
          ignoreWindow: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                description: 'Time window in minutes for ignoreCount.',
              }),
              t.Null(),
            ]),
          ),
          actor: t.Optional(
            t.Union([
              t.Object(
                {
                  id: t.Optional(t.String({ description: 'ID of the user.' })),
                  name: t.Optional(t.String({ description: 'Name of the user.' })),
                  username: t.Optional(t.String({ description: 'Username of the user.' })),
                  email: t.Optional(t.String({ description: 'Email address of the user.' })),
                },
                { description: 'User who ignored or resolved the issue.' },
              ),
              t.Null(),
            ]),
          ),
          inNextRelease: t.Optional(
            t.Boolean({ description: 'Whether the issue is resolved in the next release.' }),
          ),
          inRelease: t.Optional(
            t.String({ description: 'Version of the release the issue is resolved in.' }),
          ),
          inCommit: t.Optional(t.String({ description: 'Commit the issue is resolved in.' })),
          pendingEvents: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Number of events still waiting to be reprocessed.',
            }),
          ),
          info: t.Optional(
            t.Union([
              t.Object(
                {
                  dateCreated: t.String({ description: 'When reprocessing started (ISO 8601).' }),
                  syncCount: t.Integer({
                    maximum: 9007199254740991,
                    description: 'Number of events in the issue when reprocessing started.',
                  }),
                  totalEvents: t.Integer({
                    maximum: 9007199254740991,
                    description: 'Number of events to reprocess, at most the requested maximum.',
                  }),
                },
                { description: 'Reprocessing progress details.' },
              ),
              t.Null(),
            ]),
          ),
        },
        {
          description:
            "Details of the issue's status, such as when an ignore expires or which release resolves it. Empty when the status has no details.",
        },
      ),
      subscriptionDetails: t.Union([
        t.Object(
          {
            disabled: t.Optional(
              t.Boolean({
                description: 'Whether the requesting user turned off notifications for the issue.',
              }),
            ),
            reason: t.Optional(
              t.String({
                description:
                  'Why the requesting user is subscribed, such as `commented`, `assigned`, `bookmarked`, `changed_status`, `mentioned` or `unknown`.',
              }),
            ),
          },
          {
            description:
              "Why the requesting user is subscribed to the issue. Null when there's no subscription.",
          },
        ),
        t.Null(),
      ]),
      title: t.String({ description: 'The title of the issue.' }),
      type: t.String({ description: 'The event type of the issue, such as `error` or `default`.' }),
      userCount: t.Integer({
        maximum: 9007199254740991,
        description: 'The number of users affected by the issue.',
      }),
    }),
  ),
  BulkMutateAListOfIssuesParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  BulkMutateAListOfIssuesQuery: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    query: t.Optional(t.String()),
  }),
  BulkMutateAListOfIssuesBody: t.Object({
    status: t.Optional(
      t.String({
        description:
          'The new status for the issues. Valid values are `"resolved"`, `"resolvedInNextRelease"`, `"unresolved"`, and `"ignored"`.',
      }),
    ),
    statusDetails: t.Optional(
      t.Object(
        {
          inRelease: t.Optional(t.String()),
          inNextRelease: t.Optional(t.Boolean()),
          inCommit: t.Optional(t.String()),
          ignoreDuration: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          ignoreCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          ignoreWindow: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          ignoreUserCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          ignoreUserWindow: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        },
        {
          description:
            'Additional details about the resolution. Valid values are `"inRelease"`, `"inNextRelease"`, `"inCommit"`, `"ignoreDuration"`, `"ignoreCount"`, `"ignoreWindow"`, `"ignoreUserCount"`, and `"ignoreUserWindow"`.',
        },
      ),
    ),
    ignoreDuration: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of minutes to ignore this issue.',
      }),
    ),
    isPublic: t.Optional(t.Boolean({ description: 'Sets the issue to public or private.' })),
    merge: t.Optional(t.Boolean({ description: 'Allows to merge or unmerge different issues.' })),
    assignedTo: t.Optional(
      t.String({
        description:
          'The actor ID (or username) of the user or team that should be assigned to this issue.',
      }),
    ),
    hasSeen: t.Optional(
      t.Boolean({
        description:
          'In case this API call is invoked with a user context this allows changing of the flag that indicates if the user has seen the event.',
      }),
    ),
    isBookmarked: t.Optional(
      t.Boolean({
        description:
          'In case this API call is invoked with a user context this allows changing of the bookmark flag.',
      }),
    ),
  }),
  BulkMutateAListOfIssuesResponse200: t.Object({
    isPublic: t.Boolean({ description: 'Whether the issues are shared publicly.' }),
    status: t.UnionEnum(['resolved', 'unresolved', 'ignored'], {
      description: 'The new status of the issues.',
      default: undefined,
    }),
    statusDetails: t.Object(
      {
        ignoreCount: t.Optional(
          t.Union([
            t.Integer({
              maximum: 9007199254740991,
              description: 'Number of additional events after which the issues stop being ignored.',
            }),
            t.Null(),
          ]),
        ),
        ignoreUntil: t.Optional(
          t.Union([t.Date({ description: 'When the issues stop being ignored.' }), t.Null()]),
        ),
        ignoreUserCount: t.Optional(
          t.Union([
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Number of additional affected users after which the issues stop being ignored.',
            }),
            t.Null(),
          ]),
        ),
        ignoreUserWindow: t.Optional(
          t.Union([
            t.Integer({
              maximum: 9007199254740991,
              description: 'Time window in minutes for ignoreUserCount.',
            }),
            t.Null(),
          ]),
        ),
        ignoreWindow: t.Optional(
          t.Union([
            t.Integer({
              maximum: 9007199254740991,
              description: 'Time window in minutes for ignoreCount.',
            }),
            t.Null(),
          ]),
        ),
        ignoreUntilEscalating: t.Optional(
          t.Boolean({ description: 'Whether the issues stay ignored until they escalate.' }),
        ),
        actor: t.Optional(
          t.Union([
            t.Object(
              {
                id: t.Optional(t.String({ description: 'ID of the user.' })),
                name: t.Optional(t.String({ description: 'Name of the user.' })),
                username: t.Optional(t.String({ description: 'Username of the user.' })),
                email: t.Optional(t.String({ description: 'Email address of the user.' })),
              },
              { description: 'User who ignored or resolved the issues.' },
            ),
            t.Null(),
          ]),
        ),
        inNextRelease: t.Optional(
          t.Boolean({ description: 'Whether the issues are resolved in the next release.' }),
        ),
        inRelease: t.Optional(
          t.String({ description: 'Version of the release the issues are resolved in.' }),
        ),
        inCommit: t.Optional(
          t.Object(
            {
              id: t.Optional(t.String({ description: 'Commit SHA.' })),
              message: t.Optional(
                t.Union([t.String({ description: 'Commit message.' }), t.Null()]),
              ),
              dateCreated: t.Optional(t.Date({ description: 'When the commit was made.' })),
            },
            { description: 'Commit the issues are resolved in.' },
          ),
        ),
      },
      {
        description:
          'Details of the new status, such as the release that resolves the issues or when an ignore expires. Empty when the new status has no details.',
      },
    ),
  }),
  BulkRemoveAListOfIssuesParams: t.Object({
    organization_id_or_slug: t.String(),
    project_id_or_slug: t.String(),
  }),
  BulkRemoveAListOfIssuesQuery: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    query: t.Optional(t.String()),
  }),
} as const

export type ProjectsModel = {
  [k in keyof typeof ProjectsModel]: UnwrapSchema<(typeof ProjectsModel)[k]>
}
