import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const organizationsHandler = new Hono()
  .get(
    '/organizations/',
    sValidator(
      'query',
      type({
        'owner?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'query?': 'string',
        'sortBy?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator('query', type({ 'detailed?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        'slug?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The new slug for the organization, which needs to be unique.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The new name for the organization.'),
        'isEarlyAdopter?': type('boolean').describe(
          "Specify `true` to opt-in to new features before they're released to the public.",
        ),
        'hideAiFeatures?': type('boolean').describe(
          'Specify `true` to hide AI features from the organization.',
        ),
        'defaultRole?': type("'member' | 'admin' | 'manager' | 'owner'").describe(
          'The default role new members will receive.\n\n* `member` - Member\n* `admin` - Admin\n* `manager` - Manager\n* `owner` - Owner',
        ),
        'openMembership?': type('boolean').describe(
          'Specify `true` to allow organization members to freely join any team.',
        ),
        'eventsMemberAdmin?': type('boolean').describe(
          'Specify `true` to allow members to delete events (including the delete & discard action) by granting them the `event:admin` scope.',
        ),
        'alertsMemberWrite?': type('boolean').describe(
          'Specify `true` to allow members to create, edit, and delete alert rules by granting them the `alerts:write` scope.',
        ),
        'attachmentsRole?': type("'member' | 'admin' | 'manager' | 'owner'").describe(
          'The role required to download event attachments, such as native crash reports or log files.\n\n* `member` - Member\n* `admin` - Admin\n* `manager` - Manager\n* `owner` - Owner',
        ),
        'debugFilesRole?': type("'member' | 'admin' | 'manager' | 'owner'").describe(
          'The role required to download debug information files, ProGuard mappings and source maps.\n\n* `member` - Member\n* `admin` - Admin\n* `manager` - Manager\n* `owner` - Owner',
        ),
        'hasGranularReplayPermissions?': type('boolean').describe(
          'Specify `true` to enable granular replay permissions, allowing per-member access control for replay data.',
        ),
        'replayAccessMembers?': type('number.integer[] | null').describe(
          'A list of user IDs who have permission to access replay data. Requires the hasGranularReplayPermissions flag to be true to be enforced.',
        ),
        'avatarType?': type("'letter_avatar' | 'upload'").describe(
          'The type of display picture for the organization.\n\n* `letter_avatar` - Use initials\n* `upload` - Upload an image',
        ),
        'avatar?': type('string').describe(
          'The image to upload as the organization avatar, in base64. Required if `avatarType` is `upload`.',
        ),
        'require2FA?': type('boolean').describe(
          'Specify `true` to require and enforce two-factor authentication for all members.',
        ),
        'allowSharedIssues?': type('boolean').describe(
          'Specify `true` to allow sharing of limited details on issues to anonymous users.',
        ),
        'enhancedPrivacy?': type('boolean').describe(
          'Specify `true` to enable enhanced privacy controls to limit personally identifiable information (PII) as well as source code in things like notifications.',
        ),
        'scrapeJavaScript?': type('boolean').describe(
          'Specify `true` to allow Sentry to scrape missing JavaScript source context when possible.',
        ),
        'storeCrashReports?': type('0 | 1 | 5 | 10 | 20 | 50 | 100 | -1').describe(
          'How many native crash reports (such as Minidumps for improved processing and download in issue details) to store per issue.\n\n* `0` - Disabled\n* `1` - 1 per issue\n* `5` - 5 per issue\n* `10` - 10 per issue\n* `20` - 20 per issue\n* `50` - 50 per issue\n* `100` - 100 per issue\n* `-1` - Unlimited',
        ),
        'allowJoinRequests?': type('boolean').describe(
          'Specify `true` to allow users to request to join your organization.',
        ),
        'dataScrubber?': type('boolean').describe(
          'Specify `true` to require server-side data scrubbing for all projects.',
        ),
        'dataScrubberDefaults?': type('boolean').describe(
          'Specify `true` to apply the default scrubbers to prevent things like passwords and credit cards from being stored for all projects.',
        ),
        'sensitiveFields?': type('string[]').describe(
          'A list of additional global field names to match against when scrubbing data for all projects.',
        ),
        'safeFields?': type('string[]').describe(
          'A list of global field names which data scrubbers should ignore.',
        ),
        'scrubIPAddresses?': type('boolean').describe(
          'Specify `true` to prevent IP addresses from being stored for new events on all projects.',
        ),
        'relayPiiConfig?': type('string').describe(
          'Advanced data scrubbing rules that can be configured for each project as a JSON string. The new rules will only apply to new incoming events. For more details on advanced data scrubbing, see our [full documentation](/security-legal-pii/scrubbing/advanced-datascrubbing/).\n\n> Warning: Calling this endpoint with this field fully overwrites the advanced data scrubbing rules.\n\nBelow is an example of a payload for a set of advanced data scrubbing rules for masking credit card numbers from the log message (equivalent to `[Mask] [Credit card numbers] from [$message]` in the Sentry app) and removing a specific key called `foo` (equivalent to `[Remove] [Anything] from [extra.foo]` in the Sentry app):\n```json\n{\n    relayPiiConfig: "{\\"rules":{\\"0\\":{\\"type\\":\\"creditcard\\",\\"redaction\\":{\\"method\\":\\"mask\\"}},\\"1\\":{\\"type\\":\\"anything\\",\\"redaction\\":{\\"method\\":\\"remove\\"}}},\\"applications\\":{\\"$message\\":[\\"0\\"],\\"extra.foo\\":[\\"1\\"]}}"\n}\n```\n        ',
        ),
        'trustedRelays?': type(type({ '[string]': 'unknown' }))
          .array()
          .describe(
            'A list of local Relays (the name, public key, and description as a JSON) registered for the organization. This feature is only available for organizations on the Business and Enterprise plans. Read more about Relay [here](/product/relay/).\n\n                                          Below is an example of a list containing a single local Relay registered for the organization:\n                                          ```json\n                                          {\n                                            trustedRelays: [\n                                                {\n                                                    name: "my-relay",\n                                                    publicKey: "eiwr9fdruw4erfh892qy4493reyf89ur34wefd90h",\n                                                    description: "Configuration for my-relay."\n                                                }\n                                            ]\n                                          }\n                                          ```\n                                          ',
          ),
        'relayDsnEndpoint?': type('string | null').describe(
          'A Relay base URL to use when displaying Client Key DSNs for this organization.',
        ),
        'issueAlertsThreadFlag?': type('boolean').describe(
          'Specify `true` to allow the Sentry Slack integration to post replies in threads for an Issue Alert notification. Requires a Slack integration.',
        ),
        'metricAlertsThreadFlag?': type('boolean').describe(
          'Specify `true` to allow the Sentry Slack integration to post replies in threads for a Metric Alert notification. Requires a Slack integration.',
        ),
        'cancelDeletion?': type('boolean').describe(
          'Specify `true` to restore an organization that is pending deletion.',
        ),
        'apdexThreshold?': type('number.integer').describe(
          'Deprecated. Response-time threshold in milliseconds previously used to compute Apdex.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/agents/conversations/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'project?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                type('string'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).array(),
        ),
        'environment?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'statsPeriod?': 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'query?': 'string',
        'sort?': type.enumerated(
          '-conversation.age',
          '-conversation.conversationId',
          '-conversation.errors',
          '-conversation.generationDuration',
          '-conversation.inputTokens',
          '-conversation.llmCalls',
          '-conversation.outputTokens',
          '-conversation.timeSpan',
          '-conversation.toolCalls',
          '-conversation.toolErrors',
          '-conversation.totalCost',
          '-conversation.totalTokens',
          'conversation.age',
          'conversation.conversationId',
          'conversation.errors',
          'conversation.generationDuration',
          'conversation.inputTokens',
          'conversation.llmCalls',
          'conversation.outputTokens',
          'conversation.timeSpan',
          'conversation.toolCalls',
          'conversation.toolErrors',
          'conversation.totalCost',
          'conversation.totalTokens',
        ),
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/agents/conversations/:conversation_id/',
    sValidator('param', type({ organization_id_or_slug: 'string', conversation_id: 'string' })),
    sValidator(
      'query',
      type({
        'project?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                type('string'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).array(),
        ),
        'environment?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'statsPeriod?': 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/artifactbundle/assemble/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        projects: type('string[]').describe(
          'The IDs or slugs of the projects the bundle belongs to.',
        ),
        checksum: type('string')
          .and(/^[0-9a-f]{40}$/)
          .describe('The SHA-1 checksum of the whole bundle.'),
        chunks: type(type('string').and(/^[0-9a-f]{40}$/))
          .array()
          .describe(
            "The SHA-1 checksums of the bundle's chunks, in order. Upload missing chunks with the chunk upload endpoint. Send an empty list to poll the bundle's state.",
          ),
        'version?': type('string')
          .and(/^[^\/]+$/)
          .describe('The release to associate the bundle with.'),
        'dist?': type('string').describe(
          'The distribution to associate the bundle with. Requires `version`.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/available-actions/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'discord' | 'email' | 'github' | 'github_enterprise' | 'jira' | 'jira_server' | 'msteams' | 'opsgenie' | 'pagerduty' | 'seer_workflow' | 'sentry_app' | 'slack' | 'slack_staging' | 'vsts' | 'webhook'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/chunk-upload/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/chunk-upload/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'form',
      type({
        file: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.url[]')
          .describe(
            'The chunks to upload. Name each part after the SHA-1 checksum of its uncompressed content. Repeat the field for each chunk, up to `chunksPerRequest` per request.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/code-mappings/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'integrationId?': 'string',
        'project?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/code-mappings/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        repository_id: type('number.integer').describe(
          'The ID of a repository belonging to the installed integration.',
        ),
        project_id: type('number.integer').describe(
          'The ID of the project to associate with the code mapping.',
        ),
        stack_root: type('string')
          .and(/^[^\s'\"]+$/)
          .describe('The path prefix to replace in stack trace filenames.'),
        source_root: type('string')
          .and(/^[^\s'\"]+$/)
          .describe('The repository path prefix to substitute for the stack trace prefix.'),
        integration_id: type('number.integer').describe(
          'The ID of the installed integration that provides the repository.',
        ),
        'default_branch?': type('string')
          .and(/^(^(?![\/]))([\w\.\/-]+)(?<![\/])$/)
          .describe(
            'The default branch to use when resolving source files. May be empty for Perforce.',
          ),
      }).describe(
        'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/code-mappings/:config_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        config_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        repository_id: type('number.integer').describe(
          'The ID of a repository belonging to the installed integration.',
        ),
        project_id: type('number.integer').describe(
          'The ID of the project to associate with the code mapping.',
        ),
        stack_root: type('string')
          .and(/^[^\s'\"]+$/)
          .describe('The path prefix to replace in stack trace filenames.'),
        source_root: type('string')
          .and(/^[^\s'\"]+$/)
          .describe('The repository path prefix to substitute for the stack trace prefix.'),
        'default_branch?': type('string')
          .and(/^(^(?![\/]))([\w\.\/-]+)(?<![\/])$/)
          .describe(
            'The default branch to use when resolving source files. May be empty for Perforce.',
          ),
      }).describe(
        'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/code-mappings/:config_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        config_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/code-mappings/bulk/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        project: type('number.integer | string').describe(
          'The ID or slug of the project to configure.',
        ),
        repository: type('string').describe('The repository name as it appears in Sentry.'),
        mappings: type(
          type({
            stack_root: type('string')
              .and(/^[^\s'\"]+$/)
              .describe(
                'The path prefix to strip from matching stack frame filenames before adding sourceRoot.',
              ),
            source_root: type('string')
              .and(/^[^\s'\"]+$/)
              .describe(
                'The repository path prefix that replaces stackRoot. For example, /app/pkg/file.py with stackRoot=/app/ and sourceRoot=src/ resolves to src/pkg/file.py.',
              ),
          }),
        )
          .array()
          .describe('One or more stack-root and source-root mappings (maximum 300).'),
        'provider?': type('string | null').describe(
          'Optional repository provider used to disambiguate or find the repository. If no matching Sentry repository exists, the repository is created after the provider confirms it exists.',
        ),
        'default_branch?': type('string')
          .and(/^(^(?![\/]))([\w\.\/-]+)(?<![\/])$/)
          .describe('The repository branch to use; inferred from the integration when omitted.'),
      }).describe(
        'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/codeowners-associations/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'project?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'provider?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/config/integrations/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator('query', type({ 'providerKey?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/dashboards/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'filter?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'excludeFavorites' | 'excludePrebuilt' | 'onlyFavorites' | 'onlyPrebuilt' | 'owned' | 'shared' | 'showHidden'",
          ).array(),
        ),
        'query?': 'string',
        'sort?': 'string',
        'pin?': "'favorites'",
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/dashboards/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        title: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The user defined title for this dashboard.'),
        'id?': type('string').describe("A dashboard's unique id."),
        'widgets?': type(
          type({
            'id?': type('string').describe(
              'ID of an existing widget. Omit it to create a new widget.',
            ),
            'title?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('Title of the widget.'),
            'description?': type('string | null').describe('Description of the widget.'),
            'thresholds?': type(type({ '[string]': 'unknown' }))
              .or('null')
              .describe("Thresholds that color the widget's values."),
            'display_type?': type(
              "'line' | 'area' | 'bar' | 'table' | 'big_number' | 'details' | 'categorical_bar' | 'wheel' | 'rage_and_dead_clicks' | 'server_tree' | 'text' | 'agents_traces_table' | 'heatmap'",
            ).describe(
              'How the widget is displayed, such as line, area, bar, table or big_number.\n\n* `line`\n* `area`\n* `bar`\n* `table`\n* `big_number`\n* `details`\n* `categorical_bar`\n* `wheel`\n* `rage_and_dead_clicks`\n* `server_tree`\n* `text`\n* `agents_traces_table`\n* `heatmap`',
            ),
            'interval?': type('string')
              .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
              .describe("Time interval for the widget's series, such as 5m."),
            'queries?': type(
              type({
                'id?': 'string',
                'fields?': 'string[]',
                'aggregates?': 'string[] | null',
                'transformations?': type({ '[string]': 'string[]' }),
                'columns?': 'string[] | null',
                'field_aliases?': 'string[] | null',
                'name?': 'string',
                'conditions?': 'string',
                'orderby?': 'string',
                'is_hidden?': 'boolean',
                'on_demand_extraction?': type({
                  'extraction_state?': 'string',
                  'enabled?': 'boolean',
                }).describe(
                  'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                ),
                'on_demand_extraction_disabled?': 'boolean',
                'selected_aggregate?': 'number.integer | null',
                'linked_dashboards?': type(
                  type(
                    type({ field: 'string', dashboard_id: 'string' }).describe(
                      'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                    ),
                  ).array(),
                ).or('null'),
              }).describe(
                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
              ),
            )
              .array()
              .describe("Queries that provide the widget's data."),
            'widget_type?': type(
              "'discover' | 'issue' | 'metrics' | 'error-events' | 'transaction-like' | 'spans' | 'logs' | 'tracemetrics' | 'preprod-app-size' | null",
            ).describe(
              'Dataset the widget queries, such as error-events, spans, logs or issue.\n\n* `discover`\n* `issue`\n* `metrics`\n* `error-events`\n* `transaction-like`\n* `spans`\n* `logs`\n* `tracemetrics`\n* `preprod-app-size`',
            ),
            'limit?': type('number.integer >= 1 | null').describe(
              'Maximum number of series or rows the widget shows.',
            ),
            'layout?': type(
              type({
                x: type('number.integer >= 0 & number.integer <= 5').describe(
                  'Column position (0-indexed).',
                ),
                y: type('number.integer >= 0').describe('Row position (0-indexed).'),
                w: type('number.integer >= 1 & number.integer <= 6').describe(
                  'Width in grid columns (1-6).',
                ),
                h: type('number.integer >= 1').describe('Height in grid rows.'),
              }).describe(
                'Widget grid layout position and dimensions for dashboard creation.\n\nThe dashboard uses a 6-column grid. Required keys: x, y, w, h.\nConstraints: x (0-5), y (>= 0), w (1-6), h (>= 1), and x + w <= 6.',
              ),
            ).or('null'),
            'axis_range?': type("'auto' | 'dataMin' | null").describe(
              'Y-axis range: auto or dataMin.\n\n* `auto`\n* `dataMin`',
            ),
            'legend_type?': type("'default' | 'breakdown' | null").describe(
              'Legend style: default or breakdown.\n\n* `default`\n* `breakdown`',
            ),
          }).describe(
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
          ),
        )
          .array()
          .describe('A json list of widgets saved in this dashboard.'),
        'projects?': type('number.integer[]').describe(
          'The saved projects filter for this dashboard.',
        ),
        'environment?': type('string[] | null').describe(
          'The saved environment filter for this dashboard.',
        ),
        'period?': type('string | null').describe(
          'The saved time range period for this dashboard.',
        ),
        'start?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('The saved start time for this dashboard.'),
        'end?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('The saved end time for this dashboard.'),
        'filters?': type({ '[string]': 'unknown' }).describe(
          'The saved filters for this dashboard.',
        ),
        'utc?': type('boolean').describe(
          'Setting that lets you display saved time range for this dashboard in UTC.',
        ),
        'permissions?': type(
          type({
            is_editable_by_everyone: type('boolean').describe(
              'Whether the dashboard is editable by everyone.',
            ),
            'teams_with_edit_access?': type('number.integer[]').describe(
              'List of team IDs that have edit access to a dashboard.',
            ),
          }).describe(
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
          ),
        )
          .or('null')
          .describe('Permissions that restrict users from editing dashboards'),
        'query_priority?': type("'normal' | 'faster' | null").describe(
          'The query priority\n\n* `normal`\n* `faster`',
        ),
        'is_favorited?': type('boolean').describe(
          'Favorite the dashboard automatically for the request user',
        ),
      }).describe(
        'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/dashboards/:dashboard_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        dashboard_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/dashboards/:dashboard_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        dashboard_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        'id?': type('string').describe("A dashboard's unique id."),
        'title?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The user-defined dashboard title.'),
        'widgets?': type(
          type({
            'id?': type('string').describe(
              'ID of an existing widget. Omit it to create a new widget.',
            ),
            'title?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('Title of the widget.'),
            'description?': type('string | null').describe('Description of the widget.'),
            'thresholds?': type(type({ '[string]': 'unknown' }))
              .or('null')
              .describe("Thresholds that color the widget's values."),
            'display_type?': type(
              "'line' | 'area' | 'bar' | 'table' | 'big_number' | 'details' | 'categorical_bar' | 'wheel' | 'rage_and_dead_clicks' | 'server_tree' | 'text' | 'agents_traces_table' | 'heatmap'",
            ).describe(
              'How the widget is displayed, such as line, area, bar, table or big_number.\n\n* `line`\n* `area`\n* `bar`\n* `table`\n* `big_number`\n* `details`\n* `categorical_bar`\n* `wheel`\n* `rage_and_dead_clicks`\n* `server_tree`\n* `text`\n* `agents_traces_table`\n* `heatmap`',
            ),
            'interval?': type('string')
              .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
              .describe("Time interval for the widget's series, such as 5m."),
            'queries?': type(
              type({
                'id?': 'string',
                'fields?': 'string[]',
                'aggregates?': 'string[] | null',
                'transformations?': type({ '[string]': 'string[]' }),
                'columns?': 'string[] | null',
                'field_aliases?': 'string[] | null',
                'name?': 'string',
                'conditions?': 'string',
                'orderby?': 'string',
                'is_hidden?': 'boolean',
                'on_demand_extraction?': type({
                  'extraction_state?': 'string',
                  'enabled?': 'boolean',
                }).describe(
                  'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                ),
                'on_demand_extraction_disabled?': 'boolean',
                'selected_aggregate?': 'number.integer | null',
                'linked_dashboards?': type(
                  type(
                    type({ field: 'string', dashboard_id: 'string' }).describe(
                      'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                    ),
                  ).array(),
                ).or('null'),
              }).describe(
                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
              ),
            )
              .array()
              .describe("Queries that provide the widget's data."),
            'widget_type?': type(
              "'discover' | 'issue' | 'metrics' | 'error-events' | 'transaction-like' | 'spans' | 'logs' | 'tracemetrics' | 'preprod-app-size' | null",
            ).describe(
              'Dataset the widget queries, such as error-events, spans, logs or issue.\n\n* `discover`\n* `issue`\n* `metrics`\n* `error-events`\n* `transaction-like`\n* `spans`\n* `logs`\n* `tracemetrics`\n* `preprod-app-size`',
            ),
            'limit?': type('number.integer >= 1 | null').describe(
              'Maximum number of series or rows the widget shows.',
            ),
            'layout?': type(
              type({
                x: type('number.integer >= 0 & number.integer <= 5').describe(
                  'Column position (0-indexed).',
                ),
                y: type('number.integer >= 0').describe('Row position (0-indexed).'),
                w: type('number.integer >= 1 & number.integer <= 6').describe(
                  'Width in grid columns (1-6).',
                ),
                h: type('number.integer >= 1').describe('Height in grid rows.'),
                min_h: type('number.integer >= 1').describe('Minimum height in grid rows.'),
              }).describe(
                'Widget grid layout position and dimensions.\n\nThe dashboard uses a 6-column grid. Required keys: x, y, w, h, minH.\nConstraints: x (0-5), y (>= 0), w (1-6), h (>= 1), minH (>= 1), and x + w <= 6.',
              ),
            )
              .or('null')
              .describe('Position and size of the widget on the dashboard grid.'),
            'axis_range?': type("'auto' | 'dataMin' | null").describe(
              'Y-axis range: auto or dataMin.\n\n* `auto`\n* `dataMin`',
            ),
            'legend_type?': type("'default' | 'breakdown' | null").describe(
              'Legend style: default or breakdown.\n\n* `default`\n* `breakdown`',
            ),
          }).describe(
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
          ),
        )
          .array()
          .describe('A json list of widgets saved in this dashboard.'),
        'projects?': type('number.integer[]').describe(
          'The saved projects filter for this dashboard.',
        ),
        'environment?': type('string[] | null').describe(
          'The saved environment filter for this dashboard.',
        ),
        'period?': type('string | null').describe(
          'The saved time range period for this dashboard.',
        ),
        'start?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('The saved start time for this dashboard.'),
        'end?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('The saved end time for this dashboard.'),
        'filters?': type({ '[string]': 'unknown' }).describe(
          'The saved filters for this dashboard.',
        ),
        'utc?': type('boolean').describe(
          'Setting that lets you display saved time range for this dashboard in UTC.',
        ),
        'permissions?': type(
          type({
            is_editable_by_everyone: type('boolean').describe(
              'Whether the dashboard is editable by everyone.',
            ),
            'teams_with_edit_access?': type('number.integer[]').describe(
              'List of team IDs that have edit access to a dashboard.',
            ),
          }).describe(
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
          ),
        )
          .or('null')
          .describe('Permissions that restrict users from editing dashboards'),
        'query_priority?': type("'normal' | 'faster' | null").describe(
          'The query priority\n\n* `normal`\n* `faster`',
        ),
      }).describe(
        'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/dashboards/:dashboard_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        dashboard_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/dashboards/:dashboard_id/revisions/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        dashboard_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/dashboards/:dashboard_id/revisions/:revision_id/restore/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        dashboard_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        revision_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/detectors/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'project?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                type('string'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).array(),
        ),
        'query?': 'string',
        'sortBy?': 'string',
        'id?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'type?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/detectors/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'project?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                type('string'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).array(),
        ),
        'query?': 'string',
        'id?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
      }),
    ),
    sValidator(
      'json',
      type({ enabled: type('boolean').describe('Whether to enable or disable the monitors') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/detectors/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'project?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                type('string'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).array(),
        ),
        'query?': 'string',
        'sortBy?': 'string',
        'id?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/detectors/:detector_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        detector_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/detectors/:detector_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        detector_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type(
        type(
          type(
            type(
              type({
                'name?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                  )
                  .describe('Name of the monitor.'),
                'type?': "'error'",
                'workflowIds?': type('number.integer[]').describe(
                  "The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs.",
                ),
                'dataSources?': type(
                  type(
                    type(
                      type(
                        type(
                          type({
                            'query_type?': '0',
                            dataset: "'events'",
                            query: type('string').describe(
                              'A search query to filter the events, such as `is:unresolved`.',
                            ),
                            aggregate:
                              "'count()' | 'count_unique(user)' | 'count_unique(dist)' | 'count_unique(release)' | 'count_unique(tags[sentry:user])' | 'count_unique(tags[sentry:dist])' | 'count_unique(tags[sentry:release])'",
                            time_window: type('number.integer').describe(
                              'The time window to aggregate over, in seconds.',
                            ),
                            environment: 'string | null',
                            event_types: type(type("'error' | 'default'").array()).and(
                              type('1 <= unknown[] <= 2'),
                            ),
                            'extrapolation_mode?': 'string | null',
                          }).describe('Counts error events or the users they affect.'),
                        ).or(
                          type({
                            'query_type?': '1',
                            dataset: "'events_analytics_platform'",
                            query: type('string').describe(
                              'A search query to filter the events, such as `is:unresolved`.',
                            ),
                            aggregate: type('string').and(
                              /^(?:count|count_unique|avg|p50|p75|p90|p95|p99|p100|max|min|sum|epm|failure_count|failure_rate|eps|apdex|user_misery|performance_score|opportunity_score)\(.*\)$/,
                            ),
                            time_window: type('number.integer').describe(
                              'The time window to aggregate over, in seconds.',
                            ),
                            environment: 'string | null',
                            event_types: type("'trace_item_span'[]").and(type('unknown[] == 1')),
                            'extrapolation_mode?': 'string | null',
                          }).describe(
                            'Aggregates span attributes, such as `p95(span.duration)`. To query transaction spans, add `is_transaction:true` to `query`.',
                          ),
                        ),
                      ).or(
                        type({
                          'query_type?': '1',
                          dataset: "'events_analytics_platform'",
                          query: type('string').describe(
                            'A search query to filter the events, such as `is:unresolved`.',
                          ),
                          aggregate: type('string').and(
                            /^(?:count|count_unique|avg|p50|p75|p90|p95|p99|max|min|sum)\(.*\)$/,
                          ),
                          time_window: type('number.integer').describe(
                            'The time window to aggregate over, in seconds.',
                          ),
                          environment: 'string | null',
                          event_types: type("'trace_item_log'[]").and(type('unknown[] == 1')),
                          'extrapolation_mode?': 'string | null',
                        }).describe('Aggregates log attributes, such as `count(message)`.'),
                      ),
                    ).or(
                      type({
                        'query_type?': '1',
                        dataset: "'events_analytics_platform'",
                        query: type('string').describe(
                          'A search query to filter the events, such as `is:unresolved`.',
                        ),
                        aggregate: type('string').and(
                          /^(?:(?:avg|avg_if|count|count_if|count_unique|count_unique_if|max|max_if|min|min_if|opportunity_score|p50|p50_if|p75|p75_if|p90|p90_if|p95|p95_if|p99|p99_if|per_minute|per_minute_if|per_second|per_second_if|performance_score|sum|sum_if)\(.*\)|equation\|.+)$/,
                        ),
                        time_window: type('number.integer').describe(
                          'The time window to aggregate over, in seconds.',
                        ),
                        environment: 'string | null',
                        event_types: type("'trace_item_metric'[]").and(type('unknown[] == 1')),
                        'extrapolation_mode?': 'string | null',
                      }).describe(
                        'Aggregates an application metric. The function arguments name the metric, its type, and its unit, such as `per_second(value,metric_name,counter,-)`. An `equation|` prefix combines several aggregates.',
                      ),
                    ),
                  ).or(
                    type({
                      'query_type?': '2',
                      dataset: "'metrics'",
                      query: type('string').describe(
                        'A search query to filter the events, such as `is:unresolved`.',
                      ),
                      aggregate: type('string').and(
                        /^percentage\([ ]*(sessions_crashed|users_crashed)[ ]*,[ ]*(sessions|users)[ ]*\)/,
                      ),
                      time_window: type('number.integer').describe(
                        'The time window to aggregate over, in seconds.',
                      ),
                      environment: 'string | null',
                      event_types: type('string[]').describe(
                        'Ignored for this dataset. Send an empty list.',
                      ),
                      'extrapolation_mode?': 'string | null',
                    }).describe(
                      'Measures the percentage of crashed sessions or users, such as `percentage(sessions_crashed, sessions) AS _crash_rate_alert_aggregate`.',
                    ),
                  ),
                )
                  .array()
                  .describe(
                    '\n            The data sources for the metric monitor to use based on what you want to measure.\n\n            The schema of each data source lists the `aggregate` values that its `dataset` and\n            `eventTypes` accept.\n\n            `timeWindow` is measured in seconds. Cron Monitors use schedules instead of this field.\n            Legacy metric alert rules expressed this value in minutes, so multiply a legacy value\n            by 60 when migrating it to a monitor. For example, a legacy 5-minute window becomes\n            `"timeWindow": 300`.\n\n            **Number of Errors Metric Monitor**\n            - `eventTypes`: Any of `error` or `default`.\n            ```json\n                [\n                    {\n                        "aggregate": "count()",\n                        "dataset" : "events",\n                        "environment": "prod",\n                        "eventTypes": ["default", "error"],\n                        "query": "is:unresolved",\n                        "queryType": 0,\n                        "timeWindow": 3600\n                    }\n                ]\n            ```\n\n            **Users Experiencing Errors Metric Monitor**\n            - `eventTypes`: Any of `error` or `default`.\n            ```json\n                [\n                    {\n                        "aggregate": "count_unique(tags[sentry:user])",\n                        "dataset" : "events",\n                        "environment": "prod",\n                        "eventTypes": ["default", "error"],\n                        "query": "is:unresolved",\n                        "queryType": 0,\n                        "timeWindow": 3600\n                    }\n                ]\n            ```\n\n\n            **Throughput Metric Monitor**\n            ```json\n                [\n                    {\n                        "aggregate":"count(span.duration)",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Duration Metric Monitor**\n            ```json\n                [\n                    {\n                        "aggregate":"p95(span.duration)",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Failure Rate Metric Monitor**\n            ```json\n                [\n                    {\n                        "aggregate":"failure_rate()",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Largest Contentful Paint Metric Monitor**\n            - `dataset`: Use `events_analytics_platform`. To query transaction spans, add `is_transaction:true` to `query`.\n            - `aggregate`: Valid values are `avg(measurements.lcp)`, `p50(measurements.lcp)`, `p75(measurements.lcp)`, `p95(measurements.lcp)`, `p99(measurements.lcp)`, and `p100(measurements.lcp)`.\n\n            ```json\n                [\n                    {\n                        "aggregate":"p95(measurements.lcp)",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"is_transaction:true",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Custom Metric Monitor**\n            - `dataset`: Use `events_analytics_platform`. To query transaction spans, add `is_transaction:true` to `query`.\n            - `aggregate`: Valid values are:\n            `avg(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p50(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p75(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p95(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p99(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p100(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `failure_rate()`\n            `apdex(x)`, where `x` is the value of the Apdex score.\n            `count()`\n\n            ```json\n            [\n                {\n                    "aggregate": "p75(measurements.ttfb)",\n                    "dataset": "events_analytics_platform",\n                    "environment": "prod",\n                    "queryType": 1,\n                    "eventTypes": ["trace_item_span"],\n                    "query": "is_transaction:true",\n                    "timeWindow": 3600,\n                    "extrapolationMode": "unknown"\n                }\n            ]\n            ```\n',
                  ),
                'config?': type({ '+': 'reject' }),
                'conditionGroup?': type(type({ '[string]': 'unknown' })).or('null'),
                'owner?': type('string | null').describe(
                  '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
                ),
                'description?': type('string | null').describe(
                  'A description of the monitor. Will be used in the resulting issue.',
                ),
                'enabled?': type('boolean').describe(
                  'Set to False if you want to disable the monitor.',
                ),
                'fingerprintingRules?': 'string | null',
                'resolveAge?': type('number.integer | null').describe(
                  "Automatically resolve an issue if it hasn't been seen for this many hours. Set to `0` to disable auto-resolve.",
                ),
              }).describe(
                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
              ),
            ).or(
              type({
                'name?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                  )
                  .describe('Name of the monitor.'),
                'type?': "'metric_issue'",
                'workflowIds?': type('number.integer[]').describe(
                  "The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs.",
                ),
                'dataSources?': type(
                  type({
                    'query_type?': 'number.integer',
                    dataset: 'string',
                    query: 'string',
                    aggregate: 'string',
                    time_window: 'number.integer',
                    environment: type(
                      type('string').narrow(
                        (data, ctx) =>
                          [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                      ),
                    ).or('null'),
                    event_types: 'string[]',
                    'group_by?': type(
                      type('string').narrow(
                        (data, ctx) =>
                          [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                      ),
                    ).array(),
                    'extrapolation_mode?': 'string | null',
                  }).describe(
                    'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                  ),
                ).array(),
                'config?': type(
                  type(
                    type({
                      'comparisonDelta?': '300 | 900 | 3600 | 86400 | 604800 | 2592000',
                      detectionType: "'static'",
                      '+': 'reject',
                    }).describe('A representation of a metric detector config dict'),
                  ).or(
                    type({
                      'comparisonDelta?': '300 | 900 | 3600 | 86400 | 604800 | 2592000',
                      detectionType: "'percent'",
                      '+': 'reject',
                    }).describe('A representation of a metric detector config dict'),
                  ),
                ).or(
                  type({
                    'comparisonDelta?': '300 | 900 | 3600 | 86400 | 604800 | 2592000',
                    detectionType: "'dynamic'",
                    '+': 'reject',
                  }).describe('A representation of a metric detector config dict'),
                ),
                'conditionGroup?': type({
                  'id?': 'number.integer',
                  logicType: type("'any' | 'any-short' | 'all' | 'none'").describe(
                    '* `any`\n* `any-short`\n* `all`\n* `none`',
                  ),
                  conditions: type(
                    type(
                      type({
                        'id?': 'number.integer',
                        conditionResult: '0 | 50 | 75',
                        type: "'gt' | 'lt' | 'gte' | 'lte'",
                        comparison: 'number',
                      }),
                    ).or(
                      type({
                        'id?': 'number.integer',
                        conditionResult: '0 | 50 | 75',
                        type: "'anomaly_detection'",
                        comparison: type({
                          sensitivity: "'low' | 'medium' | 'high'",
                          seasonality:
                            "'auto' | 'hourly' | 'daily' | 'weekly' | 'hourly_daily' | 'hourly_weekly' | 'hourly_daily_weekly' | 'daily_weekly'",
                          thresholdType: '0 | 1 | 2',
                          '+': 'reject',
                        }),
                      }),
                    ),
                  ).array(),
                }).describe(
                  'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                ),
                'owner?': type('string | null').describe(
                  '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
                ),
                'description?': type('string | null').describe(
                  'A description of the monitor. Will be used in the resulting issue.',
                ),
                'enabled?': type('boolean').describe(
                  'Set to False if you want to disable the monitor.',
                ),
              }).describe(
                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
              ),
            ),
          ).or(
            type({
              'name?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                )
                .describe('Name of the monitor.'),
              'type?': "'monitor_check_in_failure'",
              'workflowIds?': type('number.integer[]').describe(
                "The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs.",
              ),
              'dataSources?': type(
                type({
                  'name?': type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
                    )
                    .describe('Name of the monitor. Used for notifications.'),
                  'slug?': type('string')
                    .and(/^[-a-zA-Z0-9_]+$/)
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('Uniquely identifies your monitor within your organization.'),
                  'status?': 'string',
                  'owner?': 'string | null',
                  'is_muted?': 'boolean',
                  config: type({ '[string]': 'unknown' }),
                }).describe(
                  'Data source validator for cron monitors.\n\nThis handles creating/updating the Monitor when a detector is created/updated.',
                ),
              ).array(),
              'config?': type({}),
              'conditionGroup?': type({
                'id?': 'number.integer',
                logicType: type("'any' | 'any-short' | 'all' | 'none'").describe(
                  '* `any`\n* `any-short`\n* `all`\n* `none`',
                ),
                'conditions?': 'unknown[]',
              })
                .describe(
                  'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                )
                .describe(
                  '\n            Issue detection configuration for when to create an issue and at what priority level.\n\n\n            - `logicType`: `any`\n            - `type`: Any of `gt` (greater than), `gte` (greater than or equal), `lt` (less than), `lte` (less than or equal), or `anomaly_detection` (dynamic)\n            - `comparison`: Any positive integer. This is threshold that must be crossed for the monitor to create an issue, e.g. "Create a metric issue when there are more than 5 unresolved error events".\n                - If creating a **change** monitor, `comparison` is the current value as a percentage of the value `comparisonDelta` seconds earlier, not the size of the change. For example, use `120` with `gt` for 20% higher, or `70` with `lt` for 30% lower.\n                - If creating a **dynamic** monitor, see the options below.\n                    - `seasonality`: `auto`\n                    - `sensitivity`: Level of responsiveness. Options are one of `low`, `medium`, or `high`\n                    - `thresholdType`: If you want to be alerted to anomalies that are moving above, below, or in both directions in relation to your threshold.\n                        - `0`: Above\n                        - `1`: Below\n                        - `2`: Above and below\n\n            - `conditionResult`: The issue state change when the threshold is crossed.\n                - `75`: High priority\n                - `50`: Low priority\n                - `0`: Resolved\n\n\n            **Threshold Monitor**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "gt",\n                        "comparison": 10,\n                        "conditionResult": 75\n                    },\n                    {\n                        "type": "lte",\n                        "comparison": 10,\n                        "conditionResult": 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Change Monitor** (20% higher than `comparisonDelta` seconds earlier)\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "gt",\n                        "comparison": 120,\n                        "conditionResult": 75\n                    },\n                    {\n                        "type": "lte",\n                        "comparison": 120,\n                        "conditionResult": 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Threshold Monitor with Medium Priority**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        type: "gt",\n                        comparison: 5,\n                        conditionResult: 75\n                    },\n                    {\n                        type: "gt",\n                        comparison: 2,\n                        conditionResult: 50\n                    },\n                    {\n                        type: "lte",\n                        comparison: 2,\n                        conditionResult: 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Dynamic Monitor**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "anomaly_detection",\n                        "comparison": {\n                            "seasonality": "auto",\n                            "sensitivity": "medium",\n                            "thresholdType": 2\n                        },\n                        "conditionResult": 75\n                    }\n                ],\n                "actions": []\n            ```\n        ',
                ),
              'owner?': type('string | null').describe(
                '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
              ),
              'description?': type('string | null').describe(
                'A description of the monitor. Will be used in the resulting issue.',
              ),
              'enabled?': type('boolean').describe(
                'Set to False if you want to disable the monitor.',
              ),
            }).describe(
              'Validator for monitor incident detection configuration.\n\nThis is a lightweight validator that delegates Monitor creation/update to the\ndata_source field (MonitorDataSourceValidator).',
            ),
          ),
        ).or(
          type({
            'name?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              )
              .describe('Name of the monitor.'),
            'type?': "'preprod_size_analysis'",
            'workflowIds?': type('number.integer[]').describe(
              "The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs.",
            ),
            'dataSources?': type(
              type(
                type(
                  type(
                    type(
                      type({
                        'query_type?': '0',
                        dataset: "'events'",
                        query: type('string').describe(
                          'A search query to filter the events, such as `is:unresolved`.',
                        ),
                        aggregate:
                          "'count()' | 'count_unique(user)' | 'count_unique(dist)' | 'count_unique(release)' | 'count_unique(tags[sentry:user])' | 'count_unique(tags[sentry:dist])' | 'count_unique(tags[sentry:release])'",
                        time_window: type('number.integer').describe(
                          'The time window to aggregate over, in seconds.',
                        ),
                        environment: 'string | null',
                        event_types: type(type("'error' | 'default'").array()).and(
                          type('1 <= unknown[] <= 2'),
                        ),
                        'extrapolation_mode?': 'string | null',
                      }).describe('Counts error events or the users they affect.'),
                    ).or(
                      type({
                        'query_type?': '1',
                        dataset: "'events_analytics_platform'",
                        query: type('string').describe(
                          'A search query to filter the events, such as `is:unresolved`.',
                        ),
                        aggregate: type('string').and(
                          /^(?:count|count_unique|avg|p50|p75|p90|p95|p99|p100|max|min|sum|epm|failure_count|failure_rate|eps|apdex|user_misery|performance_score|opportunity_score)\(.*\)$/,
                        ),
                        time_window: type('number.integer').describe(
                          'The time window to aggregate over, in seconds.',
                        ),
                        environment: 'string | null',
                        event_types: type("'trace_item_span'[]").and(type('unknown[] == 1')),
                        'extrapolation_mode?': 'string | null',
                      }).describe(
                        'Aggregates span attributes, such as `p95(span.duration)`. To query transaction spans, add `is_transaction:true` to `query`.',
                      ),
                    ),
                  ).or(
                    type({
                      'query_type?': '1',
                      dataset: "'events_analytics_platform'",
                      query: type('string').describe(
                        'A search query to filter the events, such as `is:unresolved`.',
                      ),
                      aggregate: type('string').and(
                        /^(?:count|count_unique|avg|p50|p75|p90|p95|p99|max|min|sum)\(.*\)$/,
                      ),
                      time_window: type('number.integer').describe(
                        'The time window to aggregate over, in seconds.',
                      ),
                      environment: 'string | null',
                      event_types: type("'trace_item_log'[]").and(type('unknown[] == 1')),
                      'extrapolation_mode?': 'string | null',
                    }).describe('Aggregates log attributes, such as `count(message)`.'),
                  ),
                ).or(
                  type({
                    'query_type?': '1',
                    dataset: "'events_analytics_platform'",
                    query: type('string').describe(
                      'A search query to filter the events, such as `is:unresolved`.',
                    ),
                    aggregate: type('string').and(
                      /^(?:(?:avg|avg_if|count|count_if|count_unique|count_unique_if|max|max_if|min|min_if|opportunity_score|p50|p50_if|p75|p75_if|p90|p90_if|p95|p95_if|p99|p99_if|per_minute|per_minute_if|per_second|per_second_if|performance_score|sum|sum_if)\(.*\)|equation\|.+)$/,
                    ),
                    time_window: type('number.integer').describe(
                      'The time window to aggregate over, in seconds.',
                    ),
                    environment: 'string | null',
                    event_types: type("'trace_item_metric'[]").and(type('unknown[] == 1')),
                    'extrapolation_mode?': 'string | null',
                  }).describe(
                    'Aggregates an application metric. The function arguments name the metric, its type, and its unit, such as `per_second(value,metric_name,counter,-)`. An `equation|` prefix combines several aggregates.',
                  ),
                ),
              ).or(
                type({
                  'query_type?': '2',
                  dataset: "'metrics'",
                  query: type('string').describe(
                    'A search query to filter the events, such as `is:unresolved`.',
                  ),
                  aggregate: type('string').and(
                    /^percentage\([ ]*(sessions_crashed|users_crashed)[ ]*,[ ]*(sessions|users)[ ]*\)/,
                  ),
                  time_window: type('number.integer').describe(
                    'The time window to aggregate over, in seconds.',
                  ),
                  environment: 'string | null',
                  event_types: type('string[]').describe(
                    'Ignored for this dataset. Send an empty list.',
                  ),
                  'extrapolation_mode?': 'string | null',
                }).describe(
                  'Measures the percentage of crashed sessions or users, such as `percentage(sessions_crashed, sessions) AS _crash_rate_alert_aggregate`.',
                ),
              ),
            )
              .array()
              .describe(
                '\n            The data sources for the metric monitor to use based on what you want to measure.\n\n            The schema of each data source lists the `aggregate` values that its `dataset` and\n            `eventTypes` accept.\n\n            `timeWindow` is measured in seconds. Cron Monitors use schedules instead of this field.\n            Legacy metric alert rules expressed this value in minutes, so multiply a legacy value\n            by 60 when migrating it to a monitor. For example, a legacy 5-minute window becomes\n            `"timeWindow": 300`.\n\n            **Number of Errors Metric Monitor**\n            - `eventTypes`: Any of `error` or `default`.\n            ```json\n                [\n                    {\n                        "aggregate": "count()",\n                        "dataset" : "events",\n                        "environment": "prod",\n                        "eventTypes": ["default", "error"],\n                        "query": "is:unresolved",\n                        "queryType": 0,\n                        "timeWindow": 3600\n                    }\n                ]\n            ```\n\n            **Users Experiencing Errors Metric Monitor**\n            - `eventTypes`: Any of `error` or `default`.\n            ```json\n                [\n                    {\n                        "aggregate": "count_unique(tags[sentry:user])",\n                        "dataset" : "events",\n                        "environment": "prod",\n                        "eventTypes": ["default", "error"],\n                        "query": "is:unresolved",\n                        "queryType": 0,\n                        "timeWindow": 3600\n                    }\n                ]\n            ```\n\n\n            **Throughput Metric Monitor**\n            ```json\n                [\n                    {\n                        "aggregate":"count(span.duration)",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Duration Metric Monitor**\n            ```json\n                [\n                    {\n                        "aggregate":"p95(span.duration)",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Failure Rate Metric Monitor**\n            ```json\n                [\n                    {\n                        "aggregate":"failure_rate()",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Largest Contentful Paint Metric Monitor**\n            - `dataset`: Use `events_analytics_platform`. To query transaction spans, add `is_transaction:true` to `query`.\n            - `aggregate`: Valid values are `avg(measurements.lcp)`, `p50(measurements.lcp)`, `p75(measurements.lcp)`, `p95(measurements.lcp)`, `p99(measurements.lcp)`, and `p100(measurements.lcp)`.\n\n            ```json\n                [\n                    {\n                        "aggregate":"p95(measurements.lcp)",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"is_transaction:true",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Custom Metric Monitor**\n            - `dataset`: Use `events_analytics_platform`. To query transaction spans, add `is_transaction:true` to `query`.\n            - `aggregate`: Valid values are:\n            `avg(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p50(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p75(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p95(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p99(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p100(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `failure_rate()`\n            `apdex(x)`, where `x` is the value of the Apdex score.\n            `count()`\n\n            ```json\n            [\n                {\n                    "aggregate": "p75(measurements.ttfb)",\n                    "dataset": "events_analytics_platform",\n                    "environment": "prod",\n                    "queryType": 1,\n                    "eventTypes": ["trace_item_span"],\n                    "query": "is_transaction:true",\n                    "timeWindow": 3600,\n                    "extrapolationMode": "unknown"\n                }\n            ]\n            ```\n',
              ),
            'config?': type({
              thresholdType: type("'absolute_diff' | 'absolute' | 'relative_diff'").describe(
                'The type of threshold to apply',
              ),
              measurement: type("'install_size' | 'download_size'").describe(
                'The measurement to track',
              ),
              'query?': type('string').describe(
                'Search query to filter which artifacts are monitored',
              ),
              '+': 'reject',
            }).describe('Configuration for preprod static analysis detector'),
            'conditionGroup?': type({
              'id?': 'number.integer',
              logicType: type("'any' | 'any-short' | 'all' | 'none'").describe(
                '* `any`\n* `any-short`\n* `all`\n* `none`',
              ),
              'conditions?': 'unknown[]',
            })
              .describe(
                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
              )
              .describe(
                '\n            Issue detection configuration for when to create an issue and at what priority level.\n\n\n            - `logicType`: `any`\n            - `type`: Any of `gt` (greater than), `gte` (greater than or equal), `lt` (less than), `lte` (less than or equal), or `anomaly_detection` (dynamic)\n            - `comparison`: Any positive integer. This is threshold that must be crossed for the monitor to create an issue, e.g. "Create a metric issue when there are more than 5 unresolved error events".\n                - If creating a **change** monitor, `comparison` is the current value as a percentage of the value `comparisonDelta` seconds earlier, not the size of the change. For example, use `120` with `gt` for 20% higher, or `70` with `lt` for 30% lower.\n                - If creating a **dynamic** monitor, see the options below.\n                    - `seasonality`: `auto`\n                    - `sensitivity`: Level of responsiveness. Options are one of `low`, `medium`, or `high`\n                    - `thresholdType`: If you want to be alerted to anomalies that are moving above, below, or in both directions in relation to your threshold.\n                        - `0`: Above\n                        - `1`: Below\n                        - `2`: Above and below\n\n            - `conditionResult`: The issue state change when the threshold is crossed.\n                - `75`: High priority\n                - `50`: Low priority\n                - `0`: Resolved\n\n\n            **Threshold Monitor**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "gt",\n                        "comparison": 10,\n                        "conditionResult": 75\n                    },\n                    {\n                        "type": "lte",\n                        "comparison": 10,\n                        "conditionResult": 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Change Monitor** (20% higher than `comparisonDelta` seconds earlier)\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "gt",\n                        "comparison": 120,\n                        "conditionResult": 75\n                    },\n                    {\n                        "type": "lte",\n                        "comparison": 120,\n                        "conditionResult": 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Threshold Monitor with Medium Priority**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        type: "gt",\n                        comparison: 5,\n                        conditionResult: 75\n                    },\n                    {\n                        type: "gt",\n                        comparison: 2,\n                        conditionResult: 50\n                    },\n                    {\n                        type: "lte",\n                        comparison: 2,\n                        conditionResult: 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Dynamic Monitor**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "anomaly_detection",\n                        "comparison": {\n                            "seasonality": "auto",\n                            "sensitivity": "medium",\n                            "thresholdType": 2\n                        },\n                        "conditionResult": 75\n                    }\n                ],\n                "actions": []\n            ```\n        ',
              ),
            'owner?': type('string | null').describe(
              '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
            ),
            'description?': type('string | null').describe(
              'A description of the monitor. Will be used in the resulting issue.',
            ),
            'enabled?': type('boolean').describe(
              'Set to False if you want to disable the monitor.',
            ),
          }).describe(
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
          ),
        ),
      )
        .or(
          type({
            'name?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              )
              .describe('Name of the monitor.'),
            'type?': "'uptime_domain_failure'",
            'workflowIds?': type('number.integer[]').describe(
              "The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs.",
            ),
            'dataSources?': type(
              type({
                url: type('string.url').narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                ),
                'headers?': type({ '[string]': 'unknown' }).describe(
                  'Additional headers to send with the check request.',
                ),
                timeout_ms: type('number.integer >= 1000 & number.integer <= 60000').describe(
                  'The number of milliseconds the request will wait for a response before timing-out.',
                ),
                'method?': type(
                  "'GET' | 'POST' | 'HEAD' | 'PUT' | 'DELETE' | 'PATCH' | 'OPTIONS'",
                ).describe(
                  'The HTTP method used to make the check request.\n\n* `GET`\n* `POST`\n* `HEAD`\n* `PUT`\n* `DELETE`\n* `PATCH`\n* `OPTIONS`',
                ),
                'trace_sampling?': type('boolean').describe(
                  'When enabled allows check requets to be considered for dowstream performance tracing.',
                ),
                'response_capture_enabled?': type('boolean').describe(
                  'When enabled, response body and headers will be captured on check failures.',
                ),
                'body?': type('string | null').describe('The body to send with the check request.'),
                interval_seconds: type('60 | 300 | 600 | 1200 | 1800 | 3600').describe(
                  'Time in seconds between uptime checks.\n\n* `60` - 1 minute\n* `300` - 5 minutes\n* `600` - 10 minutes\n* `1200` - 20 minutes\n* `1800` - 30 minutes\n* `3600` - 1 hour',
                ),
                'assertion?': type(type({ '[string]': 'unknown' }))
                  .or('null')
                  .describe('The assertion to send with the check request.'),
              }).describe(
                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
              ),
            ).array(),
            'config?': type({
              mode: '1 | 2 | 3',
              environment: 'string | null',
              recoveryThreshold: type('number.integer >= 1').describe(
                'Number of consecutive successful checks required to mark monitor as recovered',
              ),
              downtimeThreshold: type('number.integer >= 1').describe(
                'Number of consecutive failed checks required to mark monitor as down',
              ),
              '+': 'reject',
            }).describe('A representation of an uptime alert'),
            'conditionGroup?': type({
              'id?': 'number.integer',
              logicType: type("'any' | 'any-short' | 'all' | 'none'").describe(
                '* `any`\n* `any-short`\n* `all`\n* `none`',
              ),
              'conditions?': 'unknown[]',
            })
              .describe(
                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
              )
              .describe(
                '\n            Issue detection configuration for when to create an issue and at what priority level.\n\n\n            - `logicType`: `any`\n            - `type`: Any of `gt` (greater than), `gte` (greater than or equal), `lt` (less than), `lte` (less than or equal), or `anomaly_detection` (dynamic)\n            - `comparison`: Any positive integer. This is threshold that must be crossed for the monitor to create an issue, e.g. "Create a metric issue when there are more than 5 unresolved error events".\n                - If creating a **change** monitor, `comparison` is the current value as a percentage of the value `comparisonDelta` seconds earlier, not the size of the change. For example, use `120` with `gt` for 20% higher, or `70` with `lt` for 30% lower.\n                - If creating a **dynamic** monitor, see the options below.\n                    - `seasonality`: `auto`\n                    - `sensitivity`: Level of responsiveness. Options are one of `low`, `medium`, or `high`\n                    - `thresholdType`: If you want to be alerted to anomalies that are moving above, below, or in both directions in relation to your threshold.\n                        - `0`: Above\n                        - `1`: Below\n                        - `2`: Above and below\n\n            - `conditionResult`: The issue state change when the threshold is crossed.\n                - `75`: High priority\n                - `50`: Low priority\n                - `0`: Resolved\n\n\n            **Threshold Monitor**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "gt",\n                        "comparison": 10,\n                        "conditionResult": 75\n                    },\n                    {\n                        "type": "lte",\n                        "comparison": 10,\n                        "conditionResult": 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Change Monitor** (20% higher than `comparisonDelta` seconds earlier)\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "gt",\n                        "comparison": 120,\n                        "conditionResult": 75\n                    },\n                    {\n                        "type": "lte",\n                        "comparison": 120,\n                        "conditionResult": 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Threshold Monitor with Medium Priority**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        type: "gt",\n                        comparison: 5,\n                        conditionResult: 75\n                    },\n                    {\n                        type: "gt",\n                        comparison: 2,\n                        conditionResult: 50\n                    },\n                    {\n                        type: "lte",\n                        comparison: 2,\n                        conditionResult: 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Dynamic Monitor**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "anomaly_detection",\n                        "comparison": {\n                            "seasonality": "auto",\n                            "sensitivity": "medium",\n                            "thresholdType": 2\n                        },\n                        "conditionResult": 75\n                    }\n                ],\n                "actions": []\n            ```\n        ',
              ),
            'owner?': type('string | null').describe(
              '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
            ),
            'description?': type('string | null').describe(
              'A description of the monitor. Will be used in the resulting issue.',
            ),
            'enabled?': type('boolean').describe(
              'Set to False if you want to disable the monitor.',
            ),
          }).describe(
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
          ),
        )
        .describe(
          'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/detectors/:detector_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        detector_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/discover/saved/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'query?': 'string',
        'sortBy?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/discover/saved/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The user-defined saved query name.'),
        'projects?': type('number.integer[]').describe('The saved projects filter for this query.'),
        'queryDataset?': type("'discover' | 'error-events' | 'transaction-like'").describe(
          'The dataset you would like to query. Note: `discover` is a **deprecated** value. The allowed values are: `error-events`, `transaction-like`\n\n* `discover`\n* `error-events`\n* `transaction-like`',
        ),
        'start?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('The saved start time for this saved query.'),
        'end?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('The saved end time for this saved query.'),
        'range?': type('string | null').describe(
          'The saved time range period for this saved query.',
        ),
        'fields?': type('string[] | null').describe(
          'The fields, functions, or equations that can be requested for the query. At most 20 fields can be selected per request. Each field can be one of the following types:\n- A built-in key field. See possible fields in the [properties table](/product/sentry-basics/search/searchable-properties/#properties-table), under any field that is an event property.\n    - example: `field=transaction`\n- A tag. Tags should use the `tag[]` formatting to avoid ambiguity with any fields\n    - example: `field=tag[isEnterprise]`\n- A function which will be in the format of `function_name(parameters,...)`. See possible functions in the [query builder documentation](/product/discover-queries/query-builder/#stacking-functions).\n    - when a function is included, Discover will group by any tags or fields\n    - example: `field=count_if(transaction.duration,greater,300)`\n- An equation when prefixed with `equation|`. Read more about [equations here](/product/discover-queries/query-builder/query-equations/).\n    - example: `field=equation|count_if(transaction.duration,greater,300) / count() * 100`\n',
        ),
        'orderby?': type('string | null').describe(
          'How to order the query results. Must be something in the `field` list, excluding equations.',
        ),
        'rollup?': type('number.integer | null').describe(
          'Time-bucket granularity in seconds for the saved query.',
        ),
        'aggregations?': type('unknown[][] | null').describe(
          'Aggregate functions to apply, each as a `[function, column, alias]` triple.',
        ),
        'groupby?': type('string[] | null').describe('Columns to group results by.'),
        'conditions?': type('unknown[][] | null').describe(
          'Filter conditions, each as a `[column, operator, value]` triple.',
        ),
        'limit?': type('number.integer >= 0 & number.integer <= 1000 | null').describe(
          'Maximum number of rows to return, from `0` to `1000`.',
        ),
        'version?': type('number.integer >= 1 & number.integer <= 2 | null').describe(
          'Saved query schema version. `1` for the legacy shape, `2` for the current one.',
        ),
        'environment?': type('string[] | null').describe('The name of environments to filter by.'),
        'query?': type('string | null').describe(
          'Filters results by using [query syntax](/product/sentry-basics/search/).',
        ),
        'widths?': type('string[] | null').describe(
          "Rendered column widths, in the same order as the query's fields.",
        ),
        'yAxis?': type('string[] | null').describe(
          'Aggregate functions to be plotted on the chart.',
        ),
        'display?': type('string | null').describe(
          'Visualization type for saved query chart. Allowed values are:\n- default\n- previous\n- top5\n- daily\n- dailytop5\n- bar\n',
        ),
        'topEvents?': type('number.integer >= 1 & number.integer <= 10 | null').describe(
          "Number of top events' timeseries to be visualized.",
        ),
        'interval?': type('string | null').describe('Resolution of the time series.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/discover/saved/:query_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        query_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/discover/saved/:query_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        query_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The user-defined saved query name.'),
        'projects?': type('number.integer[]').describe('The saved projects filter for this query.'),
        'queryDataset?': type("'discover' | 'error-events' | 'transaction-like'").describe(
          'The dataset you would like to query. Note: `discover` is a **deprecated** value. The allowed values are: `error-events`, `transaction-like`\n\n* `discover`\n* `error-events`\n* `transaction-like`',
        ),
        'start?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('The saved start time for this saved query.'),
        'end?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('The saved end time for this saved query.'),
        'range?': type('string | null').describe(
          'The saved time range period for this saved query.',
        ),
        'fields?': type('string[] | null').describe(
          'The fields, functions, or equations that can be requested for the query. At most 20 fields can be selected per request. Each field can be one of the following types:\n- A built-in key field. See possible fields in the [properties table](/product/sentry-basics/search/searchable-properties/#properties-table), under any field that is an event property.\n    - example: `field=transaction`\n- A tag. Tags should use the `tag[]` formatting to avoid ambiguity with any fields\n    - example: `field=tag[isEnterprise]`\n- A function which will be in the format of `function_name(parameters,...)`. See possible functions in the [query builder documentation](/product/discover-queries/query-builder/#stacking-functions).\n    - when a function is included, Discover will group by any tags or fields\n    - example: `field=count_if(transaction.duration,greater,300)`\n- An equation when prefixed with `equation|`. Read more about [equations here](/product/discover-queries/query-builder/query-equations/).\n    - example: `field=equation|count_if(transaction.duration,greater,300) / count() * 100`\n',
        ),
        'orderby?': type('string | null').describe(
          'How to order the query results. Must be something in the `field` list, excluding equations.',
        ),
        'rollup?': type('number.integer | null').describe(
          'Time-bucket granularity in seconds for the saved query.',
        ),
        'aggregations?': type('unknown[][] | null').describe(
          'Aggregate functions to apply, each as a `[function, column, alias]` triple.',
        ),
        'groupby?': type('string[] | null').describe('Columns to group results by.'),
        'conditions?': type('unknown[][] | null').describe(
          'Filter conditions, each as a `[column, operator, value]` triple.',
        ),
        'limit?': type('number.integer >= 0 & number.integer <= 1000 | null').describe(
          'Maximum number of rows to return, from `0` to `1000`.',
        ),
        'version?': type('number.integer >= 1 & number.integer <= 2 | null').describe(
          'Saved query schema version. `1` for the legacy shape, `2` for the current one.',
        ),
        'environment?': type('string[] | null').describe('The name of environments to filter by.'),
        'query?': type('string | null').describe(
          'Filters results by using [query syntax](/product/sentry-basics/search/).',
        ),
        'widths?': type('string[] | null').describe(
          "Rendered column widths, in the same order as the query's fields.",
        ),
        'yAxis?': type('string[] | null').describe(
          'Aggregate functions to be plotted on the chart.',
        ),
        'display?': type('string | null').describe(
          'Visualization type for saved query chart. Allowed values are:\n- default\n- previous\n- top5\n- daily\n- dailytop5\n- bar\n',
        ),
        'topEvents?': type('number.integer >= 1 & number.integer <= 10 | null').describe(
          "Number of top events' timeseries to be visualized.",
        ),
        'interval?': type('string | null').describe('Resolution of the time series.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/discover/saved/:query_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        query_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/dsn-lookup/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator('query', type({ dsn: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/environments/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator('query', type({ 'visibility?': "'all' | 'hidden' | 'visible'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/eventids/:event_id/',
    sValidator('param', type({ organization_id_or_slug: 'string', event_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/events/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        field: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        dataset:
          "'errors' | 'logs' | 'profile_functions' | 'spans' | 'tracemetrics' | 'uptime_results'",
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'environment?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'referrer?': 'string',
        'project?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                type('string'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).array(),
        ),
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'statsPeriod?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'query?': 'string',
        'sort?': 'string',
        'allowAggregateConditions?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/events-dropped/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        dataset:
          "'errors' | 'logs' | 'profile_functions' | 'spans' | 'tracemetrics' | 'uptime_results'",
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'environment?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'project?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                type('string'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).array(),
        ),
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'statsPeriod?': 'string',
        'interval?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            type('string').and(/^\d+[smhdw]?$/),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'outcome?':
          "'filtered' | 'rate_limited' | 'invalid' | 'abuse' | 'client_discard' | 'cardinality_limited'",
        'reason?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/events-timeseries/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        dataset:
          "'errors' | 'logs' | 'profile_functions' | 'spans' | 'tracemetrics' | 'uptime_results'",
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'environment?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'project?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                type('string'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).array(),
        ),
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'statsPeriod?': 'string',
        'topEvents?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'comparisonDelta?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'interval?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            type('string').and(/^\d+[smhdw]?$/),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'sort?': 'string',
        'groupBy?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'yAxis?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'transformations[0]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'query?': 'string',
        'disableAggregateExtrapolation?': "'0' | '1'",
        'preventMetricAggregates?': "'0' | '1'",
        'excludeOther?': "'0' | '1'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/external-users/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        user_id: type('number.integer').describe('The user ID in Sentry.'),
        external_name: type('string').describe('The associated name for the provider.'),
        provider: type(
          "'github' | 'github_enterprise' | 'jira_server' | 'slack' | 'slack_staging' | 'perforce' | 'gitlab' | 'cursor_origin' | 'msteams' | 'custom_scm'",
        ).describe(
          'The provider of the external actor.\n\n* `github`\n* `github_enterprise`\n* `jira_server`\n* `slack`\n* `slack_staging`\n* `perforce`\n* `gitlab`\n* `cursor_origin`\n* `msteams`\n* `custom_scm`',
        ),
        integration_id: type('number.integer').describe('The Integration ID.'),
        id: type('number.integer').describe('The external actor ID.'),
        'external_id?': type('string | null').describe('The associated user ID for provider.'),
      }).describe(
        'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/external-users/:external_user_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        external_user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        user_id: type('number.integer').describe('The user ID in Sentry.'),
        external_name: type('string').describe('The associated name for the provider.'),
        provider: type(
          "'github' | 'github_enterprise' | 'jira_server' | 'slack' | 'slack_staging' | 'perforce' | 'gitlab' | 'cursor_origin' | 'msteams' | 'custom_scm'",
        ).describe(
          'The provider of the external actor.\n\n* `github`\n* `github_enterprise`\n* `jira_server`\n* `slack`\n* `slack_staging`\n* `perforce`\n* `gitlab`\n* `cursor_origin`\n* `msteams`\n* `custom_scm`',
        ),
        integration_id: type('number.integer').describe('The Integration ID.'),
        id: type('number.integer').describe('The external actor ID.'),
        'external_id?': type('string | null').describe('The associated user ID for provider.'),
      }).describe(
        'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/external-users/:external_user_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        external_user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/flags/logs/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'statsPeriod?': 'string',
        'statsPeriodStart?': 'string',
        'statsPeriodEnd?': 'string',
        'flag?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'provider?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'flagpole' | 'generic' | 'launchdarkly' | 'statsig' | 'unknown' | 'unleash'",
          ).array(),
        ),
        'sort?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/flags/logs/:flag_log_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        flag_log_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/forwarding/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/forwarding/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        organization_id: type('number.integer').describe(
          'The ID of the organization related to the data forwarder.',
        ),
        provider: type("'segment' | 'sqs' | 'splunk'").describe(
          'The provider of the data forwarder. One of "segment", "sqs", or "splunk".\n\n* `segment` - Segment\n* `sqs` - Amazon SQS\n* `splunk` - Splunk',
        ),
        'is_enabled?': type('boolean').describe('Whether the data forwarder is enabled.'),
        'enroll_new_projects?': type('boolean').describe(
          "Whether to enroll new projects automatically, after they're created.",
        ),
        'config?': type({ '[string]': 'string' }).describe(
          "The configuration for the data forwarder, specific to the provider type. \nFor a 'sqs' provider, the required keys are queue_url, region, access_key, secret_key. If using a FIFO queue, you must also provide a message_group_id, though s3_bucket is optional. \nFor a 'segment' provider, the required keys are write_key. \nFor a 'splunk' provider, the required keys are instance_url, index, source, token.",
        ),
        'project_ids?': type('number.integer[]').describe(
          'The IDs of the projects connected to the data forwarder. Missing project IDs will be unenrolled if previously enrolled.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/forwarding/:data_forwarder_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        data_forwarder_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        organization_id: type('number.integer').describe(
          'The ID of the organization related to the data forwarder.',
        ),
        provider: type("'segment' | 'sqs' | 'splunk'").describe(
          'The provider of the data forwarder. One of "segment", "sqs", or "splunk".\n\n* `segment` - Segment\n* `sqs` - Amazon SQS\n* `splunk` - Splunk',
        ),
        'is_enabled?': type('boolean').describe('Whether the data forwarder is enabled.'),
        'enroll_new_projects?': type('boolean').describe(
          "Whether to enroll new projects automatically, after they're created.",
        ),
        'config?': type({ '[string]': 'string' }).describe(
          "The configuration for the data forwarder, specific to the provider type. \nFor a 'sqs' provider, the required keys are queue_url, region, access_key, secret_key. If using a FIFO queue, you must also provide a message_group_id, though s3_bucket is optional. \nFor a 'segment' provider, the required keys are write_key. \nFor a 'splunk' provider, the required keys are instance_url, index, source, token.",
        ),
        'project_ids?': type('number.integer[]').describe(
          'The IDs of the projects connected to the data forwarder. Missing project IDs will be unenrolled if previously enrolled.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/forwarding/:data_forwarder_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        data_forwarder_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/group-search-views/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'createdBy?': "'me' | 'others'",
        'sort?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'popularity' | '-popularity' | 'visited' | '-visited' | 'name' | '-name' | 'created' | '-created'",
            ).describe(
              '* `popularity`\n* `-popularity`\n* `visited`\n* `-visited`\n* `name`\n* `-name`\n* `created`\n* `-created`',
            ),
          ).array(),
        ),
        'query?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/group-search-views/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('The name of the issue view.'),
        query: type('string').describe(
          'The issue search query. Issue search does not support the `AND`/`OR` boolean operators or parenthesized boolean groups. To match any of several values, use the list form instead: `issue:[PROJ-AB1, PROJ-CD2]`, `issue.priority:[high, medium]`.',
        ),
        projects: type('number.integer[]').describe(
          'The project IDs included in the view. Use `-1` to include all projects.',
        ),
        environments: type('string[]').describe(
          'The environment names included in the view. An empty list includes all environments.',
        ),
        timeFilters: type({
          'start?': type('string | null').describe(
            'The start of the time range in ISO-8601 format.',
          ),
          'end?': type('string | null').describe('The end of the time range in ISO-8601 format.'),
          'period?': type('string | null').describe('The relative time period, such as `14d`.'),
          'utc?': type('boolean | null').describe('Whether to interpret the time range as UTC.'),
        }).describe('The time range for the view.'),
        'querySort?': type(
          "'date' | 'new' | 'trends' | 'freq' | 'user' | 'inbox' | 'recommended'",
        ).describe(
          'How to sort issues in the view.\n\n* `date` - Last Seen\n* `new` - First Seen\n* `trends` - Trends\n* `freq` - Events\n* `user` - Users\n* `inbox` - Date Added\n* `recommended` - Recommended',
        ),
        'starred?': type('boolean').describe(
          'Whether to star the issue view for the current user.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/integrations/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'providerKey?': 'string',
        'features?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'includeConfig?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/integrations/:integration_id/',
    sValidator('param', type({ organization_id_or_slug: 'string', integration_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/integrations/:integration_id/',
    sValidator('param', type({ organization_id_or_slug: 'string', integration_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/integrations/:integration_id/channel-validate/',
    sValidator('param', type({ organization_id_or_slug: 'string', integration_id: 'string' })),
    sValidator(
      'query',
      type({
        channel: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/integrations/:integration_id/channels/',
    sValidator('param', type({ organization_id_or_slug: 'string', integration_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/integrations/:integration_id/repos/',
    sValidator('param', type({ organization_id_or_slug: 'string', integration_id: 'string' })),
    sValidator(
      'query',
      type({
        'search?': 'string',
        'installableOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'accessibleOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'environment?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'project?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                type('string'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).array(),
        ),
        'statsPeriod?': 'string',
        'statsPeriodStart?': 'string',
        'statsPeriodEnd?': 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'groupStatsPeriod?': "'' | '14d' | '24h' | 'auto'",
        'shortIdLookup?': "'0' | '1'",
        'query?': 'string',
        'sort?': "'date' | 'freq' | 'inbox' | 'new' | 'recommended' | 'trends' | 'user'",
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'inbox' | 'integrationIssues' | 'latestEventHasAttachments' | 'owners' | 'sentryAppIssues' | 'sessions'",
          ).array(),
        ),
        'collapse?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'base' | 'filtered' | 'lifetime' | 'stats' | 'unhandled'").array(),
        ),
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/issues/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'environment?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'project?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                type('string'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).array(),
        ),
        'id?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'statsPeriod?': 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'query?': 'string',
        'sort?': "'date' | 'freq' | 'inbox' | 'new' | 'recommended' | 'trends' | 'user'",
      }),
    ),
    sValidator(
      'json',
      type({
        'inbox?': type('boolean').describe(
          'If true, marks the issue as reviewed by the requestor.',
        ),
        'status?': type(
          "'resolved' | 'unresolved' | 'ignored' | 'resolvedInNextRelease' | 'muted'",
        ).describe(
          'The new status for the issues.\n\n* `resolved`\n* `unresolved`\n* `ignored`\n* `resolvedInNextRelease`\n* `muted`',
        ),
        'statusDetails?': type({
          'inNextRelease?': type('boolean').describe(
            'If true, marks the issue as resolved in the next release.',
          ),
          'inRelease?': type('string').describe(
            'The version of the release that the issue should be resolved in.If set to `latest`, the latest release will be used.',
          ),
          'inCommit?': type({
            commit: type('string').describe('The SHA of the resolving commit.'),
            repository: type('string').describe(
              'The name of the repository (as it appears in Sentry).',
            ),
          }).describe('The commit data that the issue should use for resolution.'),
          'ignoreDuration?': type('number.integer >= 0').describe(
            'Ignore the issue until for this many minutes.',
          ),
          'ignoreCount?': type('number.integer >= 0').describe(
            'Ignore the issue until it has occurred this many times in `ignoreWindow` minutes.',
          ),
          'ignoreWindow?': type('number.integer >= 0 & number.integer <= 10080').describe(
            'Ignore the issue until it has occurred `ignoreCount` times in this many minutes. (Max: 1 week)',
          ),
          'ignoreUserCount?': type('number.integer >= 0').describe(
            'Ignore the issue until it has affected this many users in `ignoreUserWindow` minutes.',
          ),
          'ignoreUserWindow?': type('number.integer >= 0 & number.integer <= 10080').describe(
            'Ignore the issue until it has affected `ignoreUserCount` users in this many minutes. (Max: 1 week)',
          ),
        }).describe(
          'Additional details about the resolution. Status detail updates that include release data are only allowed for issues within a single project.',
        ),
        'substatus?': type(
          "'archived_until_escalating' | 'archived_until_condition_met' | 'archived_forever' | 'escalating' | 'ongoing' | 'regressed' | 'new' | null",
        ).describe(
          'The new substatus of the issue.\n\n* `archived_until_escalating`\n* `archived_until_condition_met`\n* `archived_forever`\n* `escalating`\n* `ongoing`\n* `regressed`\n* `new`',
        ),
        'hasSeen?': type('boolean').describe('If true, marks the issue as seen by the requestor.'),
        'isBookmarked?': type('boolean').describe(
          'If true, bookmarks the issue for the requestor.',
        ),
        'isPublic?': type('boolean').describe('If true, publishes the issue.'),
        'isSubscribed?': type('boolean').describe(
          'If true, subscribes the requestor to the issue.',
        ),
        'merge?': type('boolean').describe('If true, merges the issues together.'),
        'discard?': type('boolean').describe(
          'If true, discards the issues instead of updating them.',
        ),
        'assignedTo?': type('string').describe(
          'The user or team that should be assigned to the issues. Values take the form of `<user_id>`, `user:<user_id>`, `<username>`, `<user_primary_email>`, or `team:<team_id>`.',
        ),
        'priority?': type("'low' | 'medium' | 'high'").describe(
          'The priority that should be set for the issues\n\n* `low`\n* `medium`\n* `high`',
        ),
        'ignoreDuration?': type('number.integer >= 0').describe(
          'Ignore the issue for this many minutes.',
        ),
        'ignoreCount?': type('number.integer >= 0').describe(
          'Ignore the issue until it is seen this many more times.',
        ),
        'ignoreWindow?': type('number.integer >= 0 & number.integer <= 10080').describe(
          'Window in minutes over which `ignoreCount` is measured. Maximum is 7 days.',
        ),
        'ignoreUserCount?': type('number.integer >= 0').describe(
          'Ignore the issue until it affects this many more users.',
        ),
        'ignoreUserWindow?': type('number.integer >= 0 & number.integer <= 10080').describe(
          'Window in minutes over which `ignoreUserCount` is measured. Maximum is 7 days.',
        ),
        'snoozeDuration?': type('number.integer >= 0 | null').describe(
          'Snooze the issue for this many minutes.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/issues/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'environment?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'project?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                type('string'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).array(),
        ),
        'id?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'statsPeriod?': 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'query?': 'string',
        'sort?': "'date' | 'freq' | 'inbox' | 'new' | 'recommended' | 'trends' | 'user'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/members/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'query?': 'string',
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/members/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        email: type('string.email')
          .narrow((data, ctx) => [...data].length <= 75 || ctx.mustBe('at most 75 characters'))
          .describe('The email address to send the invitation to.'),
        'role?': type("'member' | 'admin' | 'manager' | 'owner'").describe(
          'Deprecated, use `orgRole`. The organization-level role to assign.\n\n* `member` - Member\n* `admin` - Admin\n* `manager` - Manager\n* `owner` - Owner',
        ),
        'orgRole?': type("'billing' | 'member' | 'manager' | 'owner' | 'admin'").describe(
          "The organization-level role of the new member. Roles include:\n\n* `billing` - Can manage payment and compliance details.\n* `member` - Can view and act on events, as well as view most other data within the organization.\n* `manager` - Has full management access to all teams and projects. Can also manage\n        the organization's membership.\n* `owner` - Has unrestricted access to the organization, its data, and its\n        settings. Can add, modify, and delete projects and members, as well as\n        make billing and plan changes.\n* `admin` - Can edit global integrations, manage projects, and add/remove teams.\n        They automatically assume the Team Admin role for teams they join.\n        Note: This role can no longer be assigned in Business and Enterprise plans. Use `TeamRoles` instead.\n        ",
        ),
        'teams?': type('unknown[]').describe(
          'Deprecated, use `teamRoles`. Slugs of teams to add the member to.',
        ),
        'teamRoles?': type(type(type({ '[string]': 'unknown' })).array())
          .or('null')
          .describe(
            "The team and team-roles assigned to the member. Team roles can be either:\n        - `contributor` - Can view and act on issues. Depending on organization settings, they can also add team members.\n        - `admin` - Has full management access to their team's membership and projects.",
          ),
        'sendInvite?': type('boolean').describe(
          'Whether or not to send an invite notification through email. Defaults to True.',
        ),
        'reinvite?': type('boolean').describe(
          'Whether or not to re-invite a user who has already been invited to the organization. Defaults to True.',
        ),
        'regenerate?': type('boolean').describe(
          'Reissue the invite token, invalidating any previously sent invite link.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/members/:member_id/',
    sValidator('param', type({ organization_id_or_slug: 'string', member_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/members/:member_id/',
    sValidator('param', type({ organization_id_or_slug: 'string', member_id: 'string' })),
    sValidator(
      'json',
      type({
        'orgRole?': type("'billing' | 'member' | 'manager' | 'owner' | 'admin'").describe(
          "The organization role of the member. The options are:\n\n* `billing` - Can manage payment and compliance details.\n* `member` - Can view and act on events, as well as view most other data within the organization.\n* `manager` - Has full management access to all teams and projects. Can also manage\n        the organization's membership.\n* `owner` - Has unrestricted access to the organization, its data, and its\n        settings. Can add, modify, and delete projects and members, as well as\n        make billing and plan changes.\n* `admin` - Can edit global integrations, manage projects, and add/remove teams.\n        They automatically assume the Team Admin role for teams they join.\n        Note: This role can no longer be assigned in Business and Enterprise plans. Use `TeamRoles` instead.\n        ",
        ),
        'teamRoles?': type(type(type({ '[string]': 'unknown' })).array())
          .or('null')
          .describe(
            '\nConfigures the team role of the member. The two roles are:\n- `contributor` - Can view and act on issues. Depending on organization settings, they can also add team members.\n- `admin` - Has full management access to their team\'s membership and projects.\n```json\n{\n    "teamRoles": [\n        {\n            "teamSlug": "ancient-gabelers",\n            "role": "admin"\n        },\n        {\n            "teamSlug": "powerful-abolitionist",\n            "role": "contributor"\n        }\n    ]\n}\n```\n',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/members/:member_id/',
    sValidator('param', type({ organization_id_or_slug: 'string', member_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/members/:member_id/teams/:team_id_or_slug/',
    sValidator(
      'param',
      type({ organization_id_or_slug: 'string', member_id: 'string', team_id_or_slug: 'string' }),
    ),
    sValidator(
      'json',
      type({
        'teamRole?': type("'contributor' | 'admin'").describe(
          "The team-level role to switch to. Valid roles include:\n\n* `contributor` - Contributors can view and act on events, as well as view most other data within the team's projects.\n* `admin` - Admin privileges on the team. They can create and remove projects, and can manage the team's memberships.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/members/:member_id/teams/:team_id_or_slug/',
    sValidator(
      'param',
      type({ organization_id_or_slug: 'string', member_id: 'string', team_id_or_slug: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/members/:member_id/teams/:team_id_or_slug/',
    sValidator(
      'param',
      type({ organization_id_or_slug: 'string', member_id: 'string', team_id_or_slug: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/monitors/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'project?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                type('string'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).array(),
        ),
        'environment?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'owner?': 'string',
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/monitors/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        project: type('string').describe('The project ID or slug to associate the monitor to.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'Name of the monitor. Used for notifications. If not set the slug will be derived from your monitor name.',
          ),
        config: type({
          'schedule_type?': type("'crontab' | 'interval'").describe(
            'Currently supports "crontab" or "interval"\n\n* `crontab`\n* `interval`',
          ),
          schedule: type('unknown').describe(
            "Varies depending on the schedule_type. Is either a crontab string, or a 2 element tuple for intervals (e.g. [1, 'day'])",
          ),
          'checkin_margin?': type('number.integer >= 1 & number.integer <= 40320 | null').describe(
            'How long (in minutes) after the expected checkin time will we wait until we consider the checkin to have been missed.',
          ),
          'max_runtime?': type('number.integer >= 1 & number.integer <= 10080 | null').describe(
            'How long (in minutes) is the checkin allowed to run for in CheckInStatus.IN_PROGRESS before it is considered failed. Maximum 10080 (7 days).',
          ),
          'timezone?': type
            .enumerated(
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
            )
            .describe(
              'tz database style timezone string\n\n* `Africa/Abidjan`\n* `Africa/Accra`\n* `Africa/Addis_Ababa`\n* `Africa/Algiers`\n* `Africa/Asmara`\n* `Africa/Asmera`\n* `Africa/Bamako`\n* `Africa/Bangui`\n* `Africa/Banjul`\n* `Africa/Bissau`\n* `Africa/Blantyre`\n* `Africa/Brazzaville`\n* `Africa/Bujumbura`\n* `Africa/Cairo`\n* `Africa/Casablanca`\n* `Africa/Ceuta`\n* `Africa/Conakry`\n* `Africa/Dakar`\n* `Africa/Dar_es_Salaam`\n* `Africa/Djibouti`\n* `Africa/Douala`\n* `Africa/El_Aaiun`\n* `Africa/Freetown`\n* `Africa/Gaborone`\n* `Africa/Harare`\n* `Africa/Johannesburg`\n* `Africa/Juba`\n* `Africa/Kampala`\n* `Africa/Khartoum`\n* `Africa/Kigali`\n* `Africa/Kinshasa`\n* `Africa/Lagos`\n* `Africa/Libreville`\n* `Africa/Lome`\n* `Africa/Luanda`\n* `Africa/Lubumbashi`\n* `Africa/Lusaka`\n* `Africa/Malabo`\n* `Africa/Maputo`\n* `Africa/Maseru`\n* `Africa/Mbabane`\n* `Africa/Mogadishu`\n* `Africa/Monrovia`\n* `Africa/Nairobi`\n* `Africa/Ndjamena`\n* `Africa/Niamey`\n* `Africa/Nouakchott`\n* `Africa/Ouagadougou`\n* `Africa/Porto-Novo`\n* `Africa/Sao_Tome`\n* `Africa/Timbuktu`\n* `Africa/Tripoli`\n* `Africa/Tunis`\n* `Africa/Windhoek`\n* `America/Adak`\n* `America/Anchorage`\n* `America/Anguilla`\n* `America/Antigua`\n* `America/Araguaina`\n* `America/Argentina/Buenos_Aires`\n* `America/Argentina/Catamarca`\n* `America/Argentina/ComodRivadavia`\n* `America/Argentina/Cordoba`\n* `America/Argentina/Jujuy`\n* `America/Argentina/La_Rioja`\n* `America/Argentina/Mendoza`\n* `America/Argentina/Rio_Gallegos`\n* `America/Argentina/Salta`\n* `America/Argentina/San_Juan`\n* `America/Argentina/San_Luis`\n* `America/Argentina/Tucuman`\n* `America/Argentina/Ushuaia`\n* `America/Aruba`\n* `America/Asuncion`\n* `America/Atikokan`\n* `America/Atka`\n* `America/Bahia`\n* `America/Bahia_Banderas`\n* `America/Barbados`\n* `America/Belem`\n* `America/Belize`\n* `America/Blanc-Sablon`\n* `America/Boa_Vista`\n* `America/Bogota`\n* `America/Boise`\n* `America/Buenos_Aires`\n* `America/Cambridge_Bay`\n* `America/Campo_Grande`\n* `America/Cancun`\n* `America/Caracas`\n* `America/Catamarca`\n* `America/Cayenne`\n* `America/Cayman`\n* `America/Chicago`\n* `America/Chihuahua`\n* `America/Ciudad_Juarez`\n* `America/Coral_Harbour`\n* `America/Cordoba`\n* `America/Costa_Rica`\n* `America/Coyhaique`\n* `America/Creston`\n* `America/Cuiaba`\n* `America/Curacao`\n* `America/Danmarkshavn`\n* `America/Dawson`\n* `America/Dawson_Creek`\n* `America/Denver`\n* `America/Detroit`\n* `America/Dominica`\n* `America/Edmonton`\n* `America/Eirunepe`\n* `America/El_Salvador`\n* `America/Ensenada`\n* `America/Fort_Nelson`\n* `America/Fort_Wayne`\n* `America/Fortaleza`\n* `America/Glace_Bay`\n* `America/Godthab`\n* `America/Goose_Bay`\n* `America/Grand_Turk`\n* `America/Grenada`\n* `America/Guadeloupe`\n* `America/Guatemala`\n* `America/Guayaquil`\n* `America/Guyana`\n* `America/Halifax`\n* `America/Havana`\n* `America/Hermosillo`\n* `America/Indiana/Indianapolis`\n* `America/Indiana/Knox`\n* `America/Indiana/Marengo`\n* `America/Indiana/Petersburg`\n* `America/Indiana/Tell_City`\n* `America/Indiana/Vevay`\n* `America/Indiana/Vincennes`\n* `America/Indiana/Winamac`\n* `America/Indianapolis`\n* `America/Inuvik`\n* `America/Iqaluit`\n* `America/Jamaica`\n* `America/Jujuy`\n* `America/Juneau`\n* `America/Kentucky/Louisville`\n* `America/Kentucky/Monticello`\n* `America/Knox_IN`\n* `America/Kralendijk`\n* `America/La_Paz`\n* `America/Lima`\n* `America/Los_Angeles`\n* `America/Louisville`\n* `America/Lower_Princes`\n* `America/Maceio`\n* `America/Managua`\n* `America/Manaus`\n* `America/Marigot`\n* `America/Martinique`\n* `America/Matamoros`\n* `America/Mazatlan`\n* `America/Mendoza`\n* `America/Menominee`\n* `America/Merida`\n* `America/Metlakatla`\n* `America/Mexico_City`\n* `America/Miquelon`\n* `America/Moncton`\n* `America/Monterrey`\n* `America/Montevideo`\n* `America/Montreal`\n* `America/Montserrat`\n* `America/Nassau`\n* `America/New_York`\n* `America/Nipigon`\n* `America/Nome`\n* `America/Noronha`\n* `America/North_Dakota/Beulah`\n* `America/North_Dakota/Center`\n* `America/North_Dakota/New_Salem`\n* `America/Nuuk`\n* `America/Ojinaga`\n* `America/Panama`\n* `America/Pangnirtung`\n* `America/Paramaribo`\n* `America/Phoenix`\n* `America/Port-au-Prince`\n* `America/Port_of_Spain`\n* `America/Porto_Acre`\n* `America/Porto_Velho`\n* `America/Puerto_Rico`\n* `America/Punta_Arenas`\n* `America/Rainy_River`\n* `America/Rankin_Inlet`\n* `America/Recife`\n* `America/Regina`\n* `America/Resolute`\n* `America/Rio_Branco`\n* `America/Rosario`\n* `America/Santa_Isabel`\n* `America/Santarem`\n* `America/Santiago`\n* `America/Santo_Domingo`\n* `America/Sao_Paulo`\n* `America/Scoresbysund`\n* `America/Shiprock`\n* `America/Sitka`\n* `America/St_Barthelemy`\n* `America/St_Johns`\n* `America/St_Kitts`\n* `America/St_Lucia`\n* `America/St_Thomas`\n* `America/St_Vincent`\n* `America/Swift_Current`\n* `America/Tegucigalpa`\n* `America/Thule`\n* `America/Thunder_Bay`\n* `America/Tijuana`\n* `America/Toronto`\n* `America/Tortola`\n* `America/Vancouver`\n* `America/Virgin`\n* `America/Whitehorse`\n* `America/Winnipeg`\n* `America/Yakutat`\n* `America/Yellowknife`\n* `Antarctica/Casey`\n* `Antarctica/Davis`\n* `Antarctica/DumontDUrville`\n* `Antarctica/Macquarie`\n* `Antarctica/Mawson`\n* `Antarctica/McMurdo`\n* `Antarctica/Palmer`\n* `Antarctica/Rothera`\n* `Antarctica/South_Pole`\n* `Antarctica/Syowa`\n* `Antarctica/Troll`\n* `Antarctica/Vostok`\n* `Arctic/Longyearbyen`\n* `Asia/Aden`\n* `Asia/Almaty`\n* `Asia/Amman`\n* `Asia/Anadyr`\n* `Asia/Aqtau`\n* `Asia/Aqtobe`\n* `Asia/Ashgabat`\n* `Asia/Ashkhabad`\n* `Asia/Atyrau`\n* `Asia/Baghdad`\n* `Asia/Bahrain`\n* `Asia/Baku`\n* `Asia/Bangkok`\n* `Asia/Barnaul`\n* `Asia/Beirut`\n* `Asia/Bishkek`\n* `Asia/Brunei`\n* `Asia/Calcutta`\n* `Asia/Chita`\n* `Asia/Choibalsan`\n* `Asia/Chongqing`\n* `Asia/Chungking`\n* `Asia/Colombo`\n* `Asia/Dacca`\n* `Asia/Damascus`\n* `Asia/Dhaka`\n* `Asia/Dili`\n* `Asia/Dubai`\n* `Asia/Dushanbe`\n* `Asia/Famagusta`\n* `Asia/Gaza`\n* `Asia/Harbin`\n* `Asia/Hebron`\n* `Asia/Ho_Chi_Minh`\n* `Asia/Hong_Kong`\n* `Asia/Hovd`\n* `Asia/Irkutsk`\n* `Asia/Istanbul`\n* `Asia/Jakarta`\n* `Asia/Jayapura`\n* `Asia/Jerusalem`\n* `Asia/Kabul`\n* `Asia/Kamchatka`\n* `Asia/Karachi`\n* `Asia/Kashgar`\n* `Asia/Kathmandu`\n* `Asia/Katmandu`\n* `Asia/Khandyga`\n* `Asia/Kolkata`\n* `Asia/Krasnoyarsk`\n* `Asia/Kuala_Lumpur`\n* `Asia/Kuching`\n* `Asia/Kuwait`\n* `Asia/Macao`\n* `Asia/Macau`\n* `Asia/Magadan`\n* `Asia/Makassar`\n* `Asia/Manila`\n* `Asia/Muscat`\n* `Asia/Nicosia`\n* `Asia/Novokuznetsk`\n* `Asia/Novosibirsk`\n* `Asia/Omsk`\n* `Asia/Oral`\n* `Asia/Phnom_Penh`\n* `Asia/Pontianak`\n* `Asia/Pyongyang`\n* `Asia/Qatar`\n* `Asia/Qostanay`\n* `Asia/Qyzylorda`\n* `Asia/Rangoon`\n* `Asia/Riyadh`\n* `Asia/Saigon`\n* `Asia/Sakhalin`\n* `Asia/Samarkand`\n* `Asia/Seoul`\n* `Asia/Shanghai`\n* `Asia/Singapore`\n* `Asia/Srednekolymsk`\n* `Asia/Taipei`\n* `Asia/Tashkent`\n* `Asia/Tbilisi`\n* `Asia/Tehran`\n* `Asia/Tel_Aviv`\n* `Asia/Thimbu`\n* `Asia/Thimphu`\n* `Asia/Tokyo`\n* `Asia/Tomsk`\n* `Asia/Ujung_Pandang`\n* `Asia/Ulaanbaatar`\n* `Asia/Ulan_Bator`\n* `Asia/Urumqi`\n* `Asia/Ust-Nera`\n* `Asia/Vientiane`\n* `Asia/Vladivostok`\n* `Asia/Yakutsk`\n* `Asia/Yangon`\n* `Asia/Yekaterinburg`\n* `Asia/Yerevan`\n* `Atlantic/Azores`\n* `Atlantic/Bermuda`\n* `Atlantic/Canary`\n* `Atlantic/Cape_Verde`\n* `Atlantic/Faeroe`\n* `Atlantic/Faroe`\n* `Atlantic/Jan_Mayen`\n* `Atlantic/Madeira`\n* `Atlantic/Reykjavik`\n* `Atlantic/South_Georgia`\n* `Atlantic/St_Helena`\n* `Atlantic/Stanley`\n* `Australia/ACT`\n* `Australia/Adelaide`\n* `Australia/Brisbane`\n* `Australia/Broken_Hill`\n* `Australia/Canberra`\n* `Australia/Currie`\n* `Australia/Darwin`\n* `Australia/Eucla`\n* `Australia/Hobart`\n* `Australia/LHI`\n* `Australia/Lindeman`\n* `Australia/Lord_Howe`\n* `Australia/Melbourne`\n* `Australia/NSW`\n* `Australia/North`\n* `Australia/Perth`\n* `Australia/Queensland`\n* `Australia/South`\n* `Australia/Sydney`\n* `Australia/Tasmania`\n* `Australia/Victoria`\n* `Australia/West`\n* `Australia/Yancowinna`\n* `Brazil/Acre`\n* `Brazil/DeNoronha`\n* `Brazil/East`\n* `Brazil/West`\n* `CET`\n* `CST6CDT`\n* `Canada/Atlantic`\n* `Canada/Central`\n* `Canada/Eastern`\n* `Canada/Mountain`\n* `Canada/Newfoundland`\n* `Canada/Pacific`\n* `Canada/Saskatchewan`\n* `Canada/Yukon`\n* `Chile/Continental`\n* `Chile/EasterIsland`\n* `Cuba`\n* `EET`\n* `EST`\n* `EST5EDT`\n* `Egypt`\n* `Eire`\n* `Etc/GMT`\n* `Etc/GMT+0`\n* `Etc/GMT+1`\n* `Etc/GMT+10`\n* `Etc/GMT+11`\n* `Etc/GMT+12`\n* `Etc/GMT+2`\n* `Etc/GMT+3`\n* `Etc/GMT+4`\n* `Etc/GMT+5`\n* `Etc/GMT+6`\n* `Etc/GMT+7`\n* `Etc/GMT+8`\n* `Etc/GMT+9`\n* `Etc/GMT-0`\n* `Etc/GMT-1`\n* `Etc/GMT-10`\n* `Etc/GMT-11`\n* `Etc/GMT-12`\n* `Etc/GMT-13`\n* `Etc/GMT-14`\n* `Etc/GMT-2`\n* `Etc/GMT-3`\n* `Etc/GMT-4`\n* `Etc/GMT-5`\n* `Etc/GMT-6`\n* `Etc/GMT-7`\n* `Etc/GMT-8`\n* `Etc/GMT-9`\n* `Etc/GMT0`\n* `Etc/Greenwich`\n* `Etc/UCT`\n* `Etc/UTC`\n* `Etc/Universal`\n* `Etc/Zulu`\n* `Europe/Amsterdam`\n* `Europe/Andorra`\n* `Europe/Astrakhan`\n* `Europe/Athens`\n* `Europe/Belfast`\n* `Europe/Belgrade`\n* `Europe/Berlin`\n* `Europe/Bratislava`\n* `Europe/Brussels`\n* `Europe/Bucharest`\n* `Europe/Budapest`\n* `Europe/Busingen`\n* `Europe/Chisinau`\n* `Europe/Copenhagen`\n* `Europe/Dublin`\n* `Europe/Gibraltar`\n* `Europe/Guernsey`\n* `Europe/Helsinki`\n* `Europe/Isle_of_Man`\n* `Europe/Istanbul`\n* `Europe/Jersey`\n* `Europe/Kaliningrad`\n* `Europe/Kiev`\n* `Europe/Kirov`\n* `Europe/Kyiv`\n* `Europe/Lisbon`\n* `Europe/Ljubljana`\n* `Europe/London`\n* `Europe/Luxembourg`\n* `Europe/Madrid`\n* `Europe/Malta`\n* `Europe/Mariehamn`\n* `Europe/Minsk`\n* `Europe/Monaco`\n* `Europe/Moscow`\n* `Europe/Nicosia`\n* `Europe/Oslo`\n* `Europe/Paris`\n* `Europe/Podgorica`\n* `Europe/Prague`\n* `Europe/Riga`\n* `Europe/Rome`\n* `Europe/Samara`\n* `Europe/San_Marino`\n* `Europe/Sarajevo`\n* `Europe/Saratov`\n* `Europe/Simferopol`\n* `Europe/Skopje`\n* `Europe/Sofia`\n* `Europe/Stockholm`\n* `Europe/Tallinn`\n* `Europe/Tirane`\n* `Europe/Tiraspol`\n* `Europe/Ulyanovsk`\n* `Europe/Uzhgorod`\n* `Europe/Vaduz`\n* `Europe/Vatican`\n* `Europe/Vienna`\n* `Europe/Vilnius`\n* `Europe/Volgograd`\n* `Europe/Warsaw`\n* `Europe/Zagreb`\n* `Europe/Zaporozhye`\n* `Europe/Zurich`\n* `GB`\n* `GB-Eire`\n* `GMT`\n* `GMT+0`\n* `GMT-0`\n* `GMT0`\n* `Greenwich`\n* `HST`\n* `Hongkong`\n* `Iceland`\n* `Indian/Antananarivo`\n* `Indian/Chagos`\n* `Indian/Christmas`\n* `Indian/Cocos`\n* `Indian/Comoro`\n* `Indian/Kerguelen`\n* `Indian/Mahe`\n* `Indian/Maldives`\n* `Indian/Mauritius`\n* `Indian/Mayotte`\n* `Indian/Reunion`\n* `Iran`\n* `Israel`\n* `Jamaica`\n* `Japan`\n* `Kwajalein`\n* `Libya`\n* `MET`\n* `MST`\n* `MST7MDT`\n* `Mexico/BajaNorte`\n* `Mexico/BajaSur`\n* `Mexico/General`\n* `NZ`\n* `NZ-CHAT`\n* `Navajo`\n* `PRC`\n* `PST8PDT`\n* `Pacific/Apia`\n* `Pacific/Auckland`\n* `Pacific/Bougainville`\n* `Pacific/Chatham`\n* `Pacific/Chuuk`\n* `Pacific/Easter`\n* `Pacific/Efate`\n* `Pacific/Enderbury`\n* `Pacific/Fakaofo`\n* `Pacific/Fiji`\n* `Pacific/Funafuti`\n* `Pacific/Galapagos`\n* `Pacific/Gambier`\n* `Pacific/Guadalcanal`\n* `Pacific/Guam`\n* `Pacific/Honolulu`\n* `Pacific/Johnston`\n* `Pacific/Kanton`\n* `Pacific/Kiritimati`\n* `Pacific/Kosrae`\n* `Pacific/Kwajalein`\n* `Pacific/Majuro`\n* `Pacific/Marquesas`\n* `Pacific/Midway`\n* `Pacific/Nauru`\n* `Pacific/Niue`\n* `Pacific/Norfolk`\n* `Pacific/Noumea`\n* `Pacific/Pago_Pago`\n* `Pacific/Palau`\n* `Pacific/Pitcairn`\n* `Pacific/Pohnpei`\n* `Pacific/Ponape`\n* `Pacific/Port_Moresby`\n* `Pacific/Rarotonga`\n* `Pacific/Saipan`\n* `Pacific/Samoa`\n* `Pacific/Tahiti`\n* `Pacific/Tarawa`\n* `Pacific/Tongatapu`\n* `Pacific/Truk`\n* `Pacific/Wake`\n* `Pacific/Wallis`\n* `Pacific/Yap`\n* `Poland`\n* `Portugal`\n* `ROC`\n* `ROK`\n* `Singapore`\n* `Turkey`\n* `UCT`\n* `US/Alaska`\n* `US/Aleutian`\n* `US/Arizona`\n* `US/Central`\n* `US/East-Indiana`\n* `US/Eastern`\n* `US/Hawaii`\n* `US/Indiana-Starke`\n* `US/Michigan`\n* `US/Mountain`\n* `US/Pacific`\n* `US/Samoa`\n* `UTC`\n* `Universal`\n* `W-SU`\n* `WET`\n* `Zulu`\n* `localtime`',
            ),
          'failure_issue_threshold?': type(
            'number.integer >= 1 & number.integer <= 720 | null',
          ).describe(
            'How many consecutive missed or failed check-ins in a row before creating a new issue.',
          ),
          'recovery_threshold?': type(
            'number.integer >= 1 & number.integer <= 720 | null',
          ).describe('How many successful check-ins in a row before resolving an issue.'),
        }).describe('The configuration for the monitor.'),
        'slug?': type('string')
          .and(/^(?![0-9]+$)[a-z0-9_\-]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Uniquely identifies your monitor within your organization. Changing this slug will require updates to any instrumented check-in calls.',
          ),
        'status?': type("'active' | 'disabled'").describe(
          'Status of the monitor. Disabled monitors will not accept events and will not count towards the monitor quota.\n\n* `active`\n* `disabled`',
        ),
        'owner?': type('string | null').describe(
          'The ID of the team or user that owns the monitor. (eg. user:51 or team:6)',
        ),
        'is_muted?': type('boolean').describe('Disable creation of monitor incidents'),
      }).describe(
        'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/monitors/:monitor_id_or_slug/',
    sValidator('param', type({ organization_id_or_slug: 'string', monitor_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'environment?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/monitors/:monitor_id_or_slug/',
    sValidator('param', type({ organization_id_or_slug: 'string', monitor_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        project: type('string').describe('The project ID or slug to associate the monitor to.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'Name of the monitor. Used for notifications. If not set the slug will be derived from your monitor name.',
          ),
        config: type({
          'schedule_type?': type("'crontab' | 'interval'").describe(
            'Currently supports "crontab" or "interval"\n\n* `crontab`\n* `interval`',
          ),
          schedule: type('unknown').describe(
            "Varies depending on the schedule_type. Is either a crontab string, or a 2 element tuple for intervals (e.g. [1, 'day'])",
          ),
          'checkin_margin?': type('number.integer >= 1 & number.integer <= 40320 | null').describe(
            'How long (in minutes) after the expected checkin time will we wait until we consider the checkin to have been missed.',
          ),
          'max_runtime?': type('number.integer >= 1 & number.integer <= 10080 | null').describe(
            'How long (in minutes) is the checkin allowed to run for in CheckInStatus.IN_PROGRESS before it is considered failed. Maximum 10080 (7 days).',
          ),
          'timezone?': type
            .enumerated(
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
            )
            .describe(
              'tz database style timezone string\n\n* `Africa/Abidjan`\n* `Africa/Accra`\n* `Africa/Addis_Ababa`\n* `Africa/Algiers`\n* `Africa/Asmara`\n* `Africa/Asmera`\n* `Africa/Bamako`\n* `Africa/Bangui`\n* `Africa/Banjul`\n* `Africa/Bissau`\n* `Africa/Blantyre`\n* `Africa/Brazzaville`\n* `Africa/Bujumbura`\n* `Africa/Cairo`\n* `Africa/Casablanca`\n* `Africa/Ceuta`\n* `Africa/Conakry`\n* `Africa/Dakar`\n* `Africa/Dar_es_Salaam`\n* `Africa/Djibouti`\n* `Africa/Douala`\n* `Africa/El_Aaiun`\n* `Africa/Freetown`\n* `Africa/Gaborone`\n* `Africa/Harare`\n* `Africa/Johannesburg`\n* `Africa/Juba`\n* `Africa/Kampala`\n* `Africa/Khartoum`\n* `Africa/Kigali`\n* `Africa/Kinshasa`\n* `Africa/Lagos`\n* `Africa/Libreville`\n* `Africa/Lome`\n* `Africa/Luanda`\n* `Africa/Lubumbashi`\n* `Africa/Lusaka`\n* `Africa/Malabo`\n* `Africa/Maputo`\n* `Africa/Maseru`\n* `Africa/Mbabane`\n* `Africa/Mogadishu`\n* `Africa/Monrovia`\n* `Africa/Nairobi`\n* `Africa/Ndjamena`\n* `Africa/Niamey`\n* `Africa/Nouakchott`\n* `Africa/Ouagadougou`\n* `Africa/Porto-Novo`\n* `Africa/Sao_Tome`\n* `Africa/Timbuktu`\n* `Africa/Tripoli`\n* `Africa/Tunis`\n* `Africa/Windhoek`\n* `America/Adak`\n* `America/Anchorage`\n* `America/Anguilla`\n* `America/Antigua`\n* `America/Araguaina`\n* `America/Argentina/Buenos_Aires`\n* `America/Argentina/Catamarca`\n* `America/Argentina/ComodRivadavia`\n* `America/Argentina/Cordoba`\n* `America/Argentina/Jujuy`\n* `America/Argentina/La_Rioja`\n* `America/Argentina/Mendoza`\n* `America/Argentina/Rio_Gallegos`\n* `America/Argentina/Salta`\n* `America/Argentina/San_Juan`\n* `America/Argentina/San_Luis`\n* `America/Argentina/Tucuman`\n* `America/Argentina/Ushuaia`\n* `America/Aruba`\n* `America/Asuncion`\n* `America/Atikokan`\n* `America/Atka`\n* `America/Bahia`\n* `America/Bahia_Banderas`\n* `America/Barbados`\n* `America/Belem`\n* `America/Belize`\n* `America/Blanc-Sablon`\n* `America/Boa_Vista`\n* `America/Bogota`\n* `America/Boise`\n* `America/Buenos_Aires`\n* `America/Cambridge_Bay`\n* `America/Campo_Grande`\n* `America/Cancun`\n* `America/Caracas`\n* `America/Catamarca`\n* `America/Cayenne`\n* `America/Cayman`\n* `America/Chicago`\n* `America/Chihuahua`\n* `America/Ciudad_Juarez`\n* `America/Coral_Harbour`\n* `America/Cordoba`\n* `America/Costa_Rica`\n* `America/Coyhaique`\n* `America/Creston`\n* `America/Cuiaba`\n* `America/Curacao`\n* `America/Danmarkshavn`\n* `America/Dawson`\n* `America/Dawson_Creek`\n* `America/Denver`\n* `America/Detroit`\n* `America/Dominica`\n* `America/Edmonton`\n* `America/Eirunepe`\n* `America/El_Salvador`\n* `America/Ensenada`\n* `America/Fort_Nelson`\n* `America/Fort_Wayne`\n* `America/Fortaleza`\n* `America/Glace_Bay`\n* `America/Godthab`\n* `America/Goose_Bay`\n* `America/Grand_Turk`\n* `America/Grenada`\n* `America/Guadeloupe`\n* `America/Guatemala`\n* `America/Guayaquil`\n* `America/Guyana`\n* `America/Halifax`\n* `America/Havana`\n* `America/Hermosillo`\n* `America/Indiana/Indianapolis`\n* `America/Indiana/Knox`\n* `America/Indiana/Marengo`\n* `America/Indiana/Petersburg`\n* `America/Indiana/Tell_City`\n* `America/Indiana/Vevay`\n* `America/Indiana/Vincennes`\n* `America/Indiana/Winamac`\n* `America/Indianapolis`\n* `America/Inuvik`\n* `America/Iqaluit`\n* `America/Jamaica`\n* `America/Jujuy`\n* `America/Juneau`\n* `America/Kentucky/Louisville`\n* `America/Kentucky/Monticello`\n* `America/Knox_IN`\n* `America/Kralendijk`\n* `America/La_Paz`\n* `America/Lima`\n* `America/Los_Angeles`\n* `America/Louisville`\n* `America/Lower_Princes`\n* `America/Maceio`\n* `America/Managua`\n* `America/Manaus`\n* `America/Marigot`\n* `America/Martinique`\n* `America/Matamoros`\n* `America/Mazatlan`\n* `America/Mendoza`\n* `America/Menominee`\n* `America/Merida`\n* `America/Metlakatla`\n* `America/Mexico_City`\n* `America/Miquelon`\n* `America/Moncton`\n* `America/Monterrey`\n* `America/Montevideo`\n* `America/Montreal`\n* `America/Montserrat`\n* `America/Nassau`\n* `America/New_York`\n* `America/Nipigon`\n* `America/Nome`\n* `America/Noronha`\n* `America/North_Dakota/Beulah`\n* `America/North_Dakota/Center`\n* `America/North_Dakota/New_Salem`\n* `America/Nuuk`\n* `America/Ojinaga`\n* `America/Panama`\n* `America/Pangnirtung`\n* `America/Paramaribo`\n* `America/Phoenix`\n* `America/Port-au-Prince`\n* `America/Port_of_Spain`\n* `America/Porto_Acre`\n* `America/Porto_Velho`\n* `America/Puerto_Rico`\n* `America/Punta_Arenas`\n* `America/Rainy_River`\n* `America/Rankin_Inlet`\n* `America/Recife`\n* `America/Regina`\n* `America/Resolute`\n* `America/Rio_Branco`\n* `America/Rosario`\n* `America/Santa_Isabel`\n* `America/Santarem`\n* `America/Santiago`\n* `America/Santo_Domingo`\n* `America/Sao_Paulo`\n* `America/Scoresbysund`\n* `America/Shiprock`\n* `America/Sitka`\n* `America/St_Barthelemy`\n* `America/St_Johns`\n* `America/St_Kitts`\n* `America/St_Lucia`\n* `America/St_Thomas`\n* `America/St_Vincent`\n* `America/Swift_Current`\n* `America/Tegucigalpa`\n* `America/Thule`\n* `America/Thunder_Bay`\n* `America/Tijuana`\n* `America/Toronto`\n* `America/Tortola`\n* `America/Vancouver`\n* `America/Virgin`\n* `America/Whitehorse`\n* `America/Winnipeg`\n* `America/Yakutat`\n* `America/Yellowknife`\n* `Antarctica/Casey`\n* `Antarctica/Davis`\n* `Antarctica/DumontDUrville`\n* `Antarctica/Macquarie`\n* `Antarctica/Mawson`\n* `Antarctica/McMurdo`\n* `Antarctica/Palmer`\n* `Antarctica/Rothera`\n* `Antarctica/South_Pole`\n* `Antarctica/Syowa`\n* `Antarctica/Troll`\n* `Antarctica/Vostok`\n* `Arctic/Longyearbyen`\n* `Asia/Aden`\n* `Asia/Almaty`\n* `Asia/Amman`\n* `Asia/Anadyr`\n* `Asia/Aqtau`\n* `Asia/Aqtobe`\n* `Asia/Ashgabat`\n* `Asia/Ashkhabad`\n* `Asia/Atyrau`\n* `Asia/Baghdad`\n* `Asia/Bahrain`\n* `Asia/Baku`\n* `Asia/Bangkok`\n* `Asia/Barnaul`\n* `Asia/Beirut`\n* `Asia/Bishkek`\n* `Asia/Brunei`\n* `Asia/Calcutta`\n* `Asia/Chita`\n* `Asia/Choibalsan`\n* `Asia/Chongqing`\n* `Asia/Chungking`\n* `Asia/Colombo`\n* `Asia/Dacca`\n* `Asia/Damascus`\n* `Asia/Dhaka`\n* `Asia/Dili`\n* `Asia/Dubai`\n* `Asia/Dushanbe`\n* `Asia/Famagusta`\n* `Asia/Gaza`\n* `Asia/Harbin`\n* `Asia/Hebron`\n* `Asia/Ho_Chi_Minh`\n* `Asia/Hong_Kong`\n* `Asia/Hovd`\n* `Asia/Irkutsk`\n* `Asia/Istanbul`\n* `Asia/Jakarta`\n* `Asia/Jayapura`\n* `Asia/Jerusalem`\n* `Asia/Kabul`\n* `Asia/Kamchatka`\n* `Asia/Karachi`\n* `Asia/Kashgar`\n* `Asia/Kathmandu`\n* `Asia/Katmandu`\n* `Asia/Khandyga`\n* `Asia/Kolkata`\n* `Asia/Krasnoyarsk`\n* `Asia/Kuala_Lumpur`\n* `Asia/Kuching`\n* `Asia/Kuwait`\n* `Asia/Macao`\n* `Asia/Macau`\n* `Asia/Magadan`\n* `Asia/Makassar`\n* `Asia/Manila`\n* `Asia/Muscat`\n* `Asia/Nicosia`\n* `Asia/Novokuznetsk`\n* `Asia/Novosibirsk`\n* `Asia/Omsk`\n* `Asia/Oral`\n* `Asia/Phnom_Penh`\n* `Asia/Pontianak`\n* `Asia/Pyongyang`\n* `Asia/Qatar`\n* `Asia/Qostanay`\n* `Asia/Qyzylorda`\n* `Asia/Rangoon`\n* `Asia/Riyadh`\n* `Asia/Saigon`\n* `Asia/Sakhalin`\n* `Asia/Samarkand`\n* `Asia/Seoul`\n* `Asia/Shanghai`\n* `Asia/Singapore`\n* `Asia/Srednekolymsk`\n* `Asia/Taipei`\n* `Asia/Tashkent`\n* `Asia/Tbilisi`\n* `Asia/Tehran`\n* `Asia/Tel_Aviv`\n* `Asia/Thimbu`\n* `Asia/Thimphu`\n* `Asia/Tokyo`\n* `Asia/Tomsk`\n* `Asia/Ujung_Pandang`\n* `Asia/Ulaanbaatar`\n* `Asia/Ulan_Bator`\n* `Asia/Urumqi`\n* `Asia/Ust-Nera`\n* `Asia/Vientiane`\n* `Asia/Vladivostok`\n* `Asia/Yakutsk`\n* `Asia/Yangon`\n* `Asia/Yekaterinburg`\n* `Asia/Yerevan`\n* `Atlantic/Azores`\n* `Atlantic/Bermuda`\n* `Atlantic/Canary`\n* `Atlantic/Cape_Verde`\n* `Atlantic/Faeroe`\n* `Atlantic/Faroe`\n* `Atlantic/Jan_Mayen`\n* `Atlantic/Madeira`\n* `Atlantic/Reykjavik`\n* `Atlantic/South_Georgia`\n* `Atlantic/St_Helena`\n* `Atlantic/Stanley`\n* `Australia/ACT`\n* `Australia/Adelaide`\n* `Australia/Brisbane`\n* `Australia/Broken_Hill`\n* `Australia/Canberra`\n* `Australia/Currie`\n* `Australia/Darwin`\n* `Australia/Eucla`\n* `Australia/Hobart`\n* `Australia/LHI`\n* `Australia/Lindeman`\n* `Australia/Lord_Howe`\n* `Australia/Melbourne`\n* `Australia/NSW`\n* `Australia/North`\n* `Australia/Perth`\n* `Australia/Queensland`\n* `Australia/South`\n* `Australia/Sydney`\n* `Australia/Tasmania`\n* `Australia/Victoria`\n* `Australia/West`\n* `Australia/Yancowinna`\n* `Brazil/Acre`\n* `Brazil/DeNoronha`\n* `Brazil/East`\n* `Brazil/West`\n* `CET`\n* `CST6CDT`\n* `Canada/Atlantic`\n* `Canada/Central`\n* `Canada/Eastern`\n* `Canada/Mountain`\n* `Canada/Newfoundland`\n* `Canada/Pacific`\n* `Canada/Saskatchewan`\n* `Canada/Yukon`\n* `Chile/Continental`\n* `Chile/EasterIsland`\n* `Cuba`\n* `EET`\n* `EST`\n* `EST5EDT`\n* `Egypt`\n* `Eire`\n* `Etc/GMT`\n* `Etc/GMT+0`\n* `Etc/GMT+1`\n* `Etc/GMT+10`\n* `Etc/GMT+11`\n* `Etc/GMT+12`\n* `Etc/GMT+2`\n* `Etc/GMT+3`\n* `Etc/GMT+4`\n* `Etc/GMT+5`\n* `Etc/GMT+6`\n* `Etc/GMT+7`\n* `Etc/GMT+8`\n* `Etc/GMT+9`\n* `Etc/GMT-0`\n* `Etc/GMT-1`\n* `Etc/GMT-10`\n* `Etc/GMT-11`\n* `Etc/GMT-12`\n* `Etc/GMT-13`\n* `Etc/GMT-14`\n* `Etc/GMT-2`\n* `Etc/GMT-3`\n* `Etc/GMT-4`\n* `Etc/GMT-5`\n* `Etc/GMT-6`\n* `Etc/GMT-7`\n* `Etc/GMT-8`\n* `Etc/GMT-9`\n* `Etc/GMT0`\n* `Etc/Greenwich`\n* `Etc/UCT`\n* `Etc/UTC`\n* `Etc/Universal`\n* `Etc/Zulu`\n* `Europe/Amsterdam`\n* `Europe/Andorra`\n* `Europe/Astrakhan`\n* `Europe/Athens`\n* `Europe/Belfast`\n* `Europe/Belgrade`\n* `Europe/Berlin`\n* `Europe/Bratislava`\n* `Europe/Brussels`\n* `Europe/Bucharest`\n* `Europe/Budapest`\n* `Europe/Busingen`\n* `Europe/Chisinau`\n* `Europe/Copenhagen`\n* `Europe/Dublin`\n* `Europe/Gibraltar`\n* `Europe/Guernsey`\n* `Europe/Helsinki`\n* `Europe/Isle_of_Man`\n* `Europe/Istanbul`\n* `Europe/Jersey`\n* `Europe/Kaliningrad`\n* `Europe/Kiev`\n* `Europe/Kirov`\n* `Europe/Kyiv`\n* `Europe/Lisbon`\n* `Europe/Ljubljana`\n* `Europe/London`\n* `Europe/Luxembourg`\n* `Europe/Madrid`\n* `Europe/Malta`\n* `Europe/Mariehamn`\n* `Europe/Minsk`\n* `Europe/Monaco`\n* `Europe/Moscow`\n* `Europe/Nicosia`\n* `Europe/Oslo`\n* `Europe/Paris`\n* `Europe/Podgorica`\n* `Europe/Prague`\n* `Europe/Riga`\n* `Europe/Rome`\n* `Europe/Samara`\n* `Europe/San_Marino`\n* `Europe/Sarajevo`\n* `Europe/Saratov`\n* `Europe/Simferopol`\n* `Europe/Skopje`\n* `Europe/Sofia`\n* `Europe/Stockholm`\n* `Europe/Tallinn`\n* `Europe/Tirane`\n* `Europe/Tiraspol`\n* `Europe/Ulyanovsk`\n* `Europe/Uzhgorod`\n* `Europe/Vaduz`\n* `Europe/Vatican`\n* `Europe/Vienna`\n* `Europe/Vilnius`\n* `Europe/Volgograd`\n* `Europe/Warsaw`\n* `Europe/Zagreb`\n* `Europe/Zaporozhye`\n* `Europe/Zurich`\n* `GB`\n* `GB-Eire`\n* `GMT`\n* `GMT+0`\n* `GMT-0`\n* `GMT0`\n* `Greenwich`\n* `HST`\n* `Hongkong`\n* `Iceland`\n* `Indian/Antananarivo`\n* `Indian/Chagos`\n* `Indian/Christmas`\n* `Indian/Cocos`\n* `Indian/Comoro`\n* `Indian/Kerguelen`\n* `Indian/Mahe`\n* `Indian/Maldives`\n* `Indian/Mauritius`\n* `Indian/Mayotte`\n* `Indian/Reunion`\n* `Iran`\n* `Israel`\n* `Jamaica`\n* `Japan`\n* `Kwajalein`\n* `Libya`\n* `MET`\n* `MST`\n* `MST7MDT`\n* `Mexico/BajaNorte`\n* `Mexico/BajaSur`\n* `Mexico/General`\n* `NZ`\n* `NZ-CHAT`\n* `Navajo`\n* `PRC`\n* `PST8PDT`\n* `Pacific/Apia`\n* `Pacific/Auckland`\n* `Pacific/Bougainville`\n* `Pacific/Chatham`\n* `Pacific/Chuuk`\n* `Pacific/Easter`\n* `Pacific/Efate`\n* `Pacific/Enderbury`\n* `Pacific/Fakaofo`\n* `Pacific/Fiji`\n* `Pacific/Funafuti`\n* `Pacific/Galapagos`\n* `Pacific/Gambier`\n* `Pacific/Guadalcanal`\n* `Pacific/Guam`\n* `Pacific/Honolulu`\n* `Pacific/Johnston`\n* `Pacific/Kanton`\n* `Pacific/Kiritimati`\n* `Pacific/Kosrae`\n* `Pacific/Kwajalein`\n* `Pacific/Majuro`\n* `Pacific/Marquesas`\n* `Pacific/Midway`\n* `Pacific/Nauru`\n* `Pacific/Niue`\n* `Pacific/Norfolk`\n* `Pacific/Noumea`\n* `Pacific/Pago_Pago`\n* `Pacific/Palau`\n* `Pacific/Pitcairn`\n* `Pacific/Pohnpei`\n* `Pacific/Ponape`\n* `Pacific/Port_Moresby`\n* `Pacific/Rarotonga`\n* `Pacific/Saipan`\n* `Pacific/Samoa`\n* `Pacific/Tahiti`\n* `Pacific/Tarawa`\n* `Pacific/Tongatapu`\n* `Pacific/Truk`\n* `Pacific/Wake`\n* `Pacific/Wallis`\n* `Pacific/Yap`\n* `Poland`\n* `Portugal`\n* `ROC`\n* `ROK`\n* `Singapore`\n* `Turkey`\n* `UCT`\n* `US/Alaska`\n* `US/Aleutian`\n* `US/Arizona`\n* `US/Central`\n* `US/East-Indiana`\n* `US/Eastern`\n* `US/Hawaii`\n* `US/Indiana-Starke`\n* `US/Michigan`\n* `US/Mountain`\n* `US/Pacific`\n* `US/Samoa`\n* `UTC`\n* `Universal`\n* `W-SU`\n* `WET`\n* `Zulu`\n* `localtime`',
            ),
          'failure_issue_threshold?': type(
            'number.integer >= 1 & number.integer <= 720 | null',
          ).describe(
            'How many consecutive missed or failed check-ins in a row before creating a new issue.',
          ),
          'recovery_threshold?': type(
            'number.integer >= 1 & number.integer <= 720 | null',
          ).describe('How many successful check-ins in a row before resolving an issue.'),
        }).describe('The configuration for the monitor.'),
        'slug?': type('string')
          .and(/^(?![0-9]+$)[a-z0-9_\-]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Uniquely identifies your monitor within your organization. Changing this slug will require updates to any instrumented check-in calls.',
          ),
        'status?': type("'active' | 'disabled'").describe(
          'Status of the monitor. Disabled monitors will not accept events and will not count towards the monitor quota.\n\n* `active`\n* `disabled`',
        ),
        'owner?': type('string | null').describe(
          'The ID of the team or user that owns the monitor. (eg. user:51 or team:6)',
        ),
        'is_muted?': type('boolean').describe('Disable creation of monitor incidents'),
      }).describe(
        'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/monitors/:monitor_id_or_slug/',
    sValidator('param', type({ organization_id_or_slug: 'string', monitor_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'environment?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/monitors/:monitor_id_or_slug/checkins/',
    sValidator('param', type({ organization_id_or_slug: 'string', monitor_id_or_slug: 'string' })),
    sValidator(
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
    '/organizations/:organization_id_or_slug/notebooks/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        title: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Investigation title.'),
        'projectIds?': type('number.integer >= 1[]').describe(
          'Unique IDs of accessible projects to include. Defaults to an empty list.',
        ),
        'filters?': type({ '[string]': 'unknown' }).describe(
          'Investigation filter object, stored with its original keys.',
        ),
        'source?': type({ type: 'string', '+': 'delete' }).describe(
          'What a producer writes this notebook about. type names a registered producer source type, and the other fields depend on it. Projects come from the source, so omit projectIds. An active notebook for the same source is returned instead of a new one.',
        ),
        '+': 'reject',
      }).describe(
        "Create a blank notebook, or find or create a producer's notebook for its source.\n\nNeeds organization and creator in its context.",
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/notebooks/:notebook_id/',
    sValidator('param', type({ organization_id_or_slug: 'string', notebook_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/notebooks/:notebook_id/blocks/',
    sValidator('param', type({ organization_id_or_slug: 'string', notebook_id: 'string' })),
    sValidator(
      'json',
      type({
        kind: type("'text' | 'query'").describe(
          "Block kind: text for Markdown or query for an agent-generated data query. A producer's block must be text.\n\n* `text` - Text\n* `query` - Query",
        ),
        'notebookVersion?': type('number.integer >= 1').describe(
          'Current notebook version from the latest detail response. Stale versions return 409. Send this, or key and revision.',
        ),
        'key?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            "The producer's stable key for the block. Writing the same key again updates the block, even if a user edited or deleted it. Send with revision instead of notebookVersion. Only service accounts and Seer agents can send it.",
          ),
        'revision?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
          "The producer's revision for the block. A block with a newer revision returns 409, and a write can raise it by at most 100.",
        ),
        'position?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
          "Index among the notebook's blocks where a producer's block goes. Later blocks shift down, and a larger index puts it last. A new block goes last when omitted, and an existing block stays put.",
        ),
        'title?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Block title. May be empty.'),
        'content?': type('string').describe(
          "Markdown content. May be empty, except in a producer's block.",
        ),
        'generationPrompt?': type('string').describe(
          'Instructions used when executing the block. May be empty.',
        ),
        'config?': type({ '[string]': 'unknown' }).describe(
          'Block configuration object. Nested keys are preserved.',
        ),
        'display?': type({ '[string]': 'unknown' }).describe(
          'Display settings. Text uses type markdown; query uses table, line, bar, or area. Versioned settings use version 1. Charts require xAxis and non-empty yAxes. Defaults to Markdown for text and table for query.',
        ),
        '+': 'reject',
      }).describe(
        "Append a user's block, or write a producer's block by key and revision.\n\nNeeds notebook, user_id and producer_writer in its context.",
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/notebooks/:notebook_id/blocks/:block_id/',
    sValidator(
      'param',
      type({ organization_id_or_slug: 'string', notebook_id: 'string', block_id: 'string' }),
    ),
    sValidator(
      'json',
      type({
        notebookVersion: type('number.integer >= 1').describe(
          'Current notebook version from the latest detail response. Stale versions return 409.',
        ),
        version: type('number.integer >= 1').describe(
          'Current block version from the latest block response. Stale versions return 409.',
        ),
        'title?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Block title. May be empty.'),
        'content?': type('string').describe('User-authored content. May be empty.'),
        'generationPrompt?': type('string').describe(
          'Instructions used when executing the block. May be empty.',
        ),
        'config?': type({ '[string]': 'unknown' }).describe(
          'Block configuration object. Nested keys are preserved.',
        ),
        'display?': type({ '[string]': 'unknown' }).describe(
          'Display settings. Text uses type markdown; query uses table, line, bar, or area. Versioned settings use version 1. Charts require xAxis and non-empty yAxes. Defaults to Markdown for text and table for query.',
        ),
        '+': 'reject',
      }).describe(
        "Camel-case API fields while preserving keys inside JSON objects.\n\nUnknown fields are rejected rather than silently dropped, so a typo'd field\nname fails loudly instead of being ignored.",
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/notebooks/:notebook_id/blocks/:block_id/',
    sValidator(
      'param',
      type({ organization_id_or_slug: 'string', notebook_id: 'string', block_id: 'string' }),
    ),
    sValidator(
      'json',
      type({
        notebookVersion: type('number.integer >= 1').describe(
          'Current notebook version from the latest detail response. Stale versions return 409.',
        ),
        version: type('number.integer >= 1').describe(
          'Current block version from the latest block response. Stale versions return 409.',
        ),
        '+': 'reject',
      }).describe(
        "Camel-case API fields while preserving keys inside JSON objects.\n\nUnknown fields are rejected rather than silently dropped, so a typo'd field\nname fails loudly instead of being ignored.",
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/notebooks/:notebook_id/blocks/order/',
    sValidator('param', type({ organization_id_or_slug: 'string', notebook_id: 'string' })),
    sValidator(
      'json',
      type({
        notebookVersion: type('number.integer >= 1').describe(
          'Current notebook version from the latest detail response. Stale versions return 409.',
        ),
        blockIds: type('number.integer >= 1[]').describe(
          'Every active block ID exactly once, in the desired order.',
        ),
        '+': 'reject',
      }).describe(
        "Camel-case API fields while preserving keys inside JSON objects.\n\nUnknown fields are rejected rather than silently dropped, so a typo'd field\nname fails loudly instead of being ignored.",
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/notifications/actions/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'project?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                type('string'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).array(),
        ),
        'project_id_or_slug?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'triggerType?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/notifications/actions/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        trigger_type: type('string').describe(
          'Type of the trigger that causes the notification. The only supported trigger right now is: `spike-protection`.',
        ),
        service_type: type('string').describe(
          'Service that is used for sending the notification.\n- `email`\n- `slack`\n- `sentry_notification`\n- `pagerduty`\n- `opsgenie`\n',
        ),
        'integration_id?': type('number.integer').describe(
          'ID of the integration used as the notification service. See\n[List Integrations](https://docs.sentry.io/api/integrations/list-an-organizations-available-integrations/)\nto retrieve a full list of integrations.\n\nRequired if **service_type** is `slack`, `pagerduty` or `opsgenie`.\n',
        ),
        'target_identifier?': type('string').describe(
          'ID of the notification target, like a Slack channel ID.\n\nRequired if **service_type** is `slack` or `opsgenie`.\n',
        ),
        'target_display?': type('string').describe(
          'Name of the notification target, like a Slack channel name.\n\nRequired if **service_type** is `slack` or `opsgenie`.\n',
        ),
        'projects?': type('string[]').describe(
          'List of project IDs or slugs that the Notification Action is created for.',
        ),
        'sentry_app_id?': type('number.integer').describe(
          'ID of the custom integration to notify, when the target is a Sentry app.',
        ),
        'target_type?': type('string').describe('How the notification target is addressed.'),
      }).describe('Django Rest Framework serializer for incoming NotificationAction API payloads'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/notifications/actions/:action_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        action_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/notifications/actions/:action_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        action_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        trigger_type: type('string').describe(
          'Type of the trigger that causes the notification. The only supported trigger right now is: `spike-protection`.',
        ),
        service_type: type('string').describe(
          'Service that is used for sending the notification.\n- `email`\n- `slack`\n- `sentry_notification`\n- `pagerduty`\n- `opsgenie`\n',
        ),
        'integration_id?': type('number.integer').describe(
          'ID of the integration used as the notification service. See\n[List Integrations](https://docs.sentry.io/api/integrations/list-an-organizations-available-integrations/)\nto retrieve a full list of integrations.\n\nRequired if **service_type** is `slack`, `pagerduty` or `opsgenie`.\n',
        ),
        'target_identifier?': type('string').describe(
          'ID of the notification target, like a Slack channel ID.\n\nRequired if **service_type** is `slack` or `opsgenie`.\n',
        ),
        'target_display?': type('string').describe(
          'Name of the notification target, like a Slack channel name.\n\nRequired if **service_type** is `slack` or `opsgenie`.\n',
        ),
        'projects?': type('string[]').describe(
          'List of project IDs or slugs that the Notification Action is created for.',
        ),
        'sentry_app_id?': type('number.integer').describe(
          'ID of the custom integration to notify, when the target is a Sentry app.',
        ),
        'target_type?': type('string').describe('How the notification target is addressed.'),
      }).describe('Django Rest Framework serializer for incoming NotificationAction API payloads'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/notifications/actions/:action_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        action_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/org-auth-tokens/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/org-auth-tokens/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string | null').describe(
          "Required. A name for the token, up to 255 characters, to tell it apart from the organization's other tokens.",
        ),
        'scopes?': type('string[]').describe(
          'Scopes to grant the token. Org auth tokens can only be granted `org:ci`, which is also the default: `["org:ci"]`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/org-auth-tokens/:token_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        token_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/preprodartifacts/:artifact_id/install-details/',
    sValidator('param', type({ organization_id_or_slug: 'string', artifact_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/preprodartifacts/:artifact_id/size-analysis/',
    sValidator('param', type({ organization_id_or_slug: 'string', artifact_id: 'string' })),
    sValidator('query', type({ 'baseArtifactId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/preprodartifacts/snapshots/:snapshot_id/',
    sValidator('param', type({ organization_id_or_slug: 'string', snapshot_id: 'string' })),
    sValidator('query', type({ 'compact_metadata?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/preprodartifacts/snapshots/:snapshot_id/',
    sValidator('param', type({ organization_id_or_slug: 'string', snapshot_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/preprodartifacts/snapshots/:snapshot_id/archive/',
    sValidator('param', type({ organization_id_or_slug: 'string', snapshot_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/preprodartifacts/snapshots/:snapshot_id/archive/',
    sValidator('param', type({ organization_id_or_slug: 'string', snapshot_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/preprodartifacts/snapshots/:snapshot_id/images/:image_identifier/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        snapshot_id: 'string',
        image_identifier: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/preprodartifacts/snapshots/latest-base/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        app_id: 'string',
        'branch?': 'string',
        'project?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            type('string'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'compact_metadata?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/profiling/chunks/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        project: 'string',
        profiler_id: 'string.uuid',
        'statsPeriod?': 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/profiling/flamegraph/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'project?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                type('string'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).array(),
        ),
        'environment?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'statsPeriod?': 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'fingerprint?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 4294967295n || ctx.mustBe('at most 4294967295')),
        'dataSource?': "'transactions' | 'profiles' | 'functions' | 'spans'",
        'query?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'metrics'").describe('* `metrics`')).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/project-keys/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'team?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'status?': "'active' | 'inactive'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/projects/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'query?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/projects/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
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
  .post(
    '/organizations/:organization_id_or_slug/projects/:project_id_or_slug/detectors/',
    sValidator('param', type({ organization_id_or_slug: 'string', project_id_or_slug: 'string' })),
    sValidator(
      'json',
      type(
        type(
          type(
            type({
              name: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                )
                .describe('Name of the monitor.'),
              type: "'metric_issue'",
              'workflowIds?': type('number.integer[]').describe(
                "The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs.",
              ),
              dataSources: type(
                type({
                  'query_type?': 'number.integer',
                  dataset: 'string',
                  query: 'string',
                  aggregate: 'string',
                  time_window: 'number.integer',
                  environment: type(
                    type('string').narrow(
                      (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                    ),
                  ).or('null'),
                  event_types: 'string[]',
                  'group_by?': type(
                    type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                    ),
                  ).array(),
                  'extrapolation_mode?': 'string | null',
                }).describe(
                  'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                ),
              ).array(),
              'config?': type(
                type(
                  type({
                    'comparisonDelta?': '300 | 900 | 3600 | 86400 | 604800 | 2592000',
                    detectionType: "'static'",
                    '+': 'reject',
                  }).describe('A representation of a metric detector config dict'),
                ).or(
                  type({
                    'comparisonDelta?': '300 | 900 | 3600 | 86400 | 604800 | 2592000',
                    detectionType: "'percent'",
                    '+': 'reject',
                  }).describe('A representation of a metric detector config dict'),
                ),
              ).or(
                type({
                  'comparisonDelta?': '300 | 900 | 3600 | 86400 | 604800 | 2592000',
                  detectionType: "'dynamic'",
                  '+': 'reject',
                }).describe('A representation of a metric detector config dict'),
              ),
              conditionGroup: type({
                'id?': 'number.integer',
                logicType: type("'any' | 'any-short' | 'all' | 'none'").describe(
                  '* `any`\n* `any-short`\n* `all`\n* `none`',
                ),
                conditions: type(
                  type(
                    type({
                      'id?': 'number.integer',
                      conditionResult: '0 | 50 | 75',
                      type: "'gt' | 'lt' | 'gte' | 'lte'",
                      comparison: 'number',
                    }),
                  ).or(
                    type({
                      'id?': 'number.integer',
                      conditionResult: '0 | 50 | 75',
                      type: "'anomaly_detection'",
                      comparison: type({
                        sensitivity: "'low' | 'medium' | 'high'",
                        seasonality:
                          "'auto' | 'hourly' | 'daily' | 'weekly' | 'hourly_daily' | 'hourly_weekly' | 'hourly_daily_weekly' | 'daily_weekly'",
                        thresholdType: '0 | 1 | 2',
                        '+': 'reject',
                      }),
                    }),
                  ),
                ).array(),
              }).describe(
                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
              ),
              'owner?': type('string | null').describe(
                '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
              ),
              'description?': type('string | null').describe(
                'A description of the monitor. Will be used in the resulting issue.',
              ),
              'enabled?': type('boolean').describe(
                'Set to False if you want to disable the monitor.',
              ),
            }).describe(
              'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
            ),
          ).or(
            type({
              name: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                )
                .describe('Name of the monitor.'),
              type: "'monitor_check_in_failure'",
              'workflowIds?': type('number.integer[]').describe(
                "The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs.",
              ),
              'dataSources?': type(
                type({
                  'name?': type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
                    )
                    .describe('Name of the monitor. Used for notifications.'),
                  'slug?': type('string')
                    .and(/^[-a-zA-Z0-9_]+$/)
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('Uniquely identifies your monitor within your organization.'),
                  'status?': 'string',
                  'owner?': 'string | null',
                  'is_muted?': 'boolean',
                  config: type({ '[string]': 'unknown' }),
                }).describe(
                  'Data source validator for cron monitors.\n\nThis handles creating/updating the Monitor when a detector is created/updated.',
                ),
              ).array(),
              'config?': type({}),
              'conditionGroup?': type({
                'id?': 'number.integer',
                logicType: type("'any' | 'any-short' | 'all' | 'none'").describe(
                  '* `any`\n* `any-short`\n* `all`\n* `none`',
                ),
                'conditions?': 'unknown[]',
              })
                .describe(
                  'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                )
                .describe(
                  '\n            Issue detection configuration for when to create an issue and at what priority level.\n\n\n            - `logicType`: `any`\n            - `type`: Any of `gt` (greater than), `gte` (greater than or equal), `lt` (less than), `lte` (less than or equal), or `anomaly_detection` (dynamic)\n            - `comparison`: Any positive integer. This is threshold that must be crossed for the monitor to create an issue, e.g. "Create a metric issue when there are more than 5 unresolved error events".\n                - If creating a **change** monitor, `comparison` is the current value as a percentage of the value `comparisonDelta` seconds earlier, not the size of the change. For example, use `120` with `gt` for 20% higher, or `70` with `lt` for 30% lower.\n                - If creating a **dynamic** monitor, see the options below.\n                    - `seasonality`: `auto`\n                    - `sensitivity`: Level of responsiveness. Options are one of `low`, `medium`, or `high`\n                    - `thresholdType`: If you want to be alerted to anomalies that are moving above, below, or in both directions in relation to your threshold.\n                        - `0`: Above\n                        - `1`: Below\n                        - `2`: Above and below\n\n            - `conditionResult`: The issue state change when the threshold is crossed.\n                - `75`: High priority\n                - `50`: Low priority\n                - `0`: Resolved\n\n\n            **Threshold Monitor**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "gt",\n                        "comparison": 10,\n                        "conditionResult": 75\n                    },\n                    {\n                        "type": "lte",\n                        "comparison": 10,\n                        "conditionResult": 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Change Monitor** (20% higher than `comparisonDelta` seconds earlier)\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "gt",\n                        "comparison": 120,\n                        "conditionResult": 75\n                    },\n                    {\n                        "type": "lte",\n                        "comparison": 120,\n                        "conditionResult": 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Threshold Monitor with Medium Priority**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        type: "gt",\n                        comparison: 5,\n                        conditionResult: 75\n                    },\n                    {\n                        type: "gt",\n                        comparison: 2,\n                        conditionResult: 50\n                    },\n                    {\n                        type: "lte",\n                        comparison: 2,\n                        conditionResult: 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Dynamic Monitor**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "anomaly_detection",\n                        "comparison": {\n                            "seasonality": "auto",\n                            "sensitivity": "medium",\n                            "thresholdType": 2\n                        },\n                        "conditionResult": 75\n                    }\n                ],\n                "actions": []\n            ```\n        ',
                ),
              'owner?': type('string | null').describe(
                '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
              ),
              'description?': type('string | null').describe(
                'A description of the monitor. Will be used in the resulting issue.',
              ),
              'enabled?': type('boolean').describe(
                'Set to False if you want to disable the monitor.',
              ),
            }).describe(
              'Validator for monitor incident detection configuration.\n\nThis is a lightweight validator that delegates Monitor creation/update to the\ndata_source field (MonitorDataSourceValidator).',
            ),
          ),
        ).or(
          type({
            name: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              )
              .describe('Name of the monitor.'),
            type: "'preprod_size_analysis'",
            'workflowIds?': type('number.integer[]').describe(
              "The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs.",
            ),
            'dataSources?': type(
              type(
                type(
                  type(
                    type(
                      type({
                        'query_type?': '0',
                        dataset: "'events'",
                        query: type('string').describe(
                          'A search query to filter the events, such as `is:unresolved`.',
                        ),
                        aggregate:
                          "'count()' | 'count_unique(user)' | 'count_unique(dist)' | 'count_unique(release)' | 'count_unique(tags[sentry:user])' | 'count_unique(tags[sentry:dist])' | 'count_unique(tags[sentry:release])'",
                        time_window: type('number.integer').describe(
                          'The time window to aggregate over, in seconds.',
                        ),
                        environment: 'string | null',
                        event_types: type(type("'error' | 'default'").array()).and(
                          type('1 <= unknown[] <= 2'),
                        ),
                        'extrapolation_mode?': 'string | null',
                      }).describe('Counts error events or the users they affect.'),
                    ).or(
                      type({
                        'query_type?': '1',
                        dataset: "'events_analytics_platform'",
                        query: type('string').describe(
                          'A search query to filter the events, such as `is:unresolved`.',
                        ),
                        aggregate: type('string').and(
                          /^(?:count|count_unique|avg|p50|p75|p90|p95|p99|p100|max|min|sum|epm|failure_count|failure_rate|eps|apdex|user_misery|performance_score|opportunity_score)\(.*\)$/,
                        ),
                        time_window: type('number.integer').describe(
                          'The time window to aggregate over, in seconds.',
                        ),
                        environment: 'string | null',
                        event_types: type("'trace_item_span'[]").and(type('unknown[] == 1')),
                        'extrapolation_mode?': 'string | null',
                      }).describe(
                        'Aggregates span attributes, such as `p95(span.duration)`. To query transaction spans, add `is_transaction:true` to `query`.',
                      ),
                    ),
                  ).or(
                    type({
                      'query_type?': '1',
                      dataset: "'events_analytics_platform'",
                      query: type('string').describe(
                        'A search query to filter the events, such as `is:unresolved`.',
                      ),
                      aggregate: type('string').and(
                        /^(?:count|count_unique|avg|p50|p75|p90|p95|p99|max|min|sum)\(.*\)$/,
                      ),
                      time_window: type('number.integer').describe(
                        'The time window to aggregate over, in seconds.',
                      ),
                      environment: 'string | null',
                      event_types: type("'trace_item_log'[]").and(type('unknown[] == 1')),
                      'extrapolation_mode?': 'string | null',
                    }).describe('Aggregates log attributes, such as `count(message)`.'),
                  ),
                ).or(
                  type({
                    'query_type?': '1',
                    dataset: "'events_analytics_platform'",
                    query: type('string').describe(
                      'A search query to filter the events, such as `is:unresolved`.',
                    ),
                    aggregate: type('string').and(
                      /^(?:(?:avg|avg_if|count|count_if|count_unique|count_unique_if|max|max_if|min|min_if|opportunity_score|p50|p50_if|p75|p75_if|p90|p90_if|p95|p95_if|p99|p99_if|per_minute|per_minute_if|per_second|per_second_if|performance_score|sum|sum_if)\(.*\)|equation\|.+)$/,
                    ),
                    time_window: type('number.integer').describe(
                      'The time window to aggregate over, in seconds.',
                    ),
                    environment: 'string | null',
                    event_types: type("'trace_item_metric'[]").and(type('unknown[] == 1')),
                    'extrapolation_mode?': 'string | null',
                  }).describe(
                    'Aggregates an application metric. The function arguments name the metric, its type, and its unit, such as `per_second(value,metric_name,counter,-)`. An `equation|` prefix combines several aggregates.',
                  ),
                ),
              ).or(
                type({
                  'query_type?': '2',
                  dataset: "'metrics'",
                  query: type('string').describe(
                    'A search query to filter the events, such as `is:unresolved`.',
                  ),
                  aggregate: type('string').and(
                    /^percentage\([ ]*(sessions_crashed|users_crashed)[ ]*,[ ]*(sessions|users)[ ]*\)/,
                  ),
                  time_window: type('number.integer').describe(
                    'The time window to aggregate over, in seconds.',
                  ),
                  environment: 'string | null',
                  event_types: type('string[]').describe(
                    'Ignored for this dataset. Send an empty list.',
                  ),
                  'extrapolation_mode?': 'string | null',
                }).describe(
                  'Measures the percentage of crashed sessions or users, such as `percentage(sessions_crashed, sessions) AS _crash_rate_alert_aggregate`.',
                ),
              ),
            )
              .array()
              .describe(
                '\n            The data sources for the metric monitor to use based on what you want to measure.\n\n            The schema of each data source lists the `aggregate` values that its `dataset` and\n            `eventTypes` accept.\n\n            `timeWindow` is measured in seconds. Cron Monitors use schedules instead of this field.\n            Legacy metric alert rules expressed this value in minutes, so multiply a legacy value\n            by 60 when migrating it to a monitor. For example, a legacy 5-minute window becomes\n            `"timeWindow": 300`.\n\n            **Number of Errors Metric Monitor**\n            - `eventTypes`: Any of `error` or `default`.\n            ```json\n                [\n                    {\n                        "aggregate": "count()",\n                        "dataset" : "events",\n                        "environment": "prod",\n                        "eventTypes": ["default", "error"],\n                        "query": "is:unresolved",\n                        "queryType": 0,\n                        "timeWindow": 3600\n                    }\n                ]\n            ```\n\n            **Users Experiencing Errors Metric Monitor**\n            - `eventTypes`: Any of `error` or `default`.\n            ```json\n                [\n                    {\n                        "aggregate": "count_unique(tags[sentry:user])",\n                        "dataset" : "events",\n                        "environment": "prod",\n                        "eventTypes": ["default", "error"],\n                        "query": "is:unresolved",\n                        "queryType": 0,\n                        "timeWindow": 3600\n                    }\n                ]\n            ```\n\n\n            **Throughput Metric Monitor**\n            ```json\n                [\n                    {\n                        "aggregate":"count(span.duration)",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Duration Metric Monitor**\n            ```json\n                [\n                    {\n                        "aggregate":"p95(span.duration)",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Failure Rate Metric Monitor**\n            ```json\n                [\n                    {\n                        "aggregate":"failure_rate()",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Largest Contentful Paint Metric Monitor**\n            - `dataset`: Use `events_analytics_platform`. To query transaction spans, add `is_transaction:true` to `query`.\n            - `aggregate`: Valid values are `avg(measurements.lcp)`, `p50(measurements.lcp)`, `p75(measurements.lcp)`, `p95(measurements.lcp)`, `p99(measurements.lcp)`, and `p100(measurements.lcp)`.\n\n            ```json\n                [\n                    {\n                        "aggregate":"p95(measurements.lcp)",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"is_transaction:true",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Custom Metric Monitor**\n            - `dataset`: Use `events_analytics_platform`. To query transaction spans, add `is_transaction:true` to `query`.\n            - `aggregate`: Valid values are:\n            `avg(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p50(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p75(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p95(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p99(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p100(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `failure_rate()`\n            `apdex(x)`, where `x` is the value of the Apdex score.\n            `count()`\n\n            ```json\n            [\n                {\n                    "aggregate": "p75(measurements.ttfb)",\n                    "dataset": "events_analytics_platform",\n                    "environment": "prod",\n                    "queryType": 1,\n                    "eventTypes": ["trace_item_span"],\n                    "query": "is_transaction:true",\n                    "timeWindow": 3600,\n                    "extrapolationMode": "unknown"\n                }\n            ]\n            ```\n',
              ),
            'config?': type({
              thresholdType: type("'absolute_diff' | 'absolute' | 'relative_diff'").describe(
                'The type of threshold to apply',
              ),
              measurement: type("'install_size' | 'download_size'").describe(
                'The measurement to track',
              ),
              'query?': type('string').describe(
                'Search query to filter which artifacts are monitored',
              ),
              '+': 'reject',
            }).describe('Configuration for preprod static analysis detector'),
            'conditionGroup?': type({
              'id?': 'number.integer',
              logicType: type("'any' | 'any-short' | 'all' | 'none'").describe(
                '* `any`\n* `any-short`\n* `all`\n* `none`',
              ),
              'conditions?': 'unknown[]',
            })
              .describe(
                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
              )
              .describe(
                '\n            Issue detection configuration for when to create an issue and at what priority level.\n\n\n            - `logicType`: `any`\n            - `type`: Any of `gt` (greater than), `gte` (greater than or equal), `lt` (less than), `lte` (less than or equal), or `anomaly_detection` (dynamic)\n            - `comparison`: Any positive integer. This is threshold that must be crossed for the monitor to create an issue, e.g. "Create a metric issue when there are more than 5 unresolved error events".\n                - If creating a **change** monitor, `comparison` is the current value as a percentage of the value `comparisonDelta` seconds earlier, not the size of the change. For example, use `120` with `gt` for 20% higher, or `70` with `lt` for 30% lower.\n                - If creating a **dynamic** monitor, see the options below.\n                    - `seasonality`: `auto`\n                    - `sensitivity`: Level of responsiveness. Options are one of `low`, `medium`, or `high`\n                    - `thresholdType`: If you want to be alerted to anomalies that are moving above, below, or in both directions in relation to your threshold.\n                        - `0`: Above\n                        - `1`: Below\n                        - `2`: Above and below\n\n            - `conditionResult`: The issue state change when the threshold is crossed.\n                - `75`: High priority\n                - `50`: Low priority\n                - `0`: Resolved\n\n\n            **Threshold Monitor**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "gt",\n                        "comparison": 10,\n                        "conditionResult": 75\n                    },\n                    {\n                        "type": "lte",\n                        "comparison": 10,\n                        "conditionResult": 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Change Monitor** (20% higher than `comparisonDelta` seconds earlier)\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "gt",\n                        "comparison": 120,\n                        "conditionResult": 75\n                    },\n                    {\n                        "type": "lte",\n                        "comparison": 120,\n                        "conditionResult": 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Threshold Monitor with Medium Priority**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        type: "gt",\n                        comparison: 5,\n                        conditionResult: 75\n                    },\n                    {\n                        type: "gt",\n                        comparison: 2,\n                        conditionResult: 50\n                    },\n                    {\n                        type: "lte",\n                        comparison: 2,\n                        conditionResult: 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Dynamic Monitor**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "anomaly_detection",\n                        "comparison": {\n                            "seasonality": "auto",\n                            "sensitivity": "medium",\n                            "thresholdType": 2\n                        },\n                        "conditionResult": 75\n                    }\n                ],\n                "actions": []\n            ```\n        ',
              ),
            'owner?': type('string | null').describe(
              '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
            ),
            'description?': type('string | null').describe(
              'A description of the monitor. Will be used in the resulting issue.',
            ),
            'enabled?': type('boolean').describe(
              'Set to False if you want to disable the monitor.',
            ),
          }).describe(
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
          ),
        ),
      )
        .or(
          type({
            name: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              )
              .describe('Name of the monitor.'),
            type: "'uptime_domain_failure'",
            'workflowIds?': type('number.integer[]').describe(
              "The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs.",
            ),
            'dataSources?': type(
              type({
                url: type('string.url').narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                ),
                'headers?': type({ '[string]': 'unknown' }).describe(
                  'Additional headers to send with the check request.',
                ),
                timeout_ms: type('number.integer >= 1000 & number.integer <= 60000').describe(
                  'The number of milliseconds the request will wait for a response before timing-out.',
                ),
                'method?': type(
                  "'GET' | 'POST' | 'HEAD' | 'PUT' | 'DELETE' | 'PATCH' | 'OPTIONS'",
                ).describe(
                  'The HTTP method used to make the check request.\n\n* `GET`\n* `POST`\n* `HEAD`\n* `PUT`\n* `DELETE`\n* `PATCH`\n* `OPTIONS`',
                ),
                'trace_sampling?': type('boolean').describe(
                  'When enabled allows check requets to be considered for dowstream performance tracing.',
                ),
                'response_capture_enabled?': type('boolean').describe(
                  'When enabled, response body and headers will be captured on check failures.',
                ),
                'body?': type('string | null').describe('The body to send with the check request.'),
                interval_seconds: type('60 | 300 | 600 | 1200 | 1800 | 3600').describe(
                  'Time in seconds between uptime checks.\n\n* `60` - 1 minute\n* `300` - 5 minutes\n* `600` - 10 minutes\n* `1200` - 20 minutes\n* `1800` - 30 minutes\n* `3600` - 1 hour',
                ),
                'assertion?': type(type({ '[string]': 'unknown' }))
                  .or('null')
                  .describe('The assertion to send with the check request.'),
              }).describe(
                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
              ),
            ).array(),
            'config?': type({
              mode: '1 | 2 | 3',
              environment: 'string | null',
              recoveryThreshold: type('number.integer >= 1').describe(
                'Number of consecutive successful checks required to mark monitor as recovered',
              ),
              downtimeThreshold: type('number.integer >= 1').describe(
                'Number of consecutive failed checks required to mark monitor as down',
              ),
              '+': 'reject',
            }).describe('A representation of an uptime alert'),
            'conditionGroup?': type({
              'id?': 'number.integer',
              logicType: type("'any' | 'any-short' | 'all' | 'none'").describe(
                '* `any`\n* `any-short`\n* `all`\n* `none`',
              ),
              'conditions?': 'unknown[]',
            })
              .describe(
                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
              )
              .describe(
                '\n            Issue detection configuration for when to create an issue and at what priority level.\n\n\n            - `logicType`: `any`\n            - `type`: Any of `gt` (greater than), `gte` (greater than or equal), `lt` (less than), `lte` (less than or equal), or `anomaly_detection` (dynamic)\n            - `comparison`: Any positive integer. This is threshold that must be crossed for the monitor to create an issue, e.g. "Create a metric issue when there are more than 5 unresolved error events".\n                - If creating a **change** monitor, `comparison` is the current value as a percentage of the value `comparisonDelta` seconds earlier, not the size of the change. For example, use `120` with `gt` for 20% higher, or `70` with `lt` for 30% lower.\n                - If creating a **dynamic** monitor, see the options below.\n                    - `seasonality`: `auto`\n                    - `sensitivity`: Level of responsiveness. Options are one of `low`, `medium`, or `high`\n                    - `thresholdType`: If you want to be alerted to anomalies that are moving above, below, or in both directions in relation to your threshold.\n                        - `0`: Above\n                        - `1`: Below\n                        - `2`: Above and below\n\n            - `conditionResult`: The issue state change when the threshold is crossed.\n                - `75`: High priority\n                - `50`: Low priority\n                - `0`: Resolved\n\n\n            **Threshold Monitor**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "gt",\n                        "comparison": 10,\n                        "conditionResult": 75\n                    },\n                    {\n                        "type": "lte",\n                        "comparison": 10,\n                        "conditionResult": 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Change Monitor** (20% higher than `comparisonDelta` seconds earlier)\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "gt",\n                        "comparison": 120,\n                        "conditionResult": 75\n                    },\n                    {\n                        "type": "lte",\n                        "comparison": 120,\n                        "conditionResult": 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Threshold Monitor with Medium Priority**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        type: "gt",\n                        comparison: 5,\n                        conditionResult: 75\n                    },\n                    {\n                        type: "gt",\n                        comparison: 2,\n                        conditionResult: 50\n                    },\n                    {\n                        type: "lte",\n                        comparison: 2,\n                        conditionResult: 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Dynamic Monitor**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "anomaly_detection",\n                        "comparison": {\n                            "seasonality": "auto",\n                            "sensitivity": "medium",\n                            "thresholdType": 2\n                        },\n                        "conditionResult": 75\n                    }\n                ],\n                "actions": []\n            ```\n        ',
              ),
            'owner?': type('string | null').describe(
              '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
            ),
            'description?': type('string | null').describe(
              'A description of the monitor. Will be used in the resulting issue.',
            ),
            'enabled?': type('boolean').describe(
              'Set to False if you want to disable the monitor.',
            ),
          }).describe(
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
          ),
        )
        .describe(
          'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/relay_usage/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/release-threshold-statuses/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        start: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        end: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'environment?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'projectSlug?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'release?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'project?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                type('string'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'project?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                type('string'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).array(),
        ),
        'environment?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'query?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/releases/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        version: type('string')
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe(
            'A version identifier for this release. Can be a version number, a commit hash, and so on.',
          ),
        projects: type('string[]').describe(
          'A list of project slugs that are involved in this release.',
        ),
        'ref?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
          ),
        )
          .or('null')
          .describe(
            'An optional commit reference. This is useful if a tagged version has been provided.',
          ),
        'url?': type('string.url | null').describe(
          'A URL that points to the release. For instance, this can be the path to an online interface to the source code, such as a GitHub URL.',
        ),
        'dateReleased?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'An optional date that indicates when the release went live.  If not provided the current time is used.',
          ),
        'commits?': type(
          type({
            id: type('string').narrow(
              (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
            ),
            'repository?': type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
              ),
            ).or('null'),
            'message?': 'string | null',
            'author_name?': type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
              ),
            ).or('null'),
            'author_email?': type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              ),
            ).or('null'),
            'timestamp?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            'patch_set?': type(
              type(
                type({
                  path: type('string').narrow(
                    (data, ctx) => [...data].length <= 510 || ctx.mustBe('at most 510 characters'),
                  ),
                  type: type('string').narrow(
                    (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
                  ),
                }),
              ).array(),
            ).or('null'),
          }),
        )
          .array()
          .describe(
            'An optional list of commit data to be associated. Very long lists are truncated to the most recent commits.',
          ),
        'status?': type('string').describe(
          'The status of the release. Can be `open` or `archived`.',
        ),
        'owner?': type('string').describe('The username of the user to set as the release owner.'),
        'headCommits?': type(
          type({
            currentId: type('string').narrow(
              (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
            ),
            repository: type('string').narrow(
              (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
            ),
            'previousId?': type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
              ),
            ).or('null'),
          }),
        )
          .array()
          .describe(
            '(Deprecated) Use `refs` instead. An optional list of head commits to associate with the release, one per repository.',
          ),
        'refs?': type(
          type({
            commit: 'string',
            repository: type('string').narrow(
              (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
            ),
            'previousCommit?': type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
              ),
            ).or('null'),
          }),
        )
          .array()
          .describe(
            'An optional list of commit references, one per repository, used to associate commits with the release.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/:version/',
    sValidator('param', type({ organization_id_or_slug: 'string', version: 'string' })),
    sValidator(
      'query',
      type({
        'project_id?': 'string',
        'project?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            type('string'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'health?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'adoptionStages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'summaryStatsPeriod?': "'14d' | '1d' | '1h' | '24h' | '2d' | '30d' | '48h' | '7d' | '90d'",
        'healthStatsPeriod?': "'14d' | '1d' | '1h' | '24h' | '2d' | '30d' | '48h' | '7d' | '90d'",
        'sort?': "'date'",
        'status?': "'archived' | 'open'",
        'query?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/releases/:version/',
    sValidator('param', type({ organization_id_or_slug: 'string', version: 'string' })),
    sValidator(
      'json',
      type({
        'ref?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
          ),
        )
          .or('null')
          .describe(
            'An optional commit reference. This is useful if a tagged version has been provided.',
          ),
        'url?': type('string.url | null').describe(
          'A URL that points to the release. For instance, this can be the path to an online interface to the source code, such as a GitHub URL.',
        ),
        'dateReleased?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'An optional date that indicates when the release went live.  If not provided the current time is used.',
          ),
        'commits?': type(
          type({
            id: type('string').narrow(
              (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
            ),
            'repository?': type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
              ),
            ).or('null'),
            'message?': 'string | null',
            'author_name?': type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
              ),
            ).or('null'),
            'author_email?': type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              ),
            ).or('null'),
            'timestamp?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            'patch_set?': type(
              type(
                type({
                  path: type('string').narrow(
                    (data, ctx) => [...data].length <= 510 || ctx.mustBe('at most 510 characters'),
                  ),
                  type: type('string').narrow(
                    (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
                  ),
                }),
              ).array(),
            ).or('null'),
          }),
        )
          .array()
          .describe(
            'An optional list of commit data to be associated. Very long lists are truncated to the most recent commits.',
          ),
        'status?': type('string').describe(
          'The status of the release. Can be `open` or `archived`.',
        ),
        'headCommits?': type(
          type({
            currentId: type('string').narrow(
              (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
            ),
            repository: type('string').narrow(
              (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
            ),
            'previousId?': type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
              ),
            ).or('null'),
          }),
        )
          .array()
          .describe('Deprecated, use `commits`. Head commits to associate with the release.'),
        'refs?': type(
          type({
            commit: 'string',
            repository: type('string').narrow(
              (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
            ),
            'previousCommit?': type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
              ),
            ).or('null'),
          }),
        )
          .array()
          .describe(
            "An optional way to indicate the start and end commits for each repository included in a release. Head commits must include parameters ``repository`` and ``commit`` (the HEAD SHA). For GitLab repositories, please use the Group name instead of the slug. They can optionally include ``previousCommit`` (the SHA of the HEAD of the previous release), which should be specified if this is the first time you've sent commit data.",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/releases/:version/',
    sValidator('param', type({ organization_id_or_slug: 'string', version: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/:version/commits/',
    sValidator('param', type({ organization_id_or_slug: 'string', version: 'string' })),
    sValidator(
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
    '/organizations/:organization_id_or_slug/releases/:version/deploys/',
    sValidator('param', type({ organization_id_or_slug: 'string', version: 'string' })),
    sValidator(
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
    '/organizations/:organization_id_or_slug/releases/:version/deploys/',
    sValidator('param', type({ organization_id_or_slug: 'string', version: 'string' })),
    sValidator(
      'json',
      type({
        environment: type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe("The environment you're deploying to"),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
          ),
        )
          .or('null')
          .describe('The optional name of the deploy'),
        'url?': type('string.url | null').describe('The optional URL that points to the deploy'),
        'dateStarted?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('An optional date that indicates when the deploy started'),
        'dateFinished?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'An optional date that indicates when the deploy ended. If not provided, the current time is used.',
          ),
        'projects?': type('string[]').describe(
          "The optional list of project slugs to create a deploy within. If not provided, deploys are created for all of the release's projects.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/:version/files/',
    sValidator('param', type({ organization_id_or_slug: 'string', version: 'string' })),
    sValidator(
      'query',
      type({
        'query?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'checksum?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/releases/:version/files/',
    sValidator('param', type({ organization_id_or_slug: 'string', version: 'string' })),
    sValidator(
      'form',
      type({
        file: type('string.url').describe('The multipart-encoded file contents to upload.'),
        'name?': type('string').describe(
          "The name (full path) the file will be referenced as, e.g. the full web URI of a JavaScript file. Defaults to the uploaded file's name.",
        ),
        'dist?': type('string').describe(
          'The name of the distribution to associate the file with.',
        ),
        'header?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe(
            'Headers to attach to the file, each formatted as a `"key:value"` string (for example, to define a content type). May be supplied multiple times.',
          ),
      }).describe(
        'Documents the multipart/form-data body of the release file upload endpoints.\n\nThe endpoints read the upload directly off ``request.data``; this serializer\nexists to describe the request body in the OpenAPI schema.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/:version/files/:file_id/',
    sValidator(
      'param',
      type({ organization_id_or_slug: 'string', version: 'string', file_id: 'string' }),
    ),
    sValidator('query', type({ 'download?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/releases/:version/files/:file_id/',
    sValidator(
      'param',
      type({ organization_id_or_slug: 'string', version: 'string', file_id: 'string' }),
    ),
    sValidator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('The new name (full path) of the file.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/releases/:version/files/:file_id/',
    sValidator(
      'param',
      type({ organization_id_or_slug: 'string', version: 'string', file_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/:version/previous-with-commits/',
    sValidator('param', type({ organization_id_or_slug: 'string', version: 'string' })),
    sValidator(
      'query',
      type({
        'project?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                type('string'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/replay-count/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        query: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        data_source: "'errors' | 'search_issues' | 'spans'",
        'environment?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'statsPeriod?': 'string',
        'project?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                type('string'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).array(),
        ),
        'project_id_or_slug?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'returnIds?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/replay-selectors/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'environment?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'statsPeriod?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'project?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                type('string'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).array(),
        ),
        'projectSlug?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sort?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'sortBy?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'orderBy?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'query?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/replays/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'statsPeriod?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'field?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type
              .enumerated(
                'activity',
                'browser',
                'clicks',
                'count_dead_clicks',
                'count_errors',
                'count_infos',
                'count_rage_clicks',
                'count_segments',
                'count_urls',
                'count_warnings',
                'device',
                'dist',
                'duration',
                'environment',
                'error_ids',
                'finished_at',
                'has_viewed',
                'id',
                'is_archived',
                'os',
                'ota_updates',
                'platform',
                'project_id',
                'releases',
                'replay_type',
                'sdk',
                'segment_names',
                'started_at',
                'tags',
                'trace_ids',
                'urls',
                'user',
              )
              .describe(
                '* `activity`\n* `browser`\n* `clicks`\n* `count_dead_clicks`\n* `count_errors`\n* `count_infos`\n* `count_rage_clicks`\n* `count_segments`\n* `count_urls`\n* `count_warnings`\n* `device`\n* `dist`\n* `duration`\n* `environment`\n* `error_ids`\n* `finished_at`\n* `has_viewed`\n* `id`\n* `is_archived`\n* `os`\n* `ota_updates`\n* `platform`\n* `project_id`\n* `releases`\n* `replay_type`\n* `sdk`\n* `segment_names`\n* `started_at`\n* `tags`\n* `trace_ids`\n* `urls`\n* `user`',
              ),
          ).array(),
        ),
        'project?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                type('string'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).array(),
        ),
        'projectSlug?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'environment?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sort?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'sortBy?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'orderBy?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'query?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'queryReferrer?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/replays/:replay_id/',
    sValidator(
      'param',
      type({ organization_id_or_slug: 'string', replay_id: type('string').and(/^[0-9a-f]{32}$/) }),
    ),
    sValidator(
      'query',
      type({
        'statsPeriod?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'field?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type
              .enumerated(
                'activity',
                'browser',
                'clicks',
                'count_dead_clicks',
                'count_errors',
                'count_infos',
                'count_rage_clicks',
                'count_segments',
                'count_urls',
                'count_warnings',
                'device',
                'dist',
                'duration',
                'environment',
                'error_ids',
                'finished_at',
                'has_viewed',
                'id',
                'is_archived',
                'os',
                'ota_updates',
                'platform',
                'project_id',
                'releases',
                'replay_type',
                'sdk',
                'segment_names',
                'started_at',
                'tags',
                'trace_ids',
                'urls',
                'user',
              )
              .describe(
                '* `activity`\n* `browser`\n* `clicks`\n* `count_dead_clicks`\n* `count_errors`\n* `count_infos`\n* `count_rage_clicks`\n* `count_segments`\n* `count_urls`\n* `count_warnings`\n* `device`\n* `dist`\n* `duration`\n* `environment`\n* `error_ids`\n* `finished_at`\n* `has_viewed`\n* `id`\n* `is_archived`\n* `os`\n* `ota_updates`\n* `platform`\n* `project_id`\n* `releases`\n* `replay_type`\n* `sdk`\n* `segment_names`\n* `started_at`\n* `tags`\n* `trace_ids`\n* `urls`\n* `user`',
              ),
          ).array(),
        ),
        'project?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                type('string'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).array(),
        ),
        'projectSlug?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'environment?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sort?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'sortBy?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'orderBy?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'query?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'queryReferrer?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/repos/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'query?': 'string',
        'status?': "'active' | 'deleted'",
        'integration_id?': 'string',
        'expand?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/repos/:repo_id/commits/',
    sValidator('param', type({ organization_id_or_slug: 'string', repo_id: 'string' })),
    sValidator(
      'query',
      type({
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/repos/settings/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        repositoryIds: type('number.integer[]')
          .and(type('unknown[] <= 1000'))
          .describe('List of repository IDs to update settings for. Maximum 1000 repositories.'),
        'enabledCodeReview?': type('boolean').describe(
          'Whether code review is enabled for these repositories',
        ),
        'codeReviewTriggers?': type(
          type("'on_new_commit' | 'on_ready_for_review'").describe(
            'A code review trigger to enable.\n\n* `on_new_commit`\n* `on_ready_for_review`',
          ),
        )
          .array()
          .describe('List of triggers for code review'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/Groups',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'excludedAttributes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/scim/v2/Groups',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        displayName: type('string').describe('The slug of the team that is shown in the UI.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/Groups/:team_id_or_slug',
    sValidator('param', type({ team_id_or_slug: 'string', organization_id_or_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/scim/v2/Groups/:team_id_or_slug',
    sValidator('param', type({ organization_id_or_slug: 'string', team_id_or_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organization_id_or_slug/scim/v2/Groups/:team_id_or_slug',
    sValidator('param', type({ organization_id_or_slug: 'string', team_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        schemas: type('string[]').describe(
          'SCIM schema URIs identifying the request format. Must be the PatchOp schema.',
        ),
        Operations: type(
          type({ op: 'string', 'value?': type({ '[string]': 'unknown' }), 'path?': 'string' }),
        )
          .array()
          .describe(
            'The list of operations to perform. Valid operations are:\n* Renaming a team:\n```json\n{\n    "Operations": [{\n        "op": "replace",\n        "value": {\n            "id": 23,\n            "displayName": "newName"\n        }\n    }]\n}\n```\n* Adding a member to a team:\n```json\n{\n    "Operations": [{\n        "op": "add",\n        "path": "members",\n        "value": [\n            {\n                "value": 23,\n                "display": "testexample@example.com"\n            }\n        ]\n    }]\n}\n```\n* Removing a member from a team:\n```json\n{\n    "Operations": [{\n        "op": "remove",\n        "path": "members[value eq "23"]"\n    }]\n}\n```\n* Replacing an entire member set of a team:\n```json\n{\n    "Operations": [{\n        "op": "replace",\n        "path": "members",\n        "value": [\n            {\n                "value": 23,\n                "display": "testexample2@sentry.io"\n            },\n            {\n                "value": 24,\n                "display": "testexample3@sentry.io"\n            }\n        ]\n    }]\n}\n```\n',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/ResourceTypes',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/ResourceTypes/:resource_type_name',
    sValidator('param', type({ organization_id_or_slug: 'string', resource_type_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/Schemas/:schema_uri',
    sValidator('param', type({ organization_id_or_slug: 'string', schema_uri: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/ServiceProviderConfig',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/Users',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'excludedAttributes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/scim/v2/Users',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        userName: type('string.email').describe('The SAML field used for email.'),
        'sentryOrgRole?': type("'billing' | 'member' | 'manager' | 'admin'").describe(
          "The organization role of the member. If unspecified, this will be\n                    set to the organization's default role. The options are:\n\n* `billing` - Can manage payment and compliance details.\n* `member` - Can view and act on events, as well as view most other data within the organization.\n* `manager` - Has full management access to all teams and projects. Can also manage\n        the organization's membership.\n* `admin` - Can edit global integrations, manage projects, and add/remove teams.\n        They automatically assume the Team Admin role for teams they join.\n        Note: This role can no longer be assigned in Business and Enterprise plans. Use `TeamRoles` instead.\n        ",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/Users/:member_id',
    sValidator('param', type({ organization_id_or_slug: 'string', member_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/scim/v2/Users/:member_id',
    sValidator('param', type({ organization_id_or_slug: 'string', member_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organization_id_or_slug/scim/v2/Users/:member_id',
    sValidator('param', type({ organization_id_or_slug: 'string', member_id: 'string' })),
    sValidator(
      'json',
      type({
        Operations: type(type(type({ op: 'string', value: 'unknown', 'path?': 'string' })).array())
          .and(type('unknown[] <= 100'))
          .describe(
            'A list of operations to perform. Currently, the only valid operation is setting\na member\'s `active` attribute to false, after which the member will be permanently deleted.\n```json\n{\n    "Operations": [{\n        "op": "replace",\n        "path": "active",\n        "value": False\n    }]\n}\n```\n',
          ),
        'schemas?': type('string[]').describe(
          'SCIM schema URIs identifying the request format. Must be the PatchOp schema.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/sentry-app-components/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'filter?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/sentry-apps/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/sessions/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        field: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'environment?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'statsPeriod?': 'string',
        'project?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                type('string'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).array(),
        ),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'interval?': 'string',
        'groupBy?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'orderBy?': 'string',
        'includeTotals?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'includeSeries?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'query?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/shortids/:issue_id/',
    sValidator('param', type({ organization_id_or_slug: 'string', issue_id: 'string' })),
    sValidator(
      'query',
      type({
        'collapse?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'base' | 'filtered' | 'lifetime' | 'stats' | 'unhandled'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/starred-service-spans/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        service_span: type('string').describe('The name of the service span to star or unstar.'),
        project_id: type('number.integer >= 1').describe(
          'The ID of the project the service span belongs to.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/starred-service-spans/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        service_span: 'string',
        project_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/stats-summary/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        field: "'sum(quantity)' | 'sum(times_seen)'",
        'statsPeriod?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'interval?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'project?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
        'category?': "'error' | 'transaction' | 'attachment' | 'replays' | 'profiles'",
        'outcome?':
          "'accepted' | 'filtered' | 'rate_limited' | 'invalid' | 'abuse' | 'client_discard' | 'cardinality_limited'",
        'reason?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'download?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/stats_v2/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        groupBy: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type("'outcome' | 'category' | 'reason' | 'project'").describe(
              '* `outcome`\n* `category`\n* `reason`\n* `project`',
            ),
          ).array(),
        ),
        field: "'sum(quantity)' | 'sum(times_seen)'",
        'statsPeriod?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'interval?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'project?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
        'category?':
          "'error' | 'transaction' | 'attachment' | 'replay' | 'profile' | 'profile_duration' | 'profile_duration_ui' | 'profile_chunk' | 'profile_chunk_ui' | 'monitor'",
        'outcome?':
          "'accepted' | 'filtered' | 'rate_limited' | 'invalid' | 'abuse' | 'client_discard' | 'cardinality_limited'",
        'reason?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/tags/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'project?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                type('string'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).array(),
        ),
        'environment?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'statsPeriod?': 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'dataset?': "'discover' | 'events' | 'replays' | 'search_issues'",
        'use_cache?': "'0' | '1'",
        'useFlagsBackend?': "'0' | '1'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/teams/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'detailed?': 'string',
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'query?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/teams/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        'slug?': type(
          type('string')
            .and(/^(?![0-9]+$)[a-z0-9_\-]+$/)
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        )
          .or('null')
          .describe(
            'Uniquely identifies a team and is used for the interface. If not\n        provided, it is automatically generated from the name.',
          ),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
          ),
        )
          .or('null')
          .describe(
            '**`[DEPRECATED]`** The name for the team. If not provided, it is\n        automatically generated from the slug',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/trace-items/attributes/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'statsPeriod?': 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'environment?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'project?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                type('string'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).array(),
        ),
        'dataset?': "'logs' | 'preprod' | 'processing_errors' | 'spans' | 'tracemetrics'",
        'itemType?': "'logs' | 'preprod' | 'processing_errors' | 'spans' | 'tracemetrics'",
        'attributeType?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'array' | 'boolean' | 'number' | 'string'").array(),
        ),
        'substringMatch?': 'string',
        'query?': 'string',
        'expand?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'context'[]"),
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/trace-items/metrics/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'project?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                type('string'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).array(),
        ),
        'environment?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'statsPeriod?': 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'query?': 'string',
        'sort?':
          "'-count' | '-lastSeen' | '-name' | '-type' | '-unit' | 'count' | 'lastSeen' | 'name' | 'type' | 'unit'",
        'expand?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'context'[]"),
        'contextOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/trace-items/stats/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        statsType: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'attributeDistributions'").describe('* `attributeDistributions`')).array(),
        ),
        'project?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                type('string'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).array(),
        ),
        'environment?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'statsPeriod?': 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'query?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'substringMatch?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'traceItemsLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 1000'),
        'itemType?': "'spans' | 'occurrences'",
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/trace-logs/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'statsPeriod?': 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'traceId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'replayId?': 'string',
        'query?': 'string',
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'timestamp?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/trace-meta/:trace_id/',
    sValidator('param', type({ organization_id_or_slug: 'string', trace_id: 'string' })),
    sValidator(
      'query',
      type({
        'statsPeriod?': 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'timestamp?': 'string',
        'include_uptime?': "'0' | '1'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/trace/:trace_id/',
    sValidator('param', type({ organization_id_or_slug: 'string', trace_id: 'string' })),
    sValidator(
      'query',
      type({
        'statsPeriod?': 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'referrer?': 'string',
        'timestamp?': 'string',
        'errorId?': 'string',
        'additional_attributes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'include_uptime?': "'0' | '1'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/user-teams/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/workflows/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'sortBy?': 'string',
        'query?': 'string',
        'id?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'detector?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'type?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'alert'[]"),
        'project?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                type('string'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).array(),
        ),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/workflows/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'query?': 'string',
        'id?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'project?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                type('string'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).array(),
        ),
      }),
    ),
    sValidator(
      'json',
      type({ enabled: type('boolean').describe('Whether to enable or disable the alerts') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/workflows/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The name of the alert'),
        'id?': type('string').describe('The ID of the existing alert'),
        'enabled?': type('boolean').describe('Whether the alert is enabled or disabled'),
        'detectorIds?': type('number.integer[]').describe(
          "The IDs of the monitors to connect this alert to. Use 'Fetch an Organization's Monitors' to find the IDs.",
        ),
        'config?': type({ '[string]': 'unknown' }).describe(
          '\n        Typically the frequency at which the alert will fire, in minutes.\n\n        - `0`: 0 minutes\n        - `5`: 5 minutes\n        - `10`: 10 minutes\n        - `30`: 30 minutes\n        - `60`: 1 hour\n        - `180`: 3 hours\n        - `720`: 12 hours\n        - `1440`: 24 hours\n\n        ```json\n            {\n                "frequency": 60\n            }\n        ```\n        ',
        ),
        'environment?': type('string | null').describe(
          'The name of the environment for the alert to evaluate in',
        ),
        'triggers?': type({
          'id?': 'number.integer',
          logicType: "'any-short'",
          'conditions?': type(
            type(
              type(
                type(
                  type(
                    type(
                      type({
                        'id?': 'number.integer',
                        type: "'every_event'",
                        comparison: 'boolean',
                        conditionResult: 'unknown',
                      }),
                    ).or(
                      type({
                        'id?': 'number.integer',
                        type: "'first_seen_event'",
                        comparison: 'boolean',
                        conditionResult: 'unknown',
                      }),
                    ),
                  ).or(
                    type({
                      'id?': 'number.integer',
                      type: "'issue_resolved_trigger'",
                      comparison: 'boolean',
                      conditionResult: 'unknown',
                    }),
                  ),
                ).or(
                  type({
                    'id?': 'number.integer',
                    type: "'reappeared_event'",
                    comparison: 'boolean',
                    conditionResult: 'unknown',
                  }),
                ),
              ).or(
                type({
                  'id?': 'number.integer',
                  type: "'regression_event'",
                  comparison: 'boolean',
                  conditionResult: 'unknown',
                }),
              ),
            ).or(
              type({
                'id?': 'number.integer',
                type: "'seer_activity_trigger'",
                comparison: type(
                  type(
                    "'rca_completed' | 'solution_completed' | 'coding_completed' | 'pr_ready_for_review'",
                  ).array(),
                )
                  .and(type('unknown[] >= 1'))
                  .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                conditionResult: 'unknown',
              }),
            ),
          ).array(),
        }).describe(
          'The conditions on which the alert will trigger. See available options below.\n        ```json\n        {\n            "triggers": {\n                "organizationId": "1",\n                "logicType": "any-short",\n                "conditions": [\n                    {\n                        "type": "first_seen_event",\n                        "comparison": true,\n                        "conditionResult": true\n                    },\n                    {\n                        "type": "issue_resolved_trigger",\n                        "comparison": true,\n                        "conditionResult": true\n                    },\n                    {\n                        "type": "reappeared_event",\n                        "comparison": true,\n                        "conditionResult": true\n                    },\n                    {\n                        "type": "regression_event",\n                        "comparison": true,\n                        "conditionResult": true\n                    },\n                    {\n                        "type": "seer_activity_trigger",\n                        "comparison": [\n                            "rca_completed",\n                            "solution_completed",\n                            "coding_completed",\n                            "pr_ready_for_review"\n                        ],\n                        "conditionResult": true\n                    }\n                ]\n            }\n        }\n        ```\n        ',
        ),
        'actionFilters?': type(
          type({
            'id?': 'number.integer',
            logicType: type("'any' | 'any-short' | 'all' | 'none'").describe(
              '* `any`\n* `any-short`\n* `all`\n* `none`',
            ),
            'conditions?': type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type({
                                                  'id?': 'number.integer',
                                                  type: "'age_comparison'",
                                                  comparison: type({
                                                    comparisonType: "'older' | 'newer'",
                                                    value: 'number.integer >= 0',
                                                    time: "'minute' | 'hour' | 'day' | 'week'",
                                                    '+': 'reject',
                                                  }),
                                                  conditionResult: 'unknown',
                                                }),
                                              ).or(
                                                type({
                                                  'id?': 'number.integer',
                                                  type: "'assigned_to'",
                                                  comparison: type({
                                                    targetType: "'Unassigned' | 'Team' | 'Member'",
                                                    'targetIdentifier?': 'number.integer | string',
                                                    '+': 'reject',
                                                  }),
                                                  conditionResult: 'unknown',
                                                }),
                                              ),
                                            ).or(
                                              type({
                                                'id?': 'number.integer',
                                                type: "'event_attribute'",
                                                comparison: type('unknown').or(
                                                  type({
                                                    attribute: type.enumerated(
                                                      'message',
                                                      'platform',
                                                      'environment',
                                                      'type',
                                                      'error.handled',
                                                      'error.unhandled',
                                                      'error.main_thread',
                                                      'exception.type',
                                                      'exception.value',
                                                      'user.id',
                                                      'user.email',
                                                      'user.username',
                                                      'user.ip_address',
                                                      'http.method',
                                                      'http.url',
                                                      'http.status_code',
                                                      'sdk.name',
                                                      'stacktrace.code',
                                                      'stacktrace.module',
                                                      'stacktrace.filename',
                                                      'stacktrace.abs_path',
                                                      'stacktrace.package',
                                                      'unreal.crash_type',
                                                      'app.in_foreground',
                                                      'os.distribution_name',
                                                      'os.distribution_version',
                                                      'symbolicated_in_app',
                                                      'ota_updates.channel',
                                                      'ota_updates.runtime_version',
                                                      'ota_updates.update_id',
                                                    ),
                                                    match: type('unknown').narrow(
                                                      (data: unknown) =>
                                                        !['is', 'ns'].includes(data as never),
                                                    ),
                                                    value: 'string',
                                                  }),
                                                ),
                                                conditionResult: 'unknown',
                                              }),
                                            ),
                                          ).or(
                                            type({
                                              'id?': 'number.integer',
                                              type: "'event_frequency_count'",
                                              comparison: type({
                                                interval:
                                                  "'1m' | '5m' | '15m' | '1h' | '1d' | '1w' | '30d'",
                                                value: 'number.integer >= 0',
                                                'filters?': type(
                                                  type(
                                                    type('unknown').or(
                                                      type({
                                                        key: type('string').and(
                                                          /^[a-zA-Z0-9_\.:-]+$/,
                                                        ),
                                                        match: type('unknown').narrow(
                                                          (data: unknown) =>
                                                            !['is', 'ns'].includes(data as never),
                                                        ),
                                                        value: 'string',
                                                      }),
                                                    ),
                                                  ).or(
                                                    type('unknown').or(
                                                      type({
                                                        attribute: type.enumerated(
                                                          'message',
                                                          'platform',
                                                          'environment',
                                                          'type',
                                                          'error.handled',
                                                          'error.unhandled',
                                                          'error.main_thread',
                                                          'exception.type',
                                                          'exception.value',
                                                          'user.id',
                                                          'user.email',
                                                          'user.username',
                                                          'user.ip_address',
                                                          'http.method',
                                                          'http.url',
                                                          'http.status_code',
                                                          'sdk.name',
                                                          'stacktrace.code',
                                                          'stacktrace.module',
                                                          'stacktrace.filename',
                                                          'stacktrace.abs_path',
                                                          'stacktrace.package',
                                                          'unreal.crash_type',
                                                          'app.in_foreground',
                                                          'os.distribution_name',
                                                          'os.distribution_version',
                                                          'symbolicated_in_app',
                                                          'ota_updates.channel',
                                                          'ota_updates.runtime_version',
                                                          'ota_updates.update_id',
                                                        ),
                                                        match: type('unknown').narrow(
                                                          (data: unknown) =>
                                                            !['is', 'ns'].includes(data as never),
                                                        ),
                                                        value: 'string',
                                                      }),
                                                    ),
                                                  ),
                                                ).array(),
                                                '+': 'reject',
                                              }),
                                              conditionResult: 'unknown',
                                            }),
                                          ),
                                        ).or(
                                          type({
                                            'id?': 'number.integer',
                                            type: "'event_frequency_percent'",
                                            comparison: type({
                                              interval:
                                                "'1m' | '5m' | '15m' | '1h' | '1d' | '1w' | '30d'",
                                              value: 'number.integer >= 0',
                                              comparisonInterval:
                                                "'5m' | '15m' | '1h' | '1d' | '1w' | '30d'",
                                              'filters?': type(
                                                type(
                                                  type('unknown').or(
                                                    type({
                                                      key: type('string').and(
                                                        /^[a-zA-Z0-9_\.:-]+$/,
                                                      ),
                                                      match: type('unknown').narrow(
                                                        (data: unknown) =>
                                                          !['is', 'ns'].includes(data as never),
                                                      ),
                                                      value: 'string',
                                                    }),
                                                  ),
                                                ).or(
                                                  type('unknown').or(
                                                    type({
                                                      attribute: type.enumerated(
                                                        'message',
                                                        'platform',
                                                        'environment',
                                                        'type',
                                                        'error.handled',
                                                        'error.unhandled',
                                                        'error.main_thread',
                                                        'exception.type',
                                                        'exception.value',
                                                        'user.id',
                                                        'user.email',
                                                        'user.username',
                                                        'user.ip_address',
                                                        'http.method',
                                                        'http.url',
                                                        'http.status_code',
                                                        'sdk.name',
                                                        'stacktrace.code',
                                                        'stacktrace.module',
                                                        'stacktrace.filename',
                                                        'stacktrace.abs_path',
                                                        'stacktrace.package',
                                                        'unreal.crash_type',
                                                        'app.in_foreground',
                                                        'os.distribution_name',
                                                        'os.distribution_version',
                                                        'symbolicated_in_app',
                                                        'ota_updates.channel',
                                                        'ota_updates.runtime_version',
                                                        'ota_updates.update_id',
                                                      ),
                                                      match: type('unknown').narrow(
                                                        (data: unknown) =>
                                                          !['is', 'ns'].includes(data as never),
                                                      ),
                                                      value: 'string',
                                                    }),
                                                  ),
                                                ),
                                              ).array(),
                                              '+': 'reject',
                                            }),
                                            conditionResult: 'unknown',
                                          }),
                                        ),
                                      ).or(
                                        type({
                                          'id?': 'number.integer',
                                          type: "'event_unique_user_frequency_count'",
                                          comparison: type({
                                            interval:
                                              "'1m' | '5m' | '15m' | '1h' | '1d' | '1w' | '30d'",
                                            value: 'number.integer >= 0',
                                            'filters?': type(
                                              type(
                                                type('unknown').or(
                                                  type({
                                                    key: type('string').and(/^[a-zA-Z0-9_\.:-]+$/),
                                                    match: type('unknown').narrow(
                                                      (data: unknown) =>
                                                        !['is', 'ns'].includes(data as never),
                                                    ),
                                                    value: 'string',
                                                  }),
                                                ),
                                              ).or(
                                                type('unknown').or(
                                                  type({
                                                    attribute: type.enumerated(
                                                      'message',
                                                      'platform',
                                                      'environment',
                                                      'type',
                                                      'error.handled',
                                                      'error.unhandled',
                                                      'error.main_thread',
                                                      'exception.type',
                                                      'exception.value',
                                                      'user.id',
                                                      'user.email',
                                                      'user.username',
                                                      'user.ip_address',
                                                      'http.method',
                                                      'http.url',
                                                      'http.status_code',
                                                      'sdk.name',
                                                      'stacktrace.code',
                                                      'stacktrace.module',
                                                      'stacktrace.filename',
                                                      'stacktrace.abs_path',
                                                      'stacktrace.package',
                                                      'unreal.crash_type',
                                                      'app.in_foreground',
                                                      'os.distribution_name',
                                                      'os.distribution_version',
                                                      'symbolicated_in_app',
                                                      'ota_updates.channel',
                                                      'ota_updates.runtime_version',
                                                      'ota_updates.update_id',
                                                    ),
                                                    match: type('unknown').narrow(
                                                      (data: unknown) =>
                                                        !['is', 'ns'].includes(data as never),
                                                    ),
                                                    value: 'string',
                                                  }),
                                                ),
                                              ),
                                            ).array(),
                                            '+': 'reject',
                                          }),
                                          conditionResult: 'unknown',
                                        }),
                                      ),
                                    ).or(
                                      type({
                                        'id?': 'number.integer',
                                        type: "'event_unique_user_frequency_percent'",
                                        comparison: type({
                                          interval:
                                            "'1m' | '5m' | '15m' | '1h' | '1d' | '1w' | '30d'",
                                          value: 'number.integer >= 0',
                                          comparisonInterval:
                                            "'5m' | '15m' | '1h' | '1d' | '1w' | '30d'",
                                          'filters?': type(
                                            type(
                                              type('unknown').or(
                                                type({
                                                  key: type('string').and(/^[a-zA-Z0-9_\.:-]+$/),
                                                  match: type('unknown').narrow(
                                                    (data: unknown) =>
                                                      !['is', 'ns'].includes(data as never),
                                                  ),
                                                  value: 'string',
                                                }),
                                              ),
                                            ).or(
                                              type('unknown').or(
                                                type({
                                                  attribute: type.enumerated(
                                                    'message',
                                                    'platform',
                                                    'environment',
                                                    'type',
                                                    'error.handled',
                                                    'error.unhandled',
                                                    'error.main_thread',
                                                    'exception.type',
                                                    'exception.value',
                                                    'user.id',
                                                    'user.email',
                                                    'user.username',
                                                    'user.ip_address',
                                                    'http.method',
                                                    'http.url',
                                                    'http.status_code',
                                                    'sdk.name',
                                                    'stacktrace.code',
                                                    'stacktrace.module',
                                                    'stacktrace.filename',
                                                    'stacktrace.abs_path',
                                                    'stacktrace.package',
                                                    'unreal.crash_type',
                                                    'app.in_foreground',
                                                    'os.distribution_name',
                                                    'os.distribution_version',
                                                    'symbolicated_in_app',
                                                    'ota_updates.channel',
                                                    'ota_updates.runtime_version',
                                                    'ota_updates.update_id',
                                                  ),
                                                  match: type('unknown').narrow(
                                                    (data: unknown) =>
                                                      !['is', 'ns'].includes(data as never),
                                                  ),
                                                  value: 'string',
                                                }),
                                              ),
                                            ),
                                          ).array(),
                                          '+': 'reject',
                                        }),
                                        conditionResult: 'unknown',
                                      }),
                                    ),
                                  ).or(
                                    type({
                                      'id?': 'number.integer',
                                      type: "'issue_category'",
                                      comparison: type({
                                        value: type.enumerated(
                                          1,
                                          2,
                                          3,
                                          4,
                                          5,
                                          6,
                                          7,
                                          8,
                                          9,
                                          10,
                                          11,
                                          12,
                                          13,
                                          14,
                                          15,
                                          16,
                                          17,
                                          19,
                                        ),
                                        'include?': 'boolean',
                                        '+': 'reject',
                                      }),
                                      conditionResult: 'unknown',
                                    }),
                                  ),
                                ).or(
                                  type({
                                    'id?': 'number.integer',
                                    type: "'issue_occurrences'",
                                    comparison: type({
                                      value: 'number.integer >= 0',
                                      '+': 'reject',
                                    }),
                                    conditionResult: 'unknown',
                                  }),
                                ),
                              ).or(
                                type({
                                  'id?': 'number.integer',
                                  type: "'issue_priority_deescalating'",
                                  comparison: '25 | 50 | 75',
                                  conditionResult: 'unknown',
                                }),
                              ),
                            ).or(
                              type({
                                'id?': 'number.integer',
                                type: "'issue_priority_greater_or_equal'",
                                comparison: '25 | 50 | 75',
                                conditionResult: 'unknown',
                              }),
                            ),
                          ).or(
                            type({
                              'id?': 'number.integer',
                              type: "'issue_type'",
                              comparison: type({
                                value: type.enumerated(
                                  'performance_slow_db_query',
                                  'performance_render_blocking_asset_span',
                                  'performance_n_plus_one_db_queries',
                                  'performance_n_plus_one_db_queries_experimental',
                                  'performance_consecutive_db_queries',
                                  'performance_file_io_main_thread',
                                  'performance_consecutive_http',
                                  'performance_n_plus_one_api_calls',
                                  'performance_n_plus_one_api_calls_experimental',
                                  'performance_m_n_plus_one_db_queries',
                                  'performance_m_n_plus_one_db_queries_experimental',
                                  'performance_uncompressed_assets',
                                  'performance_db_main_thread',
                                  'performance_large_http_payload',
                                  'performance_http_overhead',
                                  'performance_p95_endpoint_regression',
                                  'performance_streamed_spans_exp',
                                  'db_query_injection_vulnerability',
                                  'query_injection_vulnerability',
                                  'profile_file_io_main_thread',
                                  'profile_image_decode_main_thread',
                                  'profile_json_decode_main_thread',
                                  'profile_regex_main_thread',
                                  'profile_frame_drop',
                                  'profile_function_regression',
                                  'llm_detected_experimental',
                                  'llm_detected_experimental_v2',
                                  'ai_detected_http',
                                  'ai_detected_db',
                                  'ai_detected_runtime_performance',
                                  'ai_detected_security',
                                  'ai_detected_code_health',
                                  'ai_detected_general',
                                  'replay_click_rage',
                                  'replay_hydration_error',
                                  'feedback',
                                  'web_vitals',
                                  'issue_stream',
                                  'metric_issue',
                                  'error',
                                  'uptime_domain_failure',
                                  'send-test-notification',
                                  'monitor_check_in_failure',
                                  'sourcemap_configuration',
                                  'low_value_span_configuration',
                                  'preprod_size_analysis',
                                ),
                                'include?': 'boolean',
                                '+': 'reject',
                              }),
                              conditionResult: 'unknown',
                            }),
                          ),
                        ).or(
                          type({
                            'id?': 'number.integer',
                            type: "'latest_adopted_release'",
                            comparison: type({
                              releaseAgeType: "'oldest' | 'newest'",
                              ageComparison: "'older' | 'newer'",
                              environment: 'string',
                              '+': 'reject',
                            }),
                            conditionResult: 'unknown',
                          }),
                        ),
                      ).or(
                        type({
                          'id?': 'number.integer',
                          type: "'latest_release'",
                          comparison: 'boolean',
                          conditionResult: 'unknown',
                        }),
                      ),
                    ).or(
                      type({
                        'id?': 'number.integer',
                        type: "'level'",
                        comparison: type({
                          level: '0 | 10 | 20 | 30 | 40 | 50',
                          match: "'eq' | 'gte' | 'lte'",
                          '+': 'reject',
                        }),
                        conditionResult: 'unknown',
                      }),
                    ),
                  ).or(
                    type({
                      'id?': 'number.integer',
                      type: "'percent_sessions_count'",
                      comparison: type({
                        interval: "'1m' | '5m' | '10m' | '30m' | '1h'",
                        value: 'number >= 0 & number <= 100',
                        'filters?': type(
                          type(
                            type('unknown').or(
                              type({
                                key: type('string').and(/^[a-zA-Z0-9_\.:-]+$/),
                                match: type('unknown').narrow(
                                  (data: unknown) => !['is', 'ns'].includes(data as never),
                                ),
                                value: 'string',
                              }),
                            ),
                          ).or(
                            type('unknown').or(
                              type({
                                attribute: type.enumerated(
                                  'message',
                                  'platform',
                                  'environment',
                                  'type',
                                  'error.handled',
                                  'error.unhandled',
                                  'error.main_thread',
                                  'exception.type',
                                  'exception.value',
                                  'user.id',
                                  'user.email',
                                  'user.username',
                                  'user.ip_address',
                                  'http.method',
                                  'http.url',
                                  'http.status_code',
                                  'sdk.name',
                                  'stacktrace.code',
                                  'stacktrace.module',
                                  'stacktrace.filename',
                                  'stacktrace.abs_path',
                                  'stacktrace.package',
                                  'unreal.crash_type',
                                  'app.in_foreground',
                                  'os.distribution_name',
                                  'os.distribution_version',
                                  'symbolicated_in_app',
                                  'ota_updates.channel',
                                  'ota_updates.runtime_version',
                                  'ota_updates.update_id',
                                ),
                                match: type('unknown').narrow(
                                  (data: unknown) => !['is', 'ns'].includes(data as never),
                                ),
                                value: 'string',
                              }),
                            ),
                          ),
                        ).array(),
                        '+': 'reject',
                      }),
                      conditionResult: 'unknown',
                    }),
                  ),
                ).or(
                  type({
                    'id?': 'number.integer',
                    type: "'percent_sessions_percent'",
                    comparison: type({
                      interval: "'1m' | '5m' | '10m' | '30m' | '1h'",
                      value: 'number >= 0',
                      comparisonInterval: "'5m' | '15m' | '1h' | '1d' | '1w' | '30d'",
                      'filters?': type(
                        type(
                          type('unknown').or(
                            type({
                              key: type('string').and(/^[a-zA-Z0-9_\.:-]+$/),
                              match: type('unknown').narrow(
                                (data: unknown) => !['is', 'ns'].includes(data as never),
                              ),
                              value: 'string',
                            }),
                          ),
                        ).or(
                          type('unknown').or(
                            type({
                              attribute: type.enumerated(
                                'message',
                                'platform',
                                'environment',
                                'type',
                                'error.handled',
                                'error.unhandled',
                                'error.main_thread',
                                'exception.type',
                                'exception.value',
                                'user.id',
                                'user.email',
                                'user.username',
                                'user.ip_address',
                                'http.method',
                                'http.url',
                                'http.status_code',
                                'sdk.name',
                                'stacktrace.code',
                                'stacktrace.module',
                                'stacktrace.filename',
                                'stacktrace.abs_path',
                                'stacktrace.package',
                                'unreal.crash_type',
                                'app.in_foreground',
                                'os.distribution_name',
                                'os.distribution_version',
                                'symbolicated_in_app',
                                'ota_updates.channel',
                                'ota_updates.runtime_version',
                                'ota_updates.update_id',
                              ),
                              match: type('unknown').narrow(
                                (data: unknown) => !['is', 'ns'].includes(data as never),
                              ),
                              value: 'string',
                            }),
                          ),
                        ),
                      ).array(),
                      '+': 'reject',
                    }),
                    conditionResult: 'unknown',
                  }),
                ),
              ).or(
                type({
                  'id?': 'number.integer',
                  type: "'tagged_event'",
                  comparison: type('unknown').or(
                    type({
                      key: type('string').and(/^[a-zA-Z0-9_\.:-]+$/),
                      match: type('unknown').narrow(
                        (data: unknown) => !['is', 'ns'].includes(data as never),
                      ),
                      value: 'string',
                    }),
                  ),
                  conditionResult: 'unknown',
                }),
              ),
            ).array(),
            actions: type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type({
                                            'id?': 'string',
                                            type: "'discord'",
                                            data: type({
                                              'tags?': type('string').describe(
                                                'Tags to add to the message',
                                              ),
                                              '+': 'reject',
                                            }).describe('Schema for Discord action data blob'),
                                            config: type({
                                              targetIdentifier: 'string',
                                              'targetDisplay?': 'string | null',
                                              targetType: "'specific'",
                                              '+': 'reject',
                                            }).describe(
                                              'The configuration schema for a Discord Action',
                                            ),
                                            'status?': 'string',
                                            integrationId: 'string',
                                          }),
                                        ).or(
                                          type({
                                            'id?': 'string',
                                            type: "'email'",
                                            data: type({
                                              'fallthroughType?': type(
                                                "'AllMembers' | 'ActiveMembers' | 'NoOne'",
                                              ).describe(
                                                'The fallthrough type for issue owners email notifications',
                                              ),
                                              '+': 'reject',
                                            }),
                                            config: type({
                                              'targetIdentifier?': type('string | null').describe(
                                                "The stringified Sentry User.id or Team.id. Resolve users with the organization members endpoint and teams with the organization teams endpoint. Member IDs, email addresses, team slugs, and 'me' are not accepted. Omit this field when targetType is issue_owners.",
                                              ),
                                              'targetDisplay?': 'unknown | null',
                                              targetType: "'user' | 'team' | 'issue_owners'",
                                              '+': 'reject',
                                            }).describe(
                                              'The configuration schema for an email Action',
                                            ),
                                            'status?': 'string',
                                          }),
                                        ),
                                      ).or(
                                        type({
                                          'id?': 'string',
                                          type: "'github'",
                                          data: type({
                                            'dynamicFormFields?': type(type({}))
                                              .array()
                                              .describe(
                                                'Dynamic form fields from customer configuration',
                                              ),
                                            additionalFields: type({
                                              repo: 'string',
                                              'labels?': 'string[] | null',
                                              'assignee?': 'string | null',
                                              '+': 'delete',
                                            }).describe(
                                              "Additional fields that aren't part of standard fields",
                                            ),
                                            '+': 'reject',
                                          }).describe(
                                            'Schema for GitHub ticket creation action data blob',
                                          ),
                                          config: type({
                                            'targetIdentifier?': 'unknown | null',
                                            'targetDisplay?': 'unknown | null',
                                            'targetType?': "'specific'",
                                          }).describe(
                                            'The configuration schema for a Ticketing Action',
                                          ),
                                          'status?': 'string',
                                          integrationId: 'string',
                                        }),
                                      ),
                                    ).or(
                                      type({
                                        'id?': 'string',
                                        type: "'github_enterprise'",
                                        data: type({
                                          'dynamicFormFields?': type(type({}))
                                            .array()
                                            .describe(
                                              'Dynamic form fields from customer configuration',
                                            ),
                                          additionalFields: type({
                                            repo: 'string',
                                            'labels?': 'string[] | null',
                                            'assignee?': 'string | null',
                                            '+': 'delete',
                                          }).describe(
                                            "Additional fields that aren't part of standard fields",
                                          ),
                                          '+': 'reject',
                                        }).describe(
                                          'Schema for GitHub ticket creation action data blob',
                                        ),
                                        config: type({
                                          'targetIdentifier?': 'unknown | null',
                                          'targetDisplay?': 'unknown | null',
                                          'targetType?': "'specific'",
                                        }).describe(
                                          'The configuration schema for a Ticketing Action',
                                        ),
                                        'status?': 'string',
                                        integrationId: 'string',
                                      }),
                                    ),
                                  ).or(
                                    type({
                                      'id?': 'string',
                                      type: "'jira'",
                                      data: type({
                                        'dynamicFormFields?': type(type({}))
                                          .array()
                                          .describe(
                                            'Dynamic form fields from customer configuration',
                                          ),
                                        'additionalFields?': type('unknown').describe(
                                          "Additional fields that aren't part of standard fields",
                                        ),
                                        '+': 'reject',
                                      }).describe('Schema for ticket creation action data blob'),
                                      config: type({
                                        'targetIdentifier?': 'unknown | null',
                                        'targetDisplay?': 'unknown | null',
                                        'targetType?': "'specific'",
                                      }).describe(
                                        'The configuration schema for a Ticketing Action',
                                      ),
                                      'status?': 'string',
                                      integrationId: 'string',
                                    }),
                                  ),
                                ).or(
                                  type({
                                    'id?': 'string',
                                    type: "'jira_server'",
                                    data: type({
                                      'dynamicFormFields?': type(type({}))
                                        .array()
                                        .describe(
                                          'Dynamic form fields from customer configuration',
                                        ),
                                      'additionalFields?': type('unknown').describe(
                                        "Additional fields that aren't part of standard fields",
                                      ),
                                      '+': 'reject',
                                    }).describe('Schema for ticket creation action data blob'),
                                    config: type({
                                      'targetIdentifier?': 'unknown | null',
                                      'targetDisplay?': 'unknown | null',
                                      'targetType?': "'specific'",
                                    }).describe('The configuration schema for a Ticketing Action'),
                                    'status?': 'string',
                                    integrationId: 'string',
                                  }),
                                ),
                              ).or(
                                type({
                                  'id?': 'string',
                                  type: "'msteams'",
                                  data: type({ '+': 'reject' }).describe(
                                    'Schema for MSTeams action data blob',
                                  ),
                                  config: type({
                                    'targetIdentifier?': 'string',
                                    targetDisplay: 'string',
                                    targetType: "'specific'",
                                    '+': 'reject',
                                  }).describe('The configuration schema for a Messaging Action'),
                                  'status?': 'string',
                                  integrationId: 'string',
                                }),
                              ),
                            ).or(
                              type({
                                'id?': 'string',
                                type: "'opsgenie'",
                                data: type({
                                  'priority?': type("'P1' | 'P2' | 'P3' | 'P4' | 'P5'").describe(
                                    'The priority of the opsgenie action',
                                  ),
                                  '+': 'reject',
                                }),
                                config: type({
                                  targetIdentifier: 'string',
                                  'targetDisplay?': 'string | null',
                                  targetType: "'specific'",
                                  '+': 'reject',
                                }).describe('The configuration schema for a on-call Action'),
                                'status?': 'string',
                                integrationId: 'string',
                              }),
                            ),
                          ).or(
                            type({
                              'id?': 'string',
                              type: "'pagerduty'",
                              data: type({
                                'priority?': type(
                                  "'default' | 'critical' | 'warning' | 'error' | 'info'",
                                ).describe('The priority of the pagerduty action'),
                                '+': 'reject',
                              }),
                              config: type({
                                targetIdentifier: 'string',
                                'targetDisplay?': 'string | null',
                                targetType: "'specific'",
                                '+': 'reject',
                              }).describe('The configuration schema for a on-call Action'),
                              'status?': 'string',
                              integrationId: 'string',
                            }),
                          ),
                        ).or(
                          type({
                            'id?': 'string',
                            type: "'seer_workflow'",
                            data: type({ '+': 'reject' }),
                            config: type({ '+': 'reject' }),
                            'status?': 'string',
                          }),
                        ),
                      ).or(
                        type({
                          'id?': 'string',
                          type: "'sentry_app'",
                          data: type({ 'settings?': 'unknown[]', '+': 'reject' }).describe(
                            'The data schema for a Sentry App Action',
                          ),
                          config: type({
                            targetIdentifier: type('string').and(/^[0-9]+$/),
                            'targetDisplay?': 'string | null',
                            targetType: "'sentry_app'",
                            '+': 'reject',
                          }).describe('The configuration schema for a Sentry App Action'),
                          'status?': 'string',
                        }),
                      ),
                    ).or(
                      type({
                        'id?': 'string',
                        type: "'slack'",
                        data: type({
                          'tags?': type('string').describe('Tags to add to the message'),
                          'notes?': type('string').describe('Notes to add to the message'),
                          '+': 'reject',
                        }).describe('Schema for Slack action data blob'),
                        config: type({
                          'targetIdentifier?': 'string',
                          'targetDisplay?': 'string',
                          targetType: "'specific'",
                          '+': 'reject',
                        }).describe('The configuration schema for a Messaging Action'),
                        'status?': 'string',
                        integrationId: 'string',
                      }),
                    ),
                  ).or(
                    type({
                      'id?': 'string',
                      type: "'slack_staging'",
                      data: type({
                        'tags?': type('string').describe('Tags to add to the message'),
                        'notes?': type('string').describe('Notes to add to the message'),
                        '+': 'reject',
                      }).describe('Schema for Slack action data blob'),
                      config: type({
                        'targetIdentifier?': 'string',
                        'targetDisplay?': 'string',
                        targetType: "'specific'",
                        '+': 'reject',
                      }).describe('The configuration schema for a Messaging Action'),
                      'status?': 'string',
                      integrationId: 'string',
                    }),
                  ),
                ).or(
                  type({
                    'id?': 'string',
                    type: "'vsts'",
                    data: type({
                      'dynamicFormFields?': type(type({}))
                        .array()
                        .describe('Dynamic form fields from customer configuration'),
                      'additionalFields?': type('unknown').describe(
                        "Additional fields that aren't part of standard fields",
                      ),
                      '+': 'reject',
                    }).describe('Schema for ticket creation action data blob'),
                    config: type({
                      'targetIdentifier?': 'unknown | null',
                      'targetDisplay?': 'unknown | null',
                      'targetType?': "'specific'",
                    }).describe('The configuration schema for a Ticketing Action'),
                    'status?': 'string',
                    integrationId: 'string',
                  }),
                ),
              ).or(
                type({
                  'id?': 'string',
                  type: "'webhook'",
                  data: type({}),
                  config: type({
                    'targetIdentifier?': 'string',
                    'targetDisplay?': 'unknown | null',
                    'targetType?': 'null | null',
                  }).describe('The configuration schema for Webhook Actions'),
                  'status?': 'string',
                }),
              ),
            ).array(),
          }).describe(
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
          ),
        )
          .array()
          .describe(
            'The filters to run before the action will fire and the action(s) to fire.\n\n        `logicType` can be one of `any-short`, `all`, or `none`.\n\n        Below is a basic example. See below for all other options.\n\n        ```json\n            "actionFilters": [\n                {\n                    "logicType": "any",\n                    "conditions": [\n                        {\n                            "type": "level",\n                            "comparison": {\n                                "level": 50,\n                                "match": "eq"\n                            },\n                            "conditionResult": true\n                        }\n                    ],\n                    "actions": [\n                        {\n                            "id": "123",\n                            "type": "email",\n                            "integrationId": null,\n                            "data": {},\n                            "config": {\n                                "targetType": "user",\n                                "targetDisplay": null,\n                                "targetIdentifier": "56789"\n                            },\n                            "status": "active"\n                        }\n                    ]\n                }\n            ]\n        ```\n\n        ## Conditions\n\n        **Issue Age**\n        - `time`: One of `minute`, `hour`, `day`, or `week`.\n        - `value`: A positive integer.\n        - `comparisonType`: One of `older` or `newer`.\n        ```json\n            {\n                "type": "age_comparison",\n                "comparison": {\n                    "time": "minute",\n                    "value": 10,\n                    "comparisonType": "older"\n                },\n                "conditionResult": true\n            }\n\n        ```\n\n        **Issue Assignment**\n        - `targetType`: Who the issue is assigned to\n            - `Unassigned`: Unassigned\n            - `Member`: Assigned to a user\n            - `Team`: Assigned to a team\n        - `targetIdentifier`: The ID of the user or team from the `targetType`. Enter "" if `targetType` is `Unassigned`.\n        ```json\n            {\n                "type": "assigned_to",\n                "comparison": {\n                    "targetType": "Member",\n                    "targetIdentifier": 123456\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Issue Category**\n        - `value`: The issue category to filter to.\n            - `1`: Error issues\n            - `6`: Feedback issues\n            - `10`: Outage issues\n            - `11`: Metric issues\n            - `12`: DB Query issues\n            - `13`: HTTP Client issues\n            - `14`: Front end issues\n            - `15`: Mobile issues\n            - `17`: Preprod issues\n            - `19`: Configuration issues\n        ```json\n            {\n                "type": "issue_category",\n                "comparison": {\n                    "value": 1\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Issue Frequency**\n        - `value`: A positive integer representing how many times the issue has to happen before the alert will fire.\n        ```json\n            {\n                "type": "issue_occurrences",\n                "comparison": {\n                    "value": 10\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **De-escalation**\n        - `comparison`: The priority threshold the issue must de-escalate below.\n            - `75`: High priority\n            - `50`: Medium priority\n            - `25`: Low priority\n        ```json\n            {\n                "type": "issue_priority_deescalating",\n                "comparison": 75,\n                "conditionResult": true\n            }\n        ```\n\n        **Issue Priority**\n        - `comparison`: The priority the issue must be for the alert to fire.\n            - `75`: High priority\n            - `50`: Medium priority\n            - `25`: Low priority\n        ```json\n            {\n                "type": "issue_priority_greater_or_equal",\n                "comparison": 75,\n                "conditionResult": true\n            }\n        ```\n\n        **Number of Users Affected**\n        - `value`: A positive integer representing the number of users that must be affected before the alert will fire.\n        - `filters`: A list of additional sub-filters to evaluate before the alert will fire.\n        - `interval`: The time period in which to evaluate the value. e.g. Number of users affected by an issue is more than `value` in `interval`.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        ```json\n            {\n                "type": "event_unique_user_frequency_count",\n                "comparison": {\n                    "value": 100,\n                    "filters": [{"key": "foo", "match": "eq", "value": "bar"}],\n                    "interval": "1h"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Number of Events**\n        - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire\n        - `interval`: The time period in which to evaluate the value. e.g. Number of events in an issue is more than `value` in `interval`.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        ```json\n            {\n                "type": "event_frequency_count",\n                "comparison": {\n                    "value": 100,\n                    "interval": "1h"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Percent of Events**\n        - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire\n        - `interval`: The time period in which to evaluate the value.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        - `comparisonInterval`: The time period to compare against.\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        ```json\n            {\n                "type": "event_frequency_percent",\n                "comparison": {\n                    "value": 100,\n                    "interval": "1h",\n                    "comparisonInterval": "1w"\n                },\n                "conditionResult": true\n            }\n\n        ```\n\n        **Percentage of Sessions Affected Count**\n        - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire\n        - `interval`: The time period in which to evaluate the value. e.g. Percentage of sessions affected by an issue is more than `value` in `interval`.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `10m`: 10 minutes\n            - `30m`: 30 minutes\n            - `1h`: 1 hour\n        ```json\n            {\n                "type": "percent_sessions_count",\n                "comparison": {\n                    "value": 10,\n                    "interval": "1h"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Percentage of Sessions Affected Percent**\n        - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire\n        - `interval`: The time period in which to evaluate the value.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `10m`: 10 minutes\n            - `30m`: 30 minutes\n            - `1h`: 1 hour\n        - `comparisonInterval`: The time period to compare against.\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        ```json\n            {\n                "type": "percent_sessions_percent",\n                "comparison": {\n                    "value": 10,\n                    "interval": "1h",\n                    "comparisonInterval": "1w"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Event Attribute**\n        The event\'s `attribute` value `match` `value`\n\n        - `attribute`: The event attribute to match on. Valid values are: `message`, `platform`, `environment`, `type`, `error.handled`, `error.unhandled`, `error.main_thread`, `exception.type`, `exception.value`, `user.id`, `user.email`, `user.username`, `user.ip_address`, `http.method`, `http.url`, `http.status_code`, `sdk.name`, `stacktrace.code`, `stacktrace.module`, `stacktrace.filename`, `stacktrace.abs_path`, `stacktrace.package`, `unreal.crash_type`, `app.in_foreground`.\n        - `match`: The comparison operator\n            - `co`: Contains\n            - `nc`: Does not contain\n            - `eq`: Equals\n            - `ne`: Does not equal\n            - `sw`: Starts with\n            - `ew`: Ends with\n            - `is`: Is set\n            - `ns`: Is not set\n        - `value`: A string. Must be omitted when match is `is` or `ns`; required otherwise.\n\n        ```json\n            {\n                "type": "event_attribute",\n                "comparison": {\n                    "match": "co",\n                    "value": "bar",\n                    "attribute": "message"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Tagged Event**\n        The event\'s tags `key` match `value`\n        - `key`: The tag value\n        - `match`: The comparison operator\n            - `co`: Contains\n            - `nc`: Does not contain\n            - `eq`: Equals\n            - `ne`: Does not equal\n            - `sw`: Starts with\n            - `ew`: Ends with\n            - `is`: Is set\n            - `ns`: Is not set\n        - `value`: A string. Must be omitted when match is `is` or `ns`; required otherwise.\n\n        ```json\n            {\n                "type": "tagged_event",\n                "comparison": {\n                    "key": "level",\n                    "match": "eq",\n                    "value": "error"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Latest Release**\n        The event is from the latest release\n\n        ```json\n            {\n                "type": "latest_release",\n                "comparison": true,\n                "conditionResult": true\n            }\n        ```\n\n        **Release Age**\n        ```json\n            {\n                "type": "latest_adopted_release",\n                "comparison": {\n                    "environment": "production",\n                    "ageComparison": "older",\n                    "releaseAgeType": "oldest"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Event Level**\n        The event\'s level is `match` `level`\n        - `match`: The comparison operator\n            - `eq`: Equal\n            - `gte`: Greater than or equal\n            - `lte`: Less than or equal\n        - `level`: The event level\n            - `50`: Fatal\n            - `40`: Error\n            - `30`: Warning\n            - `20`: Info\n            - `10`: Debug\n            - `0`: Sample\n\n        ```json\n            {\n                "type": "level",\n                "comparison": {\n                    "level": 50,\n                    "match": "eq"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        ## Actions\n        A list of actions that take place when all required conditions and filters for the alert are met. See below for a list of possible actions.\n\n\n        **Notify on Preferred Channel**\n        - `data`: A dictionary with the fallthrough type option when choosing to notify Suggested Assignees. Leave empty if notifying a user or team.\n            - `fallthroughType`\n                - `ActiveMembers`\n                - `AllMembers`\n                - `NoOne`\n        - `config`: A dictionary with the configuration options for notification.\n            - `targetType`: The type of recipient to notify\n                - `user`: User\n                - `team`: Team\n                - `issue_owners`: Suggested Assignees\n            - `targetDisplay`: null\n            - `targetIdentifier`: The id of the user or team to notify. Leave null for Suggested Assignees.\n\n        ```json\n            {\n                "type":"email",\n                "integrationId":null,\n                "data":{},\n                "config":{\n                    "targetType":"user",\n                    "targetDisplay":null,\n                    "targetIdentifier":"232692"\n                },\n                "status":"active"\n            },\n            {\n                "type":"email",\n                "integrationId":null,\n                "data":{\n                    "fallthroughType":"ActiveMembers"\n                },\n                "config":{\n                    "targetType":"issue_owners",\n                    "targetDisplay":null,\n                    "targetIdentifier":""}\n                ,\n                "status":"active"\n            }\n        ```\n        **Notify on Slack**\n        - `targetDisplay`: The name of the channel to notify in.\n        `integrationId`: The stringified ID of the integration.\n\n        ```json\n            {\n                "type":"slack",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"",\n                    "targetDisplay":"notify-errors"\n                },\n                "integrationId":"1",\n                "data":{},\n                "status":"active"\n            }\n        ```\n\n        **Notify on PagerDuty**\n        - `targetDisplay`: The name of the service to create the ticket in.\n        - `integrationId`: The stringified ID of the integration.\n        - `data["priority"]`: The severity level for the notification.\n\n        ```json\n            {\n                "type":"pagerduty",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"123456",\n                    "targetDisplay":"Error Service"\n                    },\n                "integrationId":"2345",\n                "data":{\n                    "priority":"default"\n                },\n                "status":"active"\n            }\n        ```\n\n        **Notify on Discord**\n        - `targetDisplay`: The name of the service to create the ticket in.\n        - `integrationId`: The stringified ID of the integration.\n        - `data["tags"]`: Comma separated list of tags to add to the notification.\n\n        ```json\n            {\n                "type":"discord",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"12345",\n                    "targetDisplay":""\n                    },\n                "integrationId":"1234",\n                "data":{\n                    "tags":"transaction,environment"\n                },\n                "status":"active"\n            }\n        ```\n\n        **Notify on MSTeams**\n        - `targetIdentifier` - The integration ID associated with the Microsoft Teams team.\n        - `targetDisplay` - The name of the channel to send the notification to.\n        - `integrationId`: The stringified ID of the integration.\n        ```json\n            {\n                "type":"msteams",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"19:a4b3kghaghgkjah357y6847@thread.skype",\n                    "targetDisplay":"notify-errors"\n                },\n                "integrationId":"1",\n                "data":{},\n                "status":"active"\n            }\n        ```\n\n        **Notify on OpsGenie**\n        - `targetDisplay`: The name of the Opsgenie team.\n        - `targetIdentifier`: The ID of the Opsgenie team to send the notification to.\n        - `integrationId`: The stringified ID of the integration.\n        - `data["priority"]`: The priority level for the notification.\n\n        ```json\n            {\n                "type":"opsgenie",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"123456-Error-Service",\n                    "targetDisplay":"Error Service"\n                    },\n                "integrationId":"2345",\n                "data":{\n                    "priority":"P3"\n                },\n                "status":"active"\n            }\n        ```\n\n        **Notify on Azure DevOps**\n        - `integrationId`: The stringified ID of the integration.\n        - `data` - A list of any fields you want to include in the ticket as objects.\n\n        ```json\n            {\n                "type":"vsts",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":",\n                    "targetDisplay":""\n                    },\n                "integrationId":"2345",\n                "data":{...},\n                "status":"active"\n            }\n        ```\n\n        **Create a Jira ticket**\n        - `integrationId`: The stringified ID of the integration.\n        - `data` - A list of any fields you want to include in the ticket as objects.\n\n        ```json\n            {\n                "type":"jira",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":",\n                    "targetDisplay":""\n                    },\n                "integrationId":"2345",\n                "data":{...},\n                "status":"active"\n            }\n        ```\n\n        **Create a Jira Server ticket**\n        - `integrationId`: The stringified ID of the integration.\n        - `data` - A list of any fields you want to include in the ticket as objects.\n\n        ```json\n            {\n                "type":"jira_server",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":",\n                    "targetDisplay":""\n                    },\n                "integrationId":"2345",\n                "data":{...},\n                "status":"active"\n            }\n        ```\n\n        **Create a GitHub issue**\n        - `integrationId`: The stringified ID of the integration.\n        - `data` - A list of any fields you want to include in the ticket as objects.\n\n        ```json\n            {\n                "type":"github",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":",\n                    "targetDisplay":""\n                    },\n                "integrationId":"2345",\n                "data":{\n                  "additional_fields": {\n                      "assignee": "",\n                      "integration": "2345",\n                      "labels": [],\n                      "repo": "example-repo",\n                  },\n                  "dynamic_form_fields": [\n                      {\n                        "choices": [["YourOrg/example-repo", "example-repo"]],\n                        "default": "YourOrg/example-repo",\n                        "label": "GitHub Repository",\n                        "name": "repo",\n                        "required": true\n                        "type": "select",\n                        "updatesForm": true,\n                        "url": "/extensions/github/search/example-repo/1234567/",\n                      },\n                  ],\n                },\n                "status":"active"\n            }\n        ```\n        ',
          ),
        'owner?': type('string | null').describe(
          '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
        ),
      }).describe(
        'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/workflows/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'query?': 'string',
        'id?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'project?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                type('string'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/workflows/:workflow_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        workflow_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/workflows/:workflow_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        workflow_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The name of the alert'),
        'id?': type('string').describe('The ID of the existing alert'),
        'enabled?': type('boolean').describe('Whether the alert is enabled or disabled'),
        'detectorIds?': type('number.integer[]').describe(
          "The IDs of the monitors to connect this alert to. Use 'Fetch an Organization's Monitors' to find the IDs.",
        ),
        'config?': type({ '[string]': 'unknown' }).describe(
          '\n        Typically the frequency at which the alert will fire, in minutes.\n\n        - `0`: 0 minutes\n        - `5`: 5 minutes\n        - `10`: 10 minutes\n        - `30`: 30 minutes\n        - `60`: 1 hour\n        - `180`: 3 hours\n        - `720`: 12 hours\n        - `1440`: 24 hours\n\n        ```json\n            {\n                "frequency": 60\n            }\n        ```\n        ',
        ),
        'environment?': type('string | null').describe(
          'The name of the environment for the alert to evaluate in',
        ),
        'triggers?': type({
          'id?': 'number.integer',
          logicType: "'any-short'",
          'conditions?': type(
            type(
              type(
                type(
                  type(
                    type(
                      type({
                        'id?': 'number.integer',
                        type: "'every_event'",
                        comparison: 'boolean',
                        conditionResult: 'unknown',
                      }),
                    ).or(
                      type({
                        'id?': 'number.integer',
                        type: "'first_seen_event'",
                        comparison: 'boolean',
                        conditionResult: 'unknown',
                      }),
                    ),
                  ).or(
                    type({
                      'id?': 'number.integer',
                      type: "'issue_resolved_trigger'",
                      comparison: 'boolean',
                      conditionResult: 'unknown',
                    }),
                  ),
                ).or(
                  type({
                    'id?': 'number.integer',
                    type: "'reappeared_event'",
                    comparison: 'boolean',
                    conditionResult: 'unknown',
                  }),
                ),
              ).or(
                type({
                  'id?': 'number.integer',
                  type: "'regression_event'",
                  comparison: 'boolean',
                  conditionResult: 'unknown',
                }),
              ),
            ).or(
              type({
                'id?': 'number.integer',
                type: "'seer_activity_trigger'",
                comparison: type(
                  type(
                    "'rca_completed' | 'solution_completed' | 'coding_completed' | 'pr_ready_for_review'",
                  ).array(),
                )
                  .and(type('unknown[] >= 1'))
                  .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                conditionResult: 'unknown',
              }),
            ),
          ).array(),
        }).describe(
          'The conditions on which the alert will trigger. See available options below.\n        ```json\n        {\n            "triggers": {\n                "organizationId": "1",\n                "logicType": "any-short",\n                "conditions": [\n                    {\n                        "type": "first_seen_event",\n                        "comparison": true,\n                        "conditionResult": true\n                    },\n                    {\n                        "type": "issue_resolved_trigger",\n                        "comparison": true,\n                        "conditionResult": true\n                    },\n                    {\n                        "type": "reappeared_event",\n                        "comparison": true,\n                        "conditionResult": true\n                    },\n                    {\n                        "type": "regression_event",\n                        "comparison": true,\n                        "conditionResult": true\n                    },\n                    {\n                        "type": "seer_activity_trigger",\n                        "comparison": [\n                            "rca_completed",\n                            "solution_completed",\n                            "coding_completed",\n                            "pr_ready_for_review"\n                        ],\n                        "conditionResult": true\n                    }\n                ]\n            }\n        }\n        ```\n        ',
        ),
        'actionFilters?': type(
          type({
            'id?': 'number.integer',
            logicType: type("'any' | 'any-short' | 'all' | 'none'").describe(
              '* `any`\n* `any-short`\n* `all`\n* `none`',
            ),
            'conditions?': type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type({
                                                  'id?': 'number.integer',
                                                  type: "'age_comparison'",
                                                  comparison: type({
                                                    comparisonType: "'older' | 'newer'",
                                                    value: 'number.integer >= 0',
                                                    time: "'minute' | 'hour' | 'day' | 'week'",
                                                    '+': 'reject',
                                                  }),
                                                  conditionResult: 'unknown',
                                                }),
                                              ).or(
                                                type({
                                                  'id?': 'number.integer',
                                                  type: "'assigned_to'",
                                                  comparison: type({
                                                    targetType: "'Unassigned' | 'Team' | 'Member'",
                                                    'targetIdentifier?': 'number.integer | string',
                                                    '+': 'reject',
                                                  }),
                                                  conditionResult: 'unknown',
                                                }),
                                              ),
                                            ).or(
                                              type({
                                                'id?': 'number.integer',
                                                type: "'event_attribute'",
                                                comparison: type('unknown').or(
                                                  type({
                                                    attribute: type.enumerated(
                                                      'message',
                                                      'platform',
                                                      'environment',
                                                      'type',
                                                      'error.handled',
                                                      'error.unhandled',
                                                      'error.main_thread',
                                                      'exception.type',
                                                      'exception.value',
                                                      'user.id',
                                                      'user.email',
                                                      'user.username',
                                                      'user.ip_address',
                                                      'http.method',
                                                      'http.url',
                                                      'http.status_code',
                                                      'sdk.name',
                                                      'stacktrace.code',
                                                      'stacktrace.module',
                                                      'stacktrace.filename',
                                                      'stacktrace.abs_path',
                                                      'stacktrace.package',
                                                      'unreal.crash_type',
                                                      'app.in_foreground',
                                                      'os.distribution_name',
                                                      'os.distribution_version',
                                                      'symbolicated_in_app',
                                                      'ota_updates.channel',
                                                      'ota_updates.runtime_version',
                                                      'ota_updates.update_id',
                                                    ),
                                                    match: type('unknown').narrow(
                                                      (data: unknown) =>
                                                        !['is', 'ns'].includes(data as never),
                                                    ),
                                                    value: 'string',
                                                  }),
                                                ),
                                                conditionResult: 'unknown',
                                              }),
                                            ),
                                          ).or(
                                            type({
                                              'id?': 'number.integer',
                                              type: "'event_frequency_count'",
                                              comparison: type({
                                                interval:
                                                  "'1m' | '5m' | '15m' | '1h' | '1d' | '1w' | '30d'",
                                                value: 'number.integer >= 0',
                                                'filters?': type(
                                                  type(
                                                    type('unknown').or(
                                                      type({
                                                        key: type('string').and(
                                                          /^[a-zA-Z0-9_\.:-]+$/,
                                                        ),
                                                        match: type('unknown').narrow(
                                                          (data: unknown) =>
                                                            !['is', 'ns'].includes(data as never),
                                                        ),
                                                        value: 'string',
                                                      }),
                                                    ),
                                                  ).or(
                                                    type('unknown').or(
                                                      type({
                                                        attribute: type.enumerated(
                                                          'message',
                                                          'platform',
                                                          'environment',
                                                          'type',
                                                          'error.handled',
                                                          'error.unhandled',
                                                          'error.main_thread',
                                                          'exception.type',
                                                          'exception.value',
                                                          'user.id',
                                                          'user.email',
                                                          'user.username',
                                                          'user.ip_address',
                                                          'http.method',
                                                          'http.url',
                                                          'http.status_code',
                                                          'sdk.name',
                                                          'stacktrace.code',
                                                          'stacktrace.module',
                                                          'stacktrace.filename',
                                                          'stacktrace.abs_path',
                                                          'stacktrace.package',
                                                          'unreal.crash_type',
                                                          'app.in_foreground',
                                                          'os.distribution_name',
                                                          'os.distribution_version',
                                                          'symbolicated_in_app',
                                                          'ota_updates.channel',
                                                          'ota_updates.runtime_version',
                                                          'ota_updates.update_id',
                                                        ),
                                                        match: type('unknown').narrow(
                                                          (data: unknown) =>
                                                            !['is', 'ns'].includes(data as never),
                                                        ),
                                                        value: 'string',
                                                      }),
                                                    ),
                                                  ),
                                                ).array(),
                                                '+': 'reject',
                                              }),
                                              conditionResult: 'unknown',
                                            }),
                                          ),
                                        ).or(
                                          type({
                                            'id?': 'number.integer',
                                            type: "'event_frequency_percent'",
                                            comparison: type({
                                              interval:
                                                "'1m' | '5m' | '15m' | '1h' | '1d' | '1w' | '30d'",
                                              value: 'number.integer >= 0',
                                              comparisonInterval:
                                                "'5m' | '15m' | '1h' | '1d' | '1w' | '30d'",
                                              'filters?': type(
                                                type(
                                                  type('unknown').or(
                                                    type({
                                                      key: type('string').and(
                                                        /^[a-zA-Z0-9_\.:-]+$/,
                                                      ),
                                                      match: type('unknown').narrow(
                                                        (data: unknown) =>
                                                          !['is', 'ns'].includes(data as never),
                                                      ),
                                                      value: 'string',
                                                    }),
                                                  ),
                                                ).or(
                                                  type('unknown').or(
                                                    type({
                                                      attribute: type.enumerated(
                                                        'message',
                                                        'platform',
                                                        'environment',
                                                        'type',
                                                        'error.handled',
                                                        'error.unhandled',
                                                        'error.main_thread',
                                                        'exception.type',
                                                        'exception.value',
                                                        'user.id',
                                                        'user.email',
                                                        'user.username',
                                                        'user.ip_address',
                                                        'http.method',
                                                        'http.url',
                                                        'http.status_code',
                                                        'sdk.name',
                                                        'stacktrace.code',
                                                        'stacktrace.module',
                                                        'stacktrace.filename',
                                                        'stacktrace.abs_path',
                                                        'stacktrace.package',
                                                        'unreal.crash_type',
                                                        'app.in_foreground',
                                                        'os.distribution_name',
                                                        'os.distribution_version',
                                                        'symbolicated_in_app',
                                                        'ota_updates.channel',
                                                        'ota_updates.runtime_version',
                                                        'ota_updates.update_id',
                                                      ),
                                                      match: type('unknown').narrow(
                                                        (data: unknown) =>
                                                          !['is', 'ns'].includes(data as never),
                                                      ),
                                                      value: 'string',
                                                    }),
                                                  ),
                                                ),
                                              ).array(),
                                              '+': 'reject',
                                            }),
                                            conditionResult: 'unknown',
                                          }),
                                        ),
                                      ).or(
                                        type({
                                          'id?': 'number.integer',
                                          type: "'event_unique_user_frequency_count'",
                                          comparison: type({
                                            interval:
                                              "'1m' | '5m' | '15m' | '1h' | '1d' | '1w' | '30d'",
                                            value: 'number.integer >= 0',
                                            'filters?': type(
                                              type(
                                                type('unknown').or(
                                                  type({
                                                    key: type('string').and(/^[a-zA-Z0-9_\.:-]+$/),
                                                    match: type('unknown').narrow(
                                                      (data: unknown) =>
                                                        !['is', 'ns'].includes(data as never),
                                                    ),
                                                    value: 'string',
                                                  }),
                                                ),
                                              ).or(
                                                type('unknown').or(
                                                  type({
                                                    attribute: type.enumerated(
                                                      'message',
                                                      'platform',
                                                      'environment',
                                                      'type',
                                                      'error.handled',
                                                      'error.unhandled',
                                                      'error.main_thread',
                                                      'exception.type',
                                                      'exception.value',
                                                      'user.id',
                                                      'user.email',
                                                      'user.username',
                                                      'user.ip_address',
                                                      'http.method',
                                                      'http.url',
                                                      'http.status_code',
                                                      'sdk.name',
                                                      'stacktrace.code',
                                                      'stacktrace.module',
                                                      'stacktrace.filename',
                                                      'stacktrace.abs_path',
                                                      'stacktrace.package',
                                                      'unreal.crash_type',
                                                      'app.in_foreground',
                                                      'os.distribution_name',
                                                      'os.distribution_version',
                                                      'symbolicated_in_app',
                                                      'ota_updates.channel',
                                                      'ota_updates.runtime_version',
                                                      'ota_updates.update_id',
                                                    ),
                                                    match: type('unknown').narrow(
                                                      (data: unknown) =>
                                                        !['is', 'ns'].includes(data as never),
                                                    ),
                                                    value: 'string',
                                                  }),
                                                ),
                                              ),
                                            ).array(),
                                            '+': 'reject',
                                          }),
                                          conditionResult: 'unknown',
                                        }),
                                      ),
                                    ).or(
                                      type({
                                        'id?': 'number.integer',
                                        type: "'event_unique_user_frequency_percent'",
                                        comparison: type({
                                          interval:
                                            "'1m' | '5m' | '15m' | '1h' | '1d' | '1w' | '30d'",
                                          value: 'number.integer >= 0',
                                          comparisonInterval:
                                            "'5m' | '15m' | '1h' | '1d' | '1w' | '30d'",
                                          'filters?': type(
                                            type(
                                              type('unknown').or(
                                                type({
                                                  key: type('string').and(/^[a-zA-Z0-9_\.:-]+$/),
                                                  match: type('unknown').narrow(
                                                    (data: unknown) =>
                                                      !['is', 'ns'].includes(data as never),
                                                  ),
                                                  value: 'string',
                                                }),
                                              ),
                                            ).or(
                                              type('unknown').or(
                                                type({
                                                  attribute: type.enumerated(
                                                    'message',
                                                    'platform',
                                                    'environment',
                                                    'type',
                                                    'error.handled',
                                                    'error.unhandled',
                                                    'error.main_thread',
                                                    'exception.type',
                                                    'exception.value',
                                                    'user.id',
                                                    'user.email',
                                                    'user.username',
                                                    'user.ip_address',
                                                    'http.method',
                                                    'http.url',
                                                    'http.status_code',
                                                    'sdk.name',
                                                    'stacktrace.code',
                                                    'stacktrace.module',
                                                    'stacktrace.filename',
                                                    'stacktrace.abs_path',
                                                    'stacktrace.package',
                                                    'unreal.crash_type',
                                                    'app.in_foreground',
                                                    'os.distribution_name',
                                                    'os.distribution_version',
                                                    'symbolicated_in_app',
                                                    'ota_updates.channel',
                                                    'ota_updates.runtime_version',
                                                    'ota_updates.update_id',
                                                  ),
                                                  match: type('unknown').narrow(
                                                    (data: unknown) =>
                                                      !['is', 'ns'].includes(data as never),
                                                  ),
                                                  value: 'string',
                                                }),
                                              ),
                                            ),
                                          ).array(),
                                          '+': 'reject',
                                        }),
                                        conditionResult: 'unknown',
                                      }),
                                    ),
                                  ).or(
                                    type({
                                      'id?': 'number.integer',
                                      type: "'issue_category'",
                                      comparison: type({
                                        value: type.enumerated(
                                          1,
                                          2,
                                          3,
                                          4,
                                          5,
                                          6,
                                          7,
                                          8,
                                          9,
                                          10,
                                          11,
                                          12,
                                          13,
                                          14,
                                          15,
                                          16,
                                          17,
                                          19,
                                        ),
                                        'include?': 'boolean',
                                        '+': 'reject',
                                      }),
                                      conditionResult: 'unknown',
                                    }),
                                  ),
                                ).or(
                                  type({
                                    'id?': 'number.integer',
                                    type: "'issue_occurrences'",
                                    comparison: type({
                                      value: 'number.integer >= 0',
                                      '+': 'reject',
                                    }),
                                    conditionResult: 'unknown',
                                  }),
                                ),
                              ).or(
                                type({
                                  'id?': 'number.integer',
                                  type: "'issue_priority_deescalating'",
                                  comparison: '25 | 50 | 75',
                                  conditionResult: 'unknown',
                                }),
                              ),
                            ).or(
                              type({
                                'id?': 'number.integer',
                                type: "'issue_priority_greater_or_equal'",
                                comparison: '25 | 50 | 75',
                                conditionResult: 'unknown',
                              }),
                            ),
                          ).or(
                            type({
                              'id?': 'number.integer',
                              type: "'issue_type'",
                              comparison: type({
                                value: type.enumerated(
                                  'performance_slow_db_query',
                                  'performance_render_blocking_asset_span',
                                  'performance_n_plus_one_db_queries',
                                  'performance_n_plus_one_db_queries_experimental',
                                  'performance_consecutive_db_queries',
                                  'performance_file_io_main_thread',
                                  'performance_consecutive_http',
                                  'performance_n_plus_one_api_calls',
                                  'performance_n_plus_one_api_calls_experimental',
                                  'performance_m_n_plus_one_db_queries',
                                  'performance_m_n_plus_one_db_queries_experimental',
                                  'performance_uncompressed_assets',
                                  'performance_db_main_thread',
                                  'performance_large_http_payload',
                                  'performance_http_overhead',
                                  'performance_p95_endpoint_regression',
                                  'performance_streamed_spans_exp',
                                  'db_query_injection_vulnerability',
                                  'query_injection_vulnerability',
                                  'profile_file_io_main_thread',
                                  'profile_image_decode_main_thread',
                                  'profile_json_decode_main_thread',
                                  'profile_regex_main_thread',
                                  'profile_frame_drop',
                                  'profile_function_regression',
                                  'llm_detected_experimental',
                                  'llm_detected_experimental_v2',
                                  'ai_detected_http',
                                  'ai_detected_db',
                                  'ai_detected_runtime_performance',
                                  'ai_detected_security',
                                  'ai_detected_code_health',
                                  'ai_detected_general',
                                  'replay_click_rage',
                                  'replay_hydration_error',
                                  'feedback',
                                  'web_vitals',
                                  'issue_stream',
                                  'metric_issue',
                                  'error',
                                  'uptime_domain_failure',
                                  'send-test-notification',
                                  'monitor_check_in_failure',
                                  'sourcemap_configuration',
                                  'low_value_span_configuration',
                                  'preprod_size_analysis',
                                ),
                                'include?': 'boolean',
                                '+': 'reject',
                              }),
                              conditionResult: 'unknown',
                            }),
                          ),
                        ).or(
                          type({
                            'id?': 'number.integer',
                            type: "'latest_adopted_release'",
                            comparison: type({
                              releaseAgeType: "'oldest' | 'newest'",
                              ageComparison: "'older' | 'newer'",
                              environment: 'string',
                              '+': 'reject',
                            }),
                            conditionResult: 'unknown',
                          }),
                        ),
                      ).or(
                        type({
                          'id?': 'number.integer',
                          type: "'latest_release'",
                          comparison: 'boolean',
                          conditionResult: 'unknown',
                        }),
                      ),
                    ).or(
                      type({
                        'id?': 'number.integer',
                        type: "'level'",
                        comparison: type({
                          level: '0 | 10 | 20 | 30 | 40 | 50',
                          match: "'eq' | 'gte' | 'lte'",
                          '+': 'reject',
                        }),
                        conditionResult: 'unknown',
                      }),
                    ),
                  ).or(
                    type({
                      'id?': 'number.integer',
                      type: "'percent_sessions_count'",
                      comparison: type({
                        interval: "'1m' | '5m' | '10m' | '30m' | '1h'",
                        value: 'number >= 0 & number <= 100',
                        'filters?': type(
                          type(
                            type('unknown').or(
                              type({
                                key: type('string').and(/^[a-zA-Z0-9_\.:-]+$/),
                                match: type('unknown').narrow(
                                  (data: unknown) => !['is', 'ns'].includes(data as never),
                                ),
                                value: 'string',
                              }),
                            ),
                          ).or(
                            type('unknown').or(
                              type({
                                attribute: type.enumerated(
                                  'message',
                                  'platform',
                                  'environment',
                                  'type',
                                  'error.handled',
                                  'error.unhandled',
                                  'error.main_thread',
                                  'exception.type',
                                  'exception.value',
                                  'user.id',
                                  'user.email',
                                  'user.username',
                                  'user.ip_address',
                                  'http.method',
                                  'http.url',
                                  'http.status_code',
                                  'sdk.name',
                                  'stacktrace.code',
                                  'stacktrace.module',
                                  'stacktrace.filename',
                                  'stacktrace.abs_path',
                                  'stacktrace.package',
                                  'unreal.crash_type',
                                  'app.in_foreground',
                                  'os.distribution_name',
                                  'os.distribution_version',
                                  'symbolicated_in_app',
                                  'ota_updates.channel',
                                  'ota_updates.runtime_version',
                                  'ota_updates.update_id',
                                ),
                                match: type('unknown').narrow(
                                  (data: unknown) => !['is', 'ns'].includes(data as never),
                                ),
                                value: 'string',
                              }),
                            ),
                          ),
                        ).array(),
                        '+': 'reject',
                      }),
                      conditionResult: 'unknown',
                    }),
                  ),
                ).or(
                  type({
                    'id?': 'number.integer',
                    type: "'percent_sessions_percent'",
                    comparison: type({
                      interval: "'1m' | '5m' | '10m' | '30m' | '1h'",
                      value: 'number >= 0',
                      comparisonInterval: "'5m' | '15m' | '1h' | '1d' | '1w' | '30d'",
                      'filters?': type(
                        type(
                          type('unknown').or(
                            type({
                              key: type('string').and(/^[a-zA-Z0-9_\.:-]+$/),
                              match: type('unknown').narrow(
                                (data: unknown) => !['is', 'ns'].includes(data as never),
                              ),
                              value: 'string',
                            }),
                          ),
                        ).or(
                          type('unknown').or(
                            type({
                              attribute: type.enumerated(
                                'message',
                                'platform',
                                'environment',
                                'type',
                                'error.handled',
                                'error.unhandled',
                                'error.main_thread',
                                'exception.type',
                                'exception.value',
                                'user.id',
                                'user.email',
                                'user.username',
                                'user.ip_address',
                                'http.method',
                                'http.url',
                                'http.status_code',
                                'sdk.name',
                                'stacktrace.code',
                                'stacktrace.module',
                                'stacktrace.filename',
                                'stacktrace.abs_path',
                                'stacktrace.package',
                                'unreal.crash_type',
                                'app.in_foreground',
                                'os.distribution_name',
                                'os.distribution_version',
                                'symbolicated_in_app',
                                'ota_updates.channel',
                                'ota_updates.runtime_version',
                                'ota_updates.update_id',
                              ),
                              match: type('unknown').narrow(
                                (data: unknown) => !['is', 'ns'].includes(data as never),
                              ),
                              value: 'string',
                            }),
                          ),
                        ),
                      ).array(),
                      '+': 'reject',
                    }),
                    conditionResult: 'unknown',
                  }),
                ),
              ).or(
                type({
                  'id?': 'number.integer',
                  type: "'tagged_event'",
                  comparison: type('unknown').or(
                    type({
                      key: type('string').and(/^[a-zA-Z0-9_\.:-]+$/),
                      match: type('unknown').narrow(
                        (data: unknown) => !['is', 'ns'].includes(data as never),
                      ),
                      value: 'string',
                    }),
                  ),
                  conditionResult: 'unknown',
                }),
              ),
            ).array(),
            actions: type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type({
                                            'id?': 'string',
                                            type: "'discord'",
                                            data: type({
                                              'tags?': type('string').describe(
                                                'Tags to add to the message',
                                              ),
                                              '+': 'reject',
                                            }).describe('Schema for Discord action data blob'),
                                            config: type({
                                              targetIdentifier: 'string',
                                              'targetDisplay?': 'string | null',
                                              targetType: "'specific'",
                                              '+': 'reject',
                                            }).describe(
                                              'The configuration schema for a Discord Action',
                                            ),
                                            'status?': 'string',
                                            integrationId: 'string',
                                          }),
                                        ).or(
                                          type({
                                            'id?': 'string',
                                            type: "'email'",
                                            data: type({
                                              'fallthroughType?': type(
                                                "'AllMembers' | 'ActiveMembers' | 'NoOne'",
                                              ).describe(
                                                'The fallthrough type for issue owners email notifications',
                                              ),
                                              '+': 'reject',
                                            }),
                                            config: type({
                                              'targetIdentifier?': type('string | null').describe(
                                                "The stringified Sentry User.id or Team.id. Resolve users with the organization members endpoint and teams with the organization teams endpoint. Member IDs, email addresses, team slugs, and 'me' are not accepted. Omit this field when targetType is issue_owners.",
                                              ),
                                              'targetDisplay?': 'unknown | null',
                                              targetType: "'user' | 'team' | 'issue_owners'",
                                              '+': 'reject',
                                            }).describe(
                                              'The configuration schema for an email Action',
                                            ),
                                            'status?': 'string',
                                          }),
                                        ),
                                      ).or(
                                        type({
                                          'id?': 'string',
                                          type: "'github'",
                                          data: type({
                                            'dynamicFormFields?': type(type({}))
                                              .array()
                                              .describe(
                                                'Dynamic form fields from customer configuration',
                                              ),
                                            additionalFields: type({
                                              repo: 'string',
                                              'labels?': 'string[] | null',
                                              'assignee?': 'string | null',
                                              '+': 'delete',
                                            }).describe(
                                              "Additional fields that aren't part of standard fields",
                                            ),
                                            '+': 'reject',
                                          }).describe(
                                            'Schema for GitHub ticket creation action data blob',
                                          ),
                                          config: type({
                                            'targetIdentifier?': 'unknown | null',
                                            'targetDisplay?': 'unknown | null',
                                            'targetType?': "'specific'",
                                          }).describe(
                                            'The configuration schema for a Ticketing Action',
                                          ),
                                          'status?': 'string',
                                          integrationId: 'string',
                                        }),
                                      ),
                                    ).or(
                                      type({
                                        'id?': 'string',
                                        type: "'github_enterprise'",
                                        data: type({
                                          'dynamicFormFields?': type(type({}))
                                            .array()
                                            .describe(
                                              'Dynamic form fields from customer configuration',
                                            ),
                                          additionalFields: type({
                                            repo: 'string',
                                            'labels?': 'string[] | null',
                                            'assignee?': 'string | null',
                                            '+': 'delete',
                                          }).describe(
                                            "Additional fields that aren't part of standard fields",
                                          ),
                                          '+': 'reject',
                                        }).describe(
                                          'Schema for GitHub ticket creation action data blob',
                                        ),
                                        config: type({
                                          'targetIdentifier?': 'unknown | null',
                                          'targetDisplay?': 'unknown | null',
                                          'targetType?': "'specific'",
                                        }).describe(
                                          'The configuration schema for a Ticketing Action',
                                        ),
                                        'status?': 'string',
                                        integrationId: 'string',
                                      }),
                                    ),
                                  ).or(
                                    type({
                                      'id?': 'string',
                                      type: "'jira'",
                                      data: type({
                                        'dynamicFormFields?': type(type({}))
                                          .array()
                                          .describe(
                                            'Dynamic form fields from customer configuration',
                                          ),
                                        'additionalFields?': type('unknown').describe(
                                          "Additional fields that aren't part of standard fields",
                                        ),
                                        '+': 'reject',
                                      }).describe('Schema for ticket creation action data blob'),
                                      config: type({
                                        'targetIdentifier?': 'unknown | null',
                                        'targetDisplay?': 'unknown | null',
                                        'targetType?': "'specific'",
                                      }).describe(
                                        'The configuration schema for a Ticketing Action',
                                      ),
                                      'status?': 'string',
                                      integrationId: 'string',
                                    }),
                                  ),
                                ).or(
                                  type({
                                    'id?': 'string',
                                    type: "'jira_server'",
                                    data: type({
                                      'dynamicFormFields?': type(type({}))
                                        .array()
                                        .describe(
                                          'Dynamic form fields from customer configuration',
                                        ),
                                      'additionalFields?': type('unknown').describe(
                                        "Additional fields that aren't part of standard fields",
                                      ),
                                      '+': 'reject',
                                    }).describe('Schema for ticket creation action data blob'),
                                    config: type({
                                      'targetIdentifier?': 'unknown | null',
                                      'targetDisplay?': 'unknown | null',
                                      'targetType?': "'specific'",
                                    }).describe('The configuration schema for a Ticketing Action'),
                                    'status?': 'string',
                                    integrationId: 'string',
                                  }),
                                ),
                              ).or(
                                type({
                                  'id?': 'string',
                                  type: "'msteams'",
                                  data: type({ '+': 'reject' }).describe(
                                    'Schema for MSTeams action data blob',
                                  ),
                                  config: type({
                                    'targetIdentifier?': 'string',
                                    targetDisplay: 'string',
                                    targetType: "'specific'",
                                    '+': 'reject',
                                  }).describe('The configuration schema for a Messaging Action'),
                                  'status?': 'string',
                                  integrationId: 'string',
                                }),
                              ),
                            ).or(
                              type({
                                'id?': 'string',
                                type: "'opsgenie'",
                                data: type({
                                  'priority?': type("'P1' | 'P2' | 'P3' | 'P4' | 'P5'").describe(
                                    'The priority of the opsgenie action',
                                  ),
                                  '+': 'reject',
                                }),
                                config: type({
                                  targetIdentifier: 'string',
                                  'targetDisplay?': 'string | null',
                                  targetType: "'specific'",
                                  '+': 'reject',
                                }).describe('The configuration schema for a on-call Action'),
                                'status?': 'string',
                                integrationId: 'string',
                              }),
                            ),
                          ).or(
                            type({
                              'id?': 'string',
                              type: "'pagerduty'",
                              data: type({
                                'priority?': type(
                                  "'default' | 'critical' | 'warning' | 'error' | 'info'",
                                ).describe('The priority of the pagerduty action'),
                                '+': 'reject',
                              }),
                              config: type({
                                targetIdentifier: 'string',
                                'targetDisplay?': 'string | null',
                                targetType: "'specific'",
                                '+': 'reject',
                              }).describe('The configuration schema for a on-call Action'),
                              'status?': 'string',
                              integrationId: 'string',
                            }),
                          ),
                        ).or(
                          type({
                            'id?': 'string',
                            type: "'seer_workflow'",
                            data: type({ '+': 'reject' }),
                            config: type({ '+': 'reject' }),
                            'status?': 'string',
                          }),
                        ),
                      ).or(
                        type({
                          'id?': 'string',
                          type: "'sentry_app'",
                          data: type({ 'settings?': 'unknown[]', '+': 'reject' }).describe(
                            'The data schema for a Sentry App Action',
                          ),
                          config: type({
                            targetIdentifier: type('string').and(/^[0-9]+$/),
                            'targetDisplay?': 'string | null',
                            targetType: "'sentry_app'",
                            '+': 'reject',
                          }).describe('The configuration schema for a Sentry App Action'),
                          'status?': 'string',
                        }),
                      ),
                    ).or(
                      type({
                        'id?': 'string',
                        type: "'slack'",
                        data: type({
                          'tags?': type('string').describe('Tags to add to the message'),
                          'notes?': type('string').describe('Notes to add to the message'),
                          '+': 'reject',
                        }).describe('Schema for Slack action data blob'),
                        config: type({
                          'targetIdentifier?': 'string',
                          'targetDisplay?': 'string',
                          targetType: "'specific'",
                          '+': 'reject',
                        }).describe('The configuration schema for a Messaging Action'),
                        'status?': 'string',
                        integrationId: 'string',
                      }),
                    ),
                  ).or(
                    type({
                      'id?': 'string',
                      type: "'slack_staging'",
                      data: type({
                        'tags?': type('string').describe('Tags to add to the message'),
                        'notes?': type('string').describe('Notes to add to the message'),
                        '+': 'reject',
                      }).describe('Schema for Slack action data blob'),
                      config: type({
                        'targetIdentifier?': 'string',
                        'targetDisplay?': 'string',
                        targetType: "'specific'",
                        '+': 'reject',
                      }).describe('The configuration schema for a Messaging Action'),
                      'status?': 'string',
                      integrationId: 'string',
                    }),
                  ),
                ).or(
                  type({
                    'id?': 'string',
                    type: "'vsts'",
                    data: type({
                      'dynamicFormFields?': type(type({}))
                        .array()
                        .describe('Dynamic form fields from customer configuration'),
                      'additionalFields?': type('unknown').describe(
                        "Additional fields that aren't part of standard fields",
                      ),
                      '+': 'reject',
                    }).describe('Schema for ticket creation action data blob'),
                    config: type({
                      'targetIdentifier?': 'unknown | null',
                      'targetDisplay?': 'unknown | null',
                      'targetType?': "'specific'",
                    }).describe('The configuration schema for a Ticketing Action'),
                    'status?': 'string',
                    integrationId: 'string',
                  }),
                ),
              ).or(
                type({
                  'id?': 'string',
                  type: "'webhook'",
                  data: type({}),
                  config: type({
                    'targetIdentifier?': 'string',
                    'targetDisplay?': 'unknown | null',
                    'targetType?': 'null | null',
                  }).describe('The configuration schema for Webhook Actions'),
                  'status?': 'string',
                }),
              ),
            ).array(),
          }).describe(
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
          ),
        )
          .array()
          .describe(
            'The filters to run before the action will fire and the action(s) to fire.\n\n        `logicType` can be one of `any-short`, `all`, or `none`.\n\n        Below is a basic example. See below for all other options.\n\n        ```json\n            "actionFilters": [\n                {\n                    "logicType": "any",\n                    "conditions": [\n                        {\n                            "type": "level",\n                            "comparison": {\n                                "level": 50,\n                                "match": "eq"\n                            },\n                            "conditionResult": true\n                        }\n                    ],\n                    "actions": [\n                        {\n                            "id": "123",\n                            "type": "email",\n                            "integrationId": null,\n                            "data": {},\n                            "config": {\n                                "targetType": "user",\n                                "targetDisplay": null,\n                                "targetIdentifier": "56789"\n                            },\n                            "status": "active"\n                        }\n                    ]\n                }\n            ]\n        ```\n\n        ## Conditions\n\n        **Issue Age**\n        - `time`: One of `minute`, `hour`, `day`, or `week`.\n        - `value`: A positive integer.\n        - `comparisonType`: One of `older` or `newer`.\n        ```json\n            {\n                "type": "age_comparison",\n                "comparison": {\n                    "time": "minute",\n                    "value": 10,\n                    "comparisonType": "older"\n                },\n                "conditionResult": true\n            }\n\n        ```\n\n        **Issue Assignment**\n        - `targetType`: Who the issue is assigned to\n            - `Unassigned`: Unassigned\n            - `Member`: Assigned to a user\n            - `Team`: Assigned to a team\n        - `targetIdentifier`: The ID of the user or team from the `targetType`. Enter "" if `targetType` is `Unassigned`.\n        ```json\n            {\n                "type": "assigned_to",\n                "comparison": {\n                    "targetType": "Member",\n                    "targetIdentifier": 123456\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Issue Category**\n        - `value`: The issue category to filter to.\n            - `1`: Error issues\n            - `6`: Feedback issues\n            - `10`: Outage issues\n            - `11`: Metric issues\n            - `12`: DB Query issues\n            - `13`: HTTP Client issues\n            - `14`: Front end issues\n            - `15`: Mobile issues\n            - `17`: Preprod issues\n            - `19`: Configuration issues\n        ```json\n            {\n                "type": "issue_category",\n                "comparison": {\n                    "value": 1\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Issue Frequency**\n        - `value`: A positive integer representing how many times the issue has to happen before the alert will fire.\n        ```json\n            {\n                "type": "issue_occurrences",\n                "comparison": {\n                    "value": 10\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **De-escalation**\n        - `comparison`: The priority threshold the issue must de-escalate below.\n            - `75`: High priority\n            - `50`: Medium priority\n            - `25`: Low priority\n        ```json\n            {\n                "type": "issue_priority_deescalating",\n                "comparison": 75,\n                "conditionResult": true\n            }\n        ```\n\n        **Issue Priority**\n        - `comparison`: The priority the issue must be for the alert to fire.\n            - `75`: High priority\n            - `50`: Medium priority\n            - `25`: Low priority\n        ```json\n            {\n                "type": "issue_priority_greater_or_equal",\n                "comparison": 75,\n                "conditionResult": true\n            }\n        ```\n\n        **Number of Users Affected**\n        - `value`: A positive integer representing the number of users that must be affected before the alert will fire.\n        - `filters`: A list of additional sub-filters to evaluate before the alert will fire.\n        - `interval`: The time period in which to evaluate the value. e.g. Number of users affected by an issue is more than `value` in `interval`.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        ```json\n            {\n                "type": "event_unique_user_frequency_count",\n                "comparison": {\n                    "value": 100,\n                    "filters": [{"key": "foo", "match": "eq", "value": "bar"}],\n                    "interval": "1h"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Number of Events**\n        - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire\n        - `interval`: The time period in which to evaluate the value. e.g. Number of events in an issue is more than `value` in `interval`.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        ```json\n            {\n                "type": "event_frequency_count",\n                "comparison": {\n                    "value": 100,\n                    "interval": "1h"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Percent of Events**\n        - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire\n        - `interval`: The time period in which to evaluate the value.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        - `comparisonInterval`: The time period to compare against.\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        ```json\n            {\n                "type": "event_frequency_percent",\n                "comparison": {\n                    "value": 100,\n                    "interval": "1h",\n                    "comparisonInterval": "1w"\n                },\n                "conditionResult": true\n            }\n\n        ```\n\n        **Percentage of Sessions Affected Count**\n        - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire\n        - `interval`: The time period in which to evaluate the value. e.g. Percentage of sessions affected by an issue is more than `value` in `interval`.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `10m`: 10 minutes\n            - `30m`: 30 minutes\n            - `1h`: 1 hour\n        ```json\n            {\n                "type": "percent_sessions_count",\n                "comparison": {\n                    "value": 10,\n                    "interval": "1h"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Percentage of Sessions Affected Percent**\n        - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire\n        - `interval`: The time period in which to evaluate the value.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `10m`: 10 minutes\n            - `30m`: 30 minutes\n            - `1h`: 1 hour\n        - `comparisonInterval`: The time period to compare against.\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        ```json\n            {\n                "type": "percent_sessions_percent",\n                "comparison": {\n                    "value": 10,\n                    "interval": "1h",\n                    "comparisonInterval": "1w"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Event Attribute**\n        The event\'s `attribute` value `match` `value`\n\n        - `attribute`: The event attribute to match on. Valid values are: `message`, `platform`, `environment`, `type`, `error.handled`, `error.unhandled`, `error.main_thread`, `exception.type`, `exception.value`, `user.id`, `user.email`, `user.username`, `user.ip_address`, `http.method`, `http.url`, `http.status_code`, `sdk.name`, `stacktrace.code`, `stacktrace.module`, `stacktrace.filename`, `stacktrace.abs_path`, `stacktrace.package`, `unreal.crash_type`, `app.in_foreground`.\n        - `match`: The comparison operator\n            - `co`: Contains\n            - `nc`: Does not contain\n            - `eq`: Equals\n            - `ne`: Does not equal\n            - `sw`: Starts with\n            - `ew`: Ends with\n            - `is`: Is set\n            - `ns`: Is not set\n        - `value`: A string. Must be omitted when match is `is` or `ns`; required otherwise.\n\n        ```json\n            {\n                "type": "event_attribute",\n                "comparison": {\n                    "match": "co",\n                    "value": "bar",\n                    "attribute": "message"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Tagged Event**\n        The event\'s tags `key` match `value`\n        - `key`: The tag value\n        - `match`: The comparison operator\n            - `co`: Contains\n            - `nc`: Does not contain\n            - `eq`: Equals\n            - `ne`: Does not equal\n            - `sw`: Starts with\n            - `ew`: Ends with\n            - `is`: Is set\n            - `ns`: Is not set\n        - `value`: A string. Must be omitted when match is `is` or `ns`; required otherwise.\n\n        ```json\n            {\n                "type": "tagged_event",\n                "comparison": {\n                    "key": "level",\n                    "match": "eq",\n                    "value": "error"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Latest Release**\n        The event is from the latest release\n\n        ```json\n            {\n                "type": "latest_release",\n                "comparison": true,\n                "conditionResult": true\n            }\n        ```\n\n        **Release Age**\n        ```json\n            {\n                "type": "latest_adopted_release",\n                "comparison": {\n                    "environment": "production",\n                    "ageComparison": "older",\n                    "releaseAgeType": "oldest"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Event Level**\n        The event\'s level is `match` `level`\n        - `match`: The comparison operator\n            - `eq`: Equal\n            - `gte`: Greater than or equal\n            - `lte`: Less than or equal\n        - `level`: The event level\n            - `50`: Fatal\n            - `40`: Error\n            - `30`: Warning\n            - `20`: Info\n            - `10`: Debug\n            - `0`: Sample\n\n        ```json\n            {\n                "type": "level",\n                "comparison": {\n                    "level": 50,\n                    "match": "eq"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        ## Actions\n        A list of actions that take place when all required conditions and filters for the alert are met. See below for a list of possible actions.\n\n\n        **Notify on Preferred Channel**\n        - `data`: A dictionary with the fallthrough type option when choosing to notify Suggested Assignees. Leave empty if notifying a user or team.\n            - `fallthroughType`\n                - `ActiveMembers`\n                - `AllMembers`\n                - `NoOne`\n        - `config`: A dictionary with the configuration options for notification.\n            - `targetType`: The type of recipient to notify\n                - `user`: User\n                - `team`: Team\n                - `issue_owners`: Suggested Assignees\n            - `targetDisplay`: null\n            - `targetIdentifier`: The id of the user or team to notify. Leave null for Suggested Assignees.\n\n        ```json\n            {\n                "type":"email",\n                "integrationId":null,\n                "data":{},\n                "config":{\n                    "targetType":"user",\n                    "targetDisplay":null,\n                    "targetIdentifier":"232692"\n                },\n                "status":"active"\n            },\n            {\n                "type":"email",\n                "integrationId":null,\n                "data":{\n                    "fallthroughType":"ActiveMembers"\n                },\n                "config":{\n                    "targetType":"issue_owners",\n                    "targetDisplay":null,\n                    "targetIdentifier":""}\n                ,\n                "status":"active"\n            }\n        ```\n        **Notify on Slack**\n        - `targetDisplay`: The name of the channel to notify in.\n        `integrationId`: The stringified ID of the integration.\n\n        ```json\n            {\n                "type":"slack",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"",\n                    "targetDisplay":"notify-errors"\n                },\n                "integrationId":"1",\n                "data":{},\n                "status":"active"\n            }\n        ```\n\n        **Notify on PagerDuty**\n        - `targetDisplay`: The name of the service to create the ticket in.\n        - `integrationId`: The stringified ID of the integration.\n        - `data["priority"]`: The severity level for the notification.\n\n        ```json\n            {\n                "type":"pagerduty",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"123456",\n                    "targetDisplay":"Error Service"\n                    },\n                "integrationId":"2345",\n                "data":{\n                    "priority":"default"\n                },\n                "status":"active"\n            }\n        ```\n\n        **Notify on Discord**\n        - `targetDisplay`: The name of the service to create the ticket in.\n        - `integrationId`: The stringified ID of the integration.\n        - `data["tags"]`: Comma separated list of tags to add to the notification.\n\n        ```json\n            {\n                "type":"discord",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"12345",\n                    "targetDisplay":""\n                    },\n                "integrationId":"1234",\n                "data":{\n                    "tags":"transaction,environment"\n                },\n                "status":"active"\n            }\n        ```\n\n        **Notify on MSTeams**\n        - `targetIdentifier` - The integration ID associated with the Microsoft Teams team.\n        - `targetDisplay` - The name of the channel to send the notification to.\n        - `integrationId`: The stringified ID of the integration.\n        ```json\n            {\n                "type":"msteams",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"19:a4b3kghaghgkjah357y6847@thread.skype",\n                    "targetDisplay":"notify-errors"\n                },\n                "integrationId":"1",\n                "data":{},\n                "status":"active"\n            }\n        ```\n\n        **Notify on OpsGenie**\n        - `targetDisplay`: The name of the Opsgenie team.\n        - `targetIdentifier`: The ID of the Opsgenie team to send the notification to.\n        - `integrationId`: The stringified ID of the integration.\n        - `data["priority"]`: The priority level for the notification.\n\n        ```json\n            {\n                "type":"opsgenie",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"123456-Error-Service",\n                    "targetDisplay":"Error Service"\n                    },\n                "integrationId":"2345",\n                "data":{\n                    "priority":"P3"\n                },\n                "status":"active"\n            }\n        ```\n\n        **Notify on Azure DevOps**\n        - `integrationId`: The stringified ID of the integration.\n        - `data` - A list of any fields you want to include in the ticket as objects.\n\n        ```json\n            {\n                "type":"vsts",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":",\n                    "targetDisplay":""\n                    },\n                "integrationId":"2345",\n                "data":{...},\n                "status":"active"\n            }\n        ```\n\n        **Create a Jira ticket**\n        - `integrationId`: The stringified ID of the integration.\n        - `data` - A list of any fields you want to include in the ticket as objects.\n\n        ```json\n            {\n                "type":"jira",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":",\n                    "targetDisplay":""\n                    },\n                "integrationId":"2345",\n                "data":{...},\n                "status":"active"\n            }\n        ```\n\n        **Create a Jira Server ticket**\n        - `integrationId`: The stringified ID of the integration.\n        - `data` - A list of any fields you want to include in the ticket as objects.\n\n        ```json\n            {\n                "type":"jira_server",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":",\n                    "targetDisplay":""\n                    },\n                "integrationId":"2345",\n                "data":{...},\n                "status":"active"\n            }\n        ```\n\n        **Create a GitHub issue**\n        - `integrationId`: The stringified ID of the integration.\n        - `data` - A list of any fields you want to include in the ticket as objects.\n\n        ```json\n            {\n                "type":"github",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":",\n                    "targetDisplay":""\n                    },\n                "integrationId":"2345",\n                "data":{\n                  "additional_fields": {\n                      "assignee": "",\n                      "integration": "2345",\n                      "labels": [],\n                      "repo": "example-repo",\n                  },\n                  "dynamic_form_fields": [\n                      {\n                        "choices": [["YourOrg/example-repo", "example-repo"]],\n                        "default": "YourOrg/example-repo",\n                        "label": "GitHub Repository",\n                        "name": "repo",\n                        "required": true\n                        "type": "select",\n                        "updatesForm": true,\n                        "url": "/extensions/github/search/example-repo/1234567/",\n                      },\n                  ],\n                },\n                "status":"active"\n            }\n        ```\n        ',
          ),
        'owner?': type('string | null').describe(
          '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
        ),
      }).describe(
        'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/workflows/:workflow_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        workflow_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/:version/commitfiles/',
    sValidator('param', type({ organization_id_or_slug: 'string', version: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/sentry-app-installations/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator('query', type({ 'cursor?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/spike-protections/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        projects: type('string[]').describe(
          'Slugs of projects to enable Spike Protection for. Set to `$all` to enable Spike Protection for all the projects in the organization.',
        ),
      }).describe('Django Rest Framework serializer for incoming Spike Protection API payloads'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/spike-protections/',
    sValidator('param', type({ organization_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        projects: type('string[]').describe(
          'Slugs of projects to disable Spike Protection for. Set to `$all` to disable Spike Protection for all the projects in the organization.',
        ),
      }).describe('Django Rest Framework serializer for incoming Spike Protection API payloads'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/',
    sValidator('param', type({ organization_id_or_slug: 'string', issue_id: 'string' })),
    sValidator(
      'query',
      type({
        'environment?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'forecast' | 'inbox' | 'integrationIssues' | 'latestEventHasAttachments' | 'owners' | 'sentryAppIssues'",
          ).array(),
        ),
        'collapse?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'release' | 'stats' | 'tags'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/issues/:issue_id/',
    sValidator('param', type({ organization_id_or_slug: 'string', issue_id: 'string' })),
    sValidator(
      'json',
      type({
        'inbox?': type('boolean').describe(
          'If true, marks the issue as reviewed by the requestor.',
        ),
        'status?': type(
          "'resolved' | 'unresolved' | 'ignored' | 'resolvedInNextRelease' | 'muted'",
        ).describe(
          'The new status for the issues.\n\n* `resolved`\n* `unresolved`\n* `ignored`\n* `resolvedInNextRelease`\n* `muted`',
        ),
        'statusDetails?': type({
          'inNextRelease?': type('boolean').describe(
            'If true, marks the issue as resolved in the next release.',
          ),
          'inRelease?': type('string').describe(
            'The version of the release that the issue should be resolved in.If set to `latest`, the latest release will be used.',
          ),
          'inCommit?': type({
            commit: type('string').describe('The SHA of the resolving commit.'),
            repository: type('string').describe(
              'The name of the repository (as it appears in Sentry).',
            ),
          }).describe('The commit data that the issue should use for resolution.'),
          'ignoreDuration?': type('number.integer >= 0').describe(
            'Ignore the issue until for this many minutes.',
          ),
          'ignoreCount?': type('number.integer >= 0').describe(
            'Ignore the issue until it has occurred this many times in `ignoreWindow` minutes.',
          ),
          'ignoreWindow?': type('number.integer >= 0 & number.integer <= 10080').describe(
            'Ignore the issue until it has occurred `ignoreCount` times in this many minutes. (Max: 1 week)',
          ),
          'ignoreUserCount?': type('number.integer >= 0').describe(
            'Ignore the issue until it has affected this many users in `ignoreUserWindow` minutes.',
          ),
          'ignoreUserWindow?': type('number.integer >= 0 & number.integer <= 10080').describe(
            'Ignore the issue until it has affected `ignoreUserCount` users in this many minutes. (Max: 1 week)',
          ),
        }).describe(
          'Additional details about the resolution. Status detail updates that include release data are only allowed for issues within a single project.',
        ),
        'substatus?': type(
          "'archived_until_escalating' | 'archived_until_condition_met' | 'archived_forever' | 'escalating' | 'ongoing' | 'regressed' | 'new' | null",
        ).describe(
          'The new substatus of the issue.\n\n* `archived_until_escalating`\n* `archived_until_condition_met`\n* `archived_forever`\n* `escalating`\n* `ongoing`\n* `regressed`\n* `new`',
        ),
        'hasSeen?': type('boolean').describe('If true, marks the issue as seen by the requestor.'),
        'isBookmarked?': type('boolean').describe(
          'If true, bookmarks the issue for the requestor.',
        ),
        'isPublic?': type('boolean').describe('If true, publishes the issue.'),
        'isSubscribed?': type('boolean').describe(
          'If true, subscribes the requestor to the issue.',
        ),
        'merge?': type('boolean').describe('If true, merges the issues together.'),
        'discard?': type('boolean').describe(
          'If true, discards the issues instead of updating them.',
        ),
        'assignedTo?': type('string').describe(
          'The user or team that should be assigned to the issues. Values take the form of `<user_id>`, `user:<user_id>`, `<username>`, `<user_primary_email>`, or `team:<team_id>`.',
        ),
        'priority?': type("'low' | 'medium' | 'high'").describe(
          'The priority that should be set for the issues\n\n* `low`\n* `medium`\n* `high`',
        ),
        'ignoreDuration?': type('number.integer >= 0').describe(
          'Ignore the issue for this many minutes.',
        ),
        'ignoreCount?': type('number.integer >= 0').describe(
          'Ignore the issue until it is seen this many more times.',
        ),
        'ignoreWindow?': type('number.integer >= 0 & number.integer <= 10080').describe(
          'Window in minutes over which `ignoreCount` is measured. Maximum is 7 days.',
        ),
        'ignoreUserCount?': type('number.integer >= 0').describe(
          'Ignore the issue until it affects this many more users.',
        ),
        'ignoreUserWindow?': type('number.integer >= 0 & number.integer <= 10080').describe(
          'Window in minutes over which `ignoreUserCount` is measured. Maximum is 7 days.',
        ),
        'snoozeDuration?': type('number.integer >= 0 | null').describe(
          'Snooze the issue for this many minutes.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/issues/:issue_id/',
    sValidator('param', type({ organization_id_or_slug: 'string', issue_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/autofix/',
    sValidator('param', type({ organization_id_or_slug: 'string', issue_id: 'string' })),
    sValidator('query', type({ 'llmFormat?': "'json' | 'markdown' | 'xml'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/issues/:issue_id/autofix/',
    sValidator('param', type({ organization_id_or_slug: 'string', issue_id: 'string' })),
    sValidator(
      'json',
      type({
        'step?': type(
          "'root_cause' | 'solution' | 'code_changes' | 'pr_iteration' | 'open_pr' | 'coding_agent_handoff'",
        ).describe(
          'Which autofix step to run.\n\n* `root_cause`\n* `solution`\n* `code_changes`\n* `pr_iteration`\n* `open_pr`\n* `coding_agent_handoff`',
        ),
        'stopping_point?': type("'root_cause' | 'solution' | 'code_changes' | 'open_pr'").describe(
          'Where the issue fix process should stop. If not provided, will run to root cause.\n\n* `root_cause`\n* `solution`\n* `code_changes`\n* `open_pr`',
        ),
        'run_id?': type('number.integer').describe(
          "**Deprecated** in favor of sentry_run_id; retained for backward compatibility. The existing run's numeric Seer id to continue. If neither run_id nor sentry_run_id is provided, starts a new run.",
        ),
        'sentry_run_id?': type('string.uuid').describe(
          "Existing run's UUID to continue. Preferred over run_id, and takes precedence when both are given.",
        ),
        'integration_id?': type('number.integer').describe(
          'Coding agent integration ID. Required for coding_agent_handoff step (unless provider is specified).',
        ),
        'provider?': type('string').describe(
          "Coding agent provider (e.g., 'github_copilot'). Alternative to integration_id for user-authenticated providers.",
        ),
        'user_context?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe('Optional user context to append to the step prompt.'),
        'repo_name?': type('string').describe(
          'Optional repository name for which to create the pull request. Do not pass a repository name to create pull requests in all relevant repositories.',
        ),
        'insert_index?': type('number.integer').describe(
          'Block index to insert at. When provided, truncates blocks after this point for retry-from-step.',
        ),
        'referrer?': type('string').describe(
          'Referrer identifying where the issue fix was triggered from.',
        ),
      }).describe('Serializer for the agent-based autofix requests.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/events/',
    sValidator('param', type({ organization_id_or_slug: 'string', issue_id: 'string' })),
    sValidator(
      'query',
      type({
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'statsPeriod?': 'string',
        'statsPeriodStart?': 'string',
        'statsPeriodEnd?': 'string',
        'environment?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sample?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'query?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/events/:event_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        issue_id: 'string',
        event_id: "'latest' | 'oldest' | 'recommended'",
      }),
    ),
    sValidator(
      'query',
      type({
        'environment?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'statsPeriod?': 'string',
        'statsPeriodStart?': 'string',
        'statsPeriodEnd?': 'string',
        'collapse?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'adjacentEvents'[]"),
        'llmFormat?': "'json' | 'markdown' | 'xml'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/external-issues/',
    sValidator('param', type({ organization_id_or_slug: 'string', issue_id: 'string' })),
    sValidator(
      'query',
      type({
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/issues/:issue_id/external-issues/:external_issue_id/',
    sValidator(
      'param',
      type({ organization_id_or_slug: 'string', issue_id: 'string', external_issue_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/hashes/',
    sValidator('param', type({ organization_id_or_slug: 'string', issue_id: 'string' })),
    sValidator(
      'query',
      type({
        'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/integrations/',
    sValidator('param', type({ organization_id_or_slug: 'string', issue_id: 'string' })),
    sValidator(
      'query',
      type({
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/integrations/:integration_id/',
    sValidator(
      'param',
      type({ organization_id_or_slug: 'string', issue_id: 'string', integration_id: 'string' }),
    ),
    sValidator('query', type({ action: "'create' | 'link'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/issues/:issue_id/integrations/:integration_id/',
    sValidator(
      'param',
      type({ organization_id_or_slug: 'string', issue_id: 'string', integration_id: 'string' }),
    ),
    sValidator(
      'json',
      type({
        externalIssue: type('string').describe(
          'The identifier or full URL of the existing external issue to link. URL support depends on the selected integration.',
        ),
        'repo?': type('string').describe(
          'The repository containing the external issue, in owner/name format. Required by GitHub, GitHub Enterprise, and Bitbucket integrations.',
        ),
        'comment?': type('string').describe(
          'An optional comment to post to the external issue when linking, if supported by the integration.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/issues/:issue_id/integrations/:integration_id/',
    sValidator(
      'param',
      type({ organization_id_or_slug: 'string', issue_id: 'string', integration_id: 'string' }),
    ),
    sValidator(
      'json',
      type({
        title: type('string').describe('The title of the external issue to create.'),
        'description?': type('string').describe(
          'The description (body) of the external issue to create.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/issues/:issue_id/integrations/:integration_id/',
    sValidator(
      'param',
      type({ organization_id_or_slug: 'string', issue_id: 'string', integration_id: 'string' }),
    ),
    sValidator(
      'query',
      type({
        externalIssue: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/tags/:key/',
    sValidator(
      'param',
      type({ issue_id: 'string', organization_id_or_slug: 'string', key: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'environment?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/tags/:key/values/',
    sValidator(
      'param',
      type({ issue_id: 'string', organization_id_or_slug: 'string', key: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'sort?': "'age' | 'count' | 'date' | 'id'",
        'environment?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/shared/issues/:share_id/',
    sValidator('param', type({ organization_id_or_slug: 'string', share_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
