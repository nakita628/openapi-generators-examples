import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const organizationsHandler = new Hono()
  .get(
    '/organizations/',
    sValidator(
      'query',
      z.object({
        owner: z.stringbool().exactOptional(),
        cursor: z.string().min(1).exactOptional(),
        query: z.string().exactOptional(),
        sortBy: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator('query', z.object({ detailed: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'json',
      z.object({
        slug: z
          .string()
          .max(50)
          .meta({ description: 'The new slug for the organization, which needs to be unique.' })
          .exactOptional(),
        name: z
          .string()
          .max(64)
          .meta({ description: 'The new name for the organization.' })
          .exactOptional(),
        isEarlyAdopter: z
          .boolean()
          .meta({
            description:
              "Specify `true` to opt-in to new features before they're released to the public.",
          })
          .exactOptional(),
        hideAiFeatures: z
          .boolean()
          .meta({ description: 'Specify `true` to hide AI features from the organization.' })
          .exactOptional(),
        defaultRole: z
          .enum(['member', 'admin', 'manager', 'owner'])
          .meta({
            description:
              'The default role new members will receive.\n\n* `member` - Member\n* `admin` - Admin\n* `manager` - Manager\n* `owner` - Owner',
          })
          .exactOptional(),
        openMembership: z
          .boolean()
          .meta({
            description: 'Specify `true` to allow organization members to freely join any team.',
          })
          .exactOptional(),
        eventsMemberAdmin: z
          .boolean()
          .meta({
            description:
              'Specify `true` to allow members to delete events (including the delete & discard action) by granting them the `event:admin` scope.',
          })
          .exactOptional(),
        alertsMemberWrite: z
          .boolean()
          .meta({
            description:
              'Specify `true` to allow members to create, edit, and delete alert rules by granting them the `alerts:write` scope.',
          })
          .exactOptional(),
        attachmentsRole: z
          .enum(['member', 'admin', 'manager', 'owner'])
          .meta({
            description:
              'The role required to download event attachments, such as native crash reports or log files.\n\n* `member` - Member\n* `admin` - Admin\n* `manager` - Manager\n* `owner` - Owner',
          })
          .exactOptional(),
        debugFilesRole: z
          .enum(['member', 'admin', 'manager', 'owner'])
          .meta({
            description:
              'The role required to download debug information files, ProGuard mappings and source maps.\n\n* `member` - Member\n* `admin` - Admin\n* `manager` - Manager\n* `owner` - Owner',
          })
          .exactOptional(),
        hasGranularReplayPermissions: z
          .boolean()
          .meta({
            description:
              'Specify `true` to enable granular replay permissions, allowing per-member access control for replay data.',
          })
          .exactOptional(),
        replayAccessMembers: z
          .array(z.int())
          .nullable()
          .meta({
            description:
              'A list of user IDs who have permission to access replay data. Requires the hasGranularReplayPermissions flag to be true to be enforced.',
          })
          .exactOptional(),
        avatarType: z
          .enum(['letter_avatar', 'upload'])
          .meta({
            description:
              'The type of display picture for the organization.\n\n* `letter_avatar` - Use initials\n* `upload` - Upload an image',
          })
          .exactOptional(),
        avatar: z
          .string()
          .meta({
            description:
              'The image to upload as the organization avatar, in base64. Required if `avatarType` is `upload`.',
          })
          .exactOptional(),
        require2FA: z
          .boolean()
          .meta({
            description:
              'Specify `true` to require and enforce two-factor authentication for all members.',
          })
          .exactOptional(),
        allowSharedIssues: z
          .boolean()
          .meta({
            description:
              'Specify `true` to allow sharing of limited details on issues to anonymous users.',
          })
          .exactOptional(),
        enhancedPrivacy: z
          .boolean()
          .meta({
            description:
              'Specify `true` to enable enhanced privacy controls to limit personally identifiable information (PII) as well as source code in things like notifications.',
          })
          .exactOptional(),
        scrapeJavaScript: z
          .boolean()
          .meta({
            description:
              'Specify `true` to allow Sentry to scrape missing JavaScript source context when possible.',
          })
          .exactOptional(),
        storeCrashReports: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(5),
            z.literal(10),
            z.literal(20),
            z.literal(50),
            z.literal(100),
            z.literal(-1),
          ])
          .meta({
            description:
              'How many native crash reports (such as Minidumps for improved processing and download in issue details) to store per issue.\n\n* `0` - Disabled\n* `1` - 1 per issue\n* `5` - 5 per issue\n* `10` - 10 per issue\n* `20` - 20 per issue\n* `50` - 50 per issue\n* `100` - 100 per issue\n* `-1` - Unlimited',
          })
          .exactOptional(),
        allowJoinRequests: z
          .boolean()
          .meta({
            description: 'Specify `true` to allow users to request to join your organization.',
          })
          .exactOptional(),
        dataScrubber: z
          .boolean()
          .meta({
            description: 'Specify `true` to require server-side data scrubbing for all projects.',
          })
          .exactOptional(),
        dataScrubberDefaults: z
          .boolean()
          .meta({
            description:
              'Specify `true` to apply the default scrubbers to prevent things like passwords and credit cards from being stored for all projects.',
          })
          .exactOptional(),
        sensitiveFields: z
          .array(z.string())
          .meta({
            description:
              'A list of additional global field names to match against when scrubbing data for all projects.',
          })
          .exactOptional(),
        safeFields: z
          .array(z.string())
          .meta({ description: 'A list of global field names which data scrubbers should ignore.' })
          .exactOptional(),
        scrubIPAddresses: z
          .boolean()
          .meta({
            description:
              'Specify `true` to prevent IP addresses from being stored for new events on all projects.',
          })
          .exactOptional(),
        relayPiiConfig: z
          .string()
          .meta({
            description:
              'Advanced data scrubbing rules that can be configured for each project as a JSON string. The new rules will only apply to new incoming events. For more details on advanced data scrubbing, see our [full documentation](/security-legal-pii/scrubbing/advanced-datascrubbing/).\n\n> Warning: Calling this endpoint with this field fully overwrites the advanced data scrubbing rules.\n\nBelow is an example of a payload for a set of advanced data scrubbing rules for masking credit card numbers from the log message (equivalent to `[Mask] [Credit card numbers] from [$message]` in the Sentry app) and removing a specific key called `foo` (equivalent to `[Remove] [Anything] from [extra.foo]` in the Sentry app):\n```json\n{\n    relayPiiConfig: "{\\"rules":{\\"0\\":{\\"type\\":\\"creditcard\\",\\"redaction\\":{\\"method\\":\\"mask\\"}},\\"1\\":{\\"type\\":\\"anything\\",\\"redaction\\":{\\"method\\":\\"remove\\"}}},\\"applications\\":{\\"$message\\":[\\"0\\"],\\"extra.foo\\":[\\"1\\"]}}"\n}\n```\n        ',
          })
          .exactOptional(),
        trustedRelays: z
          .array(z.record(z.string(), z.any()))
          .meta({
            description:
              'A list of local Relays (the name, public key, and description as a JSON) registered for the organization. This feature is only available for organizations on the Business and Enterprise plans. Read more about Relay [here](/product/relay/).\n\n                                          Below is an example of a list containing a single local Relay registered for the organization:\n                                          ```json\n                                          {\n                                            trustedRelays: [\n                                                {\n                                                    name: "my-relay",\n                                                    publicKey: "eiwr9fdruw4erfh892qy4493reyf89ur34wefd90h",\n                                                    description: "Configuration for my-relay."\n                                                }\n                                            ]\n                                          }\n                                          ```\n                                          ',
          })
          .exactOptional(),
        relayDsnEndpoint: z
          .string()
          .nullable()
          .meta({
            description:
              'A Relay base URL to use when displaying Client Key DSNs for this organization.',
          })
          .exactOptional(),
        issueAlertsThreadFlag: z
          .boolean()
          .meta({
            description:
              'Specify `true` to allow the Sentry Slack integration to post replies in threads for an Issue Alert notification. Requires a Slack integration.',
          })
          .exactOptional(),
        metricAlertsThreadFlag: z
          .boolean()
          .meta({
            description:
              'Specify `true` to allow the Sentry Slack integration to post replies in threads for a Metric Alert notification. Requires a Slack integration.',
          })
          .exactOptional(),
        cancelDeletion: z
          .boolean()
          .meta({
            description: 'Specify `true` to restore an organization that is pending deletion.',
          })
          .exactOptional(),
        apdexThreshold: z
          .int()
          .meta({
            description:
              'Deprecated. Response-time threshold in milliseconds previously used to compute Apdex.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/agents/conversations/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        project: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        environment: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        statsPeriod: z.string().exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        query: z.string().exactOptional(),
        sort: z
          .enum([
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
          ])
          .exactOptional(),
        cursor: z.string().min(1).exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/agents/conversations/:conversation_id/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), conversation_id: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        project: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        environment: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        statsPeriod: z.string().exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        cursor: z.string().min(1).exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/artifactbundle/assemble/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'json',
      z.strictObject({
        projects: z
          .array(z.string())
          .meta({ description: 'The IDs or slugs of the projects the bundle belongs to.' }),
        checksum: z
          .string()
          .regex(/^[0-9a-f]{40}$/)
          .meta({ description: 'The SHA-1 checksum of the whole bundle.' }),
        chunks: z
          .array(z.string().regex(/^[0-9a-f]{40}$/))
          .meta({
            description:
              "The SHA-1 checksums of the bundle's chunks, in order. Upload missing chunks with the chunk upload endpoint. Send an empty list to poll the bundle's state.",
          }),
        version: z
          .string()
          .regex(/^[^\/]+$/)
          .meta({ description: 'The release to associate the bundle with.' })
          .exactOptional(),
        dist: z
          .string()
          .meta({
            description: 'The distribution to associate the bundle with. Requires `version`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/available-actions/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'discord',
                'email',
                'github',
                'github_enterprise',
                'jira',
                'jira_server',
                'msteams',
                'opsgenie',
                'pagerduty',
                'seer_workflow',
                'sentry_app',
                'slack',
                'slack_staging',
                'vsts',
                'webhook',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/chunk-upload/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/chunk-upload/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'form',
      z.object({
        file: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.url()),
          )
          .meta({
            description:
              'The chunks to upload. Name each part after the SHA-1 checksum of its uncompressed content. Repeat the field for each chunk, up to `chunksPerRequest` per request.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/code-mappings/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        integrationId: z.string().exactOptional(),
        project: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        cursor: z.string().min(1).exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/code-mappings/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'json',
      z
        .object({
          repository_id: z
            .int()
            .meta({
              description: 'The ID of a repository belonging to the installed integration.',
            }),
          project_id: z
            .int()
            .meta({ description: 'The ID of the project to associate with the code mapping.' }),
          stack_root: z
            .string()
            .regex(/^[^\s'\"]+$/)
            .meta({ description: 'The path prefix to replace in stack trace filenames.' }),
          source_root: z
            .string()
            .regex(/^[^\s'\"]+$/)
            .meta({
              description: 'The repository path prefix to substitute for the stack trace prefix.',
            }),
          integration_id: z
            .int()
            .meta({
              description: 'The ID of the installed integration that provides the repository.',
            }),
          default_branch: z
            .string()
            .regex(/^(^(?![\/]))([\w\.\/-]+)(?<![\/])$/)
            .meta({
              description:
                'The default branch to use when resolving source files. May be empty for Perforce.',
            })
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
    '/organizations/:organization_id_or_slug/code-mappings/:config_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        config_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          repository_id: z
            .int()
            .meta({
              description: 'The ID of a repository belonging to the installed integration.',
            }),
          project_id: z
            .int()
            .meta({ description: 'The ID of the project to associate with the code mapping.' }),
          stack_root: z
            .string()
            .regex(/^[^\s'\"]+$/)
            .meta({ description: 'The path prefix to replace in stack trace filenames.' }),
          source_root: z
            .string()
            .regex(/^[^\s'\"]+$/)
            .meta({
              description: 'The repository path prefix to substitute for the stack trace prefix.',
            }),
          default_branch: z
            .string()
            .regex(/^(^(?![\/]))([\w\.\/-]+)(?<![\/])$/)
            .meta({
              description:
                'The default branch to use when resolving source files. May be empty for Perforce.',
            })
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
    '/organizations/:organization_id_or_slug/code-mappings/:config_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        config_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/code-mappings/bulk/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'json',
      z
        .object({
          project: z
            .union([z.int(), z.string()])
            .meta({ description: 'The ID or slug of the project to configure.' }),
          repository: z
            .string()
            .meta({ description: 'The repository name as it appears in Sentry.' }),
          mappings: z
            .array(
              z.object({
                stack_root: z
                  .string()
                  .regex(/^[^\s'\"]+$/)
                  .meta({
                    description:
                      'The path prefix to strip from matching stack frame filenames before adding sourceRoot.',
                  }),
                source_root: z
                  .string()
                  .regex(/^[^\s'\"]+$/)
                  .meta({
                    description:
                      'The repository path prefix that replaces stackRoot. For example, /app/pkg/file.py with stackRoot=/app/ and sourceRoot=src/ resolves to src/pkg/file.py.',
                  }),
              }),
            )
            .meta({
              description: 'One or more stack-root and source-root mappings (maximum 300).',
            }),
          provider: z
            .string()
            .nullable()
            .meta({
              description:
                'Optional repository provider used to disambiguate or find the repository. If no matching Sentry repository exists, the repository is created after the provider confirms it exists.',
            })
            .exactOptional(),
          default_branch: z
            .string()
            .regex(/^(^(?![\/]))([\w\.\/-]+)(?<![\/])$/)
            .meta({
              description:
                'The repository branch to use; inferred from the integration when omitted.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/codeowners-associations/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        project: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        provider: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/config/integrations/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator('query', z.object({ providerKey: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/dashboards/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'excludeFavorites',
                'excludePrebuilt',
                'onlyFavorites',
                'onlyPrebuilt',
                'owned',
                'shared',
                'showHidden',
              ]),
            ),
          )
          .exactOptional(),
        query: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        pin: z.literal('favorites').exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().min(1).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/dashboards/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'json',
      z
        .object({
          title: z
            .string()
            .max(255)
            .meta({ description: 'The user defined title for this dashboard.' }),
          id: z.string().meta({ description: "A dashboard's unique id." }).exactOptional(),
          widgets: z
            .array(
              z
                .object({
                  id: z
                    .string()
                    .meta({
                      description: 'ID of an existing widget. Omit it to create a new widget.',
                    })
                    .exactOptional(),
                  title: z
                    .string()
                    .max(255)
                    .meta({ description: 'Title of the widget.' })
                    .exactOptional(),
                  description: z
                    .string()
                    .nullable()
                    .meta({ description: 'Description of the widget.' })
                    .exactOptional(),
                  thresholds: z
                    .record(z.string(), z.any())
                    .nullable()
                    .meta({ description: "Thresholds that color the widget's values." })
                    .exactOptional(),
                  display_type: z
                    .enum([
                      'line',
                      'area',
                      'bar',
                      'table',
                      'big_number',
                      'details',
                      'categorical_bar',
                      'wheel',
                      'rage_and_dead_clicks',
                      'server_tree',
                      'text',
                      'agents_traces_table',
                      'heatmap',
                    ])
                    .meta({
                      description:
                        'How the widget is displayed, such as line, area, bar, table or big_number.\n\n* `line`\n* `area`\n* `bar`\n* `table`\n* `big_number`\n* `details`\n* `categorical_bar`\n* `wheel`\n* `rage_and_dead_clicks`\n* `server_tree`\n* `text`\n* `agents_traces_table`\n* `heatmap`',
                    })
                    .exactOptional(),
                  interval: z
                    .string()
                    .max(10)
                    .meta({ description: "Time interval for the widget's series, such as 5m." })
                    .exactOptional(),
                  queries: z
                    .array(
                      z
                        .object({
                          id: z.string().exactOptional(),
                          fields: z.array(z.string()).exactOptional(),
                          aggregates: z.array(z.string()).nullable().exactOptional(),
                          transformations: z
                            .record(z.string(), z.array(z.string()))
                            .exactOptional(),
                          columns: z.array(z.string()).nullable().exactOptional(),
                          field_aliases: z.array(z.string()).nullable().exactOptional(),
                          name: z.string().exactOptional(),
                          conditions: z.string().exactOptional(),
                          orderby: z.string().exactOptional(),
                          is_hidden: z.boolean().exactOptional(),
                          on_demand_extraction: z
                            .object({
                              extraction_state: z.string().exactOptional(),
                              enabled: z.boolean().exactOptional(),
                            })
                            .meta({
                              description:
                                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                            })
                            .exactOptional(),
                          on_demand_extraction_disabled: z.boolean().exactOptional(),
                          selected_aggregate: z.int().nullable().exactOptional(),
                          linked_dashboards: z
                            .array(
                              z
                                .object({ field: z.string(), dashboard_id: z.string() })
                                .meta({
                                  description:
                                    'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                                }),
                            )
                            .nullable()
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                        }),
                    )
                    .meta({ description: "Queries that provide the widget's data." })
                    .exactOptional(),
                  widget_type: z
                    .enum([
                      'discover',
                      'issue',
                      'metrics',
                      'error-events',
                      'transaction-like',
                      'spans',
                      'logs',
                      'tracemetrics',
                      'preprod-app-size',
                    ])
                    .nullable()
                    .meta({
                      description:
                        'Dataset the widget queries, such as error-events, spans, logs or issue.\n\n* `discover`\n* `issue`\n* `metrics`\n* `error-events`\n* `transaction-like`\n* `spans`\n* `logs`\n* `tracemetrics`\n* `preprod-app-size`',
                    })
                    .exactOptional(),
                  limit: z
                    .int()
                    .min(1)
                    .nullable()
                    .meta({ description: 'Maximum number of series or rows the widget shows.' })
                    .exactOptional(),
                  layout: z
                    .object({
                      x: z
                        .int()
                        .min(0)
                        .max(5)
                        .meta({ description: 'Column position (0-indexed).' }),
                      y: z.int().min(0).meta({ description: 'Row position (0-indexed).' }),
                      w: z
                        .int()
                        .min(1)
                        .max(6)
                        .meta({ description: 'Width in grid columns (1-6).' }),
                      h: z.int().min(1).meta({ description: 'Height in grid rows.' }),
                    })
                    .meta({
                      description:
                        'Widget grid layout position and dimensions for dashboard creation.\n\nThe dashboard uses a 6-column grid. Required keys: x, y, w, h.\nConstraints: x (0-5), y (>= 0), w (1-6), h (>= 1), and x + w <= 6.',
                    })
                    .nullable()
                    .exactOptional(),
                  axis_range: z
                    .enum(['auto', 'dataMin'])
                    .nullable()
                    .meta({
                      description: 'Y-axis range: auto or dataMin.\n\n* `auto`\n* `dataMin`',
                    })
                    .exactOptional(),
                  legend_type: z
                    .enum(['default', 'breakdown'])
                    .nullable()
                    .meta({
                      description:
                        'Legend style: default or breakdown.\n\n* `default`\n* `breakdown`',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                }),
            )
            .meta({ description: 'A json list of widgets saved in this dashboard.' })
            .exactOptional(),
          projects: z
            .array(z.int())
            .meta({ description: 'The saved projects filter for this dashboard.' })
            .exactOptional(),
          environment: z
            .array(z.string())
            .nullable()
            .meta({ description: 'The saved environment filter for this dashboard.' })
            .exactOptional(),
          period: z
            .string()
            .nullable()
            .meta({ description: 'The saved time range period for this dashboard.' })
            .exactOptional(),
          start: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({ description: 'The saved start time for this dashboard.' })
            .exactOptional(),
          end: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({ description: 'The saved end time for this dashboard.' })
            .exactOptional(),
          filters: z
            .record(z.string(), z.any())
            .meta({ description: 'The saved filters for this dashboard.' })
            .exactOptional(),
          utc: z
            .boolean()
            .meta({
              description:
                'Setting that lets you display saved time range for this dashboard in UTC.',
            })
            .exactOptional(),
          permissions: z
            .object({
              is_editable_by_everyone: z
                .boolean()
                .meta({ description: 'Whether the dashboard is editable by everyone.' }),
              teams_with_edit_access: z
                .array(z.int())
                .meta({ description: 'List of team IDs that have edit access to a dashboard.' })
                .exactOptional(),
            })
            .meta({
              description:
                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
            })
            .nullable()
            .meta({ description: 'Permissions that restrict users from editing dashboards' })
            .exactOptional(),
          query_priority: z
            .enum(['normal', 'faster'])
            .nullable()
            .meta({ description: 'The query priority\n\n* `normal`\n* `faster`' })
            .exactOptional(),
          is_favorited: z
            .boolean()
            .default(false)
            .meta({ description: 'Favorite the dashboard automatically for the request user' })
            .exactOptional(),
        })
        .meta({
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/dashboards/:dashboard_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        dashboard_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/dashboards/:dashboard_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        dashboard_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          id: z.string().meta({ description: "A dashboard's unique id." }).exactOptional(),
          title: z
            .string()
            .max(255)
            .meta({ description: 'The user-defined dashboard title.' })
            .exactOptional(),
          widgets: z
            .array(
              z
                .object({
                  id: z
                    .string()
                    .meta({
                      description: 'ID of an existing widget. Omit it to create a new widget.',
                    })
                    .exactOptional(),
                  title: z
                    .string()
                    .max(255)
                    .meta({ description: 'Title of the widget.' })
                    .exactOptional(),
                  description: z
                    .string()
                    .nullable()
                    .meta({ description: 'Description of the widget.' })
                    .exactOptional(),
                  thresholds: z
                    .record(z.string(), z.any())
                    .nullable()
                    .meta({ description: "Thresholds that color the widget's values." })
                    .exactOptional(),
                  display_type: z
                    .enum([
                      'line',
                      'area',
                      'bar',
                      'table',
                      'big_number',
                      'details',
                      'categorical_bar',
                      'wheel',
                      'rage_and_dead_clicks',
                      'server_tree',
                      'text',
                      'agents_traces_table',
                      'heatmap',
                    ])
                    .meta({
                      description:
                        'How the widget is displayed, such as line, area, bar, table or big_number.\n\n* `line`\n* `area`\n* `bar`\n* `table`\n* `big_number`\n* `details`\n* `categorical_bar`\n* `wheel`\n* `rage_and_dead_clicks`\n* `server_tree`\n* `text`\n* `agents_traces_table`\n* `heatmap`',
                    })
                    .exactOptional(),
                  interval: z
                    .string()
                    .max(10)
                    .meta({ description: "Time interval for the widget's series, such as 5m." })
                    .exactOptional(),
                  queries: z
                    .array(
                      z
                        .object({
                          id: z.string().exactOptional(),
                          fields: z.array(z.string()).exactOptional(),
                          aggregates: z.array(z.string()).nullable().exactOptional(),
                          transformations: z
                            .record(z.string(), z.array(z.string()))
                            .exactOptional(),
                          columns: z.array(z.string()).nullable().exactOptional(),
                          field_aliases: z.array(z.string()).nullable().exactOptional(),
                          name: z.string().exactOptional(),
                          conditions: z.string().exactOptional(),
                          orderby: z.string().exactOptional(),
                          is_hidden: z.boolean().exactOptional(),
                          on_demand_extraction: z
                            .object({
                              extraction_state: z.string().exactOptional(),
                              enabled: z.boolean().exactOptional(),
                            })
                            .meta({
                              description:
                                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                            })
                            .exactOptional(),
                          on_demand_extraction_disabled: z.boolean().exactOptional(),
                          selected_aggregate: z.int().nullable().exactOptional(),
                          linked_dashboards: z
                            .array(
                              z
                                .object({ field: z.string(), dashboard_id: z.string() })
                                .meta({
                                  description:
                                    'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                                }),
                            )
                            .nullable()
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                        }),
                    )
                    .meta({ description: "Queries that provide the widget's data." })
                    .exactOptional(),
                  widget_type: z
                    .enum([
                      'discover',
                      'issue',
                      'metrics',
                      'error-events',
                      'transaction-like',
                      'spans',
                      'logs',
                      'tracemetrics',
                      'preprod-app-size',
                    ])
                    .nullable()
                    .meta({
                      description:
                        'Dataset the widget queries, such as error-events, spans, logs or issue.\n\n* `discover`\n* `issue`\n* `metrics`\n* `error-events`\n* `transaction-like`\n* `spans`\n* `logs`\n* `tracemetrics`\n* `preprod-app-size`',
                    })
                    .exactOptional(),
                  limit: z
                    .int()
                    .min(1)
                    .nullable()
                    .meta({ description: 'Maximum number of series or rows the widget shows.' })
                    .exactOptional(),
                  layout: z
                    .object({
                      x: z
                        .int()
                        .min(0)
                        .max(5)
                        .meta({ description: 'Column position (0-indexed).' }),
                      y: z.int().min(0).meta({ description: 'Row position (0-indexed).' }),
                      w: z
                        .int()
                        .min(1)
                        .max(6)
                        .meta({ description: 'Width in grid columns (1-6).' }),
                      h: z.int().min(1).meta({ description: 'Height in grid rows.' }),
                      min_h: z.int().min(1).meta({ description: 'Minimum height in grid rows.' }),
                    })
                    .meta({
                      description:
                        'Widget grid layout position and dimensions.\n\nThe dashboard uses a 6-column grid. Required keys: x, y, w, h, minH.\nConstraints: x (0-5), y (>= 0), w (1-6), h (>= 1), minH (>= 1), and x + w <= 6.',
                    })
                    .nullable()
                    .meta({ description: 'Position and size of the widget on the dashboard grid.' })
                    .exactOptional(),
                  axis_range: z
                    .enum(['auto', 'dataMin'])
                    .nullable()
                    .meta({
                      description: 'Y-axis range: auto or dataMin.\n\n* `auto`\n* `dataMin`',
                    })
                    .exactOptional(),
                  legend_type: z
                    .enum(['default', 'breakdown'])
                    .nullable()
                    .meta({
                      description:
                        'Legend style: default or breakdown.\n\n* `default`\n* `breakdown`',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                }),
            )
            .meta({ description: 'A json list of widgets saved in this dashboard.' })
            .exactOptional(),
          projects: z
            .array(z.int())
            .meta({ description: 'The saved projects filter for this dashboard.' })
            .exactOptional(),
          environment: z
            .array(z.string())
            .nullable()
            .meta({ description: 'The saved environment filter for this dashboard.' })
            .exactOptional(),
          period: z
            .string()
            .nullable()
            .meta({ description: 'The saved time range period for this dashboard.' })
            .exactOptional(),
          start: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({ description: 'The saved start time for this dashboard.' })
            .exactOptional(),
          end: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({ description: 'The saved end time for this dashboard.' })
            .exactOptional(),
          filters: z
            .record(z.string(), z.any())
            .meta({ description: 'The saved filters for this dashboard.' })
            .exactOptional(),
          utc: z
            .boolean()
            .meta({
              description:
                'Setting that lets you display saved time range for this dashboard in UTC.',
            })
            .exactOptional(),
          permissions: z
            .object({
              is_editable_by_everyone: z
                .boolean()
                .meta({ description: 'Whether the dashboard is editable by everyone.' }),
              teams_with_edit_access: z
                .array(z.int())
                .meta({ description: 'List of team IDs that have edit access to a dashboard.' })
                .exactOptional(),
            })
            .meta({
              description:
                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
            })
            .nullable()
            .meta({ description: 'Permissions that restrict users from editing dashboards' })
            .exactOptional(),
          query_priority: z
            .enum(['normal', 'faster'])
            .nullable()
            .meta({ description: 'The query priority\n\n* `normal`\n* `faster`' })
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
    '/organizations/:organization_id_or_slug/dashboards/:dashboard_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        dashboard_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/dashboards/:dashboard_id/revisions/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        dashboard_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().min(1).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/dashboards/:dashboard_id/revisions/:revision_id/restore/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        dashboard_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        revision_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/detectors/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        project: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        query: z.string().exactOptional(),
        sortBy: z.string().exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        enabled: z.stringbool().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().min(1).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/detectors/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        project: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        query: z.string().exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        enabled: z.boolean().meta({ description: 'Whether to enable or disable the monitors' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/detectors/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        project: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        query: z.string().exactOptional(),
        sortBy: z.string().exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/detectors/:detector_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        detector_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/detectors/:detector_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        detector_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z
        .union([
          z
            .object({
              name: z
                .string()
                .max(200)
                .meta({ description: 'Name of the monitor.' })
                .exactOptional(),
              type: z.literal('error').exactOptional(),
              workflowIds: z
                .array(z.int())
                .meta({
                  description:
                    "The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs.",
                })
                .exactOptional(),
              dataSources: z
                .array(
                  z.xor([
                    z
                      .object({
                        query_type: z.literal(0).exactOptional(),
                        dataset: z.literal('events'),
                        query: z
                          .string()
                          .meta({
                            description:
                              'A search query to filter the events, such as `is:unresolved`.',
                          }),
                        aggregate: z.enum([
                          'count()',
                          'count_unique(user)',
                          'count_unique(dist)',
                          'count_unique(release)',
                          'count_unique(tags[sentry:user])',
                          'count_unique(tags[sentry:dist])',
                          'count_unique(tags[sentry:release])',
                        ]),
                        time_window: z
                          .int()
                          .meta({ description: 'The time window to aggregate over, in seconds.' }),
                        environment: z.string().nullable(),
                        event_types: z
                          .array(z.enum(['error', 'default']))
                          .min(1)
                          .max(2),
                        extrapolation_mode: z.string().nullable().exactOptional(),
                      })
                      .meta({ description: 'Counts error events or the users they affect.' }),
                    z
                      .object({
                        query_type: z.literal(1).exactOptional(),
                        dataset: z.literal('events_analytics_platform'),
                        query: z
                          .string()
                          .meta({
                            description:
                              'A search query to filter the events, such as `is:unresolved`.',
                          }),
                        aggregate: z
                          .string()
                          .regex(
                            /^(?:count|count_unique|avg|p50|p75|p90|p95|p99|p100|max|min|sum|epm|failure_count|failure_rate|eps|apdex|user_misery|performance_score|opportunity_score)\(.*\)$/,
                          ),
                        time_window: z
                          .int()
                          .meta({ description: 'The time window to aggregate over, in seconds.' }),
                        environment: z.string().nullable(),
                        event_types: z.array(z.literal('trace_item_span')).length(1),
                        extrapolation_mode: z.string().nullable().exactOptional(),
                      })
                      .meta({
                        description:
                          'Aggregates span attributes, such as `p95(span.duration)`. To query transaction spans, add `is_transaction:true` to `query`.',
                      }),
                    z
                      .object({
                        query_type: z.literal(1).exactOptional(),
                        dataset: z.literal('events_analytics_platform'),
                        query: z
                          .string()
                          .meta({
                            description:
                              'A search query to filter the events, such as `is:unresolved`.',
                          }),
                        aggregate: z
                          .string()
                          .regex(
                            /^(?:count|count_unique|avg|p50|p75|p90|p95|p99|max|min|sum)\(.*\)$/,
                          ),
                        time_window: z
                          .int()
                          .meta({ description: 'The time window to aggregate over, in seconds.' }),
                        environment: z.string().nullable(),
                        event_types: z.array(z.literal('trace_item_log')).length(1),
                        extrapolation_mode: z.string().nullable().exactOptional(),
                      })
                      .meta({
                        description: 'Aggregates log attributes, such as `count(message)`.',
                      }),
                    z
                      .object({
                        query_type: z.literal(1).exactOptional(),
                        dataset: z.literal('events_analytics_platform'),
                        query: z
                          .string()
                          .meta({
                            description:
                              'A search query to filter the events, such as `is:unresolved`.',
                          }),
                        aggregate: z
                          .string()
                          .regex(
                            /^(?:(?:avg|avg_if|count|count_if|count_unique|count_unique_if|max|max_if|min|min_if|opportunity_score|p50|p50_if|p75|p75_if|p90|p90_if|p95|p95_if|p99|p99_if|per_minute|per_minute_if|per_second|per_second_if|performance_score|sum|sum_if)\(.*\)|equation\|.+)$/,
                          ),
                        time_window: z
                          .int()
                          .meta({ description: 'The time window to aggregate over, in seconds.' }),
                        environment: z.string().nullable(),
                        event_types: z.array(z.literal('trace_item_metric')).length(1),
                        extrapolation_mode: z.string().nullable().exactOptional(),
                      })
                      .meta({
                        description:
                          'Aggregates an application metric. The function arguments name the metric, its type, and its unit, such as `per_second(value,metric_name,counter,-)`. An `equation|` prefix combines several aggregates.',
                      }),
                    z
                      .object({
                        query_type: z.literal(2).exactOptional(),
                        dataset: z.literal('metrics'),
                        query: z
                          .string()
                          .meta({
                            description:
                              'A search query to filter the events, such as `is:unresolved`.',
                          }),
                        aggregate: z
                          .string()
                          .regex(
                            /^percentage\([ ]*(sessions_crashed|users_crashed)[ ]*,[ ]*(sessions|users)[ ]*\)/,
                          ),
                        time_window: z
                          .int()
                          .meta({ description: 'The time window to aggregate over, in seconds.' }),
                        environment: z.string().nullable(),
                        event_types: z
                          .array(z.string())
                          .meta({ description: 'Ignored for this dataset. Send an empty list.' }),
                        extrapolation_mode: z.string().nullable().exactOptional(),
                      })
                      .meta({
                        description:
                          'Measures the percentage of crashed sessions or users, such as `percentage(sessions_crashed, sessions) AS _crash_rate_alert_aggregate`.',
                      }),
                  ]),
                )
                .meta({
                  description:
                    '\n            The data sources for the metric monitor to use based on what you want to measure.\n\n            The schema of each data source lists the `aggregate` values that its `dataset` and\n            `eventTypes` accept.\n\n            `timeWindow` is measured in seconds. Cron Monitors use schedules instead of this field.\n            Legacy metric alert rules expressed this value in minutes, so multiply a legacy value\n            by 60 when migrating it to a monitor. For example, a legacy 5-minute window becomes\n            `"timeWindow": 300`.\n\n            **Number of Errors Metric Monitor**\n            - `eventTypes`: Any of `error` or `default`.\n            ```json\n                [\n                    {\n                        "aggregate": "count()",\n                        "dataset" : "events",\n                        "environment": "prod",\n                        "eventTypes": ["default", "error"],\n                        "query": "is:unresolved",\n                        "queryType": 0,\n                        "timeWindow": 3600\n                    }\n                ]\n            ```\n\n            **Users Experiencing Errors Metric Monitor**\n            - `eventTypes`: Any of `error` or `default`.\n            ```json\n                [\n                    {\n                        "aggregate": "count_unique(tags[sentry:user])",\n                        "dataset" : "events",\n                        "environment": "prod",\n                        "eventTypes": ["default", "error"],\n                        "query": "is:unresolved",\n                        "queryType": 0,\n                        "timeWindow": 3600\n                    }\n                ]\n            ```\n\n\n            **Throughput Metric Monitor**\n            ```json\n                [\n                    {\n                        "aggregate":"count(span.duration)",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Duration Metric Monitor**\n            ```json\n                [\n                    {\n                        "aggregate":"p95(span.duration)",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Failure Rate Metric Monitor**\n            ```json\n                [\n                    {\n                        "aggregate":"failure_rate()",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Largest Contentful Paint Metric Monitor**\n            - `dataset`: Use `events_analytics_platform`. To query transaction spans, add `is_transaction:true` to `query`.\n            - `aggregate`: Valid values are `avg(measurements.lcp)`, `p50(measurements.lcp)`, `p75(measurements.lcp)`, `p95(measurements.lcp)`, `p99(measurements.lcp)`, and `p100(measurements.lcp)`.\n\n            ```json\n                [\n                    {\n                        "aggregate":"p95(measurements.lcp)",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"is_transaction:true",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Custom Metric Monitor**\n            - `dataset`: Use `events_analytics_platform`. To query transaction spans, add `is_transaction:true` to `query`.\n            - `aggregate`: Valid values are:\n            `avg(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p50(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p75(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p95(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p99(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p100(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `failure_rate()`\n            `apdex(x)`, where `x` is the value of the Apdex score.\n            `count()`\n\n            ```json\n            [\n                {\n                    "aggregate": "p75(measurements.ttfb)",\n                    "dataset": "events_analytics_platform",\n                    "environment": "prod",\n                    "queryType": 1,\n                    "eventTypes": ["trace_item_span"],\n                    "query": "is_transaction:true",\n                    "timeWindow": 3600,\n                    "extrapolationMode": "unknown"\n                }\n            ]\n            ```\n',
                })
                .exactOptional(),
              config: z.strictObject({}).exactOptional(),
              conditionGroup: z.record(z.string(), z.any()).nullable().exactOptional(),
              owner: z
                .string()
                .nullable()
                .meta({
                  description:
                    '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
                })
                .exactOptional(),
              description: z
                .string()
                .nullable()
                .meta({
                  description: 'A description of the monitor. Will be used in the resulting issue.',
                })
                .exactOptional(),
              enabled: z
                .boolean()
                .meta({ description: 'Set to False if you want to disable the monitor.' })
                .exactOptional(),
              fingerprintingRules: z.string().nullable().exactOptional(),
              resolveAge: z
                .int()
                .nullable()
                .meta({
                  description:
                    "Automatically resolve an issue if it hasn't been seen for this many hours. Set to `0` to disable auto-resolve.",
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
            }),
          z
            .object({
              name: z
                .string()
                .max(200)
                .meta({ description: 'Name of the monitor.' })
                .exactOptional(),
              type: z.literal('metric_issue').exactOptional(),
              workflowIds: z
                .array(z.int())
                .meta({
                  description:
                    "The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs.",
                })
                .exactOptional(),
              dataSources: z
                .array(
                  z
                    .object({
                      query_type: z.int().exactOptional(),
                      dataset: z.string(),
                      query: z.string(),
                      aggregate: z.string(),
                      time_window: z.int(),
                      environment: z.string().max(64).nullable(),
                      event_types: z.array(z.string()),
                      group_by: z.array(z.string().max(200)).exactOptional(),
                      extrapolation_mode: z.string().nullable().exactOptional(),
                    })
                    .meta({
                      description:
                        'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                    }),
                )
                .exactOptional(),
              config: z
                .discriminatedUnion('detectionType', [
                  z
                    .strictObject({
                      comparisonDelta: z
                        .union([
                          z.literal(300),
                          z.literal(900),
                          z.literal(3600),
                          z.literal(86400),
                          z.literal(604800),
                          z.literal(2592000),
                        ])
                        .exactOptional(),
                      detectionType: z.literal('static'),
                    })
                    .meta({ description: 'A representation of a metric detector config dict' }),
                  z
                    .strictObject({
                      comparisonDelta: z
                        .union([
                          z.literal(300),
                          z.literal(900),
                          z.literal(3600),
                          z.literal(86400),
                          z.literal(604800),
                          z.literal(2592000),
                        ])
                        .exactOptional(),
                      detectionType: z.literal('percent'),
                    })
                    .meta({ description: 'A representation of a metric detector config dict' }),
                  z
                    .strictObject({
                      comparisonDelta: z
                        .union([
                          z.literal(300),
                          z.literal(900),
                          z.literal(3600),
                          z.literal(86400),
                          z.literal(604800),
                          z.literal(2592000),
                        ])
                        .exactOptional(),
                      detectionType: z.literal('dynamic'),
                    })
                    .meta({ description: 'A representation of a metric detector config dict' }),
                ])
                .exactOptional(),
              conditionGroup: z
                .object({
                  id: z.int().exactOptional(),
                  logicType: z
                    .enum(['any', 'any-short', 'all', 'none'])
                    .meta({ description: '* `any`\n* `any-short`\n* `all`\n* `none`' }),
                  conditions: z.array(
                    z.discriminatedUnion('type', [
                      z.object({
                        id: z.int().exactOptional(),
                        conditionResult: z.union([z.literal(0), z.literal(50), z.literal(75)]),
                        type: z.enum(['gt', 'lt', 'gte', 'lte']),
                        comparison: z.number(),
                      }),
                      z.object({
                        id: z.int().exactOptional(),
                        conditionResult: z.union([z.literal(0), z.literal(50), z.literal(75)]),
                        type: z.literal('anomaly_detection'),
                        comparison: z.strictObject({
                          sensitivity: z.enum(['low', 'medium', 'high']),
                          seasonality: z.enum([
                            'auto',
                            'hourly',
                            'daily',
                            'weekly',
                            'hourly_daily',
                            'hourly_weekly',
                            'hourly_daily_weekly',
                            'daily_weekly',
                          ]),
                          thresholdType: z.union([z.literal(0), z.literal(1), z.literal(2)]),
                        }),
                      }),
                    ]),
                  ),
                })
                .meta({
                  description:
                    'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                })
                .exactOptional(),
              owner: z
                .string()
                .nullable()
                .meta({
                  description:
                    '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
                })
                .exactOptional(),
              description: z
                .string()
                .nullable()
                .meta({
                  description: 'A description of the monitor. Will be used in the resulting issue.',
                })
                .exactOptional(),
              enabled: z
                .boolean()
                .meta({ description: 'Set to False if you want to disable the monitor.' })
                .exactOptional(),
            })
            .meta({
              description:
                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
            }),
          z
            .object({
              name: z
                .string()
                .max(200)
                .meta({ description: 'Name of the monitor.' })
                .exactOptional(),
              type: z.literal('monitor_check_in_failure').exactOptional(),
              workflowIds: z
                .array(z.int())
                .meta({
                  description:
                    "The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs.",
                })
                .exactOptional(),
              dataSources: z
                .array(
                  z
                    .object({
                      name: z
                        .string()
                        .max(128)
                        .meta({ description: 'Name of the monitor. Used for notifications.' })
                        .exactOptional(),
                      slug: z
                        .string()
                        .regex(/^[-a-zA-Z0-9_]+$/)
                        .max(50)
                        .meta({
                          description: 'Uniquely identifies your monitor within your organization.',
                        })
                        .exactOptional(),
                      status: z.string().exactOptional(),
                      owner: z.string().nullable().exactOptional(),
                      is_muted: z.boolean().exactOptional(),
                      config: z.record(z.string(), z.any()),
                    })
                    .meta({
                      description:
                        'Data source validator for cron monitors.\n\nThis handles creating/updating the Monitor when a detector is created/updated.',
                    }),
                )
                .exactOptional(),
              config: z.object({}).exactOptional(),
              conditionGroup: z
                .object({
                  id: z.int().exactOptional(),
                  logicType: z
                    .enum(['any', 'any-short', 'all', 'none'])
                    .meta({ description: '* `any`\n* `any-short`\n* `all`\n* `none`' }),
                  conditions: z.array(z.any()).exactOptional(),
                })
                .meta({
                  description:
                    'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                })
                .meta({
                  description:
                    '\n            Issue detection configuration for when to create an issue and at what priority level.\n\n\n            - `logicType`: `any`\n            - `type`: Any of `gt` (greater than), `gte` (greater than or equal), `lt` (less than), `lte` (less than or equal), or `anomaly_detection` (dynamic)\n            - `comparison`: Any positive integer. This is threshold that must be crossed for the monitor to create an issue, e.g. "Create a metric issue when there are more than 5 unresolved error events".\n                - If creating a **change** monitor, `comparison` is the current value as a percentage of the value `comparisonDelta` seconds earlier, not the size of the change. For example, use `120` with `gt` for 20% higher, or `70` with `lt` for 30% lower.\n                - If creating a **dynamic** monitor, see the options below.\n                    - `seasonality`: `auto`\n                    - `sensitivity`: Level of responsiveness. Options are one of `low`, `medium`, or `high`\n                    - `thresholdType`: If you want to be alerted to anomalies that are moving above, below, or in both directions in relation to your threshold.\n                        - `0`: Above\n                        - `1`: Below\n                        - `2`: Above and below\n\n            - `conditionResult`: The issue state change when the threshold is crossed.\n                - `75`: High priority\n                - `50`: Low priority\n                - `0`: Resolved\n\n\n            **Threshold Monitor**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "gt",\n                        "comparison": 10,\n                        "conditionResult": 75\n                    },\n                    {\n                        "type": "lte",\n                        "comparison": 10,\n                        "conditionResult": 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Change Monitor** (20% higher than `comparisonDelta` seconds earlier)\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "gt",\n                        "comparison": 120,\n                        "conditionResult": 75\n                    },\n                    {\n                        "type": "lte",\n                        "comparison": 120,\n                        "conditionResult": 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Threshold Monitor with Medium Priority**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        type: "gt",\n                        comparison: 5,\n                        conditionResult: 75\n                    },\n                    {\n                        type: "gt",\n                        comparison: 2,\n                        conditionResult: 50\n                    },\n                    {\n                        type: "lte",\n                        comparison: 2,\n                        conditionResult: 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Dynamic Monitor**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "anomaly_detection",\n                        "comparison": {\n                            "seasonality": "auto",\n                            "sensitivity": "medium",\n                            "thresholdType": 2\n                        },\n                        "conditionResult": 75\n                    }\n                ],\n                "actions": []\n            ```\n        ',
                })
                .exactOptional(),
              owner: z
                .string()
                .nullable()
                .meta({
                  description:
                    '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
                })
                .exactOptional(),
              description: z
                .string()
                .nullable()
                .meta({
                  description: 'A description of the monitor. Will be used in the resulting issue.',
                })
                .exactOptional(),
              enabled: z
                .boolean()
                .meta({ description: 'Set to False if you want to disable the monitor.' })
                .exactOptional(),
            })
            .meta({
              description:
                'Validator for monitor incident detection configuration.\n\nThis is a lightweight validator that delegates Monitor creation/update to the\ndata_source field (MonitorDataSourceValidator).',
            }),
          z
            .object({
              name: z
                .string()
                .max(200)
                .meta({ description: 'Name of the monitor.' })
                .exactOptional(),
              type: z.literal('preprod_size_analysis').exactOptional(),
              workflowIds: z
                .array(z.int())
                .meta({
                  description:
                    "The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs.",
                })
                .exactOptional(),
              dataSources: z
                .array(
                  z.xor([
                    z
                      .object({
                        query_type: z.literal(0).exactOptional(),
                        dataset: z.literal('events'),
                        query: z
                          .string()
                          .meta({
                            description:
                              'A search query to filter the events, such as `is:unresolved`.',
                          }),
                        aggregate: z.enum([
                          'count()',
                          'count_unique(user)',
                          'count_unique(dist)',
                          'count_unique(release)',
                          'count_unique(tags[sentry:user])',
                          'count_unique(tags[sentry:dist])',
                          'count_unique(tags[sentry:release])',
                        ]),
                        time_window: z
                          .int()
                          .meta({ description: 'The time window to aggregate over, in seconds.' }),
                        environment: z.string().nullable(),
                        event_types: z
                          .array(z.enum(['error', 'default']))
                          .min(1)
                          .max(2),
                        extrapolation_mode: z.string().nullable().exactOptional(),
                      })
                      .meta({ description: 'Counts error events or the users they affect.' }),
                    z
                      .object({
                        query_type: z.literal(1).exactOptional(),
                        dataset: z.literal('events_analytics_platform'),
                        query: z
                          .string()
                          .meta({
                            description:
                              'A search query to filter the events, such as `is:unresolved`.',
                          }),
                        aggregate: z
                          .string()
                          .regex(
                            /^(?:count|count_unique|avg|p50|p75|p90|p95|p99|p100|max|min|sum|epm|failure_count|failure_rate|eps|apdex|user_misery|performance_score|opportunity_score)\(.*\)$/,
                          ),
                        time_window: z
                          .int()
                          .meta({ description: 'The time window to aggregate over, in seconds.' }),
                        environment: z.string().nullable(),
                        event_types: z.array(z.literal('trace_item_span')).length(1),
                        extrapolation_mode: z.string().nullable().exactOptional(),
                      })
                      .meta({
                        description:
                          'Aggregates span attributes, such as `p95(span.duration)`. To query transaction spans, add `is_transaction:true` to `query`.',
                      }),
                    z
                      .object({
                        query_type: z.literal(1).exactOptional(),
                        dataset: z.literal('events_analytics_platform'),
                        query: z
                          .string()
                          .meta({
                            description:
                              'A search query to filter the events, such as `is:unresolved`.',
                          }),
                        aggregate: z
                          .string()
                          .regex(
                            /^(?:count|count_unique|avg|p50|p75|p90|p95|p99|max|min|sum)\(.*\)$/,
                          ),
                        time_window: z
                          .int()
                          .meta({ description: 'The time window to aggregate over, in seconds.' }),
                        environment: z.string().nullable(),
                        event_types: z.array(z.literal('trace_item_log')).length(1),
                        extrapolation_mode: z.string().nullable().exactOptional(),
                      })
                      .meta({
                        description: 'Aggregates log attributes, such as `count(message)`.',
                      }),
                    z
                      .object({
                        query_type: z.literal(1).exactOptional(),
                        dataset: z.literal('events_analytics_platform'),
                        query: z
                          .string()
                          .meta({
                            description:
                              'A search query to filter the events, such as `is:unresolved`.',
                          }),
                        aggregate: z
                          .string()
                          .regex(
                            /^(?:(?:avg|avg_if|count|count_if|count_unique|count_unique_if|max|max_if|min|min_if|opportunity_score|p50|p50_if|p75|p75_if|p90|p90_if|p95|p95_if|p99|p99_if|per_minute|per_minute_if|per_second|per_second_if|performance_score|sum|sum_if)\(.*\)|equation\|.+)$/,
                          ),
                        time_window: z
                          .int()
                          .meta({ description: 'The time window to aggregate over, in seconds.' }),
                        environment: z.string().nullable(),
                        event_types: z.array(z.literal('trace_item_metric')).length(1),
                        extrapolation_mode: z.string().nullable().exactOptional(),
                      })
                      .meta({
                        description:
                          'Aggregates an application metric. The function arguments name the metric, its type, and its unit, such as `per_second(value,metric_name,counter,-)`. An `equation|` prefix combines several aggregates.',
                      }),
                    z
                      .object({
                        query_type: z.literal(2).exactOptional(),
                        dataset: z.literal('metrics'),
                        query: z
                          .string()
                          .meta({
                            description:
                              'A search query to filter the events, such as `is:unresolved`.',
                          }),
                        aggregate: z
                          .string()
                          .regex(
                            /^percentage\([ ]*(sessions_crashed|users_crashed)[ ]*,[ ]*(sessions|users)[ ]*\)/,
                          ),
                        time_window: z
                          .int()
                          .meta({ description: 'The time window to aggregate over, in seconds.' }),
                        environment: z.string().nullable(),
                        event_types: z
                          .array(z.string())
                          .meta({ description: 'Ignored for this dataset. Send an empty list.' }),
                        extrapolation_mode: z.string().nullable().exactOptional(),
                      })
                      .meta({
                        description:
                          'Measures the percentage of crashed sessions or users, such as `percentage(sessions_crashed, sessions) AS _crash_rate_alert_aggregate`.',
                      }),
                  ]),
                )
                .meta({
                  description:
                    '\n            The data sources for the metric monitor to use based on what you want to measure.\n\n            The schema of each data source lists the `aggregate` values that its `dataset` and\n            `eventTypes` accept.\n\n            `timeWindow` is measured in seconds. Cron Monitors use schedules instead of this field.\n            Legacy metric alert rules expressed this value in minutes, so multiply a legacy value\n            by 60 when migrating it to a monitor. For example, a legacy 5-minute window becomes\n            `"timeWindow": 300`.\n\n            **Number of Errors Metric Monitor**\n            - `eventTypes`: Any of `error` or `default`.\n            ```json\n                [\n                    {\n                        "aggregate": "count()",\n                        "dataset" : "events",\n                        "environment": "prod",\n                        "eventTypes": ["default", "error"],\n                        "query": "is:unresolved",\n                        "queryType": 0,\n                        "timeWindow": 3600\n                    }\n                ]\n            ```\n\n            **Users Experiencing Errors Metric Monitor**\n            - `eventTypes`: Any of `error` or `default`.\n            ```json\n                [\n                    {\n                        "aggregate": "count_unique(tags[sentry:user])",\n                        "dataset" : "events",\n                        "environment": "prod",\n                        "eventTypes": ["default", "error"],\n                        "query": "is:unresolved",\n                        "queryType": 0,\n                        "timeWindow": 3600\n                    }\n                ]\n            ```\n\n\n            **Throughput Metric Monitor**\n            ```json\n                [\n                    {\n                        "aggregate":"count(span.duration)",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Duration Metric Monitor**\n            ```json\n                [\n                    {\n                        "aggregate":"p95(span.duration)",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Failure Rate Metric Monitor**\n            ```json\n                [\n                    {\n                        "aggregate":"failure_rate()",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Largest Contentful Paint Metric Monitor**\n            - `dataset`: Use `events_analytics_platform`. To query transaction spans, add `is_transaction:true` to `query`.\n            - `aggregate`: Valid values are `avg(measurements.lcp)`, `p50(measurements.lcp)`, `p75(measurements.lcp)`, `p95(measurements.lcp)`, `p99(measurements.lcp)`, and `p100(measurements.lcp)`.\n\n            ```json\n                [\n                    {\n                        "aggregate":"p95(measurements.lcp)",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"is_transaction:true",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Custom Metric Monitor**\n            - `dataset`: Use `events_analytics_platform`. To query transaction spans, add `is_transaction:true` to `query`.\n            - `aggregate`: Valid values are:\n            `avg(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p50(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p75(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p95(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p99(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p100(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `failure_rate()`\n            `apdex(x)`, where `x` is the value of the Apdex score.\n            `count()`\n\n            ```json\n            [\n                {\n                    "aggregate": "p75(measurements.ttfb)",\n                    "dataset": "events_analytics_platform",\n                    "environment": "prod",\n                    "queryType": 1,\n                    "eventTypes": ["trace_item_span"],\n                    "query": "is_transaction:true",\n                    "timeWindow": 3600,\n                    "extrapolationMode": "unknown"\n                }\n            ]\n            ```\n',
                })
                .exactOptional(),
              config: z
                .strictObject({
                  thresholdType: z
                    .enum(['absolute_diff', 'absolute', 'relative_diff'])
                    .meta({ description: 'The type of threshold to apply' }),
                  measurement: z
                    .enum(['install_size', 'download_size'])
                    .meta({ description: 'The measurement to track' }),
                  query: z
                    .string()
                    .meta({ description: 'Search query to filter which artifacts are monitored' })
                    .exactOptional(),
                })
                .meta({ description: 'Configuration for preprod static analysis detector' })
                .exactOptional(),
              conditionGroup: z
                .object({
                  id: z.int().exactOptional(),
                  logicType: z
                    .enum(['any', 'any-short', 'all', 'none'])
                    .meta({ description: '* `any`\n* `any-short`\n* `all`\n* `none`' }),
                  conditions: z.array(z.any()).exactOptional(),
                })
                .meta({
                  description:
                    'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                })
                .meta({
                  description:
                    '\n            Issue detection configuration for when to create an issue and at what priority level.\n\n\n            - `logicType`: `any`\n            - `type`: Any of `gt` (greater than), `gte` (greater than or equal), `lt` (less than), `lte` (less than or equal), or `anomaly_detection` (dynamic)\n            - `comparison`: Any positive integer. This is threshold that must be crossed for the monitor to create an issue, e.g. "Create a metric issue when there are more than 5 unresolved error events".\n                - If creating a **change** monitor, `comparison` is the current value as a percentage of the value `comparisonDelta` seconds earlier, not the size of the change. For example, use `120` with `gt` for 20% higher, or `70` with `lt` for 30% lower.\n                - If creating a **dynamic** monitor, see the options below.\n                    - `seasonality`: `auto`\n                    - `sensitivity`: Level of responsiveness. Options are one of `low`, `medium`, or `high`\n                    - `thresholdType`: If you want to be alerted to anomalies that are moving above, below, or in both directions in relation to your threshold.\n                        - `0`: Above\n                        - `1`: Below\n                        - `2`: Above and below\n\n            - `conditionResult`: The issue state change when the threshold is crossed.\n                - `75`: High priority\n                - `50`: Low priority\n                - `0`: Resolved\n\n\n            **Threshold Monitor**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "gt",\n                        "comparison": 10,\n                        "conditionResult": 75\n                    },\n                    {\n                        "type": "lte",\n                        "comparison": 10,\n                        "conditionResult": 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Change Monitor** (20% higher than `comparisonDelta` seconds earlier)\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "gt",\n                        "comparison": 120,\n                        "conditionResult": 75\n                    },\n                    {\n                        "type": "lte",\n                        "comparison": 120,\n                        "conditionResult": 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Threshold Monitor with Medium Priority**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        type: "gt",\n                        comparison: 5,\n                        conditionResult: 75\n                    },\n                    {\n                        type: "gt",\n                        comparison: 2,\n                        conditionResult: 50\n                    },\n                    {\n                        type: "lte",\n                        comparison: 2,\n                        conditionResult: 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Dynamic Monitor**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "anomaly_detection",\n                        "comparison": {\n                            "seasonality": "auto",\n                            "sensitivity": "medium",\n                            "thresholdType": 2\n                        },\n                        "conditionResult": 75\n                    }\n                ],\n                "actions": []\n            ```\n        ',
                })
                .exactOptional(),
              owner: z
                .string()
                .nullable()
                .meta({
                  description:
                    '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
                })
                .exactOptional(),
              description: z
                .string()
                .nullable()
                .meta({
                  description: 'A description of the monitor. Will be used in the resulting issue.',
                })
                .exactOptional(),
              enabled: z
                .boolean()
                .meta({ description: 'Set to False if you want to disable the monitor.' })
                .exactOptional(),
            })
            .meta({
              description:
                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
            }),
          z
            .object({
              name: z
                .string()
                .max(200)
                .meta({ description: 'Name of the monitor.' })
                .exactOptional(),
              type: z.literal('uptime_domain_failure').exactOptional(),
              workflowIds: z
                .array(z.int())
                .meta({
                  description:
                    "The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs.",
                })
                .exactOptional(),
              dataSources: z
                .array(
                  z
                    .object({
                      url: z.url().max(255),
                      headers: z
                        .record(z.string(), z.any())
                        .meta({ description: 'Additional headers to send with the check request.' })
                        .exactOptional(),
                      timeout_ms: z
                        .int()
                        .min(1000)
                        .max(60000)
                        .meta({
                          description:
                            'The number of milliseconds the request will wait for a response before timing-out.',
                        }),
                      method: z
                        .enum(['GET', 'POST', 'HEAD', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'])
                        .meta({
                          description:
                            'The HTTP method used to make the check request.\n\n* `GET`\n* `POST`\n* `HEAD`\n* `PUT`\n* `DELETE`\n* `PATCH`\n* `OPTIONS`',
                        })
                        .exactOptional(),
                      trace_sampling: z
                        .boolean()
                        .default(false)
                        .meta({
                          description:
                            'When enabled allows check requets to be considered for dowstream performance tracing.',
                        })
                        .exactOptional(),
                      response_capture_enabled: z
                        .boolean()
                        .default(true)
                        .meta({
                          description:
                            'When enabled, response body and headers will be captured on check failures.',
                        })
                        .exactOptional(),
                      body: z
                        .string()
                        .nullable()
                        .meta({ description: 'The body to send with the check request.' })
                        .exactOptional(),
                      interval_seconds: z
                        .union([
                          z.literal(60),
                          z.literal(300),
                          z.literal(600),
                          z.literal(1200),
                          z.literal(1800),
                          z.literal(3600),
                        ])
                        .meta({
                          description:
                            'Time in seconds between uptime checks.\n\n* `60` - 1 minute\n* `300` - 5 minutes\n* `600` - 10 minutes\n* `1200` - 20 minutes\n* `1800` - 30 minutes\n* `3600` - 1 hour',
                        }),
                      assertion: z
                        .record(z.string(), z.any())
                        .nullable()
                        .meta({ description: 'The assertion to send with the check request.' })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                    }),
                )
                .exactOptional(),
              config: z
                .strictObject({
                  mode: z.union([z.literal(1), z.literal(2), z.literal(3)]),
                  environment: z.string().nullable(),
                  recoveryThreshold: z
                    .int()
                    .min(1)
                    .meta({
                      description:
                        'Number of consecutive successful checks required to mark monitor as recovered',
                    }),
                  downtimeThreshold: z
                    .int()
                    .min(1)
                    .meta({
                      description:
                        'Number of consecutive failed checks required to mark monitor as down',
                    }),
                })
                .meta({ description: 'A representation of an uptime alert' })
                .exactOptional(),
              conditionGroup: z
                .object({
                  id: z.int().exactOptional(),
                  logicType: z
                    .enum(['any', 'any-short', 'all', 'none'])
                    .meta({ description: '* `any`\n* `any-short`\n* `all`\n* `none`' }),
                  conditions: z.array(z.any()).exactOptional(),
                })
                .meta({
                  description:
                    'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                })
                .meta({
                  description:
                    '\n            Issue detection configuration for when to create an issue and at what priority level.\n\n\n            - `logicType`: `any`\n            - `type`: Any of `gt` (greater than), `gte` (greater than or equal), `lt` (less than), `lte` (less than or equal), or `anomaly_detection` (dynamic)\n            - `comparison`: Any positive integer. This is threshold that must be crossed for the monitor to create an issue, e.g. "Create a metric issue when there are more than 5 unresolved error events".\n                - If creating a **change** monitor, `comparison` is the current value as a percentage of the value `comparisonDelta` seconds earlier, not the size of the change. For example, use `120` with `gt` for 20% higher, or `70` with `lt` for 30% lower.\n                - If creating a **dynamic** monitor, see the options below.\n                    - `seasonality`: `auto`\n                    - `sensitivity`: Level of responsiveness. Options are one of `low`, `medium`, or `high`\n                    - `thresholdType`: If you want to be alerted to anomalies that are moving above, below, or in both directions in relation to your threshold.\n                        - `0`: Above\n                        - `1`: Below\n                        - `2`: Above and below\n\n            - `conditionResult`: The issue state change when the threshold is crossed.\n                - `75`: High priority\n                - `50`: Low priority\n                - `0`: Resolved\n\n\n            **Threshold Monitor**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "gt",\n                        "comparison": 10,\n                        "conditionResult": 75\n                    },\n                    {\n                        "type": "lte",\n                        "comparison": 10,\n                        "conditionResult": 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Change Monitor** (20% higher than `comparisonDelta` seconds earlier)\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "gt",\n                        "comparison": 120,\n                        "conditionResult": 75\n                    },\n                    {\n                        "type": "lte",\n                        "comparison": 120,\n                        "conditionResult": 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Threshold Monitor with Medium Priority**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        type: "gt",\n                        comparison: 5,\n                        conditionResult: 75\n                    },\n                    {\n                        type: "gt",\n                        comparison: 2,\n                        conditionResult: 50\n                    },\n                    {\n                        type: "lte",\n                        comparison: 2,\n                        conditionResult: 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Dynamic Monitor**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "anomaly_detection",\n                        "comparison": {\n                            "seasonality": "auto",\n                            "sensitivity": "medium",\n                            "thresholdType": 2\n                        },\n                        "conditionResult": 75\n                    }\n                ],\n                "actions": []\n            ```\n        ',
                })
                .exactOptional(),
              owner: z
                .string()
                .nullable()
                .meta({
                  description:
                    '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
                })
                .exactOptional(),
              description: z
                .string()
                .nullable()
                .meta({
                  description: 'A description of the monitor. Will be used in the resulting issue.',
                })
                .exactOptional(),
              enabled: z
                .boolean()
                .meta({ description: 'Set to False if you want to disable the monitor.' })
                .exactOptional(),
            })
            .meta({
              description:
                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
            }),
        ])
        .meta({
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/detectors/:detector_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        detector_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/discover/saved/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().min(1).exactOptional(),
        query: z.string().exactOptional(),
        sortBy: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/discover/saved/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'json',
      z.object({
        name: z.string().max(255).meta({ description: 'The user-defined saved query name.' }),
        projects: z
          .array(z.int())
          .meta({ description: 'The saved projects filter for this query.' })
          .exactOptional(),
        queryDataset: z
          .enum(['discover', 'error-events', 'transaction-like'])
          .default('error-events')
          .meta({
            description:
              'The dataset you would like to query. Note: `discover` is a **deprecated** value. The allowed values are: `error-events`, `transaction-like`\n\n* `discover`\n* `error-events`\n* `transaction-like`',
          })
          .exactOptional(),
        start: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'The saved start time for this saved query.' })
          .exactOptional(),
        end: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'The saved end time for this saved query.' })
          .exactOptional(),
        range: z
          .string()
          .nullable()
          .meta({ description: 'The saved time range period for this saved query.' })
          .exactOptional(),
        fields: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'The fields, functions, or equations that can be requested for the query. At most 20 fields can be selected per request. Each field can be one of the following types:\n- A built-in key field. See possible fields in the [properties table](/product/sentry-basics/search/searchable-properties/#properties-table), under any field that is an event property.\n    - example: `field=transaction`\n- A tag. Tags should use the `tag[]` formatting to avoid ambiguity with any fields\n    - example: `field=tag[isEnterprise]`\n- A function which will be in the format of `function_name(parameters,...)`. See possible functions in the [query builder documentation](/product/discover-queries/query-builder/#stacking-functions).\n    - when a function is included, Discover will group by any tags or fields\n    - example: `field=count_if(transaction.duration,greater,300)`\n- An equation when prefixed with `equation|`. Read more about [equations here](/product/discover-queries/query-builder/query-equations/).\n    - example: `field=equation|count_if(transaction.duration,greater,300) / count() * 100`\n',
          })
          .exactOptional(),
        orderby: z
          .string()
          .nullable()
          .meta({
            description:
              'How to order the query results. Must be something in the `field` list, excluding equations.',
          })
          .exactOptional(),
        rollup: z
          .int()
          .nullable()
          .meta({ description: 'Time-bucket granularity in seconds for the saved query.' })
          .exactOptional(),
        aggregations: z
          .array(z.array(z.any()))
          .nullable()
          .meta({
            description:
              'Aggregate functions to apply, each as a `[function, column, alias]` triple.',
          })
          .exactOptional(),
        groupby: z
          .array(z.string())
          .nullable()
          .meta({ description: 'Columns to group results by.' })
          .exactOptional(),
        conditions: z
          .array(z.array(z.any()))
          .nullable()
          .meta({ description: 'Filter conditions, each as a `[column, operator, value]` triple.' })
          .exactOptional(),
        limit: z
          .int()
          .min(0)
          .max(1000)
          .nullable()
          .meta({ description: 'Maximum number of rows to return, from `0` to `1000`.' })
          .exactOptional(),
        version: z
          .int()
          .min(1)
          .max(2)
          .nullable()
          .meta({
            description:
              'Saved query schema version. `1` for the legacy shape, `2` for the current one.',
          })
          .exactOptional(),
        environment: z
          .array(z.string())
          .nullable()
          .meta({ description: 'The name of environments to filter by.' })
          .exactOptional(),
        query: z
          .string()
          .nullable()
          .meta({
            description: 'Filters results by using [query syntax](/product/sentry-basics/search/).',
          })
          .exactOptional(),
        widths: z
          .array(z.string())
          .nullable()
          .meta({ description: "Rendered column widths, in the same order as the query's fields." })
          .exactOptional(),
        yAxis: z
          .array(z.string())
          .nullable()
          .meta({ description: 'Aggregate functions to be plotted on the chart.' })
          .exactOptional(),
        display: z
          .string()
          .nullable()
          .meta({
            description:
              'Visualization type for saved query chart. Allowed values are:\n- default\n- previous\n- top5\n- daily\n- dailytop5\n- bar\n',
          })
          .exactOptional(),
        topEvents: z
          .int()
          .min(1)
          .max(10)
          .nullable()
          .meta({ description: "Number of top events' timeseries to be visualized." })
          .exactOptional(),
        interval: z
          .string()
          .nullable()
          .meta({ description: 'Resolution of the time series.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/discover/saved/:query_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        query_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/discover/saved/:query_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        query_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: z.string().max(255).meta({ description: 'The user-defined saved query name.' }),
        projects: z
          .array(z.int())
          .meta({ description: 'The saved projects filter for this query.' })
          .exactOptional(),
        queryDataset: z
          .enum(['discover', 'error-events', 'transaction-like'])
          .default('error-events')
          .meta({
            description:
              'The dataset you would like to query. Note: `discover` is a **deprecated** value. The allowed values are: `error-events`, `transaction-like`\n\n* `discover`\n* `error-events`\n* `transaction-like`',
          })
          .exactOptional(),
        start: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'The saved start time for this saved query.' })
          .exactOptional(),
        end: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'The saved end time for this saved query.' })
          .exactOptional(),
        range: z
          .string()
          .nullable()
          .meta({ description: 'The saved time range period for this saved query.' })
          .exactOptional(),
        fields: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'The fields, functions, or equations that can be requested for the query. At most 20 fields can be selected per request. Each field can be one of the following types:\n- A built-in key field. See possible fields in the [properties table](/product/sentry-basics/search/searchable-properties/#properties-table), under any field that is an event property.\n    - example: `field=transaction`\n- A tag. Tags should use the `tag[]` formatting to avoid ambiguity with any fields\n    - example: `field=tag[isEnterprise]`\n- A function which will be in the format of `function_name(parameters,...)`. See possible functions in the [query builder documentation](/product/discover-queries/query-builder/#stacking-functions).\n    - when a function is included, Discover will group by any tags or fields\n    - example: `field=count_if(transaction.duration,greater,300)`\n- An equation when prefixed with `equation|`. Read more about [equations here](/product/discover-queries/query-builder/query-equations/).\n    - example: `field=equation|count_if(transaction.duration,greater,300) / count() * 100`\n',
          })
          .exactOptional(),
        orderby: z
          .string()
          .nullable()
          .meta({
            description:
              'How to order the query results. Must be something in the `field` list, excluding equations.',
          })
          .exactOptional(),
        rollup: z
          .int()
          .nullable()
          .meta({ description: 'Time-bucket granularity in seconds for the saved query.' })
          .exactOptional(),
        aggregations: z
          .array(z.array(z.any()))
          .nullable()
          .meta({
            description:
              'Aggregate functions to apply, each as a `[function, column, alias]` triple.',
          })
          .exactOptional(),
        groupby: z
          .array(z.string())
          .nullable()
          .meta({ description: 'Columns to group results by.' })
          .exactOptional(),
        conditions: z
          .array(z.array(z.any()))
          .nullable()
          .meta({ description: 'Filter conditions, each as a `[column, operator, value]` triple.' })
          .exactOptional(),
        limit: z
          .int()
          .min(0)
          .max(1000)
          .nullable()
          .meta({ description: 'Maximum number of rows to return, from `0` to `1000`.' })
          .exactOptional(),
        version: z
          .int()
          .min(1)
          .max(2)
          .nullable()
          .meta({
            description:
              'Saved query schema version. `1` for the legacy shape, `2` for the current one.',
          })
          .exactOptional(),
        environment: z
          .array(z.string())
          .nullable()
          .meta({ description: 'The name of environments to filter by.' })
          .exactOptional(),
        query: z
          .string()
          .nullable()
          .meta({
            description: 'Filters results by using [query syntax](/product/sentry-basics/search/).',
          })
          .exactOptional(),
        widths: z
          .array(z.string())
          .nullable()
          .meta({ description: "Rendered column widths, in the same order as the query's fields." })
          .exactOptional(),
        yAxis: z
          .array(z.string())
          .nullable()
          .meta({ description: 'Aggregate functions to be plotted on the chart.' })
          .exactOptional(),
        display: z
          .string()
          .nullable()
          .meta({
            description:
              'Visualization type for saved query chart. Allowed values are:\n- default\n- previous\n- top5\n- daily\n- dailytop5\n- bar\n',
          })
          .exactOptional(),
        topEvents: z
          .int()
          .min(1)
          .max(10)
          .nullable()
          .meta({ description: "Number of top events' timeseries to be visualized." })
          .exactOptional(),
        interval: z
          .string()
          .nullable()
          .meta({ description: 'Resolution of the time series.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/discover/saved/:query_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        query_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/dsn-lookup/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator('query', z.object({ dsn: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/environments/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        visibility: z.enum(['all', 'hidden', 'visible']).default('visible').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/eventids/:event_id/',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), event_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/events/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        field: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        dataset: z.enum([
          'errors',
          'logs',
          'profile_functions',
          'spans',
          'tracemetrics',
          'uptime_results',
        ]),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        environment: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        referrer: z.string().exactOptional(),
        project: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        statsPeriod: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        query: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        allowAggregateConditions: z.stringbool().exactOptional(),
        cursor: z.string().min(1).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/events-dropped/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        dataset: z.enum([
          'errors',
          'logs',
          'profile_functions',
          'spans',
          'tracemetrics',
          'uptime_results',
        ]),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        environment: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        project: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        statsPeriod: z.string().exactOptional(),
        interval: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.string().regex(/^\d+[smhdw]?$/),
          ])
          .exactOptional(),
        outcome: z
          .enum([
            'filtered',
            'rate_limited',
            'invalid',
            'abuse',
            'client_discard',
            'cardinality_limited',
          ])
          .exactOptional(),
        reason: z.string().min(1).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/events-timeseries/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        dataset: z.enum([
          'errors',
          'logs',
          'profile_functions',
          'spans',
          'tracemetrics',
          'uptime_results',
        ]),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        environment: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        project: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        statsPeriod: z.string().exactOptional(),
        topEvents: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        comparisonDelta: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        interval: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.string().regex(/^\d+[smhdw]?$/),
          ])
          .exactOptional(),
        sort: z.string().exactOptional(),
        groupBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        yAxis: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'transformations[0]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        query: z.string().exactOptional(),
        disableAggregateExtrapolation: z.enum(['0', '1']).exactOptional(),
        preventMetricAggregates: z.enum(['0', '1']).exactOptional(),
        excludeOther: z.enum(['0', '1']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/external-users/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'json',
      z
        .object({
          user_id: z.int().meta({ description: 'The user ID in Sentry.' }),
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
          id: z.int().meta({ description: 'The external actor ID.', readOnly: true }),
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
    '/organizations/:organization_id_or_slug/external-users/:external_user_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        external_user_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          user_id: z.int().meta({ description: 'The user ID in Sentry.' }),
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
          id: z.int().meta({ description: 'The external actor ID.', readOnly: true }),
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
    '/organizations/:organization_id_or_slug/external-users/:external_user_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        external_user_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/flags/logs/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        statsPeriod: z.string().exactOptional(),
        statsPeriodStart: z.string().exactOptional(),
        statsPeriodEnd: z.string().exactOptional(),
        flag: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        provider: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum(['flagpole', 'generic', 'launchdarkly', 'statsig', 'unknown', 'unleash']),
            ),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().min(1).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/flags/logs/:flag_log_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        flag_log_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/forwarding/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/forwarding/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'json',
      z.object({
        organization_id: z
          .int()
          .meta({ description: 'The ID of the organization related to the data forwarder.' }),
        provider: z
          .enum(['segment', 'sqs', 'splunk'])
          .meta({
            description:
              'The provider of the data forwarder. One of "segment", "sqs", or "splunk".\n\n* `segment` - Segment\n* `sqs` - Amazon SQS\n* `splunk` - Splunk',
          }),
        is_enabled: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether the data forwarder is enabled.' })
          .exactOptional(),
        enroll_new_projects: z
          .boolean()
          .default(false)
          .meta({
            description: "Whether to enroll new projects automatically, after they're created.",
          })
          .exactOptional(),
        config: z
          .record(z.string(), z.string())
          .meta({
            description:
              "The configuration for the data forwarder, specific to the provider type. \nFor a 'sqs' provider, the required keys are queue_url, region, access_key, secret_key. If using a FIFO queue, you must also provide a message_group_id, though s3_bucket is optional. \nFor a 'segment' provider, the required keys are write_key. \nFor a 'splunk' provider, the required keys are instance_url, index, source, token.",
          })
          .exactOptional(),
        project_ids: z
          .array(z.int())
          .meta({
            description:
              'The IDs of the projects connected to the data forwarder. Missing project IDs will be unenrolled if previously enrolled.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/forwarding/:data_forwarder_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        data_forwarder_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({
        organization_id: z
          .int()
          .meta({ description: 'The ID of the organization related to the data forwarder.' }),
        provider: z
          .enum(['segment', 'sqs', 'splunk'])
          .meta({
            description:
              'The provider of the data forwarder. One of "segment", "sqs", or "splunk".\n\n* `segment` - Segment\n* `sqs` - Amazon SQS\n* `splunk` - Splunk',
          }),
        is_enabled: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether the data forwarder is enabled.' })
          .exactOptional(),
        enroll_new_projects: z
          .boolean()
          .default(false)
          .meta({
            description: "Whether to enroll new projects automatically, after they're created.",
          })
          .exactOptional(),
        config: z
          .record(z.string(), z.string())
          .meta({
            description:
              "The configuration for the data forwarder, specific to the provider type. \nFor a 'sqs' provider, the required keys are queue_url, region, access_key, secret_key. If using a FIFO queue, you must also provide a message_group_id, though s3_bucket is optional. \nFor a 'segment' provider, the required keys are write_key. \nFor a 'splunk' provider, the required keys are instance_url, index, source, token.",
          })
          .exactOptional(),
        project_ids: z
          .array(z.int())
          .meta({
            description:
              'The IDs of the projects connected to the data forwarder. Missing project IDs will be unenrolled if previously enrolled.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/forwarding/:data_forwarder_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        data_forwarder_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/group-search-views/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        createdBy: z.enum(['me', 'others']).exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .enum([
                  'popularity',
                  '-popularity',
                  'visited',
                  '-visited',
                  'name',
                  '-name',
                  'created',
                  '-created',
                ])
                .meta({
                  description:
                    '* `popularity`\n* `-popularity`\n* `visited`\n* `-visited`\n* `name`\n* `-name`\n* `created`\n* `-created`',
                }),
            ),
          )
          .default(['-visited'])
          .exactOptional(),
        query: z.string().min(1).exactOptional(),
        cursor: z.string().min(1).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/group-search-views/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: 'The name of the issue view.' }),
        query: z
          .string()
          .meta({
            description:
              'The issue search query. Issue search does not support the `AND`/`OR` boolean operators or parenthesized boolean groups. To match any of several values, use the list form instead: `issue:[PROJ-AB1, PROJ-CD2]`, `issue.priority:[high, medium]`.',
          }),
        projects: z
          .array(z.int())
          .meta({
            description: 'The project IDs included in the view. Use `-1` to include all projects.',
          }),
        environments: z
          .array(z.string())
          .meta({
            description:
              'The environment names included in the view. An empty list includes all environments.',
          }),
        timeFilters: z
          .object({
            start: z
              .string()
              .nullable()
              .meta({ description: 'The start of the time range in ISO-8601 format.' })
              .exactOptional(),
            end: z
              .string()
              .nullable()
              .meta({ description: 'The end of the time range in ISO-8601 format.' })
              .exactOptional(),
            period: z
              .string()
              .nullable()
              .meta({ description: 'The relative time period, such as `14d`.' })
              .exactOptional(),
            utc: z
              .boolean()
              .nullable()
              .meta({ description: 'Whether to interpret the time range as UTC.' })
              .exactOptional(),
          })
          .meta({ description: 'The time range for the view.' }),
        querySort: z
          .enum(['date', 'new', 'trends', 'freq', 'user', 'inbox', 'recommended'])
          .default('date')
          .meta({
            description:
              'How to sort issues in the view.\n\n* `date` - Last Seen\n* `new` - First Seen\n* `trends` - Trends\n* `freq` - Events\n* `user` - Users\n* `inbox` - Date Added\n* `recommended` - Recommended',
          })
          .exactOptional(),
        starred: z
          .boolean()
          .meta({ description: 'Whether to star the issue view for the current user.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/integrations/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        providerKey: z.string().exactOptional(),
        features: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        includeConfig: z.stringbool().exactOptional(),
        cursor: z.string().min(1).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/integrations/:integration_id/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), integration_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/integrations/:integration_id/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), integration_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/integrations/:integration_id/channel-validate/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), integration_id: z.string() }),
    ),
    sValidator('query', z.object({ channel: z.string().min(1) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/integrations/:integration_id/channels/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), integration_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/integrations/:integration_id/repos/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), integration_id: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        installableOnly: z.stringbool().exactOptional(),
        accessibleOnly: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        project: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        statsPeriod: z.string().exactOptional(),
        statsPeriodStart: z.string().exactOptional(),
        statsPeriodEnd: z.string().exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        groupStatsPeriod: z.enum(['', '14d', '24h', 'auto']).exactOptional(),
        shortIdLookup: z.enum(['0', '1']).exactOptional(),
        query: z.string().default('is:unresolved').exactOptional(),
        sort: z
          .enum(['date', 'freq', 'inbox', 'new', 'recommended', 'trends', 'user'])
          .default('date')
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'inbox',
                'integrationIssues',
                'latestEventHasAttachments',
                'owners',
                'sentryAppIssues',
                'sessions',
              ]),
            ),
          )
          .exactOptional(),
        collapse: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['base', 'filtered', 'lifetime', 'stats', 'unhandled'])),
          )
          .exactOptional(),
        cursor: z.string().min(1).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/issues/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        project: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        statsPeriod: z.string().exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        query: z.string().default('is:unresolved').exactOptional(),
        sort: z
          .enum(['date', 'freq', 'inbox', 'new', 'recommended', 'trends', 'user'])
          .default('date')
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        inbox: z
          .boolean()
          .meta({ description: 'If true, marks the issue as reviewed by the requestor.' })
          .exactOptional(),
        status: z
          .enum(['resolved', 'unresolved', 'ignored', 'resolvedInNextRelease', 'muted'])
          .meta({
            description:
              'The new status for the issues.\n\n* `resolved`\n* `unresolved`\n* `ignored`\n* `resolvedInNextRelease`\n* `muted`',
          })
          .exactOptional(),
        statusDetails: z
          .object({
            inNextRelease: z
              .boolean()
              .meta({ description: 'If true, marks the issue as resolved in the next release.' })
              .exactOptional(),
            inRelease: z
              .string()
              .meta({
                description:
                  'The version of the release that the issue should be resolved in.If set to `latest`, the latest release will be used.',
              })
              .exactOptional(),
            inCommit: z
              .object({
                commit: z.string().meta({ description: 'The SHA of the resolving commit.' }),
                repository: z
                  .string()
                  .meta({ description: 'The name of the repository (as it appears in Sentry).' }),
              })
              .meta({ description: 'The commit data that the issue should use for resolution.' })
              .exactOptional(),
            ignoreDuration: z
              .int()
              .min(0)
              .meta({ description: 'Ignore the issue until for this many minutes.' })
              .exactOptional(),
            ignoreCount: z
              .int()
              .min(0)
              .meta({
                description:
                  'Ignore the issue until it has occurred this many times in `ignoreWindow` minutes.',
              })
              .exactOptional(),
            ignoreWindow: z
              .int()
              .min(0)
              .max(10080)
              .meta({
                description:
                  'Ignore the issue until it has occurred `ignoreCount` times in this many minutes. (Max: 1 week)',
              })
              .exactOptional(),
            ignoreUserCount: z
              .int()
              .min(0)
              .meta({
                description:
                  'Ignore the issue until it has affected this many users in `ignoreUserWindow` minutes.',
              })
              .exactOptional(),
            ignoreUserWindow: z
              .int()
              .min(0)
              .max(10080)
              .meta({
                description:
                  'Ignore the issue until it has affected `ignoreUserCount` users in this many minutes. (Max: 1 week)',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Additional details about the resolution. Status detail updates that include release data are only allowed for issues within a single project.',
          })
          .exactOptional(),
        substatus: z
          .enum([
            'archived_until_escalating',
            'archived_until_condition_met',
            'archived_forever',
            'escalating',
            'ongoing',
            'regressed',
            'new',
          ])
          .nullable()
          .meta({
            description:
              'The new substatus of the issue.\n\n* `archived_until_escalating`\n* `archived_until_condition_met`\n* `archived_forever`\n* `escalating`\n* `ongoing`\n* `regressed`\n* `new`',
          })
          .exactOptional(),
        hasSeen: z
          .boolean()
          .meta({ description: 'If true, marks the issue as seen by the requestor.' })
          .exactOptional(),
        isBookmarked: z
          .boolean()
          .meta({ description: 'If true, bookmarks the issue for the requestor.' })
          .exactOptional(),
        isPublic: z
          .boolean()
          .meta({ description: 'If true, publishes the issue.' })
          .exactOptional(),
        isSubscribed: z
          .boolean()
          .meta({ description: 'If true, subscribes the requestor to the issue.' })
          .exactOptional(),
        merge: z
          .boolean()
          .meta({ description: 'If true, merges the issues together.' })
          .exactOptional(),
        discard: z
          .boolean()
          .meta({ description: 'If true, discards the issues instead of updating them.' })
          .exactOptional(),
        assignedTo: z
          .string()
          .meta({
            description:
              'The user or team that should be assigned to the issues. Values take the form of `<user_id>`, `user:<user_id>`, `<username>`, `<user_primary_email>`, or `team:<team_id>`.',
          })
          .exactOptional(),
        priority: z
          .enum(['low', 'medium', 'high'])
          .meta({
            description:
              'The priority that should be set for the issues\n\n* `low`\n* `medium`\n* `high`',
          })
          .exactOptional(),
        ignoreDuration: z
          .int()
          .min(0)
          .meta({ description: 'Ignore the issue for this many minutes.' })
          .exactOptional(),
        ignoreCount: z
          .int()
          .min(0)
          .meta({ description: 'Ignore the issue until it is seen this many more times.' })
          .exactOptional(),
        ignoreWindow: z
          .int()
          .min(0)
          .max(10080)
          .meta({
            description:
              'Window in minutes over which `ignoreCount` is measured. Maximum is 7 days.',
          })
          .exactOptional(),
        ignoreUserCount: z
          .int()
          .min(0)
          .meta({ description: 'Ignore the issue until it affects this many more users.' })
          .exactOptional(),
        ignoreUserWindow: z
          .int()
          .min(0)
          .max(10080)
          .meta({
            description:
              'Window in minutes over which `ignoreUserCount` is measured. Maximum is 7 days.',
          })
          .exactOptional(),
        snoozeDuration: z
          .int()
          .min(0)
          .nullable()
          .meta({ description: 'Snooze the issue for this many minutes.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/issues/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        project: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        statsPeriod: z.string().exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        query: z.string().default('is:unresolved').exactOptional(),
        sort: z
          .enum(['date', 'freq', 'inbox', 'new', 'recommended', 'trends', 'user'])
          .default('date')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/members/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({ query: z.string().exactOptional(), cursor: z.string().min(1).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/members/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'json',
      z.object({
        email: z
          .email()
          .max(75)
          .meta({ description: 'The email address to send the invitation to.' }),
        role: z
          .enum(['member', 'admin', 'manager', 'owner'])
          .default('member')
          .meta({
            description:
              'Deprecated, use `orgRole`. The organization-level role to assign.\n\n* `member` - Member\n* `admin` - Admin\n* `manager` - Manager\n* `owner` - Owner',
            deprecated: true,
          })
          .exactOptional(),
        orgRole: z
          .enum(['billing', 'member', 'manager', 'owner', 'admin'])
          .default('member')
          .meta({
            description:
              "The organization-level role of the new member. Roles include:\n\n* `billing` - Can manage payment and compliance details.\n* `member` - Can view and act on events, as well as view most other data within the organization.\n* `manager` - Has full management access to all teams and projects. Can also manage\n        the organization's membership.\n* `owner` - Has unrestricted access to the organization, its data, and its\n        settings. Can add, modify, and delete projects and members, as well as\n        make billing and plan changes.\n* `admin` - Can edit global integrations, manage projects, and add/remove teams.\n        They automatically assume the Team Admin role for teams they join.\n        Note: This role can no longer be assigned in Business and Enterprise plans. Use `TeamRoles` instead.\n        ",
          })
          .exactOptional(),
        teams: z
          .array(z.any())
          .meta({
            description: 'Deprecated, use `teamRoles`. Slugs of teams to add the member to.',
            deprecated: true,
          })
          .exactOptional(),
        teamRoles: z
          .array(z.record(z.string(), z.any()))
          .nullable()
          .meta({
            description:
              "The team and team-roles assigned to the member. Team roles can be either:\n        - `contributor` - Can view and act on issues. Depending on organization settings, they can also add team members.\n        - `admin` - Has full management access to their team's membership and projects.",
          })
          .exactOptional(),
        sendInvite: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Whether or not to send an invite notification through email. Defaults to True.',
            writeOnly: true,
          })
          .exactOptional(),
        reinvite: z
          .boolean()
          .meta({
            description:
              'Whether or not to re-invite a user who has already been invited to the organization. Defaults to True.',
          })
          .exactOptional(),
        regenerate: z
          .boolean()
          .meta({
            description: 'Reissue the invite token, invalidating any previously sent invite link.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/members/:member_id/',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), member_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/members/:member_id/',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), member_id: z.string() })),
    sValidator(
      'json',
      z.object({
        orgRole: z
          .enum(['billing', 'member', 'manager', 'owner', 'admin'])
          .meta({
            description:
              "The organization role of the member. The options are:\n\n* `billing` - Can manage payment and compliance details.\n* `member` - Can view and act on events, as well as view most other data within the organization.\n* `manager` - Has full management access to all teams and projects. Can also manage\n        the organization's membership.\n* `owner` - Has unrestricted access to the organization, its data, and its\n        settings. Can add, modify, and delete projects and members, as well as\n        make billing and plan changes.\n* `admin` - Can edit global integrations, manage projects, and add/remove teams.\n        They automatically assume the Team Admin role for teams they join.\n        Note: This role can no longer be assigned in Business and Enterprise plans. Use `TeamRoles` instead.\n        ",
          })
          .exactOptional(),
        teamRoles: z
          .array(z.record(z.string(), z.any()))
          .nullable()
          .meta({
            description:
              '\nConfigures the team role of the member. The two roles are:\n- `contributor` - Can view and act on issues. Depending on organization settings, they can also add team members.\n- `admin` - Has full management access to their team\'s membership and projects.\n```json\n{\n    "teamRoles": [\n        {\n            "teamSlug": "ancient-gabelers",\n            "role": "admin"\n        },\n        {\n            "teamSlug": "powerful-abolitionist",\n            "role": "contributor"\n        }\n    ]\n}\n```\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/members/:member_id/',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), member_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/members/:member_id/teams/:team_id_or_slug/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        member_id: z.string(),
        team_id_or_slug: z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        teamRole: z
          .enum(['contributor', 'admin'])
          .default('contributor')
          .meta({
            description:
              "The team-level role to switch to. Valid roles include:\n\n* `contributor` - Contributors can view and act on events, as well as view most other data within the team's projects.\n* `admin` - Admin privileges on the team. They can create and remove projects, and can manage the team's memberships.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/members/:member_id/teams/:team_id_or_slug/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        member_id: z.string(),
        team_id_or_slug: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/members/:member_id/teams/:team_id_or_slug/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        member_id: z.string(),
        team_id_or_slug: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/monitors/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        project: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        environment: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        owner: z.string().exactOptional(),
        cursor: z.string().min(1).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/monitors/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'json',
      z
        .object({
          project: z
            .string()
            .meta({ description: 'The project ID or slug to associate the monitor to.' }),
          name: z
            .string()
            .max(128)
            .meta({
              description:
                'Name of the monitor. Used for notifications. If not set the slug will be derived from your monitor name.',
            }),
          config: z
            .object({
              schedule_type: z
                .enum(['crontab', 'interval'])
                .meta({
                  description:
                    'Currently supports "crontab" or "interval"\n\n* `crontab`\n* `interval`',
                })
                .exactOptional(),
              schedule: z
                .any()
                .meta({
                  description:
                    "Varies depending on the schedule_type. Is either a crontab string, or a 2 element tuple for intervals (e.g. [1, 'day'])",
                }),
              checkin_margin: z
                .int()
                .min(1)
                .max(40320)
                .nullable()
                .meta({
                  description:
                    'How long (in minutes) after the expected checkin time will we wait until we consider the checkin to have been missed.',
                })
                .exactOptional(),
              max_runtime: z
                .int()
                .min(1)
                .max(10080)
                .nullable()
                .meta({
                  description:
                    'How long (in minutes) is the checkin allowed to run for in CheckInStatus.IN_PROGRESS before it is considered failed. Maximum 10080 (7 days).',
                })
                .exactOptional(),
              timezone: z
                .enum([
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
                ])
                .meta({
                  description:
                    'tz database style timezone string\n\n* `Africa/Abidjan`\n* `Africa/Accra`\n* `Africa/Addis_Ababa`\n* `Africa/Algiers`\n* `Africa/Asmara`\n* `Africa/Asmera`\n* `Africa/Bamako`\n* `Africa/Bangui`\n* `Africa/Banjul`\n* `Africa/Bissau`\n* `Africa/Blantyre`\n* `Africa/Brazzaville`\n* `Africa/Bujumbura`\n* `Africa/Cairo`\n* `Africa/Casablanca`\n* `Africa/Ceuta`\n* `Africa/Conakry`\n* `Africa/Dakar`\n* `Africa/Dar_es_Salaam`\n* `Africa/Djibouti`\n* `Africa/Douala`\n* `Africa/El_Aaiun`\n* `Africa/Freetown`\n* `Africa/Gaborone`\n* `Africa/Harare`\n* `Africa/Johannesburg`\n* `Africa/Juba`\n* `Africa/Kampala`\n* `Africa/Khartoum`\n* `Africa/Kigali`\n* `Africa/Kinshasa`\n* `Africa/Lagos`\n* `Africa/Libreville`\n* `Africa/Lome`\n* `Africa/Luanda`\n* `Africa/Lubumbashi`\n* `Africa/Lusaka`\n* `Africa/Malabo`\n* `Africa/Maputo`\n* `Africa/Maseru`\n* `Africa/Mbabane`\n* `Africa/Mogadishu`\n* `Africa/Monrovia`\n* `Africa/Nairobi`\n* `Africa/Ndjamena`\n* `Africa/Niamey`\n* `Africa/Nouakchott`\n* `Africa/Ouagadougou`\n* `Africa/Porto-Novo`\n* `Africa/Sao_Tome`\n* `Africa/Timbuktu`\n* `Africa/Tripoli`\n* `Africa/Tunis`\n* `Africa/Windhoek`\n* `America/Adak`\n* `America/Anchorage`\n* `America/Anguilla`\n* `America/Antigua`\n* `America/Araguaina`\n* `America/Argentina/Buenos_Aires`\n* `America/Argentina/Catamarca`\n* `America/Argentina/ComodRivadavia`\n* `America/Argentina/Cordoba`\n* `America/Argentina/Jujuy`\n* `America/Argentina/La_Rioja`\n* `America/Argentina/Mendoza`\n* `America/Argentina/Rio_Gallegos`\n* `America/Argentina/Salta`\n* `America/Argentina/San_Juan`\n* `America/Argentina/San_Luis`\n* `America/Argentina/Tucuman`\n* `America/Argentina/Ushuaia`\n* `America/Aruba`\n* `America/Asuncion`\n* `America/Atikokan`\n* `America/Atka`\n* `America/Bahia`\n* `America/Bahia_Banderas`\n* `America/Barbados`\n* `America/Belem`\n* `America/Belize`\n* `America/Blanc-Sablon`\n* `America/Boa_Vista`\n* `America/Bogota`\n* `America/Boise`\n* `America/Buenos_Aires`\n* `America/Cambridge_Bay`\n* `America/Campo_Grande`\n* `America/Cancun`\n* `America/Caracas`\n* `America/Catamarca`\n* `America/Cayenne`\n* `America/Cayman`\n* `America/Chicago`\n* `America/Chihuahua`\n* `America/Ciudad_Juarez`\n* `America/Coral_Harbour`\n* `America/Cordoba`\n* `America/Costa_Rica`\n* `America/Coyhaique`\n* `America/Creston`\n* `America/Cuiaba`\n* `America/Curacao`\n* `America/Danmarkshavn`\n* `America/Dawson`\n* `America/Dawson_Creek`\n* `America/Denver`\n* `America/Detroit`\n* `America/Dominica`\n* `America/Edmonton`\n* `America/Eirunepe`\n* `America/El_Salvador`\n* `America/Ensenada`\n* `America/Fort_Nelson`\n* `America/Fort_Wayne`\n* `America/Fortaleza`\n* `America/Glace_Bay`\n* `America/Godthab`\n* `America/Goose_Bay`\n* `America/Grand_Turk`\n* `America/Grenada`\n* `America/Guadeloupe`\n* `America/Guatemala`\n* `America/Guayaquil`\n* `America/Guyana`\n* `America/Halifax`\n* `America/Havana`\n* `America/Hermosillo`\n* `America/Indiana/Indianapolis`\n* `America/Indiana/Knox`\n* `America/Indiana/Marengo`\n* `America/Indiana/Petersburg`\n* `America/Indiana/Tell_City`\n* `America/Indiana/Vevay`\n* `America/Indiana/Vincennes`\n* `America/Indiana/Winamac`\n* `America/Indianapolis`\n* `America/Inuvik`\n* `America/Iqaluit`\n* `America/Jamaica`\n* `America/Jujuy`\n* `America/Juneau`\n* `America/Kentucky/Louisville`\n* `America/Kentucky/Monticello`\n* `America/Knox_IN`\n* `America/Kralendijk`\n* `America/La_Paz`\n* `America/Lima`\n* `America/Los_Angeles`\n* `America/Louisville`\n* `America/Lower_Princes`\n* `America/Maceio`\n* `America/Managua`\n* `America/Manaus`\n* `America/Marigot`\n* `America/Martinique`\n* `America/Matamoros`\n* `America/Mazatlan`\n* `America/Mendoza`\n* `America/Menominee`\n* `America/Merida`\n* `America/Metlakatla`\n* `America/Mexico_City`\n* `America/Miquelon`\n* `America/Moncton`\n* `America/Monterrey`\n* `America/Montevideo`\n* `America/Montreal`\n* `America/Montserrat`\n* `America/Nassau`\n* `America/New_York`\n* `America/Nipigon`\n* `America/Nome`\n* `America/Noronha`\n* `America/North_Dakota/Beulah`\n* `America/North_Dakota/Center`\n* `America/North_Dakota/New_Salem`\n* `America/Nuuk`\n* `America/Ojinaga`\n* `America/Panama`\n* `America/Pangnirtung`\n* `America/Paramaribo`\n* `America/Phoenix`\n* `America/Port-au-Prince`\n* `America/Port_of_Spain`\n* `America/Porto_Acre`\n* `America/Porto_Velho`\n* `America/Puerto_Rico`\n* `America/Punta_Arenas`\n* `America/Rainy_River`\n* `America/Rankin_Inlet`\n* `America/Recife`\n* `America/Regina`\n* `America/Resolute`\n* `America/Rio_Branco`\n* `America/Rosario`\n* `America/Santa_Isabel`\n* `America/Santarem`\n* `America/Santiago`\n* `America/Santo_Domingo`\n* `America/Sao_Paulo`\n* `America/Scoresbysund`\n* `America/Shiprock`\n* `America/Sitka`\n* `America/St_Barthelemy`\n* `America/St_Johns`\n* `America/St_Kitts`\n* `America/St_Lucia`\n* `America/St_Thomas`\n* `America/St_Vincent`\n* `America/Swift_Current`\n* `America/Tegucigalpa`\n* `America/Thule`\n* `America/Thunder_Bay`\n* `America/Tijuana`\n* `America/Toronto`\n* `America/Tortola`\n* `America/Vancouver`\n* `America/Virgin`\n* `America/Whitehorse`\n* `America/Winnipeg`\n* `America/Yakutat`\n* `America/Yellowknife`\n* `Antarctica/Casey`\n* `Antarctica/Davis`\n* `Antarctica/DumontDUrville`\n* `Antarctica/Macquarie`\n* `Antarctica/Mawson`\n* `Antarctica/McMurdo`\n* `Antarctica/Palmer`\n* `Antarctica/Rothera`\n* `Antarctica/South_Pole`\n* `Antarctica/Syowa`\n* `Antarctica/Troll`\n* `Antarctica/Vostok`\n* `Arctic/Longyearbyen`\n* `Asia/Aden`\n* `Asia/Almaty`\n* `Asia/Amman`\n* `Asia/Anadyr`\n* `Asia/Aqtau`\n* `Asia/Aqtobe`\n* `Asia/Ashgabat`\n* `Asia/Ashkhabad`\n* `Asia/Atyrau`\n* `Asia/Baghdad`\n* `Asia/Bahrain`\n* `Asia/Baku`\n* `Asia/Bangkok`\n* `Asia/Barnaul`\n* `Asia/Beirut`\n* `Asia/Bishkek`\n* `Asia/Brunei`\n* `Asia/Calcutta`\n* `Asia/Chita`\n* `Asia/Choibalsan`\n* `Asia/Chongqing`\n* `Asia/Chungking`\n* `Asia/Colombo`\n* `Asia/Dacca`\n* `Asia/Damascus`\n* `Asia/Dhaka`\n* `Asia/Dili`\n* `Asia/Dubai`\n* `Asia/Dushanbe`\n* `Asia/Famagusta`\n* `Asia/Gaza`\n* `Asia/Harbin`\n* `Asia/Hebron`\n* `Asia/Ho_Chi_Minh`\n* `Asia/Hong_Kong`\n* `Asia/Hovd`\n* `Asia/Irkutsk`\n* `Asia/Istanbul`\n* `Asia/Jakarta`\n* `Asia/Jayapura`\n* `Asia/Jerusalem`\n* `Asia/Kabul`\n* `Asia/Kamchatka`\n* `Asia/Karachi`\n* `Asia/Kashgar`\n* `Asia/Kathmandu`\n* `Asia/Katmandu`\n* `Asia/Khandyga`\n* `Asia/Kolkata`\n* `Asia/Krasnoyarsk`\n* `Asia/Kuala_Lumpur`\n* `Asia/Kuching`\n* `Asia/Kuwait`\n* `Asia/Macao`\n* `Asia/Macau`\n* `Asia/Magadan`\n* `Asia/Makassar`\n* `Asia/Manila`\n* `Asia/Muscat`\n* `Asia/Nicosia`\n* `Asia/Novokuznetsk`\n* `Asia/Novosibirsk`\n* `Asia/Omsk`\n* `Asia/Oral`\n* `Asia/Phnom_Penh`\n* `Asia/Pontianak`\n* `Asia/Pyongyang`\n* `Asia/Qatar`\n* `Asia/Qostanay`\n* `Asia/Qyzylorda`\n* `Asia/Rangoon`\n* `Asia/Riyadh`\n* `Asia/Saigon`\n* `Asia/Sakhalin`\n* `Asia/Samarkand`\n* `Asia/Seoul`\n* `Asia/Shanghai`\n* `Asia/Singapore`\n* `Asia/Srednekolymsk`\n* `Asia/Taipei`\n* `Asia/Tashkent`\n* `Asia/Tbilisi`\n* `Asia/Tehran`\n* `Asia/Tel_Aviv`\n* `Asia/Thimbu`\n* `Asia/Thimphu`\n* `Asia/Tokyo`\n* `Asia/Tomsk`\n* `Asia/Ujung_Pandang`\n* `Asia/Ulaanbaatar`\n* `Asia/Ulan_Bator`\n* `Asia/Urumqi`\n* `Asia/Ust-Nera`\n* `Asia/Vientiane`\n* `Asia/Vladivostok`\n* `Asia/Yakutsk`\n* `Asia/Yangon`\n* `Asia/Yekaterinburg`\n* `Asia/Yerevan`\n* `Atlantic/Azores`\n* `Atlantic/Bermuda`\n* `Atlantic/Canary`\n* `Atlantic/Cape_Verde`\n* `Atlantic/Faeroe`\n* `Atlantic/Faroe`\n* `Atlantic/Jan_Mayen`\n* `Atlantic/Madeira`\n* `Atlantic/Reykjavik`\n* `Atlantic/South_Georgia`\n* `Atlantic/St_Helena`\n* `Atlantic/Stanley`\n* `Australia/ACT`\n* `Australia/Adelaide`\n* `Australia/Brisbane`\n* `Australia/Broken_Hill`\n* `Australia/Canberra`\n* `Australia/Currie`\n* `Australia/Darwin`\n* `Australia/Eucla`\n* `Australia/Hobart`\n* `Australia/LHI`\n* `Australia/Lindeman`\n* `Australia/Lord_Howe`\n* `Australia/Melbourne`\n* `Australia/NSW`\n* `Australia/North`\n* `Australia/Perth`\n* `Australia/Queensland`\n* `Australia/South`\n* `Australia/Sydney`\n* `Australia/Tasmania`\n* `Australia/Victoria`\n* `Australia/West`\n* `Australia/Yancowinna`\n* `Brazil/Acre`\n* `Brazil/DeNoronha`\n* `Brazil/East`\n* `Brazil/West`\n* `CET`\n* `CST6CDT`\n* `Canada/Atlantic`\n* `Canada/Central`\n* `Canada/Eastern`\n* `Canada/Mountain`\n* `Canada/Newfoundland`\n* `Canada/Pacific`\n* `Canada/Saskatchewan`\n* `Canada/Yukon`\n* `Chile/Continental`\n* `Chile/EasterIsland`\n* `Cuba`\n* `EET`\n* `EST`\n* `EST5EDT`\n* `Egypt`\n* `Eire`\n* `Etc/GMT`\n* `Etc/GMT+0`\n* `Etc/GMT+1`\n* `Etc/GMT+10`\n* `Etc/GMT+11`\n* `Etc/GMT+12`\n* `Etc/GMT+2`\n* `Etc/GMT+3`\n* `Etc/GMT+4`\n* `Etc/GMT+5`\n* `Etc/GMT+6`\n* `Etc/GMT+7`\n* `Etc/GMT+8`\n* `Etc/GMT+9`\n* `Etc/GMT-0`\n* `Etc/GMT-1`\n* `Etc/GMT-10`\n* `Etc/GMT-11`\n* `Etc/GMT-12`\n* `Etc/GMT-13`\n* `Etc/GMT-14`\n* `Etc/GMT-2`\n* `Etc/GMT-3`\n* `Etc/GMT-4`\n* `Etc/GMT-5`\n* `Etc/GMT-6`\n* `Etc/GMT-7`\n* `Etc/GMT-8`\n* `Etc/GMT-9`\n* `Etc/GMT0`\n* `Etc/Greenwich`\n* `Etc/UCT`\n* `Etc/UTC`\n* `Etc/Universal`\n* `Etc/Zulu`\n* `Europe/Amsterdam`\n* `Europe/Andorra`\n* `Europe/Astrakhan`\n* `Europe/Athens`\n* `Europe/Belfast`\n* `Europe/Belgrade`\n* `Europe/Berlin`\n* `Europe/Bratislava`\n* `Europe/Brussels`\n* `Europe/Bucharest`\n* `Europe/Budapest`\n* `Europe/Busingen`\n* `Europe/Chisinau`\n* `Europe/Copenhagen`\n* `Europe/Dublin`\n* `Europe/Gibraltar`\n* `Europe/Guernsey`\n* `Europe/Helsinki`\n* `Europe/Isle_of_Man`\n* `Europe/Istanbul`\n* `Europe/Jersey`\n* `Europe/Kaliningrad`\n* `Europe/Kiev`\n* `Europe/Kirov`\n* `Europe/Kyiv`\n* `Europe/Lisbon`\n* `Europe/Ljubljana`\n* `Europe/London`\n* `Europe/Luxembourg`\n* `Europe/Madrid`\n* `Europe/Malta`\n* `Europe/Mariehamn`\n* `Europe/Minsk`\n* `Europe/Monaco`\n* `Europe/Moscow`\n* `Europe/Nicosia`\n* `Europe/Oslo`\n* `Europe/Paris`\n* `Europe/Podgorica`\n* `Europe/Prague`\n* `Europe/Riga`\n* `Europe/Rome`\n* `Europe/Samara`\n* `Europe/San_Marino`\n* `Europe/Sarajevo`\n* `Europe/Saratov`\n* `Europe/Simferopol`\n* `Europe/Skopje`\n* `Europe/Sofia`\n* `Europe/Stockholm`\n* `Europe/Tallinn`\n* `Europe/Tirane`\n* `Europe/Tiraspol`\n* `Europe/Ulyanovsk`\n* `Europe/Uzhgorod`\n* `Europe/Vaduz`\n* `Europe/Vatican`\n* `Europe/Vienna`\n* `Europe/Vilnius`\n* `Europe/Volgograd`\n* `Europe/Warsaw`\n* `Europe/Zagreb`\n* `Europe/Zaporozhye`\n* `Europe/Zurich`\n* `GB`\n* `GB-Eire`\n* `GMT`\n* `GMT+0`\n* `GMT-0`\n* `GMT0`\n* `Greenwich`\n* `HST`\n* `Hongkong`\n* `Iceland`\n* `Indian/Antananarivo`\n* `Indian/Chagos`\n* `Indian/Christmas`\n* `Indian/Cocos`\n* `Indian/Comoro`\n* `Indian/Kerguelen`\n* `Indian/Mahe`\n* `Indian/Maldives`\n* `Indian/Mauritius`\n* `Indian/Mayotte`\n* `Indian/Reunion`\n* `Iran`\n* `Israel`\n* `Jamaica`\n* `Japan`\n* `Kwajalein`\n* `Libya`\n* `MET`\n* `MST`\n* `MST7MDT`\n* `Mexico/BajaNorte`\n* `Mexico/BajaSur`\n* `Mexico/General`\n* `NZ`\n* `NZ-CHAT`\n* `Navajo`\n* `PRC`\n* `PST8PDT`\n* `Pacific/Apia`\n* `Pacific/Auckland`\n* `Pacific/Bougainville`\n* `Pacific/Chatham`\n* `Pacific/Chuuk`\n* `Pacific/Easter`\n* `Pacific/Efate`\n* `Pacific/Enderbury`\n* `Pacific/Fakaofo`\n* `Pacific/Fiji`\n* `Pacific/Funafuti`\n* `Pacific/Galapagos`\n* `Pacific/Gambier`\n* `Pacific/Guadalcanal`\n* `Pacific/Guam`\n* `Pacific/Honolulu`\n* `Pacific/Johnston`\n* `Pacific/Kanton`\n* `Pacific/Kiritimati`\n* `Pacific/Kosrae`\n* `Pacific/Kwajalein`\n* `Pacific/Majuro`\n* `Pacific/Marquesas`\n* `Pacific/Midway`\n* `Pacific/Nauru`\n* `Pacific/Niue`\n* `Pacific/Norfolk`\n* `Pacific/Noumea`\n* `Pacific/Pago_Pago`\n* `Pacific/Palau`\n* `Pacific/Pitcairn`\n* `Pacific/Pohnpei`\n* `Pacific/Ponape`\n* `Pacific/Port_Moresby`\n* `Pacific/Rarotonga`\n* `Pacific/Saipan`\n* `Pacific/Samoa`\n* `Pacific/Tahiti`\n* `Pacific/Tarawa`\n* `Pacific/Tongatapu`\n* `Pacific/Truk`\n* `Pacific/Wake`\n* `Pacific/Wallis`\n* `Pacific/Yap`\n* `Poland`\n* `Portugal`\n* `ROC`\n* `ROK`\n* `Singapore`\n* `Turkey`\n* `UCT`\n* `US/Alaska`\n* `US/Aleutian`\n* `US/Arizona`\n* `US/Central`\n* `US/East-Indiana`\n* `US/Eastern`\n* `US/Hawaii`\n* `US/Indiana-Starke`\n* `US/Michigan`\n* `US/Mountain`\n* `US/Pacific`\n* `US/Samoa`\n* `UTC`\n* `Universal`\n* `W-SU`\n* `WET`\n* `Zulu`\n* `localtime`',
                })
                .exactOptional(),
              failure_issue_threshold: z
                .int()
                .min(1)
                .max(720)
                .nullable()
                .meta({
                  description:
                    'How many consecutive missed or failed check-ins in a row before creating a new issue.',
                })
                .exactOptional(),
              recovery_threshold: z
                .int()
                .min(1)
                .max(720)
                .nullable()
                .meta({
                  description: 'How many successful check-ins in a row before resolving an issue.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The configuration for the monitor.' }),
          slug: z
            .string()
            .regex(/^(?![0-9]+$)[a-z0-9_\-]+$/)
            .max(50)
            .meta({
              description:
                'Uniquely identifies your monitor within your organization. Changing this slug will require updates to any instrumented check-in calls.',
            })
            .exactOptional(),
          status: z
            .enum(['active', 'disabled'])
            .default('active')
            .meta({
              description:
                'Status of the monitor. Disabled monitors will not accept events and will not count towards the monitor quota.\n\n* `active`\n* `disabled`',
            })
            .exactOptional(),
          owner: z
            .string()
            .nullable()
            .meta({
              description:
                'The ID of the team or user that owns the monitor. (eg. user:51 or team:6)',
            })
            .exactOptional(),
          is_muted: z
            .boolean()
            .meta({ description: 'Disable creation of monitor incidents' })
            .exactOptional(),
        })
        .meta({
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/monitors/:monitor_id_or_slug/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), monitor_id_or_slug: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        environment: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/monitors/:monitor_id_or_slug/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), monitor_id_or_slug: z.string() }),
    ),
    sValidator(
      'json',
      z
        .object({
          project: z
            .string()
            .meta({ description: 'The project ID or slug to associate the monitor to.' }),
          name: z
            .string()
            .max(128)
            .meta({
              description:
                'Name of the monitor. Used for notifications. If not set the slug will be derived from your monitor name.',
            }),
          config: z
            .object({
              schedule_type: z
                .enum(['crontab', 'interval'])
                .meta({
                  description:
                    'Currently supports "crontab" or "interval"\n\n* `crontab`\n* `interval`',
                })
                .exactOptional(),
              schedule: z
                .any()
                .meta({
                  description:
                    "Varies depending on the schedule_type. Is either a crontab string, or a 2 element tuple for intervals (e.g. [1, 'day'])",
                }),
              checkin_margin: z
                .int()
                .min(1)
                .max(40320)
                .nullable()
                .meta({
                  description:
                    'How long (in minutes) after the expected checkin time will we wait until we consider the checkin to have been missed.',
                })
                .exactOptional(),
              max_runtime: z
                .int()
                .min(1)
                .max(10080)
                .nullable()
                .meta({
                  description:
                    'How long (in minutes) is the checkin allowed to run for in CheckInStatus.IN_PROGRESS before it is considered failed. Maximum 10080 (7 days).',
                })
                .exactOptional(),
              timezone: z
                .enum([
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
                ])
                .meta({
                  description:
                    'tz database style timezone string\n\n* `Africa/Abidjan`\n* `Africa/Accra`\n* `Africa/Addis_Ababa`\n* `Africa/Algiers`\n* `Africa/Asmara`\n* `Africa/Asmera`\n* `Africa/Bamako`\n* `Africa/Bangui`\n* `Africa/Banjul`\n* `Africa/Bissau`\n* `Africa/Blantyre`\n* `Africa/Brazzaville`\n* `Africa/Bujumbura`\n* `Africa/Cairo`\n* `Africa/Casablanca`\n* `Africa/Ceuta`\n* `Africa/Conakry`\n* `Africa/Dakar`\n* `Africa/Dar_es_Salaam`\n* `Africa/Djibouti`\n* `Africa/Douala`\n* `Africa/El_Aaiun`\n* `Africa/Freetown`\n* `Africa/Gaborone`\n* `Africa/Harare`\n* `Africa/Johannesburg`\n* `Africa/Juba`\n* `Africa/Kampala`\n* `Africa/Khartoum`\n* `Africa/Kigali`\n* `Africa/Kinshasa`\n* `Africa/Lagos`\n* `Africa/Libreville`\n* `Africa/Lome`\n* `Africa/Luanda`\n* `Africa/Lubumbashi`\n* `Africa/Lusaka`\n* `Africa/Malabo`\n* `Africa/Maputo`\n* `Africa/Maseru`\n* `Africa/Mbabane`\n* `Africa/Mogadishu`\n* `Africa/Monrovia`\n* `Africa/Nairobi`\n* `Africa/Ndjamena`\n* `Africa/Niamey`\n* `Africa/Nouakchott`\n* `Africa/Ouagadougou`\n* `Africa/Porto-Novo`\n* `Africa/Sao_Tome`\n* `Africa/Timbuktu`\n* `Africa/Tripoli`\n* `Africa/Tunis`\n* `Africa/Windhoek`\n* `America/Adak`\n* `America/Anchorage`\n* `America/Anguilla`\n* `America/Antigua`\n* `America/Araguaina`\n* `America/Argentina/Buenos_Aires`\n* `America/Argentina/Catamarca`\n* `America/Argentina/ComodRivadavia`\n* `America/Argentina/Cordoba`\n* `America/Argentina/Jujuy`\n* `America/Argentina/La_Rioja`\n* `America/Argentina/Mendoza`\n* `America/Argentina/Rio_Gallegos`\n* `America/Argentina/Salta`\n* `America/Argentina/San_Juan`\n* `America/Argentina/San_Luis`\n* `America/Argentina/Tucuman`\n* `America/Argentina/Ushuaia`\n* `America/Aruba`\n* `America/Asuncion`\n* `America/Atikokan`\n* `America/Atka`\n* `America/Bahia`\n* `America/Bahia_Banderas`\n* `America/Barbados`\n* `America/Belem`\n* `America/Belize`\n* `America/Blanc-Sablon`\n* `America/Boa_Vista`\n* `America/Bogota`\n* `America/Boise`\n* `America/Buenos_Aires`\n* `America/Cambridge_Bay`\n* `America/Campo_Grande`\n* `America/Cancun`\n* `America/Caracas`\n* `America/Catamarca`\n* `America/Cayenne`\n* `America/Cayman`\n* `America/Chicago`\n* `America/Chihuahua`\n* `America/Ciudad_Juarez`\n* `America/Coral_Harbour`\n* `America/Cordoba`\n* `America/Costa_Rica`\n* `America/Coyhaique`\n* `America/Creston`\n* `America/Cuiaba`\n* `America/Curacao`\n* `America/Danmarkshavn`\n* `America/Dawson`\n* `America/Dawson_Creek`\n* `America/Denver`\n* `America/Detroit`\n* `America/Dominica`\n* `America/Edmonton`\n* `America/Eirunepe`\n* `America/El_Salvador`\n* `America/Ensenada`\n* `America/Fort_Nelson`\n* `America/Fort_Wayne`\n* `America/Fortaleza`\n* `America/Glace_Bay`\n* `America/Godthab`\n* `America/Goose_Bay`\n* `America/Grand_Turk`\n* `America/Grenada`\n* `America/Guadeloupe`\n* `America/Guatemala`\n* `America/Guayaquil`\n* `America/Guyana`\n* `America/Halifax`\n* `America/Havana`\n* `America/Hermosillo`\n* `America/Indiana/Indianapolis`\n* `America/Indiana/Knox`\n* `America/Indiana/Marengo`\n* `America/Indiana/Petersburg`\n* `America/Indiana/Tell_City`\n* `America/Indiana/Vevay`\n* `America/Indiana/Vincennes`\n* `America/Indiana/Winamac`\n* `America/Indianapolis`\n* `America/Inuvik`\n* `America/Iqaluit`\n* `America/Jamaica`\n* `America/Jujuy`\n* `America/Juneau`\n* `America/Kentucky/Louisville`\n* `America/Kentucky/Monticello`\n* `America/Knox_IN`\n* `America/Kralendijk`\n* `America/La_Paz`\n* `America/Lima`\n* `America/Los_Angeles`\n* `America/Louisville`\n* `America/Lower_Princes`\n* `America/Maceio`\n* `America/Managua`\n* `America/Manaus`\n* `America/Marigot`\n* `America/Martinique`\n* `America/Matamoros`\n* `America/Mazatlan`\n* `America/Mendoza`\n* `America/Menominee`\n* `America/Merida`\n* `America/Metlakatla`\n* `America/Mexico_City`\n* `America/Miquelon`\n* `America/Moncton`\n* `America/Monterrey`\n* `America/Montevideo`\n* `America/Montreal`\n* `America/Montserrat`\n* `America/Nassau`\n* `America/New_York`\n* `America/Nipigon`\n* `America/Nome`\n* `America/Noronha`\n* `America/North_Dakota/Beulah`\n* `America/North_Dakota/Center`\n* `America/North_Dakota/New_Salem`\n* `America/Nuuk`\n* `America/Ojinaga`\n* `America/Panama`\n* `America/Pangnirtung`\n* `America/Paramaribo`\n* `America/Phoenix`\n* `America/Port-au-Prince`\n* `America/Port_of_Spain`\n* `America/Porto_Acre`\n* `America/Porto_Velho`\n* `America/Puerto_Rico`\n* `America/Punta_Arenas`\n* `America/Rainy_River`\n* `America/Rankin_Inlet`\n* `America/Recife`\n* `America/Regina`\n* `America/Resolute`\n* `America/Rio_Branco`\n* `America/Rosario`\n* `America/Santa_Isabel`\n* `America/Santarem`\n* `America/Santiago`\n* `America/Santo_Domingo`\n* `America/Sao_Paulo`\n* `America/Scoresbysund`\n* `America/Shiprock`\n* `America/Sitka`\n* `America/St_Barthelemy`\n* `America/St_Johns`\n* `America/St_Kitts`\n* `America/St_Lucia`\n* `America/St_Thomas`\n* `America/St_Vincent`\n* `America/Swift_Current`\n* `America/Tegucigalpa`\n* `America/Thule`\n* `America/Thunder_Bay`\n* `America/Tijuana`\n* `America/Toronto`\n* `America/Tortola`\n* `America/Vancouver`\n* `America/Virgin`\n* `America/Whitehorse`\n* `America/Winnipeg`\n* `America/Yakutat`\n* `America/Yellowknife`\n* `Antarctica/Casey`\n* `Antarctica/Davis`\n* `Antarctica/DumontDUrville`\n* `Antarctica/Macquarie`\n* `Antarctica/Mawson`\n* `Antarctica/McMurdo`\n* `Antarctica/Palmer`\n* `Antarctica/Rothera`\n* `Antarctica/South_Pole`\n* `Antarctica/Syowa`\n* `Antarctica/Troll`\n* `Antarctica/Vostok`\n* `Arctic/Longyearbyen`\n* `Asia/Aden`\n* `Asia/Almaty`\n* `Asia/Amman`\n* `Asia/Anadyr`\n* `Asia/Aqtau`\n* `Asia/Aqtobe`\n* `Asia/Ashgabat`\n* `Asia/Ashkhabad`\n* `Asia/Atyrau`\n* `Asia/Baghdad`\n* `Asia/Bahrain`\n* `Asia/Baku`\n* `Asia/Bangkok`\n* `Asia/Barnaul`\n* `Asia/Beirut`\n* `Asia/Bishkek`\n* `Asia/Brunei`\n* `Asia/Calcutta`\n* `Asia/Chita`\n* `Asia/Choibalsan`\n* `Asia/Chongqing`\n* `Asia/Chungking`\n* `Asia/Colombo`\n* `Asia/Dacca`\n* `Asia/Damascus`\n* `Asia/Dhaka`\n* `Asia/Dili`\n* `Asia/Dubai`\n* `Asia/Dushanbe`\n* `Asia/Famagusta`\n* `Asia/Gaza`\n* `Asia/Harbin`\n* `Asia/Hebron`\n* `Asia/Ho_Chi_Minh`\n* `Asia/Hong_Kong`\n* `Asia/Hovd`\n* `Asia/Irkutsk`\n* `Asia/Istanbul`\n* `Asia/Jakarta`\n* `Asia/Jayapura`\n* `Asia/Jerusalem`\n* `Asia/Kabul`\n* `Asia/Kamchatka`\n* `Asia/Karachi`\n* `Asia/Kashgar`\n* `Asia/Kathmandu`\n* `Asia/Katmandu`\n* `Asia/Khandyga`\n* `Asia/Kolkata`\n* `Asia/Krasnoyarsk`\n* `Asia/Kuala_Lumpur`\n* `Asia/Kuching`\n* `Asia/Kuwait`\n* `Asia/Macao`\n* `Asia/Macau`\n* `Asia/Magadan`\n* `Asia/Makassar`\n* `Asia/Manila`\n* `Asia/Muscat`\n* `Asia/Nicosia`\n* `Asia/Novokuznetsk`\n* `Asia/Novosibirsk`\n* `Asia/Omsk`\n* `Asia/Oral`\n* `Asia/Phnom_Penh`\n* `Asia/Pontianak`\n* `Asia/Pyongyang`\n* `Asia/Qatar`\n* `Asia/Qostanay`\n* `Asia/Qyzylorda`\n* `Asia/Rangoon`\n* `Asia/Riyadh`\n* `Asia/Saigon`\n* `Asia/Sakhalin`\n* `Asia/Samarkand`\n* `Asia/Seoul`\n* `Asia/Shanghai`\n* `Asia/Singapore`\n* `Asia/Srednekolymsk`\n* `Asia/Taipei`\n* `Asia/Tashkent`\n* `Asia/Tbilisi`\n* `Asia/Tehran`\n* `Asia/Tel_Aviv`\n* `Asia/Thimbu`\n* `Asia/Thimphu`\n* `Asia/Tokyo`\n* `Asia/Tomsk`\n* `Asia/Ujung_Pandang`\n* `Asia/Ulaanbaatar`\n* `Asia/Ulan_Bator`\n* `Asia/Urumqi`\n* `Asia/Ust-Nera`\n* `Asia/Vientiane`\n* `Asia/Vladivostok`\n* `Asia/Yakutsk`\n* `Asia/Yangon`\n* `Asia/Yekaterinburg`\n* `Asia/Yerevan`\n* `Atlantic/Azores`\n* `Atlantic/Bermuda`\n* `Atlantic/Canary`\n* `Atlantic/Cape_Verde`\n* `Atlantic/Faeroe`\n* `Atlantic/Faroe`\n* `Atlantic/Jan_Mayen`\n* `Atlantic/Madeira`\n* `Atlantic/Reykjavik`\n* `Atlantic/South_Georgia`\n* `Atlantic/St_Helena`\n* `Atlantic/Stanley`\n* `Australia/ACT`\n* `Australia/Adelaide`\n* `Australia/Brisbane`\n* `Australia/Broken_Hill`\n* `Australia/Canberra`\n* `Australia/Currie`\n* `Australia/Darwin`\n* `Australia/Eucla`\n* `Australia/Hobart`\n* `Australia/LHI`\n* `Australia/Lindeman`\n* `Australia/Lord_Howe`\n* `Australia/Melbourne`\n* `Australia/NSW`\n* `Australia/North`\n* `Australia/Perth`\n* `Australia/Queensland`\n* `Australia/South`\n* `Australia/Sydney`\n* `Australia/Tasmania`\n* `Australia/Victoria`\n* `Australia/West`\n* `Australia/Yancowinna`\n* `Brazil/Acre`\n* `Brazil/DeNoronha`\n* `Brazil/East`\n* `Brazil/West`\n* `CET`\n* `CST6CDT`\n* `Canada/Atlantic`\n* `Canada/Central`\n* `Canada/Eastern`\n* `Canada/Mountain`\n* `Canada/Newfoundland`\n* `Canada/Pacific`\n* `Canada/Saskatchewan`\n* `Canada/Yukon`\n* `Chile/Continental`\n* `Chile/EasterIsland`\n* `Cuba`\n* `EET`\n* `EST`\n* `EST5EDT`\n* `Egypt`\n* `Eire`\n* `Etc/GMT`\n* `Etc/GMT+0`\n* `Etc/GMT+1`\n* `Etc/GMT+10`\n* `Etc/GMT+11`\n* `Etc/GMT+12`\n* `Etc/GMT+2`\n* `Etc/GMT+3`\n* `Etc/GMT+4`\n* `Etc/GMT+5`\n* `Etc/GMT+6`\n* `Etc/GMT+7`\n* `Etc/GMT+8`\n* `Etc/GMT+9`\n* `Etc/GMT-0`\n* `Etc/GMT-1`\n* `Etc/GMT-10`\n* `Etc/GMT-11`\n* `Etc/GMT-12`\n* `Etc/GMT-13`\n* `Etc/GMT-14`\n* `Etc/GMT-2`\n* `Etc/GMT-3`\n* `Etc/GMT-4`\n* `Etc/GMT-5`\n* `Etc/GMT-6`\n* `Etc/GMT-7`\n* `Etc/GMT-8`\n* `Etc/GMT-9`\n* `Etc/GMT0`\n* `Etc/Greenwich`\n* `Etc/UCT`\n* `Etc/UTC`\n* `Etc/Universal`\n* `Etc/Zulu`\n* `Europe/Amsterdam`\n* `Europe/Andorra`\n* `Europe/Astrakhan`\n* `Europe/Athens`\n* `Europe/Belfast`\n* `Europe/Belgrade`\n* `Europe/Berlin`\n* `Europe/Bratislava`\n* `Europe/Brussels`\n* `Europe/Bucharest`\n* `Europe/Budapest`\n* `Europe/Busingen`\n* `Europe/Chisinau`\n* `Europe/Copenhagen`\n* `Europe/Dublin`\n* `Europe/Gibraltar`\n* `Europe/Guernsey`\n* `Europe/Helsinki`\n* `Europe/Isle_of_Man`\n* `Europe/Istanbul`\n* `Europe/Jersey`\n* `Europe/Kaliningrad`\n* `Europe/Kiev`\n* `Europe/Kirov`\n* `Europe/Kyiv`\n* `Europe/Lisbon`\n* `Europe/Ljubljana`\n* `Europe/London`\n* `Europe/Luxembourg`\n* `Europe/Madrid`\n* `Europe/Malta`\n* `Europe/Mariehamn`\n* `Europe/Minsk`\n* `Europe/Monaco`\n* `Europe/Moscow`\n* `Europe/Nicosia`\n* `Europe/Oslo`\n* `Europe/Paris`\n* `Europe/Podgorica`\n* `Europe/Prague`\n* `Europe/Riga`\n* `Europe/Rome`\n* `Europe/Samara`\n* `Europe/San_Marino`\n* `Europe/Sarajevo`\n* `Europe/Saratov`\n* `Europe/Simferopol`\n* `Europe/Skopje`\n* `Europe/Sofia`\n* `Europe/Stockholm`\n* `Europe/Tallinn`\n* `Europe/Tirane`\n* `Europe/Tiraspol`\n* `Europe/Ulyanovsk`\n* `Europe/Uzhgorod`\n* `Europe/Vaduz`\n* `Europe/Vatican`\n* `Europe/Vienna`\n* `Europe/Vilnius`\n* `Europe/Volgograd`\n* `Europe/Warsaw`\n* `Europe/Zagreb`\n* `Europe/Zaporozhye`\n* `Europe/Zurich`\n* `GB`\n* `GB-Eire`\n* `GMT`\n* `GMT+0`\n* `GMT-0`\n* `GMT0`\n* `Greenwich`\n* `HST`\n* `Hongkong`\n* `Iceland`\n* `Indian/Antananarivo`\n* `Indian/Chagos`\n* `Indian/Christmas`\n* `Indian/Cocos`\n* `Indian/Comoro`\n* `Indian/Kerguelen`\n* `Indian/Mahe`\n* `Indian/Maldives`\n* `Indian/Mauritius`\n* `Indian/Mayotte`\n* `Indian/Reunion`\n* `Iran`\n* `Israel`\n* `Jamaica`\n* `Japan`\n* `Kwajalein`\n* `Libya`\n* `MET`\n* `MST`\n* `MST7MDT`\n* `Mexico/BajaNorte`\n* `Mexico/BajaSur`\n* `Mexico/General`\n* `NZ`\n* `NZ-CHAT`\n* `Navajo`\n* `PRC`\n* `PST8PDT`\n* `Pacific/Apia`\n* `Pacific/Auckland`\n* `Pacific/Bougainville`\n* `Pacific/Chatham`\n* `Pacific/Chuuk`\n* `Pacific/Easter`\n* `Pacific/Efate`\n* `Pacific/Enderbury`\n* `Pacific/Fakaofo`\n* `Pacific/Fiji`\n* `Pacific/Funafuti`\n* `Pacific/Galapagos`\n* `Pacific/Gambier`\n* `Pacific/Guadalcanal`\n* `Pacific/Guam`\n* `Pacific/Honolulu`\n* `Pacific/Johnston`\n* `Pacific/Kanton`\n* `Pacific/Kiritimati`\n* `Pacific/Kosrae`\n* `Pacific/Kwajalein`\n* `Pacific/Majuro`\n* `Pacific/Marquesas`\n* `Pacific/Midway`\n* `Pacific/Nauru`\n* `Pacific/Niue`\n* `Pacific/Norfolk`\n* `Pacific/Noumea`\n* `Pacific/Pago_Pago`\n* `Pacific/Palau`\n* `Pacific/Pitcairn`\n* `Pacific/Pohnpei`\n* `Pacific/Ponape`\n* `Pacific/Port_Moresby`\n* `Pacific/Rarotonga`\n* `Pacific/Saipan`\n* `Pacific/Samoa`\n* `Pacific/Tahiti`\n* `Pacific/Tarawa`\n* `Pacific/Tongatapu`\n* `Pacific/Truk`\n* `Pacific/Wake`\n* `Pacific/Wallis`\n* `Pacific/Yap`\n* `Poland`\n* `Portugal`\n* `ROC`\n* `ROK`\n* `Singapore`\n* `Turkey`\n* `UCT`\n* `US/Alaska`\n* `US/Aleutian`\n* `US/Arizona`\n* `US/Central`\n* `US/East-Indiana`\n* `US/Eastern`\n* `US/Hawaii`\n* `US/Indiana-Starke`\n* `US/Michigan`\n* `US/Mountain`\n* `US/Pacific`\n* `US/Samoa`\n* `UTC`\n* `Universal`\n* `W-SU`\n* `WET`\n* `Zulu`\n* `localtime`',
                })
                .exactOptional(),
              failure_issue_threshold: z
                .int()
                .min(1)
                .max(720)
                .nullable()
                .meta({
                  description:
                    'How many consecutive missed or failed check-ins in a row before creating a new issue.',
                })
                .exactOptional(),
              recovery_threshold: z
                .int()
                .min(1)
                .max(720)
                .nullable()
                .meta({
                  description: 'How many successful check-ins in a row before resolving an issue.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The configuration for the monitor.' }),
          slug: z
            .string()
            .regex(/^(?![0-9]+$)[a-z0-9_\-]+$/)
            .max(50)
            .meta({
              description:
                'Uniquely identifies your monitor within your organization. Changing this slug will require updates to any instrumented check-in calls.',
            })
            .exactOptional(),
          status: z
            .enum(['active', 'disabled'])
            .default('active')
            .meta({
              description:
                'Status of the monitor. Disabled monitors will not accept events and will not count towards the monitor quota.\n\n* `active`\n* `disabled`',
            })
            .exactOptional(),
          owner: z
            .string()
            .nullable()
            .meta({
              description:
                'The ID of the team or user that owns the monitor. (eg. user:51 or team:6)',
            })
            .exactOptional(),
          is_muted: z
            .boolean()
            .meta({ description: 'Disable creation of monitor incidents' })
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
    '/organizations/:organization_id_or_slug/monitors/:monitor_id_or_slug/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), monitor_id_or_slug: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        environment: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/monitors/:monitor_id_or_slug/checkins/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), monitor_id_or_slug: z.string() }),
    ),
    sValidator('query', z.object({ cursor: z.string().min(1).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/notebooks/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'json',
      z
        .strictObject({
          title: z.string().max(255).meta({ description: 'Investigation title.' }),
          projectIds: z
            .array(z.int().min(1))
            .meta({
              description:
                'Unique IDs of accessible projects to include. Defaults to an empty list.',
            })
            .exactOptional(),
          filters: z
            .record(z.string(), z.any())
            .meta({ description: 'Investigation filter object, stored with its original keys.' })
            .exactOptional(),
          source: z
            .looseObject({ type: z.string() })
            .meta({
              description:
                'What a producer writes this notebook about. type names a registered producer source type, and the other fields depend on it. Projects come from the source, so omit projectIds. An active notebook for the same source is returned instead of a new one.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            "Create a blank notebook, or find or create a producer's notebook for its source.\n\nNeeds organization and creator in its context.",
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/notebooks/:notebook_id/',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), notebook_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/notebooks/:notebook_id/blocks/',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), notebook_id: z.string() })),
    sValidator(
      'json',
      z
        .strictObject({
          kind: z
            .enum(['text', 'query'])
            .meta({
              description:
                "Block kind: text for Markdown or query for an agent-generated data query. A producer's block must be text.\n\n* `text` - Text\n* `query` - Query",
            }),
          notebookVersion: z
            .int()
            .min(1)
            .meta({
              description:
                'Current notebook version from the latest detail response. Stale versions return 409. Send this, or key and revision.',
            })
            .exactOptional(),
          key: z
            .string()
            .max(128)
            .meta({
              description:
                "The producer's stable key for the block. Writing the same key again updates the block, even if a user edited or deleted it. Send with revision instead of notebookVersion. Only service accounts and Seer agents can send it.",
            })
            .exactOptional(),
          revision: z
            .int()
            .min(1)
            .max(2147483647)
            .meta({
              description:
                "The producer's revision for the block. A block with a newer revision returns 409, and a write can raise it by at most 100.",
            })
            .exactOptional(),
          position: z
            .int()
            .min(0)
            .max(2147483647)
            .meta({
              description:
                "Index among the notebook's blocks where a producer's block goes. Later blocks shift down, and a larger index puts it last. A new block goes last when omitted, and an existing block stays put.",
            })
            .exactOptional(),
          title: z
            .string()
            .max(255)
            .meta({ description: 'Block title. May be empty.' })
            .exactOptional(),
          content: z
            .string()
            .meta({ description: "Markdown content. May be empty, except in a producer's block." })
            .exactOptional(),
          generationPrompt: z
            .string()
            .meta({ description: 'Instructions used when executing the block. May be empty.' })
            .exactOptional(),
          config: z
            .record(z.string(), z.any())
            .meta({ description: 'Block configuration object. Nested keys are preserved.' })
            .exactOptional(),
          display: z
            .record(z.string(), z.any())
            .meta({
              description:
                'Display settings. Text uses type markdown; query uses table, line, bar, or area. Versioned settings use version 1. Charts require xAxis and non-empty yAxes. Defaults to Markdown for text and table for query.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            "Append a user's block, or write a producer's block by key and revision.\n\nNeeds notebook, user_id and producer_writer in its context.",
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/notebooks/:notebook_id/blocks/:block_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        notebook_id: z.string(),
        block_id: z.string(),
      }),
    ),
    sValidator(
      'json',
      z
        .strictObject({
          notebookVersion: z
            .int()
            .min(1)
            .meta({
              description:
                'Current notebook version from the latest detail response. Stale versions return 409.',
            }),
          version: z
            .int()
            .min(1)
            .meta({
              description:
                'Current block version from the latest block response. Stale versions return 409.',
            }),
          title: z
            .string()
            .max(255)
            .meta({ description: 'Block title. May be empty.' })
            .exactOptional(),
          content: z
            .string()
            .meta({ description: 'User-authored content. May be empty.' })
            .exactOptional(),
          generationPrompt: z
            .string()
            .meta({ description: 'Instructions used when executing the block. May be empty.' })
            .exactOptional(),
          config: z
            .record(z.string(), z.any())
            .meta({ description: 'Block configuration object. Nested keys are preserved.' })
            .exactOptional(),
          display: z
            .record(z.string(), z.any())
            .meta({
              description:
                'Display settings. Text uses type markdown; query uses table, line, bar, or area. Versioned settings use version 1. Charts require xAxis and non-empty yAxes. Defaults to Markdown for text and table for query.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            "Camel-case API fields while preserving keys inside JSON objects.\n\nUnknown fields are rejected rather than silently dropped, so a typo'd field\nname fails loudly instead of being ignored.",
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/notebooks/:notebook_id/blocks/:block_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        notebook_id: z.string(),
        block_id: z.string(),
      }),
    ),
    sValidator(
      'json',
      z
        .strictObject({
          notebookVersion: z
            .int()
            .min(1)
            .meta({
              description:
                'Current notebook version from the latest detail response. Stale versions return 409.',
            }),
          version: z
            .int()
            .min(1)
            .meta({
              description:
                'Current block version from the latest block response. Stale versions return 409.',
            }),
        })
        .meta({
          description:
            "Camel-case API fields while preserving keys inside JSON objects.\n\nUnknown fields are rejected rather than silently dropped, so a typo'd field\nname fails loudly instead of being ignored.",
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/notebooks/:notebook_id/blocks/order/',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), notebook_id: z.string() })),
    sValidator(
      'json',
      z
        .strictObject({
          notebookVersion: z
            .int()
            .min(1)
            .meta({
              description:
                'Current notebook version from the latest detail response. Stale versions return 409.',
            }),
          blockIds: z
            .array(z.int().min(1))
            .meta({ description: 'Every active block ID exactly once, in the desired order.' }),
        })
        .meta({
          description:
            "Camel-case API fields while preserving keys inside JSON objects.\n\nUnknown fields are rejected rather than silently dropped, so a typo'd field\nname fails loudly instead of being ignored.",
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/notifications/actions/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        project: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        project_id_or_slug: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        triggerType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/notifications/actions/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'json',
      z
        .object({
          trigger_type: z
            .string()
            .meta({
              description:
                'Type of the trigger that causes the notification. The only supported trigger right now is: `spike-protection`.',
            }),
          service_type: z
            .string()
            .meta({
              description:
                'Service that is used for sending the notification.\n- `email`\n- `slack`\n- `sentry_notification`\n- `pagerduty`\n- `opsgenie`\n',
            }),
          integration_id: z
            .int()
            .meta({
              description:
                'ID of the integration used as the notification service. See\n[List Integrations](https://docs.sentry.io/api/integrations/list-an-organizations-available-integrations/)\nto retrieve a full list of integrations.\n\nRequired if **service_type** is `slack`, `pagerduty` or `opsgenie`.\n',
            })
            .exactOptional(),
          target_identifier: z
            .string()
            .meta({
              description:
                'ID of the notification target, like a Slack channel ID.\n\nRequired if **service_type** is `slack` or `opsgenie`.\n',
            })
            .exactOptional(),
          target_display: z
            .string()
            .meta({
              description:
                'Name of the notification target, like a Slack channel name.\n\nRequired if **service_type** is `slack` or `opsgenie`.\n',
            })
            .exactOptional(),
          projects: z
            .array(z.string())
            .meta({
              description:
                'List of project IDs or slugs that the Notification Action is created for.',
            })
            .exactOptional(),
          sentry_app_id: z
            .int()
            .meta({
              description:
                'ID of the custom integration to notify, when the target is a Sentry app.',
            })
            .exactOptional(),
          target_type: z
            .string()
            .default('specific')
            .meta({ description: 'How the notification target is addressed.' })
            .exactOptional(),
        })
        .meta({
          description:
            'Django Rest Framework serializer for incoming NotificationAction API payloads',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/notifications/actions/:action_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        action_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/notifications/actions/:action_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        action_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          trigger_type: z
            .string()
            .meta({
              description:
                'Type of the trigger that causes the notification. The only supported trigger right now is: `spike-protection`.',
            }),
          service_type: z
            .string()
            .meta({
              description:
                'Service that is used for sending the notification.\n- `email`\n- `slack`\n- `sentry_notification`\n- `pagerduty`\n- `opsgenie`\n',
            }),
          integration_id: z
            .int()
            .meta({
              description:
                'ID of the integration used as the notification service. See\n[List Integrations](https://docs.sentry.io/api/integrations/list-an-organizations-available-integrations/)\nto retrieve a full list of integrations.\n\nRequired if **service_type** is `slack`, `pagerduty` or `opsgenie`.\n',
            })
            .exactOptional(),
          target_identifier: z
            .string()
            .meta({
              description:
                'ID of the notification target, like a Slack channel ID.\n\nRequired if **service_type** is `slack` or `opsgenie`.\n',
            })
            .exactOptional(),
          target_display: z
            .string()
            .meta({
              description:
                'Name of the notification target, like a Slack channel name.\n\nRequired if **service_type** is `slack` or `opsgenie`.\n',
            })
            .exactOptional(),
          projects: z
            .array(z.string())
            .meta({
              description:
                'List of project IDs or slugs that the Notification Action is created for.',
            })
            .exactOptional(),
          sentry_app_id: z
            .int()
            .meta({
              description:
                'ID of the custom integration to notify, when the target is a Sentry app.',
            })
            .exactOptional(),
          target_type: z
            .string()
            .default('specific')
            .meta({ description: 'How the notification target is addressed.' })
            .exactOptional(),
        })
        .meta({
          description:
            'Django Rest Framework serializer for incoming NotificationAction API payloads',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/notifications/actions/:action_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        action_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/org-auth-tokens/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/org-auth-tokens/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .nullable()
          .meta({
            description:
              "Required. A name for the token, up to 255 characters, to tell it apart from the organization's other tokens.",
          })
          .exactOptional(),
        scopes: z
          .array(z.string())
          .meta({
            description:
              'Scopes to grant the token. Org auth tokens can only be granted `org:ci`, which is also the default: `["org:ci"]`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/org-auth-tokens/:token_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        token_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/preprodartifacts/:artifact_id/install-details/',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), artifact_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/preprodartifacts/:artifact_id/size-analysis/',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), artifact_id: z.string() })),
    sValidator('query', z.object({ baseArtifactId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/preprodartifacts/snapshots/:snapshot_id/',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), snapshot_id: z.string() })),
    sValidator('query', z.object({ compact_metadata: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/preprodartifacts/snapshots/:snapshot_id/',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), snapshot_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/preprodartifacts/snapshots/:snapshot_id/archive/',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), snapshot_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/preprodartifacts/snapshots/:snapshot_id/archive/',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), snapshot_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/preprodartifacts/snapshots/:snapshot_id/images/:image_identifier/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        snapshot_id: z.string(),
        image_identifier: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/preprodartifacts/snapshots/latest-base/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        app_id: z.string(),
        branch: z.string().exactOptional(),
        project: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.string(),
          ])
          .exactOptional(),
        compact_metadata: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/profiling/chunks/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        project: z.string(),
        profiler_id: z.uuid(),
        statsPeriod: z.string().exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/profiling/flamegraph/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        project: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        environment: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        statsPeriod: z.string().exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        fingerprint: z.coerce.bigint().pipe(z.int64().min(0n).max(4294967295n)).exactOptional(),
        dataSource: z.enum(['transactions', 'profiles', 'functions', 'spans']).exactOptional(),
        query: z.string().min(1).exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('metrics').meta({ description: '* `metrics`' })),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/project-keys/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        cursor: z.string().min(1).exactOptional(),
        team: z.string().min(1).exactOptional(),
        status: z.enum(['active', 'inactive']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/projects/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        cursor: z.string().min(1).exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        query: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/projects/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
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
  .post(
    '/organizations/:organization_id_or_slug/projects/:project_id_or_slug/detectors/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }),
    ),
    sValidator(
      'json',
      z
        .discriminatedUnion('type', [
          z
            .object({
              name: z.string().max(200).meta({ description: 'Name of the monitor.' }),
              type: z.literal('metric_issue'),
              workflowIds: z
                .array(z.int())
                .meta({
                  description:
                    "The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs.",
                })
                .exactOptional(),
              dataSources: z.array(
                z
                  .object({
                    query_type: z.int().exactOptional(),
                    dataset: z.string(),
                    query: z.string(),
                    aggregate: z.string(),
                    time_window: z.int(),
                    environment: z.string().max(64).nullable(),
                    event_types: z.array(z.string()),
                    group_by: z.array(z.string().max(200)).exactOptional(),
                    extrapolation_mode: z.string().nullable().exactOptional(),
                  })
                  .meta({
                    description:
                      'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                  }),
              ),
              config: z
                .discriminatedUnion('detectionType', [
                  z
                    .strictObject({
                      comparisonDelta: z
                        .union([
                          z.literal(300),
                          z.literal(900),
                          z.literal(3600),
                          z.literal(86400),
                          z.literal(604800),
                          z.literal(2592000),
                        ])
                        .exactOptional(),
                      detectionType: z.literal('static'),
                    })
                    .meta({ description: 'A representation of a metric detector config dict' }),
                  z
                    .strictObject({
                      comparisonDelta: z
                        .union([
                          z.literal(300),
                          z.literal(900),
                          z.literal(3600),
                          z.literal(86400),
                          z.literal(604800),
                          z.literal(2592000),
                        ])
                        .exactOptional(),
                      detectionType: z.literal('percent'),
                    })
                    .meta({ description: 'A representation of a metric detector config dict' }),
                  z
                    .strictObject({
                      comparisonDelta: z
                        .union([
                          z.literal(300),
                          z.literal(900),
                          z.literal(3600),
                          z.literal(86400),
                          z.literal(604800),
                          z.literal(2592000),
                        ])
                        .exactOptional(),
                      detectionType: z.literal('dynamic'),
                    })
                    .meta({ description: 'A representation of a metric detector config dict' }),
                ])
                .exactOptional(),
              conditionGroup: z
                .object({
                  id: z.int().exactOptional(),
                  logicType: z
                    .enum(['any', 'any-short', 'all', 'none'])
                    .meta({ description: '* `any`\n* `any-short`\n* `all`\n* `none`' }),
                  conditions: z.array(
                    z.discriminatedUnion('type', [
                      z.object({
                        id: z.int().exactOptional(),
                        conditionResult: z.union([z.literal(0), z.literal(50), z.literal(75)]),
                        type: z.enum(['gt', 'lt', 'gte', 'lte']),
                        comparison: z.number(),
                      }),
                      z.object({
                        id: z.int().exactOptional(),
                        conditionResult: z.union([z.literal(0), z.literal(50), z.literal(75)]),
                        type: z.literal('anomaly_detection'),
                        comparison: z.strictObject({
                          sensitivity: z.enum(['low', 'medium', 'high']),
                          seasonality: z.enum([
                            'auto',
                            'hourly',
                            'daily',
                            'weekly',
                            'hourly_daily',
                            'hourly_weekly',
                            'hourly_daily_weekly',
                            'daily_weekly',
                          ]),
                          thresholdType: z.union([z.literal(0), z.literal(1), z.literal(2)]),
                        }),
                      }),
                    ]),
                  ),
                })
                .meta({
                  description:
                    'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                }),
              owner: z
                .string()
                .nullable()
                .meta({
                  description:
                    '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
                })
                .exactOptional(),
              description: z
                .string()
                .nullable()
                .meta({
                  description: 'A description of the monitor. Will be used in the resulting issue.',
                })
                .exactOptional(),
              enabled: z
                .boolean()
                .meta({ description: 'Set to False if you want to disable the monitor.' })
                .exactOptional(),
            })
            .meta({
              description:
                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
            }),
          z
            .object({
              name: z.string().max(200).meta({ description: 'Name of the monitor.' }),
              type: z.literal('monitor_check_in_failure'),
              workflowIds: z
                .array(z.int())
                .meta({
                  description:
                    "The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs.",
                })
                .exactOptional(),
              dataSources: z
                .array(
                  z
                    .object({
                      name: z
                        .string()
                        .max(128)
                        .meta({ description: 'Name of the monitor. Used for notifications.' })
                        .exactOptional(),
                      slug: z
                        .string()
                        .regex(/^[-a-zA-Z0-9_]+$/)
                        .max(50)
                        .meta({
                          description: 'Uniquely identifies your monitor within your organization.',
                        })
                        .exactOptional(),
                      status: z.string().exactOptional(),
                      owner: z.string().nullable().exactOptional(),
                      is_muted: z.boolean().exactOptional(),
                      config: z.record(z.string(), z.any()),
                    })
                    .meta({
                      description:
                        'Data source validator for cron monitors.\n\nThis handles creating/updating the Monitor when a detector is created/updated.',
                    }),
                )
                .exactOptional(),
              config: z.object({}).exactOptional(),
              conditionGroup: z
                .object({
                  id: z.int().exactOptional(),
                  logicType: z
                    .enum(['any', 'any-short', 'all', 'none'])
                    .meta({ description: '* `any`\n* `any-short`\n* `all`\n* `none`' }),
                  conditions: z.array(z.any()).exactOptional(),
                })
                .meta({
                  description:
                    'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                })
                .meta({
                  description:
                    '\n            Issue detection configuration for when to create an issue and at what priority level.\n\n\n            - `logicType`: `any`\n            - `type`: Any of `gt` (greater than), `gte` (greater than or equal), `lt` (less than), `lte` (less than or equal), or `anomaly_detection` (dynamic)\n            - `comparison`: Any positive integer. This is threshold that must be crossed for the monitor to create an issue, e.g. "Create a metric issue when there are more than 5 unresolved error events".\n                - If creating a **change** monitor, `comparison` is the current value as a percentage of the value `comparisonDelta` seconds earlier, not the size of the change. For example, use `120` with `gt` for 20% higher, or `70` with `lt` for 30% lower.\n                - If creating a **dynamic** monitor, see the options below.\n                    - `seasonality`: `auto`\n                    - `sensitivity`: Level of responsiveness. Options are one of `low`, `medium`, or `high`\n                    - `thresholdType`: If you want to be alerted to anomalies that are moving above, below, or in both directions in relation to your threshold.\n                        - `0`: Above\n                        - `1`: Below\n                        - `2`: Above and below\n\n            - `conditionResult`: The issue state change when the threshold is crossed.\n                - `75`: High priority\n                - `50`: Low priority\n                - `0`: Resolved\n\n\n            **Threshold Monitor**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "gt",\n                        "comparison": 10,\n                        "conditionResult": 75\n                    },\n                    {\n                        "type": "lte",\n                        "comparison": 10,\n                        "conditionResult": 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Change Monitor** (20% higher than `comparisonDelta` seconds earlier)\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "gt",\n                        "comparison": 120,\n                        "conditionResult": 75\n                    },\n                    {\n                        "type": "lte",\n                        "comparison": 120,\n                        "conditionResult": 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Threshold Monitor with Medium Priority**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        type: "gt",\n                        comparison: 5,\n                        conditionResult: 75\n                    },\n                    {\n                        type: "gt",\n                        comparison: 2,\n                        conditionResult: 50\n                    },\n                    {\n                        type: "lte",\n                        comparison: 2,\n                        conditionResult: 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Dynamic Monitor**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "anomaly_detection",\n                        "comparison": {\n                            "seasonality": "auto",\n                            "sensitivity": "medium",\n                            "thresholdType": 2\n                        },\n                        "conditionResult": 75\n                    }\n                ],\n                "actions": []\n            ```\n        ',
                })
                .exactOptional(),
              owner: z
                .string()
                .nullable()
                .meta({
                  description:
                    '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
                })
                .exactOptional(),
              description: z
                .string()
                .nullable()
                .meta({
                  description: 'A description of the monitor. Will be used in the resulting issue.',
                })
                .exactOptional(),
              enabled: z
                .boolean()
                .meta({ description: 'Set to False if you want to disable the monitor.' })
                .exactOptional(),
            })
            .meta({
              description:
                'Validator for monitor incident detection configuration.\n\nThis is a lightweight validator that delegates Monitor creation/update to the\ndata_source field (MonitorDataSourceValidator).',
            }),
          z
            .object({
              name: z.string().max(200).meta({ description: 'Name of the monitor.' }),
              type: z.literal('preprod_size_analysis'),
              workflowIds: z
                .array(z.int())
                .meta({
                  description:
                    "The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs.",
                })
                .exactOptional(),
              dataSources: z
                .array(
                  z.xor([
                    z
                      .object({
                        query_type: z.literal(0).exactOptional(),
                        dataset: z.literal('events'),
                        query: z
                          .string()
                          .meta({
                            description:
                              'A search query to filter the events, such as `is:unresolved`.',
                          }),
                        aggregate: z.enum([
                          'count()',
                          'count_unique(user)',
                          'count_unique(dist)',
                          'count_unique(release)',
                          'count_unique(tags[sentry:user])',
                          'count_unique(tags[sentry:dist])',
                          'count_unique(tags[sentry:release])',
                        ]),
                        time_window: z
                          .int()
                          .meta({ description: 'The time window to aggregate over, in seconds.' }),
                        environment: z.string().nullable(),
                        event_types: z
                          .array(z.enum(['error', 'default']))
                          .min(1)
                          .max(2),
                        extrapolation_mode: z.string().nullable().exactOptional(),
                      })
                      .meta({ description: 'Counts error events or the users they affect.' }),
                    z
                      .object({
                        query_type: z.literal(1).exactOptional(),
                        dataset: z.literal('events_analytics_platform'),
                        query: z
                          .string()
                          .meta({
                            description:
                              'A search query to filter the events, such as `is:unresolved`.',
                          }),
                        aggregate: z
                          .string()
                          .regex(
                            /^(?:count|count_unique|avg|p50|p75|p90|p95|p99|p100|max|min|sum|epm|failure_count|failure_rate|eps|apdex|user_misery|performance_score|opportunity_score)\(.*\)$/,
                          ),
                        time_window: z
                          .int()
                          .meta({ description: 'The time window to aggregate over, in seconds.' }),
                        environment: z.string().nullable(),
                        event_types: z.array(z.literal('trace_item_span')).length(1),
                        extrapolation_mode: z.string().nullable().exactOptional(),
                      })
                      .meta({
                        description:
                          'Aggregates span attributes, such as `p95(span.duration)`. To query transaction spans, add `is_transaction:true` to `query`.',
                      }),
                    z
                      .object({
                        query_type: z.literal(1).exactOptional(),
                        dataset: z.literal('events_analytics_platform'),
                        query: z
                          .string()
                          .meta({
                            description:
                              'A search query to filter the events, such as `is:unresolved`.',
                          }),
                        aggregate: z
                          .string()
                          .regex(
                            /^(?:count|count_unique|avg|p50|p75|p90|p95|p99|max|min|sum)\(.*\)$/,
                          ),
                        time_window: z
                          .int()
                          .meta({ description: 'The time window to aggregate over, in seconds.' }),
                        environment: z.string().nullable(),
                        event_types: z.array(z.literal('trace_item_log')).length(1),
                        extrapolation_mode: z.string().nullable().exactOptional(),
                      })
                      .meta({
                        description: 'Aggregates log attributes, such as `count(message)`.',
                      }),
                    z
                      .object({
                        query_type: z.literal(1).exactOptional(),
                        dataset: z.literal('events_analytics_platform'),
                        query: z
                          .string()
                          .meta({
                            description:
                              'A search query to filter the events, such as `is:unresolved`.',
                          }),
                        aggregate: z
                          .string()
                          .regex(
                            /^(?:(?:avg|avg_if|count|count_if|count_unique|count_unique_if|max|max_if|min|min_if|opportunity_score|p50|p50_if|p75|p75_if|p90|p90_if|p95|p95_if|p99|p99_if|per_minute|per_minute_if|per_second|per_second_if|performance_score|sum|sum_if)\(.*\)|equation\|.+)$/,
                          ),
                        time_window: z
                          .int()
                          .meta({ description: 'The time window to aggregate over, in seconds.' }),
                        environment: z.string().nullable(),
                        event_types: z.array(z.literal('trace_item_metric')).length(1),
                        extrapolation_mode: z.string().nullable().exactOptional(),
                      })
                      .meta({
                        description:
                          'Aggregates an application metric. The function arguments name the metric, its type, and its unit, such as `per_second(value,metric_name,counter,-)`. An `equation|` prefix combines several aggregates.',
                      }),
                    z
                      .object({
                        query_type: z.literal(2).exactOptional(),
                        dataset: z.literal('metrics'),
                        query: z
                          .string()
                          .meta({
                            description:
                              'A search query to filter the events, such as `is:unresolved`.',
                          }),
                        aggregate: z
                          .string()
                          .regex(
                            /^percentage\([ ]*(sessions_crashed|users_crashed)[ ]*,[ ]*(sessions|users)[ ]*\)/,
                          ),
                        time_window: z
                          .int()
                          .meta({ description: 'The time window to aggregate over, in seconds.' }),
                        environment: z.string().nullable(),
                        event_types: z
                          .array(z.string())
                          .meta({ description: 'Ignored for this dataset. Send an empty list.' }),
                        extrapolation_mode: z.string().nullable().exactOptional(),
                      })
                      .meta({
                        description:
                          'Measures the percentage of crashed sessions or users, such as `percentage(sessions_crashed, sessions) AS _crash_rate_alert_aggregate`.',
                      }),
                  ]),
                )
                .meta({
                  description:
                    '\n            The data sources for the metric monitor to use based on what you want to measure.\n\n            The schema of each data source lists the `aggregate` values that its `dataset` and\n            `eventTypes` accept.\n\n            `timeWindow` is measured in seconds. Cron Monitors use schedules instead of this field.\n            Legacy metric alert rules expressed this value in minutes, so multiply a legacy value\n            by 60 when migrating it to a monitor. For example, a legacy 5-minute window becomes\n            `"timeWindow": 300`.\n\n            **Number of Errors Metric Monitor**\n            - `eventTypes`: Any of `error` or `default`.\n            ```json\n                [\n                    {\n                        "aggregate": "count()",\n                        "dataset" : "events",\n                        "environment": "prod",\n                        "eventTypes": ["default", "error"],\n                        "query": "is:unresolved",\n                        "queryType": 0,\n                        "timeWindow": 3600\n                    }\n                ]\n            ```\n\n            **Users Experiencing Errors Metric Monitor**\n            - `eventTypes`: Any of `error` or `default`.\n            ```json\n                [\n                    {\n                        "aggregate": "count_unique(tags[sentry:user])",\n                        "dataset" : "events",\n                        "environment": "prod",\n                        "eventTypes": ["default", "error"],\n                        "query": "is:unresolved",\n                        "queryType": 0,\n                        "timeWindow": 3600\n                    }\n                ]\n            ```\n\n\n            **Throughput Metric Monitor**\n            ```json\n                [\n                    {\n                        "aggregate":"count(span.duration)",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Duration Metric Monitor**\n            ```json\n                [\n                    {\n                        "aggregate":"p95(span.duration)",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Failure Rate Metric Monitor**\n            ```json\n                [\n                    {\n                        "aggregate":"failure_rate()",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Largest Contentful Paint Metric Monitor**\n            - `dataset`: Use `events_analytics_platform`. To query transaction spans, add `is_transaction:true` to `query`.\n            - `aggregate`: Valid values are `avg(measurements.lcp)`, `p50(measurements.lcp)`, `p75(measurements.lcp)`, `p95(measurements.lcp)`, `p99(measurements.lcp)`, and `p100(measurements.lcp)`.\n\n            ```json\n                [\n                    {\n                        "aggregate":"p95(measurements.lcp)",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"is_transaction:true",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Custom Metric Monitor**\n            - `dataset`: Use `events_analytics_platform`. To query transaction spans, add `is_transaction:true` to `query`.\n            - `aggregate`: Valid values are:\n            `avg(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p50(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p75(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p95(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p99(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p100(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `failure_rate()`\n            `apdex(x)`, where `x` is the value of the Apdex score.\n            `count()`\n\n            ```json\n            [\n                {\n                    "aggregate": "p75(measurements.ttfb)",\n                    "dataset": "events_analytics_platform",\n                    "environment": "prod",\n                    "queryType": 1,\n                    "eventTypes": ["trace_item_span"],\n                    "query": "is_transaction:true",\n                    "timeWindow": 3600,\n                    "extrapolationMode": "unknown"\n                }\n            ]\n            ```\n',
                })
                .exactOptional(),
              config: z
                .strictObject({
                  thresholdType: z
                    .enum(['absolute_diff', 'absolute', 'relative_diff'])
                    .meta({ description: 'The type of threshold to apply' }),
                  measurement: z
                    .enum(['install_size', 'download_size'])
                    .meta({ description: 'The measurement to track' }),
                  query: z
                    .string()
                    .meta({ description: 'Search query to filter which artifacts are monitored' })
                    .exactOptional(),
                })
                .meta({ description: 'Configuration for preprod static analysis detector' })
                .exactOptional(),
              conditionGroup: z
                .object({
                  id: z.int().exactOptional(),
                  logicType: z
                    .enum(['any', 'any-short', 'all', 'none'])
                    .meta({ description: '* `any`\n* `any-short`\n* `all`\n* `none`' }),
                  conditions: z.array(z.any()).exactOptional(),
                })
                .meta({
                  description:
                    'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                })
                .meta({
                  description:
                    '\n            Issue detection configuration for when to create an issue and at what priority level.\n\n\n            - `logicType`: `any`\n            - `type`: Any of `gt` (greater than), `gte` (greater than or equal), `lt` (less than), `lte` (less than or equal), or `anomaly_detection` (dynamic)\n            - `comparison`: Any positive integer. This is threshold that must be crossed for the monitor to create an issue, e.g. "Create a metric issue when there are more than 5 unresolved error events".\n                - If creating a **change** monitor, `comparison` is the current value as a percentage of the value `comparisonDelta` seconds earlier, not the size of the change. For example, use `120` with `gt` for 20% higher, or `70` with `lt` for 30% lower.\n                - If creating a **dynamic** monitor, see the options below.\n                    - `seasonality`: `auto`\n                    - `sensitivity`: Level of responsiveness. Options are one of `low`, `medium`, or `high`\n                    - `thresholdType`: If you want to be alerted to anomalies that are moving above, below, or in both directions in relation to your threshold.\n                        - `0`: Above\n                        - `1`: Below\n                        - `2`: Above and below\n\n            - `conditionResult`: The issue state change when the threshold is crossed.\n                - `75`: High priority\n                - `50`: Low priority\n                - `0`: Resolved\n\n\n            **Threshold Monitor**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "gt",\n                        "comparison": 10,\n                        "conditionResult": 75\n                    },\n                    {\n                        "type": "lte",\n                        "comparison": 10,\n                        "conditionResult": 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Change Monitor** (20% higher than `comparisonDelta` seconds earlier)\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "gt",\n                        "comparison": 120,\n                        "conditionResult": 75\n                    },\n                    {\n                        "type": "lte",\n                        "comparison": 120,\n                        "conditionResult": 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Threshold Monitor with Medium Priority**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        type: "gt",\n                        comparison: 5,\n                        conditionResult: 75\n                    },\n                    {\n                        type: "gt",\n                        comparison: 2,\n                        conditionResult: 50\n                    },\n                    {\n                        type: "lte",\n                        comparison: 2,\n                        conditionResult: 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Dynamic Monitor**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "anomaly_detection",\n                        "comparison": {\n                            "seasonality": "auto",\n                            "sensitivity": "medium",\n                            "thresholdType": 2\n                        },\n                        "conditionResult": 75\n                    }\n                ],\n                "actions": []\n            ```\n        ',
                })
                .exactOptional(),
              owner: z
                .string()
                .nullable()
                .meta({
                  description:
                    '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
                })
                .exactOptional(),
              description: z
                .string()
                .nullable()
                .meta({
                  description: 'A description of the monitor. Will be used in the resulting issue.',
                })
                .exactOptional(),
              enabled: z
                .boolean()
                .meta({ description: 'Set to False if you want to disable the monitor.' })
                .exactOptional(),
            })
            .meta({
              description:
                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
            }),
          z
            .object({
              name: z.string().max(200).meta({ description: 'Name of the monitor.' }),
              type: z.literal('uptime_domain_failure'),
              workflowIds: z
                .array(z.int())
                .meta({
                  description:
                    "The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs.",
                })
                .exactOptional(),
              dataSources: z
                .array(
                  z
                    .object({
                      url: z.url().max(255),
                      headers: z
                        .record(z.string(), z.any())
                        .meta({ description: 'Additional headers to send with the check request.' })
                        .exactOptional(),
                      timeout_ms: z
                        .int()
                        .min(1000)
                        .max(60000)
                        .meta({
                          description:
                            'The number of milliseconds the request will wait for a response before timing-out.',
                        }),
                      method: z
                        .enum(['GET', 'POST', 'HEAD', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'])
                        .meta({
                          description:
                            'The HTTP method used to make the check request.\n\n* `GET`\n* `POST`\n* `HEAD`\n* `PUT`\n* `DELETE`\n* `PATCH`\n* `OPTIONS`',
                        })
                        .exactOptional(),
                      trace_sampling: z
                        .boolean()
                        .default(false)
                        .meta({
                          description:
                            'When enabled allows check requets to be considered for dowstream performance tracing.',
                        })
                        .exactOptional(),
                      response_capture_enabled: z
                        .boolean()
                        .default(true)
                        .meta({
                          description:
                            'When enabled, response body and headers will be captured on check failures.',
                        })
                        .exactOptional(),
                      body: z
                        .string()
                        .nullable()
                        .meta({ description: 'The body to send with the check request.' })
                        .exactOptional(),
                      interval_seconds: z
                        .union([
                          z.literal(60),
                          z.literal(300),
                          z.literal(600),
                          z.literal(1200),
                          z.literal(1800),
                          z.literal(3600),
                        ])
                        .meta({
                          description:
                            'Time in seconds between uptime checks.\n\n* `60` - 1 minute\n* `300` - 5 minutes\n* `600` - 10 minutes\n* `1200` - 20 minutes\n* `1800` - 30 minutes\n* `3600` - 1 hour',
                        }),
                      assertion: z
                        .record(z.string(), z.any())
                        .nullable()
                        .meta({ description: 'The assertion to send with the check request.' })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                    }),
                )
                .exactOptional(),
              config: z
                .strictObject({
                  mode: z.union([z.literal(1), z.literal(2), z.literal(3)]),
                  environment: z.string().nullable(),
                  recoveryThreshold: z
                    .int()
                    .min(1)
                    .meta({
                      description:
                        'Number of consecutive successful checks required to mark monitor as recovered',
                    }),
                  downtimeThreshold: z
                    .int()
                    .min(1)
                    .meta({
                      description:
                        'Number of consecutive failed checks required to mark monitor as down',
                    }),
                })
                .meta({ description: 'A representation of an uptime alert' })
                .exactOptional(),
              conditionGroup: z
                .object({
                  id: z.int().exactOptional(),
                  logicType: z
                    .enum(['any', 'any-short', 'all', 'none'])
                    .meta({ description: '* `any`\n* `any-short`\n* `all`\n* `none`' }),
                  conditions: z.array(z.any()).exactOptional(),
                })
                .meta({
                  description:
                    'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                })
                .meta({
                  description:
                    '\n            Issue detection configuration for when to create an issue and at what priority level.\n\n\n            - `logicType`: `any`\n            - `type`: Any of `gt` (greater than), `gte` (greater than or equal), `lt` (less than), `lte` (less than or equal), or `anomaly_detection` (dynamic)\n            - `comparison`: Any positive integer. This is threshold that must be crossed for the monitor to create an issue, e.g. "Create a metric issue when there are more than 5 unresolved error events".\n                - If creating a **change** monitor, `comparison` is the current value as a percentage of the value `comparisonDelta` seconds earlier, not the size of the change. For example, use `120` with `gt` for 20% higher, or `70` with `lt` for 30% lower.\n                - If creating a **dynamic** monitor, see the options below.\n                    - `seasonality`: `auto`\n                    - `sensitivity`: Level of responsiveness. Options are one of `low`, `medium`, or `high`\n                    - `thresholdType`: If you want to be alerted to anomalies that are moving above, below, or in both directions in relation to your threshold.\n                        - `0`: Above\n                        - `1`: Below\n                        - `2`: Above and below\n\n            - `conditionResult`: The issue state change when the threshold is crossed.\n                - `75`: High priority\n                - `50`: Low priority\n                - `0`: Resolved\n\n\n            **Threshold Monitor**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "gt",\n                        "comparison": 10,\n                        "conditionResult": 75\n                    },\n                    {\n                        "type": "lte",\n                        "comparison": 10,\n                        "conditionResult": 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Change Monitor** (20% higher than `comparisonDelta` seconds earlier)\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "gt",\n                        "comparison": 120,\n                        "conditionResult": 75\n                    },\n                    {\n                        "type": "lte",\n                        "comparison": 120,\n                        "conditionResult": 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Threshold Monitor with Medium Priority**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        type: "gt",\n                        comparison: 5,\n                        conditionResult: 75\n                    },\n                    {\n                        type: "gt",\n                        comparison: 2,\n                        conditionResult: 50\n                    },\n                    {\n                        type: "lte",\n                        comparison: 2,\n                        conditionResult: 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Dynamic Monitor**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "anomaly_detection",\n                        "comparison": {\n                            "seasonality": "auto",\n                            "sensitivity": "medium",\n                            "thresholdType": 2\n                        },\n                        "conditionResult": 75\n                    }\n                ],\n                "actions": []\n            ```\n        ',
                })
                .exactOptional(),
              owner: z
                .string()
                .nullable()
                .meta({
                  description:
                    '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
                })
                .exactOptional(),
              description: z
                .string()
                .nullable()
                .meta({
                  description: 'A description of the monitor. Will be used in the resulting issue.',
                })
                .exactOptional(),
              enabled: z
                .boolean()
                .meta({ description: 'Set to False if you want to disable the monitor.' })
                .exactOptional(),
            })
            .meta({
              description:
                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
            }),
        ])
        .meta({
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/relay_usage/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/release-threshold-statuses/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        start: z.iso.datetime({ offset: true }),
        end: z.iso.datetime({ offset: true }),
        environment: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        projectSlug: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        release: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        project: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        project: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        environment: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        query: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().min(1).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/releases/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'json',
      z.object({
        version: z
          .string()
          .max(200)
          .meta({
            description:
              'A version identifier for this release. Can be a version number, a commit hash, and so on.',
          }),
        projects: z
          .array(z.string())
          .meta({ description: 'A list of project slugs that are involved in this release.' }),
        ref: z
          .string()
          .max(200)
          .nullable()
          .meta({
            description:
              'An optional commit reference. This is useful if a tagged version has been provided.',
          })
          .exactOptional(),
        url: z
          .url()
          .nullable()
          .meta({
            description:
              'A URL that points to the release. For instance, this can be the path to an online interface to the source code, such as a GitHub URL.',
          })
          .exactOptional(),
        dateReleased: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'An optional date that indicates when the release went live.  If not provided the current time is used.',
          })
          .exactOptional(),
        commits: z
          .array(
            z.object({
              id: z.string().max(64),
              repository: z.string().max(64).nullable().exactOptional(),
              message: z.string().nullable().exactOptional(),
              author_name: z.string().max(128).nullable().exactOptional(),
              author_email: z.string().max(200).nullable().exactOptional(),
              timestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              patch_set: z
                .array(z.object({ path: z.string().max(510), type: z.string().max(1) }))
                .nullable()
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'An optional list of commit data to be associated. Very long lists are truncated to the most recent commits.',
          })
          .exactOptional(),
        status: z
          .string()
          .meta({ description: 'The status of the release. Can be `open` or `archived`.' })
          .exactOptional(),
        owner: z
          .string()
          .meta({ description: 'The username of the user to set as the release owner.' })
          .exactOptional(),
        headCommits: z
          .array(
            z.object({
              currentId: z.string().max(64),
              repository: z.string().max(64),
              previousId: z.string().max(64).nullable().exactOptional(),
            }),
          )
          .meta({
            description:
              '(Deprecated) Use `refs` instead. An optional list of head commits to associate with the release, one per repository.',
          })
          .exactOptional(),
        refs: z
          .array(
            z.object({
              commit: z.string(),
              repository: z.string().max(200),
              previousCommit: z.string().max(64).nullable().exactOptional(),
            }),
          )
          .meta({
            description:
              'An optional list of commit references, one per repository, used to associate commits with the release.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/:version/',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), version: z.string() })),
    sValidator(
      'query',
      z.object({
        project_id: z.string().exactOptional(),
        project: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.string(),
          ])
          .exactOptional(),
        health: z.stringbool().exactOptional(),
        adoptionStages: z.stringbool().exactOptional(),
        summaryStatsPeriod: z
          .enum(['14d', '1d', '1h', '24h', '2d', '30d', '48h', '7d', '90d'])
          .exactOptional(),
        healthStatsPeriod: z
          .enum(['14d', '1d', '1h', '24h', '2d', '30d', '48h', '7d', '90d'])
          .exactOptional(),
        sort: z.literal('date').exactOptional(),
        status: z.enum(['archived', 'open']).exactOptional(),
        query: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/releases/:version/',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), version: z.string() })),
    sValidator(
      'json',
      z.object({
        ref: z
          .string()
          .max(200)
          .nullable()
          .meta({
            description:
              'An optional commit reference. This is useful if a tagged version has been provided.',
          })
          .exactOptional(),
        url: z
          .url()
          .nullable()
          .meta({
            description:
              'A URL that points to the release. For instance, this can be the path to an online interface to the source code, such as a GitHub URL.',
          })
          .exactOptional(),
        dateReleased: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'An optional date that indicates when the release went live.  If not provided the current time is used.',
          })
          .exactOptional(),
        commits: z
          .array(
            z.object({
              id: z.string().max(64),
              repository: z.string().max(64).nullable().exactOptional(),
              message: z.string().nullable().exactOptional(),
              author_name: z.string().max(128).nullable().exactOptional(),
              author_email: z.string().max(200).nullable().exactOptional(),
              timestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              patch_set: z
                .array(z.object({ path: z.string().max(510), type: z.string().max(1) }))
                .nullable()
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'An optional list of commit data to be associated. Very long lists are truncated to the most recent commits.',
          })
          .exactOptional(),
        status: z
          .string()
          .meta({ description: 'The status of the release. Can be `open` or `archived`.' })
          .exactOptional(),
        headCommits: z
          .array(
            z.object({
              currentId: z.string().max(64),
              repository: z.string().max(64),
              previousId: z.string().max(64).nullable().exactOptional(),
            }),
          )
          .meta({
            description: 'Deprecated, use `commits`. Head commits to associate with the release.',
          })
          .exactOptional(),
        refs: z
          .array(
            z.object({
              commit: z.string(),
              repository: z.string().max(200),
              previousCommit: z.string().max(64).nullable().exactOptional(),
            }),
          )
          .meta({
            description:
              "An optional way to indicate the start and end commits for each repository included in a release. Head commits must include parameters ``repository`` and ``commit`` (the HEAD SHA). For GitLab repositories, please use the Group name instead of the slug. They can optionally include ``previousCommit`` (the SHA of the HEAD of the previous release), which should be specified if this is the first time you've sent commit data.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/releases/:version/',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), version: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/:version/commits/',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), version: z.string() })),
    sValidator('query', z.object({ cursor: z.string().min(1).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/:version/deploys/',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), version: z.string() })),
    sValidator('query', z.object({ cursor: z.string().min(1).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/releases/:version/deploys/',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), version: z.string() })),
    sValidator(
      'json',
      z.object({
        environment: z
          .string()
          .max(64)
          .meta({ description: "The environment you're deploying to" }),
        name: z
          .string()
          .max(64)
          .nullable()
          .meta({ description: 'The optional name of the deploy' })
          .exactOptional(),
        url: z
          .url()
          .nullable()
          .meta({ description: 'The optional URL that points to the deploy' })
          .exactOptional(),
        dateStarted: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'An optional date that indicates when the deploy started' })
          .exactOptional(),
        dateFinished: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'An optional date that indicates when the deploy ended. If not provided, the current time is used.',
          })
          .exactOptional(),
        projects: z
          .array(z.string())
          .meta({
            description:
              "The optional list of project slugs to create a deploy within. If not provided, deploys are created for all of the release's projects.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/:version/files/',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), version: z.string() })),
    sValidator(
      'query',
      z.object({
        query: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        checksum: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        cursor: z.string().min(1).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/releases/:version/files/',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), version: z.string() })),
    sValidator(
      'form',
      z
        .object({
          file: z.url().meta({ description: 'The multipart-encoded file contents to upload.' }),
          name: z
            .string()
            .meta({
              description:
                "The name (full path) the file will be referenced as, e.g. the full web URI of a JavaScript file. Defaults to the uploaded file's name.",
            })
            .exactOptional(),
          dist: z
            .string()
            .meta({ description: 'The name of the distribution to associate the file with.' })
            .exactOptional(),
          header: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({
              description:
                'Headers to attach to the file, each formatted as a `"key:value"` string (for example, to define a content type). May be supplied multiple times.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'Documents the multipart/form-data body of the release file upload endpoints.\n\nThe endpoints read the upload directly off ``request.data``; this serializer\nexists to describe the request body in the OpenAPI schema.',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/:version/files/:file_id/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), version: z.string(), file_id: z.string() }),
    ),
    sValidator('query', z.object({ download: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/releases/:version/files/:file_id/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), version: z.string(), file_id: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        name: z.string().max(200).meta({ description: 'The new name (full path) of the file.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/releases/:version/files/:file_id/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), version: z.string(), file_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/:version/previous-with-commits/',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), version: z.string() })),
    sValidator(
      'query',
      z.object({
        project: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/replay-count/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        query: z.string().min(1),
        data_source: z.enum(['errors', 'search_issues', 'spans']),
        environment: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        statsPeriod: z.string().exactOptional(),
        project: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        project_id_or_slug: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        returnIds: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/replay-selectors/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        statsPeriod: z.string().min(1).exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        project: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        projectSlug: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort: z.string().min(1).exactOptional(),
        sortBy: z.string().min(1).exactOptional(),
        orderBy: z.string().min(1).exactOptional(),
        cursor: z.string().min(1).exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        query: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/replays/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        statsPeriod: z.string().min(1).exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        field: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .enum([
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
                ])
                .meta({
                  description:
                    '* `activity`\n* `browser`\n* `clicks`\n* `count_dead_clicks`\n* `count_errors`\n* `count_infos`\n* `count_rage_clicks`\n* `count_segments`\n* `count_urls`\n* `count_warnings`\n* `device`\n* `dist`\n* `duration`\n* `environment`\n* `error_ids`\n* `finished_at`\n* `has_viewed`\n* `id`\n* `is_archived`\n* `os`\n* `ota_updates`\n* `platform`\n* `project_id`\n* `releases`\n* `replay_type`\n* `sdk`\n* `segment_names`\n* `started_at`\n* `tags`\n* `trace_ids`\n* `urls`\n* `user`',
                }),
            ),
          )
          .exactOptional(),
        project: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        projectSlug: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        environment: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort: z.string().min(1).exactOptional(),
        sortBy: z.string().min(1).exactOptional(),
        orderBy: z.string().min(1).exactOptional(),
        query: z.string().min(1).exactOptional(),
        queryReferrer: z.string().min(1).exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().min(1).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/replays/:replay_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        replay_id: z.string().regex(/^[0-9a-f]{32}$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        statsPeriod: z.string().min(1).exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        field: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .enum([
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
                ])
                .meta({
                  description:
                    '* `activity`\n* `browser`\n* `clicks`\n* `count_dead_clicks`\n* `count_errors`\n* `count_infos`\n* `count_rage_clicks`\n* `count_segments`\n* `count_urls`\n* `count_warnings`\n* `device`\n* `dist`\n* `duration`\n* `environment`\n* `error_ids`\n* `finished_at`\n* `has_viewed`\n* `id`\n* `is_archived`\n* `os`\n* `ota_updates`\n* `platform`\n* `project_id`\n* `releases`\n* `replay_type`\n* `sdk`\n* `segment_names`\n* `started_at`\n* `tags`\n* `trace_ids`\n* `urls`\n* `user`',
                }),
            ),
          )
          .exactOptional(),
        project: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        projectSlug: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        environment: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort: z.string().min(1).exactOptional(),
        sortBy: z.string().min(1).exactOptional(),
        orderBy: z.string().min(1).exactOptional(),
        query: z.string().min(1).exactOptional(),
        queryReferrer: z.string().min(1).exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().min(1).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/repos/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        status: z.enum(['active', 'deleted']).exactOptional(),
        integration_id: z.string().exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        cursor: z.string().min(1).exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/repos/:repo_id/commits/',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), repo_id: z.string() })),
    sValidator('query', z.object({ cursor: z.string().min(1).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/repos/settings/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'json',
      z.object({
        repositoryIds: z
          .array(z.int())
          .max(1000)
          .meta({
            description:
              'List of repository IDs to update settings for. Maximum 1000 repositories.',
          }),
        enabledCodeReview: z
          .boolean()
          .meta({ description: 'Whether code review is enabled for these repositories' })
          .exactOptional(),
        codeReviewTriggers: z
          .array(
            z
              .enum(['on_new_commit', 'on_ready_for_review'])
              .meta({
                description:
                  'A code review trigger to enable.\n\n* `on_new_commit`\n* `on_ready_for_review`',
              }),
          )
          .meta({ description: 'List of triggers for code review' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/Groups',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        filter: z.string().min(1).exactOptional(),
        excludedAttributes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/scim/v2/Groups',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'json',
      z.object({
        displayName: z
          .string()
          .meta({ description: 'The slug of the team that is shown in the UI.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/Groups/:team_id_or_slug',
    sValidator(
      'param',
      z.object({ team_id_or_slug: z.string(), organization_id_or_slug: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/scim/v2/Groups/:team_id_or_slug',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), team_id_or_slug: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organization_id_or_slug/scim/v2/Groups/:team_id_or_slug',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), team_id_or_slug: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        schemas: z
          .array(z.string())
          .meta({
            description:
              'SCIM schema URIs identifying the request format. Must be the PatchOp schema.',
          }),
        Operations: z
          .array(
            z.object({
              op: z.string(),
              value: z.record(z.string(), z.any()).exactOptional(),
              path: z.string().exactOptional(),
            }),
          )
          .meta({
            description:
              'The list of operations to perform. Valid operations are:\n* Renaming a team:\n```json\n{\n    "Operations": [{\n        "op": "replace",\n        "value": {\n            "id": 23,\n            "displayName": "newName"\n        }\n    }]\n}\n```\n* Adding a member to a team:\n```json\n{\n    "Operations": [{\n        "op": "add",\n        "path": "members",\n        "value": [\n            {\n                "value": 23,\n                "display": "testexample@example.com"\n            }\n        ]\n    }]\n}\n```\n* Removing a member from a team:\n```json\n{\n    "Operations": [{\n        "op": "remove",\n        "path": "members[value eq "23"]"\n    }]\n}\n```\n* Replacing an entire member set of a team:\n```json\n{\n    "Operations": [{\n        "op": "replace",\n        "path": "members",\n        "value": [\n            {\n                "value": 23,\n                "display": "testexample2@sentry.io"\n            },\n            {\n                "value": 24,\n                "display": "testexample3@sentry.io"\n            }\n        ]\n    }]\n}\n```\n',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/ResourceTypes',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/ResourceTypes/:resource_type_name',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), resource_type_name: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/Schemas/:schema_uri',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), schema_uri: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/ServiceProviderConfig',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/Users',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        filter: z.string().min(1).exactOptional(),
        excludedAttributes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/scim/v2/Users',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'json',
      z.object({
        userName: z.email().meta({ description: 'The SAML field used for email.' }),
        sentryOrgRole: z
          .enum(['billing', 'member', 'manager', 'admin'])
          .meta({
            description:
              "The organization role of the member. If unspecified, this will be\n                    set to the organization's default role. The options are:\n\n* `billing` - Can manage payment and compliance details.\n* `member` - Can view and act on events, as well as view most other data within the organization.\n* `manager` - Has full management access to all teams and projects. Can also manage\n        the organization's membership.\n* `admin` - Can edit global integrations, manage projects, and add/remove teams.\n        They automatically assume the Team Admin role for teams they join.\n        Note: This role can no longer be assigned in Business and Enterprise plans. Use `TeamRoles` instead.\n        ",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/Users/:member_id',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), member_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/scim/v2/Users/:member_id',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), member_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organization_id_or_slug/scim/v2/Users/:member_id',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), member_id: z.string() })),
    sValidator(
      'json',
      z.object({
        Operations: z
          .array(z.object({ op: z.string(), value: z.any(), path: z.string().exactOptional() }))
          .max(100)
          .meta({
            description:
              'A list of operations to perform. Currently, the only valid operation is setting\na member\'s `active` attribute to false, after which the member will be permanently deleted.\n```json\n{\n    "Operations": [{\n        "op": "replace",\n        "path": "active",\n        "value": False\n    }]\n}\n```\n',
          }),
        schemas: z
          .array(z.string())
          .meta({
            description:
              'SCIM schema URIs identifying the request format. Must be the PatchOp schema.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/sentry-app-components/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({ cursor: z.string().min(1).exactOptional(), filter: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/sentry-apps/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/sessions/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        field: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        environment: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        statsPeriod: z.string().exactOptional(),
        project: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        interval: z.string().exactOptional(),
        groupBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        orderBy: z.string().exactOptional(),
        includeTotals: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        includeSeries: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        query: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/shortids/:issue_id/',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), issue_id: z.string() })),
    sValidator(
      'query',
      z.object({
        collapse: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['base', 'filtered', 'lifetime', 'stats', 'unhandled'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/starred-service-spans/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'json',
      z.object({
        service_span: z
          .string()
          .meta({ description: 'The name of the service span to star or unstar.' }),
        project_id: z
          .int()
          .min(1)
          .meta({ description: 'The ID of the project the service span belongs to.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/starred-service-spans/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        service_span: z.string(),
        project_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/stats-summary/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        field: z.enum(['sum(quantity)', 'sum(times_seen)']),
        statsPeriod: z.string().min(1).exactOptional(),
        interval: z.string().min(1).exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        project: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()),
          )
          .exactOptional(),
        category: z
          .enum(['error', 'transaction', 'attachment', 'replays', 'profiles'])
          .exactOptional(),
        outcome: z
          .enum([
            'accepted',
            'filtered',
            'rate_limited',
            'invalid',
            'abuse',
            'client_discard',
            'cardinality_limited',
          ])
          .exactOptional(),
        reason: z.string().min(1).exactOptional(),
        download: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/stats_v2/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        groupBy: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .enum(['outcome', 'category', 'reason', 'project'])
              .meta({ description: '* `outcome`\n* `category`\n* `reason`\n* `project`' }),
          ),
        ),
        field: z.enum(['sum(quantity)', 'sum(times_seen)']),
        statsPeriod: z.string().min(1).exactOptional(),
        interval: z.string().min(1).exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        project: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()),
          )
          .exactOptional(),
        category: z
          .enum([
            'error',
            'transaction',
            'attachment',
            'replay',
            'profile',
            'profile_duration',
            'profile_duration_ui',
            'profile_chunk',
            'profile_chunk_ui',
            'monitor',
          ])
          .exactOptional(),
        outcome: z
          .enum([
            'accepted',
            'filtered',
            'rate_limited',
            'invalid',
            'abuse',
            'client_discard',
            'cardinality_limited',
          ])
          .exactOptional(),
        reason: z.string().min(1).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/tags/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        project: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        environment: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        statsPeriod: z.string().exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        dataset: z.enum(['discover', 'events', 'replays', 'search_issues']).exactOptional(),
        use_cache: z.enum(['0', '1']).exactOptional(),
        useFlagsBackend: z.enum(['0', '1']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/teams/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        detailed: z.string().exactOptional(),
        cursor: z.string().min(1).exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        query: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/teams/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'json',
      z.object({
        slug: z
          .string()
          .regex(/^(?![0-9]+$)[a-z0-9_\-]+$/)
          .max(50)
          .nullable()
          .meta({
            description:
              'Uniquely identifies a team and is used for the interface. If not\n        provided, it is automatically generated from the name.',
          })
          .exactOptional(),
        name: z
          .string()
          .max(64)
          .nullable()
          .meta({
            description:
              '**`[DEPRECATED]`** The name for the team. If not provided, it is\n        automatically generated from the slug',
            deprecated: true,
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/trace-items/attributes/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        statsPeriod: z.string().exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        environment: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        project: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        dataset: z
          .enum(['logs', 'preprod', 'processing_errors', 'spans', 'tracemetrics'])
          .exactOptional(),
        itemType: z
          .enum(['logs', 'preprod', 'processing_errors', 'spans', 'tracemetrics'])
          .exactOptional(),
        attributeType: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['array', 'boolean', 'number', 'string'])),
          )
          .exactOptional(),
        substringMatch: z.string().exactOptional(),
        query: z.string().exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('context')),
          )
          .exactOptional(),
        cursor: z.string().min(1).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/trace-items/metrics/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        project: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        environment: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        statsPeriod: z.string().exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        query: z.string().exactOptional(),
        sort: z
          .enum([
            '-count',
            '-lastSeen',
            '-name',
            '-type',
            '-unit',
            'count',
            'lastSeen',
            'name',
            'type',
            'unit',
          ])
          .exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('context')),
          )
          .exactOptional(),
        contextOnly: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/trace-items/stats/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        statsType: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.literal('attributeDistributions').meta({ description: '* `attributeDistributions`' }),
          ),
        ),
        project: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        environment: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        statsPeriod: z.string().exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        query: z.string().min(1).exactOptional(),
        substringMatch: z.string().min(1).exactOptional(),
        traceItemsLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(1000),
          )
          .default(1000)
          .exactOptional(),
        itemType: z.enum(['spans', 'occurrences']).default('spans').exactOptional(),
        cursor: z.string().min(1).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/trace-logs/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        statsPeriod: z.string().exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        traceId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        replayId: z.string().exactOptional(),
        query: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        timestamp: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().min(1).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/trace-meta/:trace_id/',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), trace_id: z.string() })),
    sValidator(
      'query',
      z.object({
        statsPeriod: z.string().exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        timestamp: z.string().exactOptional(),
        include_uptime: z.enum(['0', '1']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/trace/:trace_id/',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), trace_id: z.string() })),
    sValidator(
      'query',
      z.object({
        statsPeriod: z.string().exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        referrer: z.string().exactOptional(),
        timestamp: z.string().exactOptional(),
        errorId: z.string().exactOptional(),
        additional_attributes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        include_uptime: z.enum(['0', '1']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/user-teams/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/workflows/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        sortBy: z.string().exactOptional(),
        query: z.string().exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        detector: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('alert')),
          )
          .exactOptional(),
        project: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().min(1).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/workflows/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        project: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        enabled: z.boolean().meta({ description: 'Whether to enable or disable the alerts' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/workflows/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().max(256).meta({ description: 'The name of the alert' }),
          id: z.string().meta({ description: 'The ID of the existing alert' }).exactOptional(),
          enabled: z
            .boolean()
            .default(true)
            .meta({ description: 'Whether the alert is enabled or disabled' })
            .exactOptional(),
          detectorIds: z
            .array(z.int())
            .meta({
              description:
                "The IDs of the monitors to connect this alert to. Use 'Fetch an Organization's Monitors' to find the IDs.",
            })
            .exactOptional(),
          config: z
            .record(z.string(), z.any())
            .meta({
              description:
                '\n        Typically the frequency at which the alert will fire, in minutes.\n\n        - `0`: 0 minutes\n        - `5`: 5 minutes\n        - `10`: 10 minutes\n        - `30`: 30 minutes\n        - `60`: 1 hour\n        - `180`: 3 hours\n        - `720`: 12 hours\n        - `1440`: 24 hours\n\n        ```json\n            {\n                "frequency": 60\n            }\n        ```\n        ',
            })
            .exactOptional(),
          environment: z
            .string()
            .nullable()
            .meta({ description: 'The name of the environment for the alert to evaluate in' })
            .exactOptional(),
          triggers: z
            .object({
              id: z.int().exactOptional(),
              logicType: z.literal('any-short'),
              conditions: z
                .array(
                  z.discriminatedUnion('type', [
                    z.object({
                      id: z.int().exactOptional(),
                      type: z.literal('every_event'),
                      comparison: z.boolean(),
                      conditionResult: z.any(),
                    }),
                    z.object({
                      id: z.int().exactOptional(),
                      type: z.literal('first_seen_event'),
                      comparison: z.boolean(),
                      conditionResult: z.any(),
                    }),
                    z.object({
                      id: z.int().exactOptional(),
                      type: z.literal('issue_resolved_trigger'),
                      comparison: z.boolean(),
                      conditionResult: z.any(),
                    }),
                    z.object({
                      id: z.int().exactOptional(),
                      type: z.literal('reappeared_event'),
                      comparison: z.boolean(),
                      conditionResult: z.any(),
                    }),
                    z.object({
                      id: z.int().exactOptional(),
                      type: z.literal('regression_event'),
                      comparison: z.boolean(),
                      conditionResult: z.any(),
                    }),
                    z.object({
                      id: z.int().exactOptional(),
                      type: z.literal('seer_activity_trigger'),
                      comparison: z
                        .array(
                          z.enum([
                            'rca_completed',
                            'solution_completed',
                            'coding_completed',
                            'pr_ready_for_review',
                          ]),
                        )
                        .min(1)
                        .refine((val) => new Set(val).size === val.length),
                      conditionResult: z.any(),
                    }),
                  ]),
                )
                .exactOptional(),
            })
            .meta({
              description:
                'The conditions on which the alert will trigger. See available options below.\n        ```json\n        {\n            "triggers": {\n                "organizationId": "1",\n                "logicType": "any-short",\n                "conditions": [\n                    {\n                        "type": "first_seen_event",\n                        "comparison": true,\n                        "conditionResult": true\n                    },\n                    {\n                        "type": "issue_resolved_trigger",\n                        "comparison": true,\n                        "conditionResult": true\n                    },\n                    {\n                        "type": "reappeared_event",\n                        "comparison": true,\n                        "conditionResult": true\n                    },\n                    {\n                        "type": "regression_event",\n                        "comparison": true,\n                        "conditionResult": true\n                    },\n                    {\n                        "type": "seer_activity_trigger",\n                        "comparison": [\n                            "rca_completed",\n                            "solution_completed",\n                            "coding_completed",\n                            "pr_ready_for_review"\n                        ],\n                        "conditionResult": true\n                    }\n                ]\n            }\n        }\n        ```\n        ',
            })
            .exactOptional(),
          actionFilters: z
            .array(
              z
                .object({
                  id: z.int().exactOptional(),
                  logicType: z
                    .enum(['any', 'any-short', 'all', 'none'])
                    .meta({ description: '* `any`\n* `any-short`\n* `all`\n* `none`' }),
                  conditions: z
                    .array(
                      z.discriminatedUnion('type', [
                        z.object({
                          id: z.int().exactOptional(),
                          type: z.literal('age_comparison'),
                          comparison: z.strictObject({
                            comparisonType: z.enum(['older', 'newer']),
                            value: z.int().min(0),
                            time: z.enum(['minute', 'hour', 'day', 'week']),
                          }),
                          conditionResult: z.any(),
                        }),
                        z.object({
                          id: z.int().exactOptional(),
                          type: z.literal('assigned_to'),
                          comparison: z.strictObject({
                            targetType: z.enum(['Unassigned', 'Team', 'Member']),
                            targetIdentifier: z.xor([z.int(), z.string()]).exactOptional(),
                          }),
                          conditionResult: z.any(),
                        }),
                        z.object({
                          id: z.int().exactOptional(),
                          type: z.literal('event_attribute'),
                          comparison: z.xor([
                            z.any(),
                            z.object({
                              attribute: z.enum([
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
                              ]),
                              match: z.any().refine((val) => !['is', 'ns'].includes(val)),
                              value: z.string(),
                            }),
                          ]),
                          conditionResult: z.any(),
                        }),
                        z.object({
                          id: z.int().exactOptional(),
                          type: z.literal('event_frequency_count'),
                          comparison: z.strictObject({
                            interval: z.enum(['1m', '5m', '15m', '1h', '1d', '1w', '30d']),
                            value: z.int().min(0),
                            filters: z
                              .array(
                                z.union([
                                  z.xor([
                                    z.any(),
                                    z.object({
                                      key: z.string().regex(/^[a-zA-Z0-9_\.:-]+$/),
                                      match: z.any().refine((val) => !['is', 'ns'].includes(val)),
                                      value: z.string(),
                                    }),
                                  ]),
                                  z.xor([
                                    z.any(),
                                    z.object({
                                      attribute: z.enum([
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
                                      ]),
                                      match: z.any().refine((val) => !['is', 'ns'].includes(val)),
                                      value: z.string(),
                                    }),
                                  ]),
                                ]),
                              )
                              .exactOptional(),
                          }),
                          conditionResult: z.any(),
                        }),
                        z.object({
                          id: z.int().exactOptional(),
                          type: z.literal('event_frequency_percent'),
                          comparison: z.strictObject({
                            interval: z.enum(['1m', '5m', '15m', '1h', '1d', '1w', '30d']),
                            value: z.int().min(0),
                            comparisonInterval: z.enum(['5m', '15m', '1h', '1d', '1w', '30d']),
                            filters: z
                              .array(
                                z.union([
                                  z.xor([
                                    z.any(),
                                    z.object({
                                      key: z.string().regex(/^[a-zA-Z0-9_\.:-]+$/),
                                      match: z.any().refine((val) => !['is', 'ns'].includes(val)),
                                      value: z.string(),
                                    }),
                                  ]),
                                  z.xor([
                                    z.any(),
                                    z.object({
                                      attribute: z.enum([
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
                                      ]),
                                      match: z.any().refine((val) => !['is', 'ns'].includes(val)),
                                      value: z.string(),
                                    }),
                                  ]),
                                ]),
                              )
                              .exactOptional(),
                          }),
                          conditionResult: z.any(),
                        }),
                        z.object({
                          id: z.int().exactOptional(),
                          type: z.literal('event_unique_user_frequency_count'),
                          comparison: z.strictObject({
                            interval: z.enum(['1m', '5m', '15m', '1h', '1d', '1w', '30d']),
                            value: z.int().min(0),
                            filters: z
                              .array(
                                z.union([
                                  z.xor([
                                    z.any(),
                                    z.object({
                                      key: z.string().regex(/^[a-zA-Z0-9_\.:-]+$/),
                                      match: z.any().refine((val) => !['is', 'ns'].includes(val)),
                                      value: z.string(),
                                    }),
                                  ]),
                                  z.xor([
                                    z.any(),
                                    z.object({
                                      attribute: z.enum([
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
                                      ]),
                                      match: z.any().refine((val) => !['is', 'ns'].includes(val)),
                                      value: z.string(),
                                    }),
                                  ]),
                                ]),
                              )
                              .exactOptional(),
                          }),
                          conditionResult: z.any(),
                        }),
                        z.object({
                          id: z.int().exactOptional(),
                          type: z.literal('event_unique_user_frequency_percent'),
                          comparison: z.strictObject({
                            interval: z.enum(['1m', '5m', '15m', '1h', '1d', '1w', '30d']),
                            value: z.int().min(0),
                            comparisonInterval: z.enum(['5m', '15m', '1h', '1d', '1w', '30d']),
                            filters: z
                              .array(
                                z.union([
                                  z.xor([
                                    z.any(),
                                    z.object({
                                      key: z.string().regex(/^[a-zA-Z0-9_\.:-]+$/),
                                      match: z.any().refine((val) => !['is', 'ns'].includes(val)),
                                      value: z.string(),
                                    }),
                                  ]),
                                  z.xor([
                                    z.any(),
                                    z.object({
                                      attribute: z.enum([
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
                                      ]),
                                      match: z.any().refine((val) => !['is', 'ns'].includes(val)),
                                      value: z.string(),
                                    }),
                                  ]),
                                ]),
                              )
                              .exactOptional(),
                          }),
                          conditionResult: z.any(),
                        }),
                        z.object({
                          id: z.int().exactOptional(),
                          type: z.literal('issue_category'),
                          comparison: z.strictObject({
                            value: z.union([
                              z.literal(1),
                              z.literal(2),
                              z.literal(3),
                              z.literal(4),
                              z.literal(5),
                              z.literal(6),
                              z.literal(7),
                              z.literal(8),
                              z.literal(9),
                              z.literal(10),
                              z.literal(11),
                              z.literal(12),
                              z.literal(13),
                              z.literal(14),
                              z.literal(15),
                              z.literal(16),
                              z.literal(17),
                              z.literal(19),
                            ]),
                            include: z.boolean().exactOptional(),
                          }),
                          conditionResult: z.any(),
                        }),
                        z.object({
                          id: z.int().exactOptional(),
                          type: z.literal('issue_occurrences'),
                          comparison: z.strictObject({ value: z.int().min(0) }),
                          conditionResult: z.any(),
                        }),
                        z.object({
                          id: z.int().exactOptional(),
                          type: z.literal('issue_priority_deescalating'),
                          comparison: z.union([z.literal(25), z.literal(50), z.literal(75)]),
                          conditionResult: z.any(),
                        }),
                        z.object({
                          id: z.int().exactOptional(),
                          type: z.literal('issue_priority_greater_or_equal'),
                          comparison: z.union([z.literal(25), z.literal(50), z.literal(75)]),
                          conditionResult: z.any(),
                        }),
                        z.object({
                          id: z.int().exactOptional(),
                          type: z.literal('issue_type'),
                          comparison: z.strictObject({
                            value: z.enum([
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
                            ]),
                            include: z.boolean().exactOptional(),
                          }),
                          conditionResult: z.any(),
                        }),
                        z.object({
                          id: z.int().exactOptional(),
                          type: z.literal('latest_adopted_release'),
                          comparison: z.strictObject({
                            releaseAgeType: z.enum(['oldest', 'newest']),
                            ageComparison: z.enum(['older', 'newer']),
                            environment: z.string(),
                          }),
                          conditionResult: z.any(),
                        }),
                        z.object({
                          id: z.int().exactOptional(),
                          type: z.literal('latest_release'),
                          comparison: z.boolean(),
                          conditionResult: z.any(),
                        }),
                        z.object({
                          id: z.int().exactOptional(),
                          type: z.literal('level'),
                          comparison: z.strictObject({
                            level: z.union([
                              z.literal(0),
                              z.literal(10),
                              z.literal(20),
                              z.literal(30),
                              z.literal(40),
                              z.literal(50),
                            ]),
                            match: z.enum(['eq', 'gte', 'lte']),
                          }),
                          conditionResult: z.any(),
                        }),
                        z.object({
                          id: z.int().exactOptional(),
                          type: z.literal('percent_sessions_count'),
                          comparison: z.strictObject({
                            interval: z.enum(['1m', '5m', '10m', '30m', '1h']),
                            value: z.number().min(0).max(100),
                            filters: z
                              .array(
                                z.union([
                                  z.xor([
                                    z.any(),
                                    z.object({
                                      key: z.string().regex(/^[a-zA-Z0-9_\.:-]+$/),
                                      match: z.any().refine((val) => !['is', 'ns'].includes(val)),
                                      value: z.string(),
                                    }),
                                  ]),
                                  z.xor([
                                    z.any(),
                                    z.object({
                                      attribute: z.enum([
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
                                      ]),
                                      match: z.any().refine((val) => !['is', 'ns'].includes(val)),
                                      value: z.string(),
                                    }),
                                  ]),
                                ]),
                              )
                              .exactOptional(),
                          }),
                          conditionResult: z.any(),
                        }),
                        z.object({
                          id: z.int().exactOptional(),
                          type: z.literal('percent_sessions_percent'),
                          comparison: z.strictObject({
                            interval: z.enum(['1m', '5m', '10m', '30m', '1h']),
                            value: z.number().min(0),
                            comparisonInterval: z.enum(['5m', '15m', '1h', '1d', '1w', '30d']),
                            filters: z
                              .array(
                                z.union([
                                  z.xor([
                                    z.any(),
                                    z.object({
                                      key: z.string().regex(/^[a-zA-Z0-9_\.:-]+$/),
                                      match: z.any().refine((val) => !['is', 'ns'].includes(val)),
                                      value: z.string(),
                                    }),
                                  ]),
                                  z.xor([
                                    z.any(),
                                    z.object({
                                      attribute: z.enum([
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
                                      ]),
                                      match: z.any().refine((val) => !['is', 'ns'].includes(val)),
                                      value: z.string(),
                                    }),
                                  ]),
                                ]),
                              )
                              .exactOptional(),
                          }),
                          conditionResult: z.any(),
                        }),
                        z.object({
                          id: z.int().exactOptional(),
                          type: z.literal('tagged_event'),
                          comparison: z.xor([
                            z.any(),
                            z.object({
                              key: z.string().regex(/^[a-zA-Z0-9_\.:-]+$/),
                              match: z.any().refine((val) => !['is', 'ns'].includes(val)),
                              value: z.string(),
                            }),
                          ]),
                          conditionResult: z.any(),
                        }),
                      ]),
                    )
                    .exactOptional(),
                  actions: z.array(
                    z.discriminatedUnion('type', [
                      z.object({
                        id: z.string().exactOptional(),
                        type: z.literal('discord'),
                        data: z
                          .strictObject({
                            tags: z
                              .string()
                              .meta({ description: 'Tags to add to the message' })
                              .exactOptional(),
                          })
                          .meta({ description: 'Schema for Discord action data blob' }),
                        config: z
                          .strictObject({
                            targetIdentifier: z.string(),
                            targetDisplay: z.string().nullable().exactOptional(),
                            targetType: z.literal('specific'),
                          })
                          .meta({ description: 'The configuration schema for a Discord Action' }),
                        status: z.string().exactOptional(),
                        integrationId: z.string(),
                      }),
                      z.object({
                        id: z.string().exactOptional(),
                        type: z.literal('email'),
                        data: z.strictObject({
                          fallthroughType: z
                            .enum(['AllMembers', 'ActiveMembers', 'NoOne'])
                            .meta({
                              description:
                                'The fallthrough type for issue owners email notifications',
                            })
                            .exactOptional(),
                        }),
                        config: z
                          .strictObject({
                            targetIdentifier: z
                              .string()
                              .nullable()
                              .meta({
                                description:
                                  "The stringified Sentry User.id or Team.id. Resolve users with the organization members endpoint and teams with the organization teams endpoint. Member IDs, email addresses, team slugs, and 'me' are not accepted. Omit this field when targetType is issue_owners.",
                              })
                              .exactOptional(),
                            targetDisplay: z.any().nullable().exactOptional(),
                            targetType: z.enum(['user', 'team', 'issue_owners']),
                          })
                          .meta({ description: 'The configuration schema for an email Action' }),
                        status: z.string().exactOptional(),
                      }),
                      z.object({
                        id: z.string().exactOptional(),
                        type: z.literal('github'),
                        data: z
                          .strictObject({
                            dynamicFormFields: z
                              .array(z.object({}))
                              .default([])
                              .meta({
                                description: 'Dynamic form fields from customer configuration',
                              })
                              .exactOptional(),
                            additionalFields: z
                              .looseObject({
                                repo: z.string(),
                                labels: z.array(z.string()).nullable().default([]).exactOptional(),
                                assignee: z.string().nullable().exactOptional(),
                              })
                              .meta({
                                description:
                                  "Additional fields that aren't part of standard fields",
                              }),
                          })
                          .meta({
                            description: 'Schema for GitHub ticket creation action data blob',
                          }),
                        config: z
                          .object({
                            targetIdentifier: z.any().nullable().exactOptional(),
                            targetDisplay: z.any().nullable().exactOptional(),
                            targetType: z.literal('specific').exactOptional(),
                          })
                          .meta({ description: 'The configuration schema for a Ticketing Action' }),
                        status: z.string().exactOptional(),
                        integrationId: z.string(),
                      }),
                      z.object({
                        id: z.string().exactOptional(),
                        type: z.literal('github_enterprise'),
                        data: z
                          .strictObject({
                            dynamicFormFields: z
                              .array(z.object({}))
                              .default([])
                              .meta({
                                description: 'Dynamic form fields from customer configuration',
                              })
                              .exactOptional(),
                            additionalFields: z
                              .looseObject({
                                repo: z.string(),
                                labels: z.array(z.string()).nullable().default([]).exactOptional(),
                                assignee: z.string().nullable().exactOptional(),
                              })
                              .meta({
                                description:
                                  "Additional fields that aren't part of standard fields",
                              }),
                          })
                          .meta({
                            description: 'Schema for GitHub ticket creation action data blob',
                          }),
                        config: z
                          .object({
                            targetIdentifier: z.any().nullable().exactOptional(),
                            targetDisplay: z.any().nullable().exactOptional(),
                            targetType: z.literal('specific').exactOptional(),
                          })
                          .meta({ description: 'The configuration schema for a Ticketing Action' }),
                        status: z.string().exactOptional(),
                        integrationId: z.string(),
                      }),
                      z.object({
                        id: z.string().exactOptional(),
                        type: z.literal('jira'),
                        data: z
                          .strictObject({
                            dynamicFormFields: z
                              .array(z.object({}))
                              .default([])
                              .meta({
                                description: 'Dynamic form fields from customer configuration',
                              })
                              .exactOptional(),
                            additionalFields: z
                              .any()
                              .default({})
                              .meta({
                                description:
                                  "Additional fields that aren't part of standard fields",
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Schema for ticket creation action data blob' }),
                        config: z
                          .object({
                            targetIdentifier: z.any().nullable().exactOptional(),
                            targetDisplay: z.any().nullable().exactOptional(),
                            targetType: z.literal('specific').exactOptional(),
                          })
                          .meta({ description: 'The configuration schema for a Ticketing Action' }),
                        status: z.string().exactOptional(),
                        integrationId: z.string(),
                      }),
                      z.object({
                        id: z.string().exactOptional(),
                        type: z.literal('jira_server'),
                        data: z
                          .strictObject({
                            dynamicFormFields: z
                              .array(z.object({}))
                              .default([])
                              .meta({
                                description: 'Dynamic form fields from customer configuration',
                              })
                              .exactOptional(),
                            additionalFields: z
                              .any()
                              .default({})
                              .meta({
                                description:
                                  "Additional fields that aren't part of standard fields",
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Schema for ticket creation action data blob' }),
                        config: z
                          .object({
                            targetIdentifier: z.any().nullable().exactOptional(),
                            targetDisplay: z.any().nullable().exactOptional(),
                            targetType: z.literal('specific').exactOptional(),
                          })
                          .meta({ description: 'The configuration schema for a Ticketing Action' }),
                        status: z.string().exactOptional(),
                        integrationId: z.string(),
                      }),
                      z.object({
                        id: z.string().exactOptional(),
                        type: z.literal('msteams'),
                        data: z
                          .strictObject({})
                          .meta({ description: 'Schema for MSTeams action data blob' }),
                        config: z
                          .strictObject({
                            targetIdentifier: z.string().exactOptional(),
                            targetDisplay: z.string(),
                            targetType: z.literal('specific'),
                          })
                          .meta({ description: 'The configuration schema for a Messaging Action' }),
                        status: z.string().exactOptional(),
                        integrationId: z.string(),
                      }),
                      z.object({
                        id: z.string().exactOptional(),
                        type: z.literal('opsgenie'),
                        data: z.strictObject({
                          priority: z
                            .enum(['P1', 'P2', 'P3', 'P4', 'P5'])
                            .meta({ description: 'The priority of the opsgenie action' })
                            .exactOptional(),
                        }),
                        config: z
                          .strictObject({
                            targetIdentifier: z.string(),
                            targetDisplay: z.string().nullable().exactOptional(),
                            targetType: z.literal('specific'),
                          })
                          .meta({ description: 'The configuration schema for a on-call Action' }),
                        status: z.string().exactOptional(),
                        integrationId: z.string(),
                      }),
                      z.object({
                        id: z.string().exactOptional(),
                        type: z.literal('pagerduty'),
                        data: z.strictObject({
                          priority: z
                            .enum(['default', 'critical', 'warning', 'error', 'info'])
                            .meta({ description: 'The priority of the pagerduty action' })
                            .exactOptional(),
                        }),
                        config: z
                          .strictObject({
                            targetIdentifier: z.string(),
                            targetDisplay: z.string().nullable().exactOptional(),
                            targetType: z.literal('specific'),
                          })
                          .meta({ description: 'The configuration schema for a on-call Action' }),
                        status: z.string().exactOptional(),
                        integrationId: z.string(),
                      }),
                      z.object({
                        id: z.string().exactOptional(),
                        type: z.literal('seer_workflow'),
                        data: z.strictObject({}),
                        config: z.strictObject({}),
                        status: z.string().exactOptional(),
                      }),
                      z.object({
                        id: z.string().exactOptional(),
                        type: z.literal('sentry_app'),
                        data: z
                          .strictObject({ settings: z.array(z.any()).exactOptional() })
                          .meta({ description: 'The data schema for a Sentry App Action' }),
                        config: z
                          .strictObject({
                            targetIdentifier: z.string().regex(/^[0-9]+$/),
                            targetDisplay: z.string().nullable().exactOptional(),
                            targetType: z.literal('sentry_app'),
                          })
                          .meta({
                            description: 'The configuration schema for a Sentry App Action',
                          }),
                        status: z.string().exactOptional(),
                      }),
                      z.object({
                        id: z.string().exactOptional(),
                        type: z.literal('slack'),
                        data: z
                          .strictObject({
                            tags: z
                              .string()
                              .meta({ description: 'Tags to add to the message' })
                              .exactOptional(),
                            notes: z
                              .string()
                              .meta({ description: 'Notes to add to the message' })
                              .exactOptional(),
                          })
                          .meta({ description: 'Schema for Slack action data blob' }),
                        config: z
                          .strictObject({
                            targetIdentifier: z.string().exactOptional(),
                            targetDisplay: z.string().exactOptional(),
                            targetType: z.literal('specific'),
                          })
                          .meta({ description: 'The configuration schema for a Messaging Action' }),
                        status: z.string().exactOptional(),
                        integrationId: z.string(),
                      }),
                      z.object({
                        id: z.string().exactOptional(),
                        type: z.literal('slack_staging'),
                        data: z
                          .strictObject({
                            tags: z
                              .string()
                              .meta({ description: 'Tags to add to the message' })
                              .exactOptional(),
                            notes: z
                              .string()
                              .meta({ description: 'Notes to add to the message' })
                              .exactOptional(),
                          })
                          .meta({ description: 'Schema for Slack action data blob' }),
                        config: z
                          .strictObject({
                            targetIdentifier: z.string().exactOptional(),
                            targetDisplay: z.string().exactOptional(),
                            targetType: z.literal('specific'),
                          })
                          .meta({ description: 'The configuration schema for a Messaging Action' }),
                        status: z.string().exactOptional(),
                        integrationId: z.string(),
                      }),
                      z.object({
                        id: z.string().exactOptional(),
                        type: z.literal('vsts'),
                        data: z
                          .strictObject({
                            dynamicFormFields: z
                              .array(z.object({}))
                              .default([])
                              .meta({
                                description: 'Dynamic form fields from customer configuration',
                              })
                              .exactOptional(),
                            additionalFields: z
                              .any()
                              .default({})
                              .meta({
                                description:
                                  "Additional fields that aren't part of standard fields",
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Schema for ticket creation action data blob' }),
                        config: z
                          .object({
                            targetIdentifier: z.any().nullable().exactOptional(),
                            targetDisplay: z.any().nullable().exactOptional(),
                            targetType: z.literal('specific').exactOptional(),
                          })
                          .meta({ description: 'The configuration schema for a Ticketing Action' }),
                        status: z.string().exactOptional(),
                        integrationId: z.string(),
                      }),
                      z.object({
                        id: z.string().exactOptional(),
                        type: z.literal('webhook'),
                        data: z.object({}),
                        config: z
                          .object({
                            targetIdentifier: z.string().exactOptional(),
                            targetDisplay: z.any().nullable().exactOptional(),
                            targetType: z.literal(null).nullable().exactOptional(),
                          })
                          .meta({ description: 'The configuration schema for Webhook Actions' }),
                        status: z.string().exactOptional(),
                      }),
                    ]),
                  ),
                })
                .meta({
                  description:
                    'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                }),
            )
            .meta({
              description:
                'The filters to run before the action will fire and the action(s) to fire.\n\n        `logicType` can be one of `any-short`, `all`, or `none`.\n\n        Below is a basic example. See below for all other options.\n\n        ```json\n            "actionFilters": [\n                {\n                    "logicType": "any",\n                    "conditions": [\n                        {\n                            "type": "level",\n                            "comparison": {\n                                "level": 50,\n                                "match": "eq"\n                            },\n                            "conditionResult": true\n                        }\n                    ],\n                    "actions": [\n                        {\n                            "id": "123",\n                            "type": "email",\n                            "integrationId": null,\n                            "data": {},\n                            "config": {\n                                "targetType": "user",\n                                "targetDisplay": null,\n                                "targetIdentifier": "56789"\n                            },\n                            "status": "active"\n                        }\n                    ]\n                }\n            ]\n        ```\n\n        ## Conditions\n\n        **Issue Age**\n        - `time`: One of `minute`, `hour`, `day`, or `week`.\n        - `value`: A positive integer.\n        - `comparisonType`: One of `older` or `newer`.\n        ```json\n            {\n                "type": "age_comparison",\n                "comparison": {\n                    "time": "minute",\n                    "value": 10,\n                    "comparisonType": "older"\n                },\n                "conditionResult": true\n            }\n\n        ```\n\n        **Issue Assignment**\n        - `targetType`: Who the issue is assigned to\n            - `Unassigned`: Unassigned\n            - `Member`: Assigned to a user\n            - `Team`: Assigned to a team\n        - `targetIdentifier`: The ID of the user or team from the `targetType`. Enter "" if `targetType` is `Unassigned`.\n        ```json\n            {\n                "type": "assigned_to",\n                "comparison": {\n                    "targetType": "Member",\n                    "targetIdentifier": 123456\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Issue Category**\n        - `value`: The issue category to filter to.\n            - `1`: Error issues\n            - `6`: Feedback issues\n            - `10`: Outage issues\n            - `11`: Metric issues\n            - `12`: DB Query issues\n            - `13`: HTTP Client issues\n            - `14`: Front end issues\n            - `15`: Mobile issues\n            - `17`: Preprod issues\n            - `19`: Configuration issues\n        ```json\n            {\n                "type": "issue_category",\n                "comparison": {\n                    "value": 1\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Issue Frequency**\n        - `value`: A positive integer representing how many times the issue has to happen before the alert will fire.\n        ```json\n            {\n                "type": "issue_occurrences",\n                "comparison": {\n                    "value": 10\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **De-escalation**\n        - `comparison`: The priority threshold the issue must de-escalate below.\n            - `75`: High priority\n            - `50`: Medium priority\n            - `25`: Low priority\n        ```json\n            {\n                "type": "issue_priority_deescalating",\n                "comparison": 75,\n                "conditionResult": true\n            }\n        ```\n\n        **Issue Priority**\n        - `comparison`: The priority the issue must be for the alert to fire.\n            - `75`: High priority\n            - `50`: Medium priority\n            - `25`: Low priority\n        ```json\n            {\n                "type": "issue_priority_greater_or_equal",\n                "comparison": 75,\n                "conditionResult": true\n            }\n        ```\n\n        **Number of Users Affected**\n        - `value`: A positive integer representing the number of users that must be affected before the alert will fire.\n        - `filters`: A list of additional sub-filters to evaluate before the alert will fire.\n        - `interval`: The time period in which to evaluate the value. e.g. Number of users affected by an issue is more than `value` in `interval`.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        ```json\n            {\n                "type": "event_unique_user_frequency_count",\n                "comparison": {\n                    "value": 100,\n                    "filters": [{"key": "foo", "match": "eq", "value": "bar"}],\n                    "interval": "1h"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Number of Events**\n        - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire\n        - `interval`: The time period in which to evaluate the value. e.g. Number of events in an issue is more than `value` in `interval`.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        ```json\n            {\n                "type": "event_frequency_count",\n                "comparison": {\n                    "value": 100,\n                    "interval": "1h"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Percent of Events**\n        - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire\n        - `interval`: The time period in which to evaluate the value.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        - `comparisonInterval`: The time period to compare against.\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        ```json\n            {\n                "type": "event_frequency_percent",\n                "comparison": {\n                    "value": 100,\n                    "interval": "1h",\n                    "comparisonInterval": "1w"\n                },\n                "conditionResult": true\n            }\n\n        ```\n\n        **Percentage of Sessions Affected Count**\n        - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire\n        - `interval`: The time period in which to evaluate the value. e.g. Percentage of sessions affected by an issue is more than `value` in `interval`.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `10m`: 10 minutes\n            - `30m`: 30 minutes\n            - `1h`: 1 hour\n        ```json\n            {\n                "type": "percent_sessions_count",\n                "comparison": {\n                    "value": 10,\n                    "interval": "1h"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Percentage of Sessions Affected Percent**\n        - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire\n        - `interval`: The time period in which to evaluate the value.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `10m`: 10 minutes\n            - `30m`: 30 minutes\n            - `1h`: 1 hour\n        - `comparisonInterval`: The time period to compare against.\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        ```json\n            {\n                "type": "percent_sessions_percent",\n                "comparison": {\n                    "value": 10,\n                    "interval": "1h",\n                    "comparisonInterval": "1w"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Event Attribute**\n        The event\'s `attribute` value `match` `value`\n\n        - `attribute`: The event attribute to match on. Valid values are: `message`, `platform`, `environment`, `type`, `error.handled`, `error.unhandled`, `error.main_thread`, `exception.type`, `exception.value`, `user.id`, `user.email`, `user.username`, `user.ip_address`, `http.method`, `http.url`, `http.status_code`, `sdk.name`, `stacktrace.code`, `stacktrace.module`, `stacktrace.filename`, `stacktrace.abs_path`, `stacktrace.package`, `unreal.crash_type`, `app.in_foreground`.\n        - `match`: The comparison operator\n            - `co`: Contains\n            - `nc`: Does not contain\n            - `eq`: Equals\n            - `ne`: Does not equal\n            - `sw`: Starts with\n            - `ew`: Ends with\n            - `is`: Is set\n            - `ns`: Is not set\n        - `value`: A string. Must be omitted when match is `is` or `ns`; required otherwise.\n\n        ```json\n            {\n                "type": "event_attribute",\n                "comparison": {\n                    "match": "co",\n                    "value": "bar",\n                    "attribute": "message"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Tagged Event**\n        The event\'s tags `key` match `value`\n        - `key`: The tag value\n        - `match`: The comparison operator\n            - `co`: Contains\n            - `nc`: Does not contain\n            - `eq`: Equals\n            - `ne`: Does not equal\n            - `sw`: Starts with\n            - `ew`: Ends with\n            - `is`: Is set\n            - `ns`: Is not set\n        - `value`: A string. Must be omitted when match is `is` or `ns`; required otherwise.\n\n        ```json\n            {\n                "type": "tagged_event",\n                "comparison": {\n                    "key": "level",\n                    "match": "eq",\n                    "value": "error"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Latest Release**\n        The event is from the latest release\n\n        ```json\n            {\n                "type": "latest_release",\n                "comparison": true,\n                "conditionResult": true\n            }\n        ```\n\n        **Release Age**\n        ```json\n            {\n                "type": "latest_adopted_release",\n                "comparison": {\n                    "environment": "production",\n                    "ageComparison": "older",\n                    "releaseAgeType": "oldest"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Event Level**\n        The event\'s level is `match` `level`\n        - `match`: The comparison operator\n            - `eq`: Equal\n            - `gte`: Greater than or equal\n            - `lte`: Less than or equal\n        - `level`: The event level\n            - `50`: Fatal\n            - `40`: Error\n            - `30`: Warning\n            - `20`: Info\n            - `10`: Debug\n            - `0`: Sample\n\n        ```json\n            {\n                "type": "level",\n                "comparison": {\n                    "level": 50,\n                    "match": "eq"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        ## Actions\n        A list of actions that take place when all required conditions and filters for the alert are met. See below for a list of possible actions.\n\n\n        **Notify on Preferred Channel**\n        - `data`: A dictionary with the fallthrough type option when choosing to notify Suggested Assignees. Leave empty if notifying a user or team.\n            - `fallthroughType`\n                - `ActiveMembers`\n                - `AllMembers`\n                - `NoOne`\n        - `config`: A dictionary with the configuration options for notification.\n            - `targetType`: The type of recipient to notify\n                - `user`: User\n                - `team`: Team\n                - `issue_owners`: Suggested Assignees\n            - `targetDisplay`: null\n            - `targetIdentifier`: The id of the user or team to notify. Leave null for Suggested Assignees.\n\n        ```json\n            {\n                "type":"email",\n                "integrationId":null,\n                "data":{},\n                "config":{\n                    "targetType":"user",\n                    "targetDisplay":null,\n                    "targetIdentifier":"232692"\n                },\n                "status":"active"\n            },\n            {\n                "type":"email",\n                "integrationId":null,\n                "data":{\n                    "fallthroughType":"ActiveMembers"\n                },\n                "config":{\n                    "targetType":"issue_owners",\n                    "targetDisplay":null,\n                    "targetIdentifier":""}\n                ,\n                "status":"active"\n            }\n        ```\n        **Notify on Slack**\n        - `targetDisplay`: The name of the channel to notify in.\n        `integrationId`: The stringified ID of the integration.\n\n        ```json\n            {\n                "type":"slack",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"",\n                    "targetDisplay":"notify-errors"\n                },\n                "integrationId":"1",\n                "data":{},\n                "status":"active"\n            }\n        ```\n\n        **Notify on PagerDuty**\n        - `targetDisplay`: The name of the service to create the ticket in.\n        - `integrationId`: The stringified ID of the integration.\n        - `data["priority"]`: The severity level for the notification.\n\n        ```json\n            {\n                "type":"pagerduty",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"123456",\n                    "targetDisplay":"Error Service"\n                    },\n                "integrationId":"2345",\n                "data":{\n                    "priority":"default"\n                },\n                "status":"active"\n            }\n        ```\n\n        **Notify on Discord**\n        - `targetDisplay`: The name of the service to create the ticket in.\n        - `integrationId`: The stringified ID of the integration.\n        - `data["tags"]`: Comma separated list of tags to add to the notification.\n\n        ```json\n            {\n                "type":"discord",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"12345",\n                    "targetDisplay":""\n                    },\n                "integrationId":"1234",\n                "data":{\n                    "tags":"transaction,environment"\n                },\n                "status":"active"\n            }\n        ```\n\n        **Notify on MSTeams**\n        - `targetIdentifier` - The integration ID associated with the Microsoft Teams team.\n        - `targetDisplay` - The name of the channel to send the notification to.\n        - `integrationId`: The stringified ID of the integration.\n        ```json\n            {\n                "type":"msteams",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"19:a4b3kghaghgkjah357y6847@thread.skype",\n                    "targetDisplay":"notify-errors"\n                },\n                "integrationId":"1",\n                "data":{},\n                "status":"active"\n            }\n        ```\n\n        **Notify on OpsGenie**\n        - `targetDisplay`: The name of the Opsgenie team.\n        - `targetIdentifier`: The ID of the Opsgenie team to send the notification to.\n        - `integrationId`: The stringified ID of the integration.\n        - `data["priority"]`: The priority level for the notification.\n\n        ```json\n            {\n                "type":"opsgenie",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"123456-Error-Service",\n                    "targetDisplay":"Error Service"\n                    },\n                "integrationId":"2345",\n                "data":{\n                    "priority":"P3"\n                },\n                "status":"active"\n            }\n        ```\n\n        **Notify on Azure DevOps**\n        - `integrationId`: The stringified ID of the integration.\n        - `data` - A list of any fields you want to include in the ticket as objects.\n\n        ```json\n            {\n                "type":"vsts",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":",\n                    "targetDisplay":""\n                    },\n                "integrationId":"2345",\n                "data":{...},\n                "status":"active"\n            }\n        ```\n\n        **Create a Jira ticket**\n        - `integrationId`: The stringified ID of the integration.\n        - `data` - A list of any fields you want to include in the ticket as objects.\n\n        ```json\n            {\n                "type":"jira",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":",\n                    "targetDisplay":""\n                    },\n                "integrationId":"2345",\n                "data":{...},\n                "status":"active"\n            }\n        ```\n\n        **Create a Jira Server ticket**\n        - `integrationId`: The stringified ID of the integration.\n        - `data` - A list of any fields you want to include in the ticket as objects.\n\n        ```json\n            {\n                "type":"jira_server",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":",\n                    "targetDisplay":""\n                    },\n                "integrationId":"2345",\n                "data":{...},\n                "status":"active"\n            }\n        ```\n\n        **Create a GitHub issue**\n        - `integrationId`: The stringified ID of the integration.\n        - `data` - A list of any fields you want to include in the ticket as objects.\n\n        ```json\n            {\n                "type":"github",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":",\n                    "targetDisplay":""\n                    },\n                "integrationId":"2345",\n                "data":{\n                  "additional_fields": {\n                      "assignee": "",\n                      "integration": "2345",\n                      "labels": [],\n                      "repo": "example-repo",\n                  },\n                  "dynamic_form_fields": [\n                      {\n                        "choices": [["YourOrg/example-repo", "example-repo"]],\n                        "default": "YourOrg/example-repo",\n                        "label": "GitHub Repository",\n                        "name": "repo",\n                        "required": true\n                        "type": "select",\n                        "updatesForm": true,\n                        "url": "/extensions/github/search/example-repo/1234567/",\n                      },\n                  ],\n                },\n                "status":"active"\n            }\n        ```\n        ',
            })
            .exactOptional(),
          owner: z
            .string()
            .nullable()
            .meta({
              description:
                '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
            })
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
    '/organizations/:organization_id_or_slug/workflows/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        project: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string(),
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/workflows/:workflow_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        workflow_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/workflows/:workflow_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        workflow_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          name: z.string().max(256).meta({ description: 'The name of the alert' }),
          id: z.string().meta({ description: 'The ID of the existing alert' }).exactOptional(),
          enabled: z
            .boolean()
            .default(true)
            .meta({ description: 'Whether the alert is enabled or disabled' })
            .exactOptional(),
          detectorIds: z
            .array(z.int())
            .meta({
              description:
                "The IDs of the monitors to connect this alert to. Use 'Fetch an Organization's Monitors' to find the IDs.",
            })
            .exactOptional(),
          config: z
            .record(z.string(), z.any())
            .meta({
              description:
                '\n        Typically the frequency at which the alert will fire, in minutes.\n\n        - `0`: 0 minutes\n        - `5`: 5 minutes\n        - `10`: 10 minutes\n        - `30`: 30 minutes\n        - `60`: 1 hour\n        - `180`: 3 hours\n        - `720`: 12 hours\n        - `1440`: 24 hours\n\n        ```json\n            {\n                "frequency": 60\n            }\n        ```\n        ',
            })
            .exactOptional(),
          environment: z
            .string()
            .nullable()
            .meta({ description: 'The name of the environment for the alert to evaluate in' })
            .exactOptional(),
          triggers: z
            .object({
              id: z.int().exactOptional(),
              logicType: z.literal('any-short'),
              conditions: z
                .array(
                  z.discriminatedUnion('type', [
                    z.object({
                      id: z.int().exactOptional(),
                      type: z.literal('every_event'),
                      comparison: z.boolean(),
                      conditionResult: z.any(),
                    }),
                    z.object({
                      id: z.int().exactOptional(),
                      type: z.literal('first_seen_event'),
                      comparison: z.boolean(),
                      conditionResult: z.any(),
                    }),
                    z.object({
                      id: z.int().exactOptional(),
                      type: z.literal('issue_resolved_trigger'),
                      comparison: z.boolean(),
                      conditionResult: z.any(),
                    }),
                    z.object({
                      id: z.int().exactOptional(),
                      type: z.literal('reappeared_event'),
                      comparison: z.boolean(),
                      conditionResult: z.any(),
                    }),
                    z.object({
                      id: z.int().exactOptional(),
                      type: z.literal('regression_event'),
                      comparison: z.boolean(),
                      conditionResult: z.any(),
                    }),
                    z.object({
                      id: z.int().exactOptional(),
                      type: z.literal('seer_activity_trigger'),
                      comparison: z
                        .array(
                          z.enum([
                            'rca_completed',
                            'solution_completed',
                            'coding_completed',
                            'pr_ready_for_review',
                          ]),
                        )
                        .min(1)
                        .refine((val) => new Set(val).size === val.length),
                      conditionResult: z.any(),
                    }),
                  ]),
                )
                .exactOptional(),
            })
            .meta({
              description:
                'The conditions on which the alert will trigger. See available options below.\n        ```json\n        {\n            "triggers": {\n                "organizationId": "1",\n                "logicType": "any-short",\n                "conditions": [\n                    {\n                        "type": "first_seen_event",\n                        "comparison": true,\n                        "conditionResult": true\n                    },\n                    {\n                        "type": "issue_resolved_trigger",\n                        "comparison": true,\n                        "conditionResult": true\n                    },\n                    {\n                        "type": "reappeared_event",\n                        "comparison": true,\n                        "conditionResult": true\n                    },\n                    {\n                        "type": "regression_event",\n                        "comparison": true,\n                        "conditionResult": true\n                    },\n                    {\n                        "type": "seer_activity_trigger",\n                        "comparison": [\n                            "rca_completed",\n                            "solution_completed",\n                            "coding_completed",\n                            "pr_ready_for_review"\n                        ],\n                        "conditionResult": true\n                    }\n                ]\n            }\n        }\n        ```\n        ',
            })
            .exactOptional(),
          actionFilters: z
            .array(
              z
                .object({
                  id: z.int().exactOptional(),
                  logicType: z
                    .enum(['any', 'any-short', 'all', 'none'])
                    .meta({ description: '* `any`\n* `any-short`\n* `all`\n* `none`' }),
                  conditions: z
                    .array(
                      z.discriminatedUnion('type', [
                        z.object({
                          id: z.int().exactOptional(),
                          type: z.literal('age_comparison'),
                          comparison: z.strictObject({
                            comparisonType: z.enum(['older', 'newer']),
                            value: z.int().min(0),
                            time: z.enum(['minute', 'hour', 'day', 'week']),
                          }),
                          conditionResult: z.any(),
                        }),
                        z.object({
                          id: z.int().exactOptional(),
                          type: z.literal('assigned_to'),
                          comparison: z.strictObject({
                            targetType: z.enum(['Unassigned', 'Team', 'Member']),
                            targetIdentifier: z.xor([z.int(), z.string()]).exactOptional(),
                          }),
                          conditionResult: z.any(),
                        }),
                        z.object({
                          id: z.int().exactOptional(),
                          type: z.literal('event_attribute'),
                          comparison: z.xor([
                            z.any(),
                            z.object({
                              attribute: z.enum([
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
                              ]),
                              match: z.any().refine((val) => !['is', 'ns'].includes(val)),
                              value: z.string(),
                            }),
                          ]),
                          conditionResult: z.any(),
                        }),
                        z.object({
                          id: z.int().exactOptional(),
                          type: z.literal('event_frequency_count'),
                          comparison: z.strictObject({
                            interval: z.enum(['1m', '5m', '15m', '1h', '1d', '1w', '30d']),
                            value: z.int().min(0),
                            filters: z
                              .array(
                                z.union([
                                  z.xor([
                                    z.any(),
                                    z.object({
                                      key: z.string().regex(/^[a-zA-Z0-9_\.:-]+$/),
                                      match: z.any().refine((val) => !['is', 'ns'].includes(val)),
                                      value: z.string(),
                                    }),
                                  ]),
                                  z.xor([
                                    z.any(),
                                    z.object({
                                      attribute: z.enum([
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
                                      ]),
                                      match: z.any().refine((val) => !['is', 'ns'].includes(val)),
                                      value: z.string(),
                                    }),
                                  ]),
                                ]),
                              )
                              .exactOptional(),
                          }),
                          conditionResult: z.any(),
                        }),
                        z.object({
                          id: z.int().exactOptional(),
                          type: z.literal('event_frequency_percent'),
                          comparison: z.strictObject({
                            interval: z.enum(['1m', '5m', '15m', '1h', '1d', '1w', '30d']),
                            value: z.int().min(0),
                            comparisonInterval: z.enum(['5m', '15m', '1h', '1d', '1w', '30d']),
                            filters: z
                              .array(
                                z.union([
                                  z.xor([
                                    z.any(),
                                    z.object({
                                      key: z.string().regex(/^[a-zA-Z0-9_\.:-]+$/),
                                      match: z.any().refine((val) => !['is', 'ns'].includes(val)),
                                      value: z.string(),
                                    }),
                                  ]),
                                  z.xor([
                                    z.any(),
                                    z.object({
                                      attribute: z.enum([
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
                                      ]),
                                      match: z.any().refine((val) => !['is', 'ns'].includes(val)),
                                      value: z.string(),
                                    }),
                                  ]),
                                ]),
                              )
                              .exactOptional(),
                          }),
                          conditionResult: z.any(),
                        }),
                        z.object({
                          id: z.int().exactOptional(),
                          type: z.literal('event_unique_user_frequency_count'),
                          comparison: z.strictObject({
                            interval: z.enum(['1m', '5m', '15m', '1h', '1d', '1w', '30d']),
                            value: z.int().min(0),
                            filters: z
                              .array(
                                z.union([
                                  z.xor([
                                    z.any(),
                                    z.object({
                                      key: z.string().regex(/^[a-zA-Z0-9_\.:-]+$/),
                                      match: z.any().refine((val) => !['is', 'ns'].includes(val)),
                                      value: z.string(),
                                    }),
                                  ]),
                                  z.xor([
                                    z.any(),
                                    z.object({
                                      attribute: z.enum([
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
                                      ]),
                                      match: z.any().refine((val) => !['is', 'ns'].includes(val)),
                                      value: z.string(),
                                    }),
                                  ]),
                                ]),
                              )
                              .exactOptional(),
                          }),
                          conditionResult: z.any(),
                        }),
                        z.object({
                          id: z.int().exactOptional(),
                          type: z.literal('event_unique_user_frequency_percent'),
                          comparison: z.strictObject({
                            interval: z.enum(['1m', '5m', '15m', '1h', '1d', '1w', '30d']),
                            value: z.int().min(0),
                            comparisonInterval: z.enum(['5m', '15m', '1h', '1d', '1w', '30d']),
                            filters: z
                              .array(
                                z.union([
                                  z.xor([
                                    z.any(),
                                    z.object({
                                      key: z.string().regex(/^[a-zA-Z0-9_\.:-]+$/),
                                      match: z.any().refine((val) => !['is', 'ns'].includes(val)),
                                      value: z.string(),
                                    }),
                                  ]),
                                  z.xor([
                                    z.any(),
                                    z.object({
                                      attribute: z.enum([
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
                                      ]),
                                      match: z.any().refine((val) => !['is', 'ns'].includes(val)),
                                      value: z.string(),
                                    }),
                                  ]),
                                ]),
                              )
                              .exactOptional(),
                          }),
                          conditionResult: z.any(),
                        }),
                        z.object({
                          id: z.int().exactOptional(),
                          type: z.literal('issue_category'),
                          comparison: z.strictObject({
                            value: z.union([
                              z.literal(1),
                              z.literal(2),
                              z.literal(3),
                              z.literal(4),
                              z.literal(5),
                              z.literal(6),
                              z.literal(7),
                              z.literal(8),
                              z.literal(9),
                              z.literal(10),
                              z.literal(11),
                              z.literal(12),
                              z.literal(13),
                              z.literal(14),
                              z.literal(15),
                              z.literal(16),
                              z.literal(17),
                              z.literal(19),
                            ]),
                            include: z.boolean().exactOptional(),
                          }),
                          conditionResult: z.any(),
                        }),
                        z.object({
                          id: z.int().exactOptional(),
                          type: z.literal('issue_occurrences'),
                          comparison: z.strictObject({ value: z.int().min(0) }),
                          conditionResult: z.any(),
                        }),
                        z.object({
                          id: z.int().exactOptional(),
                          type: z.literal('issue_priority_deescalating'),
                          comparison: z.union([z.literal(25), z.literal(50), z.literal(75)]),
                          conditionResult: z.any(),
                        }),
                        z.object({
                          id: z.int().exactOptional(),
                          type: z.literal('issue_priority_greater_or_equal'),
                          comparison: z.union([z.literal(25), z.literal(50), z.literal(75)]),
                          conditionResult: z.any(),
                        }),
                        z.object({
                          id: z.int().exactOptional(),
                          type: z.literal('issue_type'),
                          comparison: z.strictObject({
                            value: z.enum([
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
                            ]),
                            include: z.boolean().exactOptional(),
                          }),
                          conditionResult: z.any(),
                        }),
                        z.object({
                          id: z.int().exactOptional(),
                          type: z.literal('latest_adopted_release'),
                          comparison: z.strictObject({
                            releaseAgeType: z.enum(['oldest', 'newest']),
                            ageComparison: z.enum(['older', 'newer']),
                            environment: z.string(),
                          }),
                          conditionResult: z.any(),
                        }),
                        z.object({
                          id: z.int().exactOptional(),
                          type: z.literal('latest_release'),
                          comparison: z.boolean(),
                          conditionResult: z.any(),
                        }),
                        z.object({
                          id: z.int().exactOptional(),
                          type: z.literal('level'),
                          comparison: z.strictObject({
                            level: z.union([
                              z.literal(0),
                              z.literal(10),
                              z.literal(20),
                              z.literal(30),
                              z.literal(40),
                              z.literal(50),
                            ]),
                            match: z.enum(['eq', 'gte', 'lte']),
                          }),
                          conditionResult: z.any(),
                        }),
                        z.object({
                          id: z.int().exactOptional(),
                          type: z.literal('percent_sessions_count'),
                          comparison: z.strictObject({
                            interval: z.enum(['1m', '5m', '10m', '30m', '1h']),
                            value: z.number().min(0).max(100),
                            filters: z
                              .array(
                                z.union([
                                  z.xor([
                                    z.any(),
                                    z.object({
                                      key: z.string().regex(/^[a-zA-Z0-9_\.:-]+$/),
                                      match: z.any().refine((val) => !['is', 'ns'].includes(val)),
                                      value: z.string(),
                                    }),
                                  ]),
                                  z.xor([
                                    z.any(),
                                    z.object({
                                      attribute: z.enum([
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
                                      ]),
                                      match: z.any().refine((val) => !['is', 'ns'].includes(val)),
                                      value: z.string(),
                                    }),
                                  ]),
                                ]),
                              )
                              .exactOptional(),
                          }),
                          conditionResult: z.any(),
                        }),
                        z.object({
                          id: z.int().exactOptional(),
                          type: z.literal('percent_sessions_percent'),
                          comparison: z.strictObject({
                            interval: z.enum(['1m', '5m', '10m', '30m', '1h']),
                            value: z.number().min(0),
                            comparisonInterval: z.enum(['5m', '15m', '1h', '1d', '1w', '30d']),
                            filters: z
                              .array(
                                z.union([
                                  z.xor([
                                    z.any(),
                                    z.object({
                                      key: z.string().regex(/^[a-zA-Z0-9_\.:-]+$/),
                                      match: z.any().refine((val) => !['is', 'ns'].includes(val)),
                                      value: z.string(),
                                    }),
                                  ]),
                                  z.xor([
                                    z.any(),
                                    z.object({
                                      attribute: z.enum([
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
                                      ]),
                                      match: z.any().refine((val) => !['is', 'ns'].includes(val)),
                                      value: z.string(),
                                    }),
                                  ]),
                                ]),
                              )
                              .exactOptional(),
                          }),
                          conditionResult: z.any(),
                        }),
                        z.object({
                          id: z.int().exactOptional(),
                          type: z.literal('tagged_event'),
                          comparison: z.xor([
                            z.any(),
                            z.object({
                              key: z.string().regex(/^[a-zA-Z0-9_\.:-]+$/),
                              match: z.any().refine((val) => !['is', 'ns'].includes(val)),
                              value: z.string(),
                            }),
                          ]),
                          conditionResult: z.any(),
                        }),
                      ]),
                    )
                    .exactOptional(),
                  actions: z.array(
                    z.discriminatedUnion('type', [
                      z.object({
                        id: z.string().exactOptional(),
                        type: z.literal('discord'),
                        data: z
                          .strictObject({
                            tags: z
                              .string()
                              .meta({ description: 'Tags to add to the message' })
                              .exactOptional(),
                          })
                          .meta({ description: 'Schema for Discord action data blob' }),
                        config: z
                          .strictObject({
                            targetIdentifier: z.string(),
                            targetDisplay: z.string().nullable().exactOptional(),
                            targetType: z.literal('specific'),
                          })
                          .meta({ description: 'The configuration schema for a Discord Action' }),
                        status: z.string().exactOptional(),
                        integrationId: z.string(),
                      }),
                      z.object({
                        id: z.string().exactOptional(),
                        type: z.literal('email'),
                        data: z.strictObject({
                          fallthroughType: z
                            .enum(['AllMembers', 'ActiveMembers', 'NoOne'])
                            .meta({
                              description:
                                'The fallthrough type for issue owners email notifications',
                            })
                            .exactOptional(),
                        }),
                        config: z
                          .strictObject({
                            targetIdentifier: z
                              .string()
                              .nullable()
                              .meta({
                                description:
                                  "The stringified Sentry User.id or Team.id. Resolve users with the organization members endpoint and teams with the organization teams endpoint. Member IDs, email addresses, team slugs, and 'me' are not accepted. Omit this field when targetType is issue_owners.",
                              })
                              .exactOptional(),
                            targetDisplay: z.any().nullable().exactOptional(),
                            targetType: z.enum(['user', 'team', 'issue_owners']),
                          })
                          .meta({ description: 'The configuration schema for an email Action' }),
                        status: z.string().exactOptional(),
                      }),
                      z.object({
                        id: z.string().exactOptional(),
                        type: z.literal('github'),
                        data: z
                          .strictObject({
                            dynamicFormFields: z
                              .array(z.object({}))
                              .default([])
                              .meta({
                                description: 'Dynamic form fields from customer configuration',
                              })
                              .exactOptional(),
                            additionalFields: z
                              .looseObject({
                                repo: z.string(),
                                labels: z.array(z.string()).nullable().default([]).exactOptional(),
                                assignee: z.string().nullable().exactOptional(),
                              })
                              .meta({
                                description:
                                  "Additional fields that aren't part of standard fields",
                              }),
                          })
                          .meta({
                            description: 'Schema for GitHub ticket creation action data blob',
                          }),
                        config: z
                          .object({
                            targetIdentifier: z.any().nullable().exactOptional(),
                            targetDisplay: z.any().nullable().exactOptional(),
                            targetType: z.literal('specific').exactOptional(),
                          })
                          .meta({ description: 'The configuration schema for a Ticketing Action' }),
                        status: z.string().exactOptional(),
                        integrationId: z.string(),
                      }),
                      z.object({
                        id: z.string().exactOptional(),
                        type: z.literal('github_enterprise'),
                        data: z
                          .strictObject({
                            dynamicFormFields: z
                              .array(z.object({}))
                              .default([])
                              .meta({
                                description: 'Dynamic form fields from customer configuration',
                              })
                              .exactOptional(),
                            additionalFields: z
                              .looseObject({
                                repo: z.string(),
                                labels: z.array(z.string()).nullable().default([]).exactOptional(),
                                assignee: z.string().nullable().exactOptional(),
                              })
                              .meta({
                                description:
                                  "Additional fields that aren't part of standard fields",
                              }),
                          })
                          .meta({
                            description: 'Schema for GitHub ticket creation action data blob',
                          }),
                        config: z
                          .object({
                            targetIdentifier: z.any().nullable().exactOptional(),
                            targetDisplay: z.any().nullable().exactOptional(),
                            targetType: z.literal('specific').exactOptional(),
                          })
                          .meta({ description: 'The configuration schema for a Ticketing Action' }),
                        status: z.string().exactOptional(),
                        integrationId: z.string(),
                      }),
                      z.object({
                        id: z.string().exactOptional(),
                        type: z.literal('jira'),
                        data: z
                          .strictObject({
                            dynamicFormFields: z
                              .array(z.object({}))
                              .default([])
                              .meta({
                                description: 'Dynamic form fields from customer configuration',
                              })
                              .exactOptional(),
                            additionalFields: z
                              .any()
                              .default({})
                              .meta({
                                description:
                                  "Additional fields that aren't part of standard fields",
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Schema for ticket creation action data blob' }),
                        config: z
                          .object({
                            targetIdentifier: z.any().nullable().exactOptional(),
                            targetDisplay: z.any().nullable().exactOptional(),
                            targetType: z.literal('specific').exactOptional(),
                          })
                          .meta({ description: 'The configuration schema for a Ticketing Action' }),
                        status: z.string().exactOptional(),
                        integrationId: z.string(),
                      }),
                      z.object({
                        id: z.string().exactOptional(),
                        type: z.literal('jira_server'),
                        data: z
                          .strictObject({
                            dynamicFormFields: z
                              .array(z.object({}))
                              .default([])
                              .meta({
                                description: 'Dynamic form fields from customer configuration',
                              })
                              .exactOptional(),
                            additionalFields: z
                              .any()
                              .default({})
                              .meta({
                                description:
                                  "Additional fields that aren't part of standard fields",
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Schema for ticket creation action data blob' }),
                        config: z
                          .object({
                            targetIdentifier: z.any().nullable().exactOptional(),
                            targetDisplay: z.any().nullable().exactOptional(),
                            targetType: z.literal('specific').exactOptional(),
                          })
                          .meta({ description: 'The configuration schema for a Ticketing Action' }),
                        status: z.string().exactOptional(),
                        integrationId: z.string(),
                      }),
                      z.object({
                        id: z.string().exactOptional(),
                        type: z.literal('msteams'),
                        data: z
                          .strictObject({})
                          .meta({ description: 'Schema for MSTeams action data blob' }),
                        config: z
                          .strictObject({
                            targetIdentifier: z.string().exactOptional(),
                            targetDisplay: z.string(),
                            targetType: z.literal('specific'),
                          })
                          .meta({ description: 'The configuration schema for a Messaging Action' }),
                        status: z.string().exactOptional(),
                        integrationId: z.string(),
                      }),
                      z.object({
                        id: z.string().exactOptional(),
                        type: z.literal('opsgenie'),
                        data: z.strictObject({
                          priority: z
                            .enum(['P1', 'P2', 'P3', 'P4', 'P5'])
                            .meta({ description: 'The priority of the opsgenie action' })
                            .exactOptional(),
                        }),
                        config: z
                          .strictObject({
                            targetIdentifier: z.string(),
                            targetDisplay: z.string().nullable().exactOptional(),
                            targetType: z.literal('specific'),
                          })
                          .meta({ description: 'The configuration schema for a on-call Action' }),
                        status: z.string().exactOptional(),
                        integrationId: z.string(),
                      }),
                      z.object({
                        id: z.string().exactOptional(),
                        type: z.literal('pagerduty'),
                        data: z.strictObject({
                          priority: z
                            .enum(['default', 'critical', 'warning', 'error', 'info'])
                            .meta({ description: 'The priority of the pagerduty action' })
                            .exactOptional(),
                        }),
                        config: z
                          .strictObject({
                            targetIdentifier: z.string(),
                            targetDisplay: z.string().nullable().exactOptional(),
                            targetType: z.literal('specific'),
                          })
                          .meta({ description: 'The configuration schema for a on-call Action' }),
                        status: z.string().exactOptional(),
                        integrationId: z.string(),
                      }),
                      z.object({
                        id: z.string().exactOptional(),
                        type: z.literal('seer_workflow'),
                        data: z.strictObject({}),
                        config: z.strictObject({}),
                        status: z.string().exactOptional(),
                      }),
                      z.object({
                        id: z.string().exactOptional(),
                        type: z.literal('sentry_app'),
                        data: z
                          .strictObject({ settings: z.array(z.any()).exactOptional() })
                          .meta({ description: 'The data schema for a Sentry App Action' }),
                        config: z
                          .strictObject({
                            targetIdentifier: z.string().regex(/^[0-9]+$/),
                            targetDisplay: z.string().nullable().exactOptional(),
                            targetType: z.literal('sentry_app'),
                          })
                          .meta({
                            description: 'The configuration schema for a Sentry App Action',
                          }),
                        status: z.string().exactOptional(),
                      }),
                      z.object({
                        id: z.string().exactOptional(),
                        type: z.literal('slack'),
                        data: z
                          .strictObject({
                            tags: z
                              .string()
                              .meta({ description: 'Tags to add to the message' })
                              .exactOptional(),
                            notes: z
                              .string()
                              .meta({ description: 'Notes to add to the message' })
                              .exactOptional(),
                          })
                          .meta({ description: 'Schema for Slack action data blob' }),
                        config: z
                          .strictObject({
                            targetIdentifier: z.string().exactOptional(),
                            targetDisplay: z.string().exactOptional(),
                            targetType: z.literal('specific'),
                          })
                          .meta({ description: 'The configuration schema for a Messaging Action' }),
                        status: z.string().exactOptional(),
                        integrationId: z.string(),
                      }),
                      z.object({
                        id: z.string().exactOptional(),
                        type: z.literal('slack_staging'),
                        data: z
                          .strictObject({
                            tags: z
                              .string()
                              .meta({ description: 'Tags to add to the message' })
                              .exactOptional(),
                            notes: z
                              .string()
                              .meta({ description: 'Notes to add to the message' })
                              .exactOptional(),
                          })
                          .meta({ description: 'Schema for Slack action data blob' }),
                        config: z
                          .strictObject({
                            targetIdentifier: z.string().exactOptional(),
                            targetDisplay: z.string().exactOptional(),
                            targetType: z.literal('specific'),
                          })
                          .meta({ description: 'The configuration schema for a Messaging Action' }),
                        status: z.string().exactOptional(),
                        integrationId: z.string(),
                      }),
                      z.object({
                        id: z.string().exactOptional(),
                        type: z.literal('vsts'),
                        data: z
                          .strictObject({
                            dynamicFormFields: z
                              .array(z.object({}))
                              .default([])
                              .meta({
                                description: 'Dynamic form fields from customer configuration',
                              })
                              .exactOptional(),
                            additionalFields: z
                              .any()
                              .default({})
                              .meta({
                                description:
                                  "Additional fields that aren't part of standard fields",
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Schema for ticket creation action data blob' }),
                        config: z
                          .object({
                            targetIdentifier: z.any().nullable().exactOptional(),
                            targetDisplay: z.any().nullable().exactOptional(),
                            targetType: z.literal('specific').exactOptional(),
                          })
                          .meta({ description: 'The configuration schema for a Ticketing Action' }),
                        status: z.string().exactOptional(),
                        integrationId: z.string(),
                      }),
                      z.object({
                        id: z.string().exactOptional(),
                        type: z.literal('webhook'),
                        data: z.object({}),
                        config: z
                          .object({
                            targetIdentifier: z.string().exactOptional(),
                            targetDisplay: z.any().nullable().exactOptional(),
                            targetType: z.literal(null).nullable().exactOptional(),
                          })
                          .meta({ description: 'The configuration schema for Webhook Actions' }),
                        status: z.string().exactOptional(),
                      }),
                    ]),
                  ),
                })
                .meta({
                  description:
                    'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                }),
            )
            .meta({
              description:
                'The filters to run before the action will fire and the action(s) to fire.\n\n        `logicType` can be one of `any-short`, `all`, or `none`.\n\n        Below is a basic example. See below for all other options.\n\n        ```json\n            "actionFilters": [\n                {\n                    "logicType": "any",\n                    "conditions": [\n                        {\n                            "type": "level",\n                            "comparison": {\n                                "level": 50,\n                                "match": "eq"\n                            },\n                            "conditionResult": true\n                        }\n                    ],\n                    "actions": [\n                        {\n                            "id": "123",\n                            "type": "email",\n                            "integrationId": null,\n                            "data": {},\n                            "config": {\n                                "targetType": "user",\n                                "targetDisplay": null,\n                                "targetIdentifier": "56789"\n                            },\n                            "status": "active"\n                        }\n                    ]\n                }\n            ]\n        ```\n\n        ## Conditions\n\n        **Issue Age**\n        - `time`: One of `minute`, `hour`, `day`, or `week`.\n        - `value`: A positive integer.\n        - `comparisonType`: One of `older` or `newer`.\n        ```json\n            {\n                "type": "age_comparison",\n                "comparison": {\n                    "time": "minute",\n                    "value": 10,\n                    "comparisonType": "older"\n                },\n                "conditionResult": true\n            }\n\n        ```\n\n        **Issue Assignment**\n        - `targetType`: Who the issue is assigned to\n            - `Unassigned`: Unassigned\n            - `Member`: Assigned to a user\n            - `Team`: Assigned to a team\n        - `targetIdentifier`: The ID of the user or team from the `targetType`. Enter "" if `targetType` is `Unassigned`.\n        ```json\n            {\n                "type": "assigned_to",\n                "comparison": {\n                    "targetType": "Member",\n                    "targetIdentifier": 123456\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Issue Category**\n        - `value`: The issue category to filter to.\n            - `1`: Error issues\n            - `6`: Feedback issues\n            - `10`: Outage issues\n            - `11`: Metric issues\n            - `12`: DB Query issues\n            - `13`: HTTP Client issues\n            - `14`: Front end issues\n            - `15`: Mobile issues\n            - `17`: Preprod issues\n            - `19`: Configuration issues\n        ```json\n            {\n                "type": "issue_category",\n                "comparison": {\n                    "value": 1\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Issue Frequency**\n        - `value`: A positive integer representing how many times the issue has to happen before the alert will fire.\n        ```json\n            {\n                "type": "issue_occurrences",\n                "comparison": {\n                    "value": 10\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **De-escalation**\n        - `comparison`: The priority threshold the issue must de-escalate below.\n            - `75`: High priority\n            - `50`: Medium priority\n            - `25`: Low priority\n        ```json\n            {\n                "type": "issue_priority_deescalating",\n                "comparison": 75,\n                "conditionResult": true\n            }\n        ```\n\n        **Issue Priority**\n        - `comparison`: The priority the issue must be for the alert to fire.\n            - `75`: High priority\n            - `50`: Medium priority\n            - `25`: Low priority\n        ```json\n            {\n                "type": "issue_priority_greater_or_equal",\n                "comparison": 75,\n                "conditionResult": true\n            }\n        ```\n\n        **Number of Users Affected**\n        - `value`: A positive integer representing the number of users that must be affected before the alert will fire.\n        - `filters`: A list of additional sub-filters to evaluate before the alert will fire.\n        - `interval`: The time period in which to evaluate the value. e.g. Number of users affected by an issue is more than `value` in `interval`.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        ```json\n            {\n                "type": "event_unique_user_frequency_count",\n                "comparison": {\n                    "value": 100,\n                    "filters": [{"key": "foo", "match": "eq", "value": "bar"}],\n                    "interval": "1h"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Number of Events**\n        - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire\n        - `interval`: The time period in which to evaluate the value. e.g. Number of events in an issue is more than `value` in `interval`.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        ```json\n            {\n                "type": "event_frequency_count",\n                "comparison": {\n                    "value": 100,\n                    "interval": "1h"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Percent of Events**\n        - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire\n        - `interval`: The time period in which to evaluate the value.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        - `comparisonInterval`: The time period to compare against.\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        ```json\n            {\n                "type": "event_frequency_percent",\n                "comparison": {\n                    "value": 100,\n                    "interval": "1h",\n                    "comparisonInterval": "1w"\n                },\n                "conditionResult": true\n            }\n\n        ```\n\n        **Percentage of Sessions Affected Count**\n        - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire\n        - `interval`: The time period in which to evaluate the value. e.g. Percentage of sessions affected by an issue is more than `value` in `interval`.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `10m`: 10 minutes\n            - `30m`: 30 minutes\n            - `1h`: 1 hour\n        ```json\n            {\n                "type": "percent_sessions_count",\n                "comparison": {\n                    "value": 10,\n                    "interval": "1h"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Percentage of Sessions Affected Percent**\n        - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire\n        - `interval`: The time period in which to evaluate the value.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `10m`: 10 minutes\n            - `30m`: 30 minutes\n            - `1h`: 1 hour\n        - `comparisonInterval`: The time period to compare against.\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        ```json\n            {\n                "type": "percent_sessions_percent",\n                "comparison": {\n                    "value": 10,\n                    "interval": "1h",\n                    "comparisonInterval": "1w"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Event Attribute**\n        The event\'s `attribute` value `match` `value`\n\n        - `attribute`: The event attribute to match on. Valid values are: `message`, `platform`, `environment`, `type`, `error.handled`, `error.unhandled`, `error.main_thread`, `exception.type`, `exception.value`, `user.id`, `user.email`, `user.username`, `user.ip_address`, `http.method`, `http.url`, `http.status_code`, `sdk.name`, `stacktrace.code`, `stacktrace.module`, `stacktrace.filename`, `stacktrace.abs_path`, `stacktrace.package`, `unreal.crash_type`, `app.in_foreground`.\n        - `match`: The comparison operator\n            - `co`: Contains\n            - `nc`: Does not contain\n            - `eq`: Equals\n            - `ne`: Does not equal\n            - `sw`: Starts with\n            - `ew`: Ends with\n            - `is`: Is set\n            - `ns`: Is not set\n        - `value`: A string. Must be omitted when match is `is` or `ns`; required otherwise.\n\n        ```json\n            {\n                "type": "event_attribute",\n                "comparison": {\n                    "match": "co",\n                    "value": "bar",\n                    "attribute": "message"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Tagged Event**\n        The event\'s tags `key` match `value`\n        - `key`: The tag value\n        - `match`: The comparison operator\n            - `co`: Contains\n            - `nc`: Does not contain\n            - `eq`: Equals\n            - `ne`: Does not equal\n            - `sw`: Starts with\n            - `ew`: Ends with\n            - `is`: Is set\n            - `ns`: Is not set\n        - `value`: A string. Must be omitted when match is `is` or `ns`; required otherwise.\n\n        ```json\n            {\n                "type": "tagged_event",\n                "comparison": {\n                    "key": "level",\n                    "match": "eq",\n                    "value": "error"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Latest Release**\n        The event is from the latest release\n\n        ```json\n            {\n                "type": "latest_release",\n                "comparison": true,\n                "conditionResult": true\n            }\n        ```\n\n        **Release Age**\n        ```json\n            {\n                "type": "latest_adopted_release",\n                "comparison": {\n                    "environment": "production",\n                    "ageComparison": "older",\n                    "releaseAgeType": "oldest"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Event Level**\n        The event\'s level is `match` `level`\n        - `match`: The comparison operator\n            - `eq`: Equal\n            - `gte`: Greater than or equal\n            - `lte`: Less than or equal\n        - `level`: The event level\n            - `50`: Fatal\n            - `40`: Error\n            - `30`: Warning\n            - `20`: Info\n            - `10`: Debug\n            - `0`: Sample\n\n        ```json\n            {\n                "type": "level",\n                "comparison": {\n                    "level": 50,\n                    "match": "eq"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        ## Actions\n        A list of actions that take place when all required conditions and filters for the alert are met. See below for a list of possible actions.\n\n\n        **Notify on Preferred Channel**\n        - `data`: A dictionary with the fallthrough type option when choosing to notify Suggested Assignees. Leave empty if notifying a user or team.\n            - `fallthroughType`\n                - `ActiveMembers`\n                - `AllMembers`\n                - `NoOne`\n        - `config`: A dictionary with the configuration options for notification.\n            - `targetType`: The type of recipient to notify\n                - `user`: User\n                - `team`: Team\n                - `issue_owners`: Suggested Assignees\n            - `targetDisplay`: null\n            - `targetIdentifier`: The id of the user or team to notify. Leave null for Suggested Assignees.\n\n        ```json\n            {\n                "type":"email",\n                "integrationId":null,\n                "data":{},\n                "config":{\n                    "targetType":"user",\n                    "targetDisplay":null,\n                    "targetIdentifier":"232692"\n                },\n                "status":"active"\n            },\n            {\n                "type":"email",\n                "integrationId":null,\n                "data":{\n                    "fallthroughType":"ActiveMembers"\n                },\n                "config":{\n                    "targetType":"issue_owners",\n                    "targetDisplay":null,\n                    "targetIdentifier":""}\n                ,\n                "status":"active"\n            }\n        ```\n        **Notify on Slack**\n        - `targetDisplay`: The name of the channel to notify in.\n        `integrationId`: The stringified ID of the integration.\n\n        ```json\n            {\n                "type":"slack",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"",\n                    "targetDisplay":"notify-errors"\n                },\n                "integrationId":"1",\n                "data":{},\n                "status":"active"\n            }\n        ```\n\n        **Notify on PagerDuty**\n        - `targetDisplay`: The name of the service to create the ticket in.\n        - `integrationId`: The stringified ID of the integration.\n        - `data["priority"]`: The severity level for the notification.\n\n        ```json\n            {\n                "type":"pagerduty",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"123456",\n                    "targetDisplay":"Error Service"\n                    },\n                "integrationId":"2345",\n                "data":{\n                    "priority":"default"\n                },\n                "status":"active"\n            }\n        ```\n\n        **Notify on Discord**\n        - `targetDisplay`: The name of the service to create the ticket in.\n        - `integrationId`: The stringified ID of the integration.\n        - `data["tags"]`: Comma separated list of tags to add to the notification.\n\n        ```json\n            {\n                "type":"discord",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"12345",\n                    "targetDisplay":""\n                    },\n                "integrationId":"1234",\n                "data":{\n                    "tags":"transaction,environment"\n                },\n                "status":"active"\n            }\n        ```\n\n        **Notify on MSTeams**\n        - `targetIdentifier` - The integration ID associated with the Microsoft Teams team.\n        - `targetDisplay` - The name of the channel to send the notification to.\n        - `integrationId`: The stringified ID of the integration.\n        ```json\n            {\n                "type":"msteams",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"19:a4b3kghaghgkjah357y6847@thread.skype",\n                    "targetDisplay":"notify-errors"\n                },\n                "integrationId":"1",\n                "data":{},\n                "status":"active"\n            }\n        ```\n\n        **Notify on OpsGenie**\n        - `targetDisplay`: The name of the Opsgenie team.\n        - `targetIdentifier`: The ID of the Opsgenie team to send the notification to.\n        - `integrationId`: The stringified ID of the integration.\n        - `data["priority"]`: The priority level for the notification.\n\n        ```json\n            {\n                "type":"opsgenie",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"123456-Error-Service",\n                    "targetDisplay":"Error Service"\n                    },\n                "integrationId":"2345",\n                "data":{\n                    "priority":"P3"\n                },\n                "status":"active"\n            }\n        ```\n\n        **Notify on Azure DevOps**\n        - `integrationId`: The stringified ID of the integration.\n        - `data` - A list of any fields you want to include in the ticket as objects.\n\n        ```json\n            {\n                "type":"vsts",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":",\n                    "targetDisplay":""\n                    },\n                "integrationId":"2345",\n                "data":{...},\n                "status":"active"\n            }\n        ```\n\n        **Create a Jira ticket**\n        - `integrationId`: The stringified ID of the integration.\n        - `data` - A list of any fields you want to include in the ticket as objects.\n\n        ```json\n            {\n                "type":"jira",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":",\n                    "targetDisplay":""\n                    },\n                "integrationId":"2345",\n                "data":{...},\n                "status":"active"\n            }\n        ```\n\n        **Create a Jira Server ticket**\n        - `integrationId`: The stringified ID of the integration.\n        - `data` - A list of any fields you want to include in the ticket as objects.\n\n        ```json\n            {\n                "type":"jira_server",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":",\n                    "targetDisplay":""\n                    },\n                "integrationId":"2345",\n                "data":{...},\n                "status":"active"\n            }\n        ```\n\n        **Create a GitHub issue**\n        - `integrationId`: The stringified ID of the integration.\n        - `data` - A list of any fields you want to include in the ticket as objects.\n\n        ```json\n            {\n                "type":"github",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":",\n                    "targetDisplay":""\n                    },\n                "integrationId":"2345",\n                "data":{\n                  "additional_fields": {\n                      "assignee": "",\n                      "integration": "2345",\n                      "labels": [],\n                      "repo": "example-repo",\n                  },\n                  "dynamic_form_fields": [\n                      {\n                        "choices": [["YourOrg/example-repo", "example-repo"]],\n                        "default": "YourOrg/example-repo",\n                        "label": "GitHub Repository",\n                        "name": "repo",\n                        "required": true\n                        "type": "select",\n                        "updatesForm": true,\n                        "url": "/extensions/github/search/example-repo/1234567/",\n                      },\n                  ],\n                },\n                "status":"active"\n            }\n        ```\n        ',
            })
            .exactOptional(),
          owner: z
            .string()
            .nullable()
            .meta({
              description:
                '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
            })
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
    '/organizations/:organization_id_or_slug/workflows/:workflow_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        workflow_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/:version/commitfiles/',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), version: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/sentry-app-installations/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator('query', z.object({ cursor: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/spike-protections/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'json',
      z
        .object({
          projects: z
            .array(z.string())
            .meta({
              description:
                'Slugs of projects to enable Spike Protection for. Set to `$all` to enable Spike Protection for all the projects in the organization.',
            }),
        })
        .meta({
          description:
            'Django Rest Framework serializer for incoming Spike Protection API payloads',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/spike-protections/',
    sValidator('param', z.object({ organization_id_or_slug: z.string() })),
    sValidator(
      'json',
      z
        .object({
          projects: z
            .array(z.string())
            .meta({
              description:
                'Slugs of projects to disable Spike Protection for. Set to `$all` to disable Spike Protection for all the projects in the organization.',
            }),
        })
        .meta({
          description:
            'Django Rest Framework serializer for incoming Spike Protection API payloads',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), issue_id: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'forecast',
                'inbox',
                'integrationIssues',
                'latestEventHasAttachments',
                'owners',
                'sentryAppIssues',
              ]),
            ),
          )
          .exactOptional(),
        collapse: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['release', 'stats', 'tags'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/issues/:issue_id/',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), issue_id: z.string() })),
    sValidator(
      'json',
      z.object({
        inbox: z
          .boolean()
          .meta({ description: 'If true, marks the issue as reviewed by the requestor.' })
          .exactOptional(),
        status: z
          .enum(['resolved', 'unresolved', 'ignored', 'resolvedInNextRelease', 'muted'])
          .meta({
            description:
              'The new status for the issues.\n\n* `resolved`\n* `unresolved`\n* `ignored`\n* `resolvedInNextRelease`\n* `muted`',
          })
          .exactOptional(),
        statusDetails: z
          .object({
            inNextRelease: z
              .boolean()
              .meta({ description: 'If true, marks the issue as resolved in the next release.' })
              .exactOptional(),
            inRelease: z
              .string()
              .meta({
                description:
                  'The version of the release that the issue should be resolved in.If set to `latest`, the latest release will be used.',
              })
              .exactOptional(),
            inCommit: z
              .object({
                commit: z.string().meta({ description: 'The SHA of the resolving commit.' }),
                repository: z
                  .string()
                  .meta({ description: 'The name of the repository (as it appears in Sentry).' }),
              })
              .meta({ description: 'The commit data that the issue should use for resolution.' })
              .exactOptional(),
            ignoreDuration: z
              .int()
              .min(0)
              .meta({ description: 'Ignore the issue until for this many minutes.' })
              .exactOptional(),
            ignoreCount: z
              .int()
              .min(0)
              .meta({
                description:
                  'Ignore the issue until it has occurred this many times in `ignoreWindow` minutes.',
              })
              .exactOptional(),
            ignoreWindow: z
              .int()
              .min(0)
              .max(10080)
              .meta({
                description:
                  'Ignore the issue until it has occurred `ignoreCount` times in this many minutes. (Max: 1 week)',
              })
              .exactOptional(),
            ignoreUserCount: z
              .int()
              .min(0)
              .meta({
                description:
                  'Ignore the issue until it has affected this many users in `ignoreUserWindow` minutes.',
              })
              .exactOptional(),
            ignoreUserWindow: z
              .int()
              .min(0)
              .max(10080)
              .meta({
                description:
                  'Ignore the issue until it has affected `ignoreUserCount` users in this many minutes. (Max: 1 week)',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Additional details about the resolution. Status detail updates that include release data are only allowed for issues within a single project.',
          })
          .exactOptional(),
        substatus: z
          .enum([
            'archived_until_escalating',
            'archived_until_condition_met',
            'archived_forever',
            'escalating',
            'ongoing',
            'regressed',
            'new',
          ])
          .nullable()
          .meta({
            description:
              'The new substatus of the issue.\n\n* `archived_until_escalating`\n* `archived_until_condition_met`\n* `archived_forever`\n* `escalating`\n* `ongoing`\n* `regressed`\n* `new`',
          })
          .exactOptional(),
        hasSeen: z
          .boolean()
          .meta({ description: 'If true, marks the issue as seen by the requestor.' })
          .exactOptional(),
        isBookmarked: z
          .boolean()
          .meta({ description: 'If true, bookmarks the issue for the requestor.' })
          .exactOptional(),
        isPublic: z
          .boolean()
          .meta({ description: 'If true, publishes the issue.' })
          .exactOptional(),
        isSubscribed: z
          .boolean()
          .meta({ description: 'If true, subscribes the requestor to the issue.' })
          .exactOptional(),
        merge: z
          .boolean()
          .meta({ description: 'If true, merges the issues together.' })
          .exactOptional(),
        discard: z
          .boolean()
          .meta({ description: 'If true, discards the issues instead of updating them.' })
          .exactOptional(),
        assignedTo: z
          .string()
          .meta({
            description:
              'The user or team that should be assigned to the issues. Values take the form of `<user_id>`, `user:<user_id>`, `<username>`, `<user_primary_email>`, or `team:<team_id>`.',
          })
          .exactOptional(),
        priority: z
          .enum(['low', 'medium', 'high'])
          .meta({
            description:
              'The priority that should be set for the issues\n\n* `low`\n* `medium`\n* `high`',
          })
          .exactOptional(),
        ignoreDuration: z
          .int()
          .min(0)
          .meta({ description: 'Ignore the issue for this many minutes.' })
          .exactOptional(),
        ignoreCount: z
          .int()
          .min(0)
          .meta({ description: 'Ignore the issue until it is seen this many more times.' })
          .exactOptional(),
        ignoreWindow: z
          .int()
          .min(0)
          .max(10080)
          .meta({
            description:
              'Window in minutes over which `ignoreCount` is measured. Maximum is 7 days.',
          })
          .exactOptional(),
        ignoreUserCount: z
          .int()
          .min(0)
          .meta({ description: 'Ignore the issue until it affects this many more users.' })
          .exactOptional(),
        ignoreUserWindow: z
          .int()
          .min(0)
          .max(10080)
          .meta({
            description:
              'Window in minutes over which `ignoreUserCount` is measured. Maximum is 7 days.',
          })
          .exactOptional(),
        snoozeDuration: z
          .int()
          .min(0)
          .nullable()
          .meta({ description: 'Snooze the issue for this many minutes.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/issues/:issue_id/',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), issue_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/autofix/',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), issue_id: z.string() })),
    sValidator(
      'query',
      z.object({ llmFormat: z.enum(['json', 'markdown', 'xml']).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/issues/:issue_id/autofix/',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), issue_id: z.string() })),
    sValidator(
      'json',
      z
        .object({
          step: z
            .enum([
              'root_cause',
              'solution',
              'code_changes',
              'pr_iteration',
              'open_pr',
              'coding_agent_handoff',
            ])
            .default('root_cause')
            .meta({
              description:
                'Which autofix step to run.\n\n* `root_cause`\n* `solution`\n* `code_changes`\n* `pr_iteration`\n* `open_pr`\n* `coding_agent_handoff`',
            })
            .exactOptional(),
          stopping_point: z
            .enum(['root_cause', 'solution', 'code_changes', 'open_pr'])
            .meta({
              description:
                'Where the issue fix process should stop. If not provided, will run to root cause.\n\n* `root_cause`\n* `solution`\n* `code_changes`\n* `open_pr`',
            })
            .exactOptional(),
          run_id: z
            .int()
            .meta({
              description:
                "**Deprecated** in favor of sentry_run_id; retained for backward compatibility. The existing run's numeric Seer id to continue. If neither run_id nor sentry_run_id is provided, starts a new run.",
            })
            .exactOptional(),
          sentry_run_id: z
            .uuid()
            .meta({
              description:
                "Existing run's UUID to continue. Preferred over run_id, and takes precedence when both are given.",
            })
            .exactOptional(),
          integration_id: z
            .int()
            .meta({
              description:
                'Coding agent integration ID. Required for coding_agent_handoff step (unless provider is specified).',
            })
            .exactOptional(),
          provider: z
            .string()
            .meta({
              description:
                "Coding agent provider (e.g., 'github_copilot'). Alternative to integration_id for user-authenticated providers.",
            })
            .exactOptional(),
          user_context: z
            .string()
            .max(10000)
            .meta({ description: 'Optional user context to append to the step prompt.' })
            .exactOptional(),
          repo_name: z
            .string()
            .meta({
              description:
                'Optional repository name for which to create the pull request. Do not pass a repository name to create pull requests in all relevant repositories.',
            })
            .exactOptional(),
          insert_index: z
            .int()
            .meta({
              description:
                'Block index to insert at. When provided, truncates blocks after this point for retry-from-step.',
            })
            .exactOptional(),
          referrer: z
            .string()
            .meta({ description: 'Referrer identifying where the issue fix was triggered from.' })
            .exactOptional(),
        })
        .meta({ description: 'Serializer for the agent-based autofix requests.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/events/',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), issue_id: z.string() })),
    sValidator(
      'query',
      z.object({
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        statsPeriod: z.string().exactOptional(),
        statsPeriodStart: z.string().exactOptional(),
        statsPeriodEnd: z.string().exactOptional(),
        environment: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        full: z.stringbool().default(false).exactOptional(),
        sample: z.stringbool().default(false).exactOptional(),
        query: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().min(1).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/events/:event_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        issue_id: z.string(),
        event_id: z.enum(['latest', 'oldest', 'recommended']),
      }),
    ),
    sValidator(
      'query',
      z.object({
        environment: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        statsPeriod: z.string().exactOptional(),
        statsPeriodStart: z.string().exactOptional(),
        statsPeriodEnd: z.string().exactOptional(),
        collapse: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('adjacentEvents')),
          )
          .exactOptional(),
        llmFormat: z.enum(['json', 'markdown', 'xml']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/external-issues/',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), issue_id: z.string() })),
    sValidator('query', z.object({ cursor: z.string().min(1).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/issues/:issue_id/external-issues/:external_issue_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        issue_id: z.string(),
        external_issue_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/hashes/',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), issue_id: z.string() })),
    sValidator(
      'query',
      z.object({
        full: z.stringbool().default(true).exactOptional(),
        cursor: z.string().min(1).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/integrations/',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), issue_id: z.string() })),
    sValidator(
      'query',
      z.object({
        cursor: z.string().min(1).exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/integrations/:integration_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        issue_id: z.string(),
        integration_id: z.string(),
      }),
    ),
    sValidator('query', z.object({ action: z.enum(['create', 'link']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/issues/:issue_id/integrations/:integration_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        issue_id: z.string(),
        integration_id: z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        externalIssue: z
          .string()
          .meta({
            description:
              'The identifier or full URL of the existing external issue to link. URL support depends on the selected integration.',
          }),
        repo: z
          .string()
          .meta({
            description:
              'The repository containing the external issue, in owner/name format. Required by GitHub, GitHub Enterprise, and Bitbucket integrations.',
          })
          .exactOptional(),
        comment: z
          .string()
          .meta({
            description:
              'An optional comment to post to the external issue when linking, if supported by the integration.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/issues/:issue_id/integrations/:integration_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        issue_id: z.string(),
        integration_id: z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        title: z.string().meta({ description: 'The title of the external issue to create.' }),
        description: z
          .string()
          .meta({ description: 'The description (body) of the external issue to create.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/issues/:issue_id/integrations/:integration_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        issue_id: z.string(),
        integration_id: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        externalIssue: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/tags/:key/',
    sValidator(
      'param',
      z.object({ issue_id: z.string(), organization_id_or_slug: z.string(), key: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        environment: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/tags/:key/values/',
    sValidator(
      'param',
      z.object({ issue_id: z.string(), organization_id_or_slug: z.string(), key: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        sort: z.enum(['age', 'count', 'date', 'id']).exactOptional(),
        environment: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/shared/issues/:share_id/',
    sValidator('param', z.object({ organization_id_or_slug: z.string(), share_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
