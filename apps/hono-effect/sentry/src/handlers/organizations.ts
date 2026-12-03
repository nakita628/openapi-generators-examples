import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const organizationsHandler = new Hono()
  .get(
    '/organizations/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          query: Schema.optionalKey(Schema.String),
          sortBy: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ detailed: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description: 'The new slug for the organization, which needs to be unique.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'The new name for the organization.' }),
          ),
          isEarlyAdopter: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Specify `true` to opt-in to new features before they're released to the public.",
            }),
          ),
          hideAiFeatures: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Specify `true` to hide AI features from the organization.',
            }),
          ),
          defaultRole: Schema.optionalKey(
            Schema.Literals(['member', 'admin', 'manager', 'owner']).annotate({
              description:
                'The default role new members will receive.\n\n* `member` - Member\n* `admin` - Admin\n* `manager` - Manager\n* `owner` - Owner',
            }),
          ),
          openMembership: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Specify `true` to allow organization members to freely join any team.',
            }),
          ),
          eventsMemberAdmin: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Specify `true` to allow members to delete events (including the delete & discard action) by granting them the `event:admin` scope.',
            }),
          ),
          alertsMemberWrite: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Specify `true` to allow members to create, edit, and delete alert rules by granting them the `alerts:write` scope.',
            }),
          ),
          attachmentsRole: Schema.optionalKey(
            Schema.Literals(['member', 'admin', 'manager', 'owner']).annotate({
              description:
                'The role required to download event attachments, such as native crash reports or log files.\n\n* `member` - Member\n* `admin` - Admin\n* `manager` - Manager\n* `owner` - Owner',
            }),
          ),
          debugFilesRole: Schema.optionalKey(
            Schema.Literals(['member', 'admin', 'manager', 'owner']).annotate({
              description:
                'The role required to download debug information files, ProGuard mappings and source maps.\n\n* `member` - Member\n* `admin` - Admin\n* `manager` - Manager\n* `owner` - Owner',
            }),
          ),
          hasGranularReplayPermissions: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Specify `true` to enable granular replay permissions, allowing per-member access control for replay data.',
            }),
          ),
          replayAccessMembers: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
              description:
                'A list of user IDs who have permission to access replay data. Requires the hasGranularReplayPermissions flag to be true to be enforced.',
            }),
          ),
          avatarType: Schema.optionalKey(
            Schema.Literals(['letter_avatar', 'upload']).annotate({
              description:
                'The type of display picture for the organization.\n\n* `letter_avatar` - Use initials\n* `upload` - Upload an image',
            }),
          ),
          avatar: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The image to upload as the organization avatar, in base64. Required if `avatarType` is `upload`.',
            }),
          ),
          require2FA: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Specify `true` to require and enforce two-factor authentication for all members.',
            }),
          ),
          allowSharedIssues: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Specify `true` to allow sharing of limited details on issues to anonymous users.',
            }),
          ),
          enhancedPrivacy: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Specify `true` to enable enhanced privacy controls to limit personally identifiable information (PII) as well as source code in things like notifications.',
            }),
          ),
          scrapeJavaScript: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Specify `true` to allow Sentry to scrape missing JavaScript source context when possible.',
            }),
          ),
          storeCrashReports: Schema.optionalKey(
            Schema.Literals([0, 1, 5, 10, 20, 50, 100, -1]).annotate({
              description:
                'How many native crash reports (such as Minidumps for improved processing and download in issue details) to store per issue.\n\n* `0` - Disabled\n* `1` - 1 per issue\n* `5` - 5 per issue\n* `10` - 10 per issue\n* `20` - 20 per issue\n* `50` - 50 per issue\n* `100` - 100 per issue\n* `-1` - Unlimited',
            }),
          ),
          allowJoinRequests: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Specify `true` to allow users to request to join your organization.',
            }),
          ),
          dataScrubber: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Specify `true` to require server-side data scrubbing for all projects.',
            }),
          ),
          dataScrubberDefaults: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Specify `true` to apply the default scrubbers to prevent things like passwords and credit cards from being stored for all projects.',
            }),
          ),
          sensitiveFields: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A list of additional global field names to match against when scrubbing data for all projects.',
            }),
          ),
          safeFields: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of global field names which data scrubbers should ignore.',
            }),
          ),
          scrubIPAddresses: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Specify `true` to prevent IP addresses from being stored for new events on all projects.',
            }),
          ),
          relayPiiConfig: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Advanced data scrubbing rules that can be configured for each project as a JSON string. The new rules will only apply to new incoming events. For more details on advanced data scrubbing, see our [full documentation](/security-legal-pii/scrubbing/advanced-datascrubbing/).\n\n> Warning: Calling this endpoint with this field fully overwrites the advanced data scrubbing rules.\n\nBelow is an example of a payload for a set of advanced data scrubbing rules for masking credit card numbers from the log message (equivalent to `[Mask] [Credit card numbers] from [$message]` in the Sentry app) and removing a specific key called `foo` (equivalent to `[Remove] [Anything] from [extra.foo]` in the Sentry app):\n```json\n{\n    relayPiiConfig: "{\\"rules":{\\"0\\":{\\"type\\":\\"creditcard\\",\\"redaction\\":{\\"method\\":\\"mask\\"}},\\"1\\":{\\"type\\":\\"anything\\",\\"redaction\\":{\\"method\\":\\"remove\\"}}},\\"applications\\":{\\"$message\\":[\\"0\\"],\\"extra.foo\\":[\\"1\\"]}}"\n}\n```\n        ',
            }),
          ),
          trustedRelays: Schema.optionalKey(
            Schema.Array(Schema.Record(Schema.String, Schema.Unknown)).annotate({
              description:
                'A list of local Relays (the name, public key, and description as a JSON) registered for the organization. This feature is only available for organizations on the Business and Enterprise plans. Read more about Relay [here](/product/relay/).\n\n                                          Below is an example of a list containing a single local Relay registered for the organization:\n                                          ```json\n                                          {\n                                            trustedRelays: [\n                                                {\n                                                    name: "my-relay",\n                                                    publicKey: "eiwr9fdruw4erfh892qy4493reyf89ur34wefd90h",\n                                                    description: "Configuration for my-relay."\n                                                }\n                                            ]\n                                          }\n                                          ```\n                                          ',
            }),
          ),
          relayDsnEndpoint: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'A Relay base URL to use when displaying Client Key DSNs for this organization.',
            }),
          ),
          issueAlertsThreadFlag: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Specify `true` to allow the Sentry Slack integration to post replies in threads for an Issue Alert notification. Requires a Slack integration.',
            }),
          ),
          metricAlertsThreadFlag: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Specify `true` to allow the Sentry Slack integration to post replies in threads for a Metric Alert notification. Requires a Slack integration.',
            }),
          ),
          cancelDeletion: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Specify `true` to restore an organization that is pending deletion.',
            }),
          ),
          apdexThreshold: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Deprecated. Response-time threshold in milliseconds previously used to compute Apdex.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/agents/conversations/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Union([
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt()),
                    Schema.String,
                  ]),
                ),
              ),
            ),
          ),
          environment: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          statsPeriod: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          query: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(
            Schema.Literals([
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
            ]),
          ),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/agents/conversations/:conversation_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, conversation_id: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Union([
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt()),
                    Schema.String,
                  ]),
                ),
              ),
            ),
          ),
          environment: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          statsPeriod: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/artifactbundle/assemble/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            projects: Schema.Array(Schema.String).annotate({
              description: 'The IDs or slugs of the projects the bundle belongs to.',
            }),
            checksum: Schema.String.check(Schema.isPattern(/^[0-9a-f]{40}$/)).annotate({
              description: 'The SHA-1 checksum of the whole bundle.',
            }),
            chunks: Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9a-f]{40}$/))).annotate({
              description:
                "The SHA-1 checksums of the bundle's chunks, in order. Upload missing chunks with the chunk upload endpoint. Send an empty list to poll the bundle's state.",
            }),
            version: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^[^\/]+$/)).annotate({
                description: 'The release to associate the bundle with.',
              }),
            ),
            dist: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The distribution to associate the bundle with. Requires `version`.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['projects', 'checksum', 'chunks', 'version', 'dist'].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/available-actions/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/chunk-upload/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/chunk-upload/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
            ),
          ).annotate({
            description:
              'The chunks to upload. Name each part after the SHA-1 checksum of its uncompressed content. Repeat the field for each chunk, up to `chunksPerRequest` per request.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/code-mappings/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integrationId: Schema.optionalKey(Schema.String),
          project: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/code-mappings/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The ID of a repository belonging to the installed integration.',
          }),
          project_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The ID of the project to associate with the code mapping.',
          }),
          stack_root: Schema.String.check(Schema.isPattern(/^[^\s'\"]+$/)).annotate({
            description: 'The path prefix to replace in stack trace filenames.',
          }),
          source_root: Schema.String.check(Schema.isPattern(/^[^\s'\"]+$/)).annotate({
            description: 'The repository path prefix to substitute for the stack trace prefix.',
          }),
          integration_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The ID of the installed integration that provides the repository.',
          }),
          default_branch: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(^(?![\/]))([\w\.\/-]+)(?<![\/])$/)).annotate({
              description:
                'The default branch to use when resolving source files. May be empty for Perforce.',
            }),
          ),
        }).annotate({
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/code-mappings/:config_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          config_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The ID of a repository belonging to the installed integration.',
          }),
          project_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The ID of the project to associate with the code mapping.',
          }),
          stack_root: Schema.String.check(Schema.isPattern(/^[^\s'\"]+$/)).annotate({
            description: 'The path prefix to replace in stack trace filenames.',
          }),
          source_root: Schema.String.check(Schema.isPattern(/^[^\s'\"]+$/)).annotate({
            description: 'The repository path prefix to substitute for the stack trace prefix.',
          }),
          default_branch: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(^(?![\/]))([\w\.\/-]+)(?<![\/])$/)).annotate({
              description:
                'The default branch to use when resolving source files. May be empty for Perforce.',
            }),
          ),
        }).annotate({
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/code-mappings/:config_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          config_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/code-mappings/bulk/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]).annotate({
            description: 'The ID or slug of the project to configure.',
          }),
          repository: Schema.String.annotate({
            description: 'The repository name as it appears in Sentry.',
          }),
          mappings: Schema.Array(
            Schema.Struct({
              stack_root: Schema.String.check(Schema.isPattern(/^[^\s'\"]+$/)).annotate({
                description:
                  'The path prefix to strip from matching stack frame filenames before adding sourceRoot.',
              }),
              source_root: Schema.String.check(Schema.isPattern(/^[^\s'\"]+$/)).annotate({
                description:
                  'The repository path prefix that replaces stackRoot. For example, /app/pkg/file.py with stackRoot=/app/ and sourceRoot=src/ resolves to src/pkg/file.py.',
              }),
            }),
          ).annotate({
            description: 'One or more stack-root and source-root mappings (maximum 300).',
          }),
          provider: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional repository provider used to disambiguate or find the repository. If no matching Sentry repository exists, the repository is created after the provider confirms it exists.',
            }),
          ),
          default_branch: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(^(?![\/]))([\w\.\/-]+)(?<![\/])$/)).annotate({
              description:
                'The repository branch to use; inferred from the integration when omitted.',
            }),
          ),
        }).annotate({
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/codeowners-associations/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          provider: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/config/integrations/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ providerKey: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/dashboards/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'excludeFavorites',
                    'excludePrebuilt',
                    'onlyFavorites',
                    'onlyPrebuilt',
                    'owned',
                    'shared',
                    'showHidden',
                  ]),
                ),
              ),
            ),
          ),
          query: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          pin: Schema.optionalKey(Schema.Literal('favorites')),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/dashboards/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          title: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The user defined title for this dashboard.' }),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: "A dashboard's unique id." }),
          ),
          widgets: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'ID of an existing widget. Omit it to create a new widget.',
                  }),
                ),
                title: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 255, {
                      expected: 'a string of at most 255 characters',
                    }),
                  ).annotate({ description: 'Title of the widget.' }),
                ),
                description: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Description of the widget.',
                  }),
                ),
                thresholds: Schema.optionalKey(
                  Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown)).annotate({
                    description: "Thresholds that color the widget's values.",
                  }),
                ),
                display_type: Schema.optionalKey(
                  Schema.Literals([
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
                  ]).annotate({
                    description:
                      'How the widget is displayed, such as line, area, bar, table or big_number.\n\n* `line`\n* `area`\n* `bar`\n* `table`\n* `big_number`\n* `details`\n* `categorical_bar`\n* `wheel`\n* `rage_and_dead_clicks`\n* `server_tree`\n* `text`\n* `agents_traces_table`\n* `heatmap`',
                  }),
                ),
                interval: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 10, {
                      expected: 'a string of at most 10 characters',
                    }),
                  ).annotate({ description: "Time interval for the widget's series, such as 5m." }),
                ),
                queries: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.String),
                      fields: Schema.optionalKey(Schema.Array(Schema.String)),
                      aggregates: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
                      transformations: Schema.optionalKey(
                        Schema.Record(Schema.String, Schema.Array(Schema.String)),
                      ),
                      columns: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
                      field_aliases: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
                      name: Schema.optionalKey(Schema.String),
                      conditions: Schema.optionalKey(Schema.String),
                      orderby: Schema.optionalKey(Schema.String),
                      is_hidden: Schema.optionalKey(Schema.Boolean),
                      on_demand_extraction: Schema.optionalKey(
                        Schema.Struct({
                          extraction_state: Schema.optionalKey(Schema.String),
                          enabled: Schema.optionalKey(Schema.Boolean),
                        }).annotate({
                          description:
                            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                        }),
                      ),
                      on_demand_extraction_disabled: Schema.optionalKey(Schema.Boolean),
                      selected_aggregate: Schema.optionalKey(
                        Schema.NullOr(Schema.Number.check(Schema.isInt())),
                      ),
                      linked_dashboards: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.Array(
                            Schema.Struct({
                              field: Schema.String,
                              dashboard_id: Schema.String,
                            }).annotate({
                              description:
                                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                            }),
                          ),
                        ),
                      ),
                    }).annotate({
                      description:
                        'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                    }),
                  ).annotate({ description: "Queries that provide the widget's data." }),
                ),
                widget_type: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Literals([
                      'discover',
                      'issue',
                      'metrics',
                      'error-events',
                      'transaction-like',
                      'spans',
                      'logs',
                      'tracemetrics',
                      'preprod-app-size',
                    ]),
                  ).annotate({
                    description:
                      'Dataset the widget queries, such as error-events, spans, logs or issue.\n\n* `discover`\n* `issue`\n* `metrics`\n* `error-events`\n* `transaction-like`\n* `spans`\n* `logs`\n* `tracemetrics`\n* `preprod-app-size`',
                  }),
                ),
                limit: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
                  ).annotate({ description: 'Maximum number of series or rows the widget shows.' }),
                ),
                layout: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Struct({
                      x: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(5),
                      ).annotate({ description: 'Column position (0-indexed).' }),
                      y: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0),
                      ).annotate({ description: 'Row position (0-indexed).' }),
                      w: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1),
                        Schema.isLessThanOrEqualTo(6),
                      ).annotate({ description: 'Width in grid columns (1-6).' }),
                      h: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1),
                      ).annotate({ description: 'Height in grid rows.' }),
                    }).annotate({
                      description:
                        'Widget grid layout position and dimensions for dashboard creation.\n\nThe dashboard uses a 6-column grid. Required keys: x, y, w, h.\nConstraints: x (0-5), y (>= 0), w (1-6), h (>= 1), and x + w <= 6.',
                    }),
                  ),
                ),
                axis_range: Schema.optionalKey(
                  Schema.NullOr(Schema.Literals(['auto', 'dataMin'])).annotate({
                    description: 'Y-axis range: auto or dataMin.\n\n* `auto`\n* `dataMin`',
                  }),
                ),
                legend_type: Schema.optionalKey(
                  Schema.NullOr(Schema.Literals(['default', 'breakdown'])).annotate({
                    description:
                      'Legend style: default or breakdown.\n\n* `default`\n* `breakdown`',
                  }),
                ),
              }).annotate({
                description:
                  'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
              }),
            ).annotate({ description: 'A json list of widgets saved in this dashboard.' }),
          ),
          projects: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description: 'The saved projects filter for this dashboard.',
            }),
          ),
          environment: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'The saved environment filter for this dashboard.',
            }),
          ),
          period: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The saved time range period for this dashboard.',
            }),
          ),
          start: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'The saved start time for this dashboard.' }),
          ),
          end: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'The saved end time for this dashboard.' }),
          ),
          filters: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description: 'The saved filters for this dashboard.',
            }),
          ),
          utc: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Setting that lets you display saved time range for this dashboard in UTC.',
            }),
          ),
          permissions: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                is_editable_by_everyone: Schema.Boolean.annotate({
                  description: 'Whether the dashboard is editable by everyone.',
                }),
                teams_with_edit_access: Schema.optionalKey(
                  Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                    description: 'List of team IDs that have edit access to a dashboard.',
                  }),
                ),
              }).annotate({
                description:
                  'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
              }),
            ).annotate({ description: 'Permissions that restrict users from editing dashboards' }),
          ),
          query_priority: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['normal', 'faster'])).annotate({
              description: 'The query priority\n\n* `normal`\n* `faster`',
            }),
          ),
          is_favorited: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Favorite the dashboard automatically for the request user' }),
        }).annotate({
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/dashboards/:dashboard_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          dashboard_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/dashboards/:dashboard_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          dashboard_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({ description: "A dashboard's unique id." }),
          ),
          title: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'The user-defined dashboard title.' }),
          ),
          widgets: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'ID of an existing widget. Omit it to create a new widget.',
                  }),
                ),
                title: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 255, {
                      expected: 'a string of at most 255 characters',
                    }),
                  ).annotate({ description: 'Title of the widget.' }),
                ),
                description: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Description of the widget.',
                  }),
                ),
                thresholds: Schema.optionalKey(
                  Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown)).annotate({
                    description: "Thresholds that color the widget's values.",
                  }),
                ),
                display_type: Schema.optionalKey(
                  Schema.Literals([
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
                  ]).annotate({
                    description:
                      'How the widget is displayed, such as line, area, bar, table or big_number.\n\n* `line`\n* `area`\n* `bar`\n* `table`\n* `big_number`\n* `details`\n* `categorical_bar`\n* `wheel`\n* `rage_and_dead_clicks`\n* `server_tree`\n* `text`\n* `agents_traces_table`\n* `heatmap`',
                  }),
                ),
                interval: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 10, {
                      expected: 'a string of at most 10 characters',
                    }),
                  ).annotate({ description: "Time interval for the widget's series, such as 5m." }),
                ),
                queries: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.String),
                      fields: Schema.optionalKey(Schema.Array(Schema.String)),
                      aggregates: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
                      transformations: Schema.optionalKey(
                        Schema.Record(Schema.String, Schema.Array(Schema.String)),
                      ),
                      columns: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
                      field_aliases: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
                      name: Schema.optionalKey(Schema.String),
                      conditions: Schema.optionalKey(Schema.String),
                      orderby: Schema.optionalKey(Schema.String),
                      is_hidden: Schema.optionalKey(Schema.Boolean),
                      on_demand_extraction: Schema.optionalKey(
                        Schema.Struct({
                          extraction_state: Schema.optionalKey(Schema.String),
                          enabled: Schema.optionalKey(Schema.Boolean),
                        }).annotate({
                          description:
                            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                        }),
                      ),
                      on_demand_extraction_disabled: Schema.optionalKey(Schema.Boolean),
                      selected_aggregate: Schema.optionalKey(
                        Schema.NullOr(Schema.Number.check(Schema.isInt())),
                      ),
                      linked_dashboards: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.Array(
                            Schema.Struct({
                              field: Schema.String,
                              dashboard_id: Schema.String,
                            }).annotate({
                              description:
                                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                            }),
                          ),
                        ),
                      ),
                    }).annotate({
                      description:
                        'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                    }),
                  ).annotate({ description: "Queries that provide the widget's data." }),
                ),
                widget_type: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Literals([
                      'discover',
                      'issue',
                      'metrics',
                      'error-events',
                      'transaction-like',
                      'spans',
                      'logs',
                      'tracemetrics',
                      'preprod-app-size',
                    ]),
                  ).annotate({
                    description:
                      'Dataset the widget queries, such as error-events, spans, logs or issue.\n\n* `discover`\n* `issue`\n* `metrics`\n* `error-events`\n* `transaction-like`\n* `spans`\n* `logs`\n* `tracemetrics`\n* `preprod-app-size`',
                  }),
                ),
                limit: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
                  ).annotate({ description: 'Maximum number of series or rows the widget shows.' }),
                ),
                layout: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Struct({
                      x: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(5),
                      ).annotate({ description: 'Column position (0-indexed).' }),
                      y: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0),
                      ).annotate({ description: 'Row position (0-indexed).' }),
                      w: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1),
                        Schema.isLessThanOrEqualTo(6),
                      ).annotate({ description: 'Width in grid columns (1-6).' }),
                      h: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1),
                      ).annotate({ description: 'Height in grid rows.' }),
                      min_h: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1),
                      ).annotate({ description: 'Minimum height in grid rows.' }),
                    }).annotate({
                      description:
                        'Widget grid layout position and dimensions.\n\nThe dashboard uses a 6-column grid. Required keys: x, y, w, h, minH.\nConstraints: x (0-5), y (>= 0), w (1-6), h (>= 1), minH (>= 1), and x + w <= 6.',
                    }),
                  ).annotate({
                    description: 'Position and size of the widget on the dashboard grid.',
                  }),
                ),
                axis_range: Schema.optionalKey(
                  Schema.NullOr(Schema.Literals(['auto', 'dataMin'])).annotate({
                    description: 'Y-axis range: auto or dataMin.\n\n* `auto`\n* `dataMin`',
                  }),
                ),
                legend_type: Schema.optionalKey(
                  Schema.NullOr(Schema.Literals(['default', 'breakdown'])).annotate({
                    description:
                      'Legend style: default or breakdown.\n\n* `default`\n* `breakdown`',
                  }),
                ),
              }).annotate({
                description:
                  'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
              }),
            ).annotate({ description: 'A json list of widgets saved in this dashboard.' }),
          ),
          projects: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description: 'The saved projects filter for this dashboard.',
            }),
          ),
          environment: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'The saved environment filter for this dashboard.',
            }),
          ),
          period: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The saved time range period for this dashboard.',
            }),
          ),
          start: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'The saved start time for this dashboard.' }),
          ),
          end: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'The saved end time for this dashboard.' }),
          ),
          filters: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description: 'The saved filters for this dashboard.',
            }),
          ),
          utc: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Setting that lets you display saved time range for this dashboard in UTC.',
            }),
          ),
          permissions: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                is_editable_by_everyone: Schema.Boolean.annotate({
                  description: 'Whether the dashboard is editable by everyone.',
                }),
                teams_with_edit_access: Schema.optionalKey(
                  Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                    description: 'List of team IDs that have edit access to a dashboard.',
                  }),
                ),
              }).annotate({
                description:
                  'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
              }),
            ).annotate({ description: 'Permissions that restrict users from editing dashboards' }),
          ),
          query_priority: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['normal', 'faster'])).annotate({
              description: 'The query priority\n\n* `normal`\n* `faster`',
            }),
          ),
        }).annotate({
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/dashboards/:dashboard_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          dashboard_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/dashboards/:dashboard_id/revisions/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          dashboard_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/dashboards/:dashboard_id/revisions/:revision_id/restore/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          dashboard_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          revision_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/detectors/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Union([
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt()),
                    Schema.String,
                  ]),
                ),
              ),
            ),
          ),
          query: Schema.optionalKey(Schema.String),
          sortBy: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          type: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          enabled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/detectors/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Union([
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt()),
                    Schema.String,
                  ]),
                ),
              ),
            ),
          ),
          query: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.Boolean.annotate({
            description: 'Whether to enable or disable the monitors',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/detectors/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Union([
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt()),
                    Schema.String,
                  ]),
                ),
              ),
            ),
          ),
          query: Schema.optionalKey(Schema.String),
          sortBy: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/detectors/:detector_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          detector_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/detectors/:detector_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          detector_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 200, {
                  expected: 'a string of at most 200 characters',
                }),
              ).annotate({ description: 'Name of the monitor.' }),
            ),
            type: Schema.optionalKey(Schema.Literal('error')),
            workflowIds: Schema.optionalKey(
              Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                description:
                  "The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs.",
              }),
            ),
            dataSources: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  Schema.Struct({
                    query_type: Schema.optionalKey(Schema.Literal(0)),
                    dataset: Schema.Literal('events'),
                    query: Schema.String.annotate({
                      description: 'A search query to filter the events, such as `is:unresolved`.',
                    }),
                    aggregate: Schema.Literals([
                      'count()',
                      'count_unique(user)',
                      'count_unique(dist)',
                      'count_unique(release)',
                      'count_unique(tags[sentry:user])',
                      'count_unique(tags[sentry:dist])',
                      'count_unique(tags[sentry:release])',
                    ]),
                    time_window: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The time window to aggregate over, in seconds.',
                    }),
                    environment: Schema.NullOr(Schema.String),
                    event_types: Schema.Array(Schema.Literals(['error', 'default'])).check(
                      Schema.isMinLength(1),
                      Schema.isMaxLength(2),
                    ),
                    extrapolation_mode: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  }).annotate({ description: 'Counts error events or the users they affect.' }),
                  Schema.Struct({
                    query_type: Schema.optionalKey(Schema.Literal(1)),
                    dataset: Schema.Literal('events_analytics_platform'),
                    query: Schema.String.annotate({
                      description: 'A search query to filter the events, such as `is:unresolved`.',
                    }),
                    aggregate: Schema.String.check(
                      Schema.isPattern(
                        /^(?:count|count_unique|avg|p50|p75|p90|p95|p99|p100|max|min|sum|epm|failure_count|failure_rate|eps|apdex|user_misery|performance_score|opportunity_score)\(.*\)$/,
                      ),
                    ),
                    time_window: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The time window to aggregate over, in seconds.',
                    }),
                    environment: Schema.NullOr(Schema.String),
                    event_types: Schema.Array(Schema.Literal('trace_item_span')).check(
                      Schema.isBetweenLength(1, 1),
                    ),
                    extrapolation_mode: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  }).annotate({
                    description:
                      'Aggregates span attributes, such as `p95(span.duration)`. To query transaction spans, add `is_transaction:true` to `query`.',
                  }),
                  Schema.Struct({
                    query_type: Schema.optionalKey(Schema.Literal(1)),
                    dataset: Schema.Literal('events_analytics_platform'),
                    query: Schema.String.annotate({
                      description: 'A search query to filter the events, such as `is:unresolved`.',
                    }),
                    aggregate: Schema.String.check(
                      Schema.isPattern(
                        /^(?:count|count_unique|avg|p50|p75|p90|p95|p99|max|min|sum)\(.*\)$/,
                      ),
                    ),
                    time_window: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The time window to aggregate over, in seconds.',
                    }),
                    environment: Schema.NullOr(Schema.String),
                    event_types: Schema.Array(Schema.Literal('trace_item_log')).check(
                      Schema.isBetweenLength(1, 1),
                    ),
                    extrapolation_mode: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  }).annotate({
                    description: 'Aggregates log attributes, such as `count(message)`.',
                  }),
                  Schema.Struct({
                    query_type: Schema.optionalKey(Schema.Literal(1)),
                    dataset: Schema.Literal('events_analytics_platform'),
                    query: Schema.String.annotate({
                      description: 'A search query to filter the events, such as `is:unresolved`.',
                    }),
                    aggregate: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:avg|avg_if|count|count_if|count_unique|count_unique_if|max|max_if|min|min_if|opportunity_score|p50|p50_if|p75|p75_if|p90|p90_if|p95|p95_if|p99|p99_if|per_minute|per_minute_if|per_second|per_second_if|performance_score|sum|sum_if)\(.*\)|equation\|.+)$/,
                      ),
                    ),
                    time_window: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The time window to aggregate over, in seconds.',
                    }),
                    environment: Schema.NullOr(Schema.String),
                    event_types: Schema.Array(Schema.Literal('trace_item_metric')).check(
                      Schema.isBetweenLength(1, 1),
                    ),
                    extrapolation_mode: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  }).annotate({
                    description:
                      'Aggregates an application metric. The function arguments name the metric, its type, and its unit, such as `per_second(value,metric_name,counter,-)`. An `equation|` prefix combines several aggregates.',
                  }),
                  Schema.Struct({
                    query_type: Schema.optionalKey(Schema.Literal(2)),
                    dataset: Schema.Literal('metrics'),
                    query: Schema.String.annotate({
                      description: 'A search query to filter the events, such as `is:unresolved`.',
                    }),
                    aggregate: Schema.String.check(
                      Schema.isPattern(
                        /^percentage\([ ]*(sessions_crashed|users_crashed)[ ]*,[ ]*(sessions|users)[ ]*\)/,
                      ),
                    ),
                    time_window: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The time window to aggregate over, in seconds.',
                    }),
                    environment: Schema.NullOr(Schema.String),
                    event_types: Schema.Array(Schema.String).annotate({
                      description: 'Ignored for this dataset. Send an empty list.',
                    }),
                    extrapolation_mode: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  }).annotate({
                    description:
                      'Measures the percentage of crashed sessions or users, such as `percentage(sessions_crashed, sessions) AS _crash_rate_alert_aggregate`.',
                  }),
                ]),
              ).annotate({
                description:
                  '\n            The data sources for the metric monitor to use based on what you want to measure.\n\n            The schema of each data source lists the `aggregate` values that its `dataset` and\n            `eventTypes` accept.\n\n            `timeWindow` is measured in seconds. Cron Monitors use schedules instead of this field.\n            Legacy metric alert rules expressed this value in minutes, so multiply a legacy value\n            by 60 when migrating it to a monitor. For example, a legacy 5-minute window becomes\n            `"timeWindow": 300`.\n\n            **Number of Errors Metric Monitor**\n            - `eventTypes`: Any of `error` or `default`.\n            ```json\n                [\n                    {\n                        "aggregate": "count()",\n                        "dataset" : "events",\n                        "environment": "prod",\n                        "eventTypes": ["default", "error"],\n                        "query": "is:unresolved",\n                        "queryType": 0,\n                        "timeWindow": 3600\n                    }\n                ]\n            ```\n\n            **Users Experiencing Errors Metric Monitor**\n            - `eventTypes`: Any of `error` or `default`.\n            ```json\n                [\n                    {\n                        "aggregate": "count_unique(tags[sentry:user])",\n                        "dataset" : "events",\n                        "environment": "prod",\n                        "eventTypes": ["default", "error"],\n                        "query": "is:unresolved",\n                        "queryType": 0,\n                        "timeWindow": 3600\n                    }\n                ]\n            ```\n\n\n            **Throughput Metric Monitor**\n            ```json\n                [\n                    {\n                        "aggregate":"count(span.duration)",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Duration Metric Monitor**\n            ```json\n                [\n                    {\n                        "aggregate":"p95(span.duration)",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Failure Rate Metric Monitor**\n            ```json\n                [\n                    {\n                        "aggregate":"failure_rate()",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Largest Contentful Paint Metric Monitor**\n            - `dataset`: Use `events_analytics_platform`. To query transaction spans, add `is_transaction:true` to `query`.\n            - `aggregate`: Valid values are `avg(measurements.lcp)`, `p50(measurements.lcp)`, `p75(measurements.lcp)`, `p95(measurements.lcp)`, `p99(measurements.lcp)`, and `p100(measurements.lcp)`.\n\n            ```json\n                [\n                    {\n                        "aggregate":"p95(measurements.lcp)",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"is_transaction:true",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Custom Metric Monitor**\n            - `dataset`: Use `events_analytics_platform`. To query transaction spans, add `is_transaction:true` to `query`.\n            - `aggregate`: Valid values are:\n            `avg(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p50(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p75(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p95(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p99(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p100(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `failure_rate()`\n            `apdex(x)`, where `x` is the value of the Apdex score.\n            `count()`\n\n            ```json\n            [\n                {\n                    "aggregate": "p75(measurements.ttfb)",\n                    "dataset": "events_analytics_platform",\n                    "environment": "prod",\n                    "queryType": 1,\n                    "eventTypes": ["trace_item_span"],\n                    "query": "is_transaction:true",\n                    "timeWindow": 3600,\n                    "extrapolationMode": "unknown"\n                }\n            ]\n            ```\n',
              }),
            ),
            config: Schema.optionalKey(
              Schema.StructWithRest(Schema.Struct({}), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
            ),
            conditionGroup: Schema.optionalKey(
              Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown)),
            ),
            owner: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
              }),
            ),
            description: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'A description of the monitor. Will be used in the resulting issue.',
              }),
            ),
            enabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Set to False if you want to disable the monitor.',
              }),
            ),
            fingerprintingRules: Schema.optionalKey(Schema.NullOr(Schema.String)),
            resolveAge: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description:
                  "Automatically resolve an issue if it hasn't been seen for this many hours. Set to `0` to disable auto-resolve.",
              }),
            ),
          }).annotate({
            description:
              'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
          }),
          Schema.Struct({
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 200, {
                  expected: 'a string of at most 200 characters',
                }),
              ).annotate({ description: 'Name of the monitor.' }),
            ),
            type: Schema.optionalKey(Schema.Literal('metric_issue')),
            workflowIds: Schema.optionalKey(
              Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                description:
                  "The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs.",
              }),
            ),
            dataSources: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  query_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  dataset: Schema.String,
                  query: Schema.String,
                  aggregate: Schema.String,
                  time_window: Schema.Number.check(Schema.isInt()),
                  environment: Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 64, {
                        expected: 'a string of at most 64 characters',
                      }),
                    ),
                  ),
                  event_types: Schema.Array(Schema.String),
                  group_by: Schema.optionalKey(
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 200, {
                          expected: 'a string of at most 200 characters',
                        }),
                      ),
                    ),
                  ),
                  extrapolation_mode: Schema.optionalKey(Schema.NullOr(Schema.String)),
                }).annotate({
                  description:
                    'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                }),
              ),
            ),
            config: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    comparisonDelta: Schema.optionalKey(
                      Schema.Literals([300, 900, 3600, 86400, 604800, 2592000]),
                    ),
                    detectionType: Schema.Literal('static'),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['comparisonDelta', 'detectionType'].includes(key),
                      ),
                    ),
                  )
                  .annotate({ description: 'A representation of a metric detector config dict' }),
                Schema.StructWithRest(
                  Schema.Struct({
                    comparisonDelta: Schema.optionalKey(
                      Schema.Literals([300, 900, 3600, 86400, 604800, 2592000]),
                    ),
                    detectionType: Schema.Literal('percent'),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['comparisonDelta', 'detectionType'].includes(key),
                      ),
                    ),
                  )
                  .annotate({ description: 'A representation of a metric detector config dict' }),
                Schema.StructWithRest(
                  Schema.Struct({
                    comparisonDelta: Schema.optionalKey(
                      Schema.Literals([300, 900, 3600, 86400, 604800, 2592000]),
                    ),
                    detectionType: Schema.Literal('dynamic'),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['comparisonDelta', 'detectionType'].includes(key),
                      ),
                    ),
                  )
                  .annotate({ description: 'A representation of a metric detector config dict' }),
              ]),
            ),
            conditionGroup: Schema.optionalKey(
              Schema.Struct({
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                logicType: Schema.Literals(['any', 'any-short', 'all', 'none']).annotate({
                  description: '* `any`\n* `any-short`\n* `all`\n* `none`',
                }),
                conditions: Schema.Array(
                  Schema.Union([
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      conditionResult: Schema.Literals([0, 50, 75]),
                      type: Schema.Literals(['gt', 'lt', 'gte', 'lte']),
                      comparison: Schema.Number,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      conditionResult: Schema.Literals([0, 50, 75]),
                      type: Schema.Literal('anomaly_detection'),
                      comparison: Schema.StructWithRest(
                        Schema.Struct({
                          sensitivity: Schema.Literals(['low', 'medium', 'high']),
                          seasonality: Schema.Literals([
                            'auto',
                            'hourly',
                            'daily',
                            'weekly',
                            'hourly_daily',
                            'hourly_weekly',
                            'hourly_daily_weekly',
                            'daily_weekly',
                          ]),
                          thresholdType: Schema.Literals([0, 1, 2]),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['sensitivity', 'seasonality', 'thresholdType'].includes(key),
                          ),
                        ),
                      ),
                    }),
                  ]),
                ),
              }).annotate({
                description:
                  'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
              }),
            ),
            owner: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
              }),
            ),
            description: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'A description of the monitor. Will be used in the resulting issue.',
              }),
            ),
            enabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Set to False if you want to disable the monitor.',
              }),
            ),
          }).annotate({
            description:
              'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
          }),
          Schema.Struct({
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 200, {
                  expected: 'a string of at most 200 characters',
                }),
              ).annotate({ description: 'Name of the monitor.' }),
            ),
            type: Schema.optionalKey(Schema.Literal('monitor_check_in_failure')),
            workflowIds: Schema.optionalKey(
              Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                description:
                  "The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs.",
              }),
            ),
            dataSources: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 128, {
                        expected: 'a string of at most 128 characters',
                      }),
                    ).annotate({ description: 'Name of the monitor. Used for notifications.' }),
                  ),
                  slug: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({
                      description: 'Uniquely identifies your monitor within your organization.',
                    }),
                  ),
                  status: Schema.optionalKey(Schema.String),
                  owner: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  is_muted: Schema.optionalKey(Schema.Boolean),
                  config: Schema.Record(Schema.String, Schema.Unknown),
                }).annotate({
                  description:
                    'Data source validator for cron monitors.\n\nThis handles creating/updating the Monitor when a detector is created/updated.',
                }),
              ),
            ),
            config: Schema.optionalKey(Schema.Struct({})),
            conditionGroup: Schema.optionalKey(
              Schema.Struct({
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                logicType: Schema.Literals(['any', 'any-short', 'all', 'none']).annotate({
                  description: '* `any`\n* `any-short`\n* `all`\n* `none`',
                }),
                conditions: Schema.optionalKey(Schema.Array(Schema.Unknown)),
              })
                .annotate({
                  description:
                    'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                })
                .annotate({
                  description:
                    '\n            Issue detection configuration for when to create an issue and at what priority level.\n\n\n            - `logicType`: `any`\n            - `type`: Any of `gt` (greater than), `gte` (greater than or equal), `lt` (less than), `lte` (less than or equal), or `anomaly_detection` (dynamic)\n            - `comparison`: Any positive integer. This is threshold that must be crossed for the monitor to create an issue, e.g. "Create a metric issue when there are more than 5 unresolved error events".\n                - If creating a **change** monitor, `comparison` is the current value as a percentage of the value `comparisonDelta` seconds earlier, not the size of the change. For example, use `120` with `gt` for 20% higher, or `70` with `lt` for 30% lower.\n                - If creating a **dynamic** monitor, see the options below.\n                    - `seasonality`: `auto`\n                    - `sensitivity`: Level of responsiveness. Options are one of `low`, `medium`, or `high`\n                    - `thresholdType`: If you want to be alerted to anomalies that are moving above, below, or in both directions in relation to your threshold.\n                        - `0`: Above\n                        - `1`: Below\n                        - `2`: Above and below\n\n            - `conditionResult`: The issue state change when the threshold is crossed.\n                - `75`: High priority\n                - `50`: Low priority\n                - `0`: Resolved\n\n\n            **Threshold Monitor**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "gt",\n                        "comparison": 10,\n                        "conditionResult": 75\n                    },\n                    {\n                        "type": "lte",\n                        "comparison": 10,\n                        "conditionResult": 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Change Monitor** (20% higher than `comparisonDelta` seconds earlier)\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "gt",\n                        "comparison": 120,\n                        "conditionResult": 75\n                    },\n                    {\n                        "type": "lte",\n                        "comparison": 120,\n                        "conditionResult": 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Threshold Monitor with Medium Priority**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        type: "gt",\n                        comparison: 5,\n                        conditionResult: 75\n                    },\n                    {\n                        type: "gt",\n                        comparison: 2,\n                        conditionResult: 50\n                    },\n                    {\n                        type: "lte",\n                        comparison: 2,\n                        conditionResult: 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Dynamic Monitor**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "anomaly_detection",\n                        "comparison": {\n                            "seasonality": "auto",\n                            "sensitivity": "medium",\n                            "thresholdType": 2\n                        },\n                        "conditionResult": 75\n                    }\n                ],\n                "actions": []\n            ```\n        ',
                }),
            ),
            owner: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
              }),
            ),
            description: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'A description of the monitor. Will be used in the resulting issue.',
              }),
            ),
            enabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Set to False if you want to disable the monitor.',
              }),
            ),
          }).annotate({
            description:
              'Validator for monitor incident detection configuration.\n\nThis is a lightweight validator that delegates Monitor creation/update to the\ndata_source field (MonitorDataSourceValidator).',
          }),
          Schema.Struct({
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 200, {
                  expected: 'a string of at most 200 characters',
                }),
              ).annotate({ description: 'Name of the monitor.' }),
            ),
            type: Schema.optionalKey(Schema.Literal('preprod_size_analysis')),
            workflowIds: Schema.optionalKey(
              Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                description:
                  "The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs.",
              }),
            ),
            dataSources: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  Schema.Struct({
                    query_type: Schema.optionalKey(Schema.Literal(0)),
                    dataset: Schema.Literal('events'),
                    query: Schema.String.annotate({
                      description: 'A search query to filter the events, such as `is:unresolved`.',
                    }),
                    aggregate: Schema.Literals([
                      'count()',
                      'count_unique(user)',
                      'count_unique(dist)',
                      'count_unique(release)',
                      'count_unique(tags[sentry:user])',
                      'count_unique(tags[sentry:dist])',
                      'count_unique(tags[sentry:release])',
                    ]),
                    time_window: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The time window to aggregate over, in seconds.',
                    }),
                    environment: Schema.NullOr(Schema.String),
                    event_types: Schema.Array(Schema.Literals(['error', 'default'])).check(
                      Schema.isMinLength(1),
                      Schema.isMaxLength(2),
                    ),
                    extrapolation_mode: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  }).annotate({ description: 'Counts error events or the users they affect.' }),
                  Schema.Struct({
                    query_type: Schema.optionalKey(Schema.Literal(1)),
                    dataset: Schema.Literal('events_analytics_platform'),
                    query: Schema.String.annotate({
                      description: 'A search query to filter the events, such as `is:unresolved`.',
                    }),
                    aggregate: Schema.String.check(
                      Schema.isPattern(
                        /^(?:count|count_unique|avg|p50|p75|p90|p95|p99|p100|max|min|sum|epm|failure_count|failure_rate|eps|apdex|user_misery|performance_score|opportunity_score)\(.*\)$/,
                      ),
                    ),
                    time_window: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The time window to aggregate over, in seconds.',
                    }),
                    environment: Schema.NullOr(Schema.String),
                    event_types: Schema.Array(Schema.Literal('trace_item_span')).check(
                      Schema.isBetweenLength(1, 1),
                    ),
                    extrapolation_mode: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  }).annotate({
                    description:
                      'Aggregates span attributes, such as `p95(span.duration)`. To query transaction spans, add `is_transaction:true` to `query`.',
                  }),
                  Schema.Struct({
                    query_type: Schema.optionalKey(Schema.Literal(1)),
                    dataset: Schema.Literal('events_analytics_platform'),
                    query: Schema.String.annotate({
                      description: 'A search query to filter the events, such as `is:unresolved`.',
                    }),
                    aggregate: Schema.String.check(
                      Schema.isPattern(
                        /^(?:count|count_unique|avg|p50|p75|p90|p95|p99|max|min|sum)\(.*\)$/,
                      ),
                    ),
                    time_window: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The time window to aggregate over, in seconds.',
                    }),
                    environment: Schema.NullOr(Schema.String),
                    event_types: Schema.Array(Schema.Literal('trace_item_log')).check(
                      Schema.isBetweenLength(1, 1),
                    ),
                    extrapolation_mode: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  }).annotate({
                    description: 'Aggregates log attributes, such as `count(message)`.',
                  }),
                  Schema.Struct({
                    query_type: Schema.optionalKey(Schema.Literal(1)),
                    dataset: Schema.Literal('events_analytics_platform'),
                    query: Schema.String.annotate({
                      description: 'A search query to filter the events, such as `is:unresolved`.',
                    }),
                    aggregate: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:avg|avg_if|count|count_if|count_unique|count_unique_if|max|max_if|min|min_if|opportunity_score|p50|p50_if|p75|p75_if|p90|p90_if|p95|p95_if|p99|p99_if|per_minute|per_minute_if|per_second|per_second_if|performance_score|sum|sum_if)\(.*\)|equation\|.+)$/,
                      ),
                    ),
                    time_window: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The time window to aggregate over, in seconds.',
                    }),
                    environment: Schema.NullOr(Schema.String),
                    event_types: Schema.Array(Schema.Literal('trace_item_metric')).check(
                      Schema.isBetweenLength(1, 1),
                    ),
                    extrapolation_mode: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  }).annotate({
                    description:
                      'Aggregates an application metric. The function arguments name the metric, its type, and its unit, such as `per_second(value,metric_name,counter,-)`. An `equation|` prefix combines several aggregates.',
                  }),
                  Schema.Struct({
                    query_type: Schema.optionalKey(Schema.Literal(2)),
                    dataset: Schema.Literal('metrics'),
                    query: Schema.String.annotate({
                      description: 'A search query to filter the events, such as `is:unresolved`.',
                    }),
                    aggregate: Schema.String.check(
                      Schema.isPattern(
                        /^percentage\([ ]*(sessions_crashed|users_crashed)[ ]*,[ ]*(sessions|users)[ ]*\)/,
                      ),
                    ),
                    time_window: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The time window to aggregate over, in seconds.',
                    }),
                    environment: Schema.NullOr(Schema.String),
                    event_types: Schema.Array(Schema.String).annotate({
                      description: 'Ignored for this dataset. Send an empty list.',
                    }),
                    extrapolation_mode: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  }).annotate({
                    description:
                      'Measures the percentage of crashed sessions or users, such as `percentage(sessions_crashed, sessions) AS _crash_rate_alert_aggregate`.',
                  }),
                ]),
              ).annotate({
                description:
                  '\n            The data sources for the metric monitor to use based on what you want to measure.\n\n            The schema of each data source lists the `aggregate` values that its `dataset` and\n            `eventTypes` accept.\n\n            `timeWindow` is measured in seconds. Cron Monitors use schedules instead of this field.\n            Legacy metric alert rules expressed this value in minutes, so multiply a legacy value\n            by 60 when migrating it to a monitor. For example, a legacy 5-minute window becomes\n            `"timeWindow": 300`.\n\n            **Number of Errors Metric Monitor**\n            - `eventTypes`: Any of `error` or `default`.\n            ```json\n                [\n                    {\n                        "aggregate": "count()",\n                        "dataset" : "events",\n                        "environment": "prod",\n                        "eventTypes": ["default", "error"],\n                        "query": "is:unresolved",\n                        "queryType": 0,\n                        "timeWindow": 3600\n                    }\n                ]\n            ```\n\n            **Users Experiencing Errors Metric Monitor**\n            - `eventTypes`: Any of `error` or `default`.\n            ```json\n                [\n                    {\n                        "aggregate": "count_unique(tags[sentry:user])",\n                        "dataset" : "events",\n                        "environment": "prod",\n                        "eventTypes": ["default", "error"],\n                        "query": "is:unresolved",\n                        "queryType": 0,\n                        "timeWindow": 3600\n                    }\n                ]\n            ```\n\n\n            **Throughput Metric Monitor**\n            ```json\n                [\n                    {\n                        "aggregate":"count(span.duration)",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Duration Metric Monitor**\n            ```json\n                [\n                    {\n                        "aggregate":"p95(span.duration)",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Failure Rate Metric Monitor**\n            ```json\n                [\n                    {\n                        "aggregate":"failure_rate()",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Largest Contentful Paint Metric Monitor**\n            - `dataset`: Use `events_analytics_platform`. To query transaction spans, add `is_transaction:true` to `query`.\n            - `aggregate`: Valid values are `avg(measurements.lcp)`, `p50(measurements.lcp)`, `p75(measurements.lcp)`, `p95(measurements.lcp)`, `p99(measurements.lcp)`, and `p100(measurements.lcp)`.\n\n            ```json\n                [\n                    {\n                        "aggregate":"p95(measurements.lcp)",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"is_transaction:true",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Custom Metric Monitor**\n            - `dataset`: Use `events_analytics_platform`. To query transaction spans, add `is_transaction:true` to `query`.\n            - `aggregate`: Valid values are:\n            `avg(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p50(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p75(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p95(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p99(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p100(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `failure_rate()`\n            `apdex(x)`, where `x` is the value of the Apdex score.\n            `count()`\n\n            ```json\n            [\n                {\n                    "aggregate": "p75(measurements.ttfb)",\n                    "dataset": "events_analytics_platform",\n                    "environment": "prod",\n                    "queryType": 1,\n                    "eventTypes": ["trace_item_span"],\n                    "query": "is_transaction:true",\n                    "timeWindow": 3600,\n                    "extrapolationMode": "unknown"\n                }\n            ]\n            ```\n',
              }),
            ),
            config: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  thresholdType: Schema.Literals([
                    'absolute_diff',
                    'absolute',
                    'relative_diff',
                  ]).annotate({ description: 'The type of threshold to apply' }),
                  measurement: Schema.Literals(['install_size', 'download_size']).annotate({
                    description: 'The measurement to track',
                  }),
                  query: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Search query to filter which artifacts are monitored',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['thresholdType', 'measurement', 'query'].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'Configuration for preprod static analysis detector' }),
            ),
            conditionGroup: Schema.optionalKey(
              Schema.Struct({
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                logicType: Schema.Literals(['any', 'any-short', 'all', 'none']).annotate({
                  description: '* `any`\n* `any-short`\n* `all`\n* `none`',
                }),
                conditions: Schema.optionalKey(Schema.Array(Schema.Unknown)),
              })
                .annotate({
                  description:
                    'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                })
                .annotate({
                  description:
                    '\n            Issue detection configuration for when to create an issue and at what priority level.\n\n\n            - `logicType`: `any`\n            - `type`: Any of `gt` (greater than), `gte` (greater than or equal), `lt` (less than), `lte` (less than or equal), or `anomaly_detection` (dynamic)\n            - `comparison`: Any positive integer. This is threshold that must be crossed for the monitor to create an issue, e.g. "Create a metric issue when there are more than 5 unresolved error events".\n                - If creating a **change** monitor, `comparison` is the current value as a percentage of the value `comparisonDelta` seconds earlier, not the size of the change. For example, use `120` with `gt` for 20% higher, or `70` with `lt` for 30% lower.\n                - If creating a **dynamic** monitor, see the options below.\n                    - `seasonality`: `auto`\n                    - `sensitivity`: Level of responsiveness. Options are one of `low`, `medium`, or `high`\n                    - `thresholdType`: If you want to be alerted to anomalies that are moving above, below, or in both directions in relation to your threshold.\n                        - `0`: Above\n                        - `1`: Below\n                        - `2`: Above and below\n\n            - `conditionResult`: The issue state change when the threshold is crossed.\n                - `75`: High priority\n                - `50`: Low priority\n                - `0`: Resolved\n\n\n            **Threshold Monitor**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "gt",\n                        "comparison": 10,\n                        "conditionResult": 75\n                    },\n                    {\n                        "type": "lte",\n                        "comparison": 10,\n                        "conditionResult": 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Change Monitor** (20% higher than `comparisonDelta` seconds earlier)\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "gt",\n                        "comparison": 120,\n                        "conditionResult": 75\n                    },\n                    {\n                        "type": "lte",\n                        "comparison": 120,\n                        "conditionResult": 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Threshold Monitor with Medium Priority**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        type: "gt",\n                        comparison: 5,\n                        conditionResult: 75\n                    },\n                    {\n                        type: "gt",\n                        comparison: 2,\n                        conditionResult: 50\n                    },\n                    {\n                        type: "lte",\n                        comparison: 2,\n                        conditionResult: 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Dynamic Monitor**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "anomaly_detection",\n                        "comparison": {\n                            "seasonality": "auto",\n                            "sensitivity": "medium",\n                            "thresholdType": 2\n                        },\n                        "conditionResult": 75\n                    }\n                ],\n                "actions": []\n            ```\n        ',
                }),
            ),
            owner: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
              }),
            ),
            description: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'A description of the monitor. Will be used in the resulting issue.',
              }),
            ),
            enabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Set to False if you want to disable the monitor.',
              }),
            ),
          }).annotate({
            description:
              'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
          }),
          Schema.Struct({
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 200, {
                  expected: 'a string of at most 200 characters',
                }),
              ).annotate({ description: 'Name of the monitor.' }),
            ),
            type: Schema.optionalKey(Schema.Literal('uptime_domain_failure')),
            workflowIds: Schema.optionalKey(
              Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                description:
                  "The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs.",
              }),
            ),
            dataSources: Schema.Array(
              Schema.Struct({
                url: Schema.String.check(
                  Schema.makeFilter((input) => URL.canParse(input)),
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ),
                headers: Schema.optionalKey(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
                    description: 'Additional headers to send with the check request.',
                  }),
                ),
                timeout_ms: Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1000),
                  Schema.isLessThanOrEqualTo(60000),
                ).annotate({
                  description:
                    'The number of milliseconds the request will wait for a response before timing-out.',
                }),
                method: Schema.optionalKey(
                  Schema.Literals([
                    'GET',
                    'POST',
                    'HEAD',
                    'PUT',
                    'DELETE',
                    'PATCH',
                    'OPTIONS',
                  ]).annotate({
                    description:
                      'The HTTP method used to make the check request.\n\n* `GET`\n* `POST`\n* `HEAD`\n* `PUT`\n* `DELETE`\n* `PATCH`\n* `OPTIONS`',
                  }),
                ),
                trace_sampling: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({
                  description:
                    'When enabled allows check requets to be considered for dowstream performance tracing.',
                }),
                response_capture_enabled: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(true)),
                ).annotate({
                  description:
                    'When enabled, response body and headers will be captured on check failures.',
                }),
                body: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'The body to send with the check request.',
                  }),
                ),
                interval_seconds: Schema.Literals([60, 300, 600, 1200, 1800, 3600]).annotate({
                  description:
                    'Time in seconds between uptime checks.\n\n* `60` - 1 minute\n* `300` - 5 minutes\n* `600` - 10 minutes\n* `1200` - 20 minutes\n* `1800` - 30 minutes\n* `3600` - 1 hour',
                }),
                assertion: Schema.optionalKey(
                  Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown)).annotate({
                    description: 'The assertion to send with the check request.',
                  }),
                ),
              }).annotate({
                description:
                  'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
              }),
            ),
            config: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  mode: Schema.Literals([1, 2, 3]),
                  environment: Schema.NullOr(Schema.String),
                  recoveryThreshold: Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1),
                  ).annotate({
                    description:
                      'Number of consecutive successful checks required to mark monitor as recovered',
                  }),
                  downtimeThreshold: Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1),
                  ).annotate({
                    description:
                      'Number of consecutive failed checks required to mark monitor as down',
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['mode', 'environment', 'recoveryThreshold', 'downtimeThreshold'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({ description: 'A representation of an uptime alert' }),
            ),
            conditionGroup: Schema.optionalKey(
              Schema.Struct({
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                logicType: Schema.Literals(['any', 'any-short', 'all', 'none']).annotate({
                  description: '* `any`\n* `any-short`\n* `all`\n* `none`',
                }),
                conditions: Schema.optionalKey(Schema.Array(Schema.Unknown)),
              })
                .annotate({
                  description:
                    'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                })
                .annotate({
                  description:
                    '\n            Issue detection configuration for when to create an issue and at what priority level.\n\n\n            - `logicType`: `any`\n            - `type`: Any of `gt` (greater than), `gte` (greater than or equal), `lt` (less than), `lte` (less than or equal), or `anomaly_detection` (dynamic)\n            - `comparison`: Any positive integer. This is threshold that must be crossed for the monitor to create an issue, e.g. "Create a metric issue when there are more than 5 unresolved error events".\n                - If creating a **change** monitor, `comparison` is the current value as a percentage of the value `comparisonDelta` seconds earlier, not the size of the change. For example, use `120` with `gt` for 20% higher, or `70` with `lt` for 30% lower.\n                - If creating a **dynamic** monitor, see the options below.\n                    - `seasonality`: `auto`\n                    - `sensitivity`: Level of responsiveness. Options are one of `low`, `medium`, or `high`\n                    - `thresholdType`: If you want to be alerted to anomalies that are moving above, below, or in both directions in relation to your threshold.\n                        - `0`: Above\n                        - `1`: Below\n                        - `2`: Above and below\n\n            - `conditionResult`: The issue state change when the threshold is crossed.\n                - `75`: High priority\n                - `50`: Low priority\n                - `0`: Resolved\n\n\n            **Threshold Monitor**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "gt",\n                        "comparison": 10,\n                        "conditionResult": 75\n                    },\n                    {\n                        "type": "lte",\n                        "comparison": 10,\n                        "conditionResult": 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Change Monitor** (20% higher than `comparisonDelta` seconds earlier)\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "gt",\n                        "comparison": 120,\n                        "conditionResult": 75\n                    },\n                    {\n                        "type": "lte",\n                        "comparison": 120,\n                        "conditionResult": 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Threshold Monitor with Medium Priority**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        type: "gt",\n                        comparison: 5,\n                        conditionResult: 75\n                    },\n                    {\n                        type: "gt",\n                        comparison: 2,\n                        conditionResult: 50\n                    },\n                    {\n                        type: "lte",\n                        comparison: 2,\n                        conditionResult: 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Dynamic Monitor**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "anomaly_detection",\n                        "comparison": {\n                            "seasonality": "auto",\n                            "sensitivity": "medium",\n                            "thresholdType": 2\n                        },\n                        "conditionResult": 75\n                    }\n                ],\n                "actions": []\n            ```\n        ',
                }),
            ),
            owner: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
              }),
            ),
            description: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'A description of the monitor. Will be used in the resulting issue.',
              }),
            ),
            enabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Set to False if you want to disable the monitor.',
              }),
            ),
          }).annotate({
            description:
              'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
          }),
        ]).annotate({
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/detectors/:detector_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          detector_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/discover/saved/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          query: Schema.optionalKey(Schema.String),
          sortBy: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/discover/saved/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The user-defined saved query name.' }),
          projects: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description: 'The saved projects filter for this query.',
            }),
          ),
          queryDataset: Schema.Literals(['discover', 'error-events', 'transaction-like'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('error-events')))
            .annotate({
              description:
                'The dataset you would like to query. Note: `discover` is a **deprecated** value. The allowed values are: `error-events`, `transaction-like`\n\n* `discover`\n* `error-events`\n* `transaction-like`',
            }),
          start: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'The saved start time for this saved query.' }),
          ),
          end: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'The saved end time for this saved query.' }),
          ),
          range: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The saved time range period for this saved query.',
            }),
          ),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'The fields, functions, or equations that can be requested for the query. At most 20 fields can be selected per request. Each field can be one of the following types:\n- A built-in key field. See possible fields in the [properties table](/product/sentry-basics/search/searchable-properties/#properties-table), under any field that is an event property.\n    - example: `field=transaction`\n- A tag. Tags should use the `tag[]` formatting to avoid ambiguity with any fields\n    - example: `field=tag[isEnterprise]`\n- A function which will be in the format of `function_name(parameters,...)`. See possible functions in the [query builder documentation](/product/discover-queries/query-builder/#stacking-functions).\n    - when a function is included, Discover will group by any tags or fields\n    - example: `field=count_if(transaction.duration,greater,300)`\n- An equation when prefixed with `equation|`. Read more about [equations here](/product/discover-queries/query-builder/query-equations/).\n    - example: `field=equation|count_if(transaction.duration,greater,300) / count() * 100`\n',
            }),
          ),
          orderby: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'How to order the query results. Must be something in the `field` list, excluding equations.',
            }),
          ),
          rollup: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Time-bucket granularity in seconds for the saved query.',
            }),
          ),
          aggregations: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Array(Schema.Unknown))).annotate({
              description:
                'Aggregate functions to apply, each as a `[function, column, alias]` triple.',
            }),
          ),
          groupby: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Columns to group results by.',
            }),
          ),
          conditions: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Array(Schema.Unknown))).annotate({
              description: 'Filter conditions, each as a `[column, operator, value]` triple.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(1000),
              ),
            ).annotate({ description: 'Maximum number of rows to return, from `0` to `1000`.' }),
          ),
          version: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(2),
              ),
            ).annotate({
              description:
                'Saved query schema version. `1` for the legacy shape, `2` for the current one.',
            }),
          ),
          environment: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'The name of environments to filter by.',
            }),
          ),
          query: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Filters results by using [query syntax](/product/sentry-basics/search/).',
            }),
          ),
          widths: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: "Rendered column widths, in the same order as the query's fields.",
            }),
          ),
          yAxis: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Aggregate functions to be plotted on the chart.',
            }),
          ),
          display: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Visualization type for saved query chart. Allowed values are:\n- default\n- previous\n- top5\n- daily\n- dailytop5\n- bar\n',
            }),
          ),
          topEvents: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(10),
              ),
            ).annotate({ description: "Number of top events' timeseries to be visualized." }),
          ),
          interval: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Resolution of the time series.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/discover/saved/:query_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          query_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/discover/saved/:query_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          query_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The user-defined saved query name.' }),
          projects: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description: 'The saved projects filter for this query.',
            }),
          ),
          queryDataset: Schema.Literals(['discover', 'error-events', 'transaction-like'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('error-events')))
            .annotate({
              description:
                'The dataset you would like to query. Note: `discover` is a **deprecated** value. The allowed values are: `error-events`, `transaction-like`\n\n* `discover`\n* `error-events`\n* `transaction-like`',
            }),
          start: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'The saved start time for this saved query.' }),
          ),
          end: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'The saved end time for this saved query.' }),
          ),
          range: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The saved time range period for this saved query.',
            }),
          ),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'The fields, functions, or equations that can be requested for the query. At most 20 fields can be selected per request. Each field can be one of the following types:\n- A built-in key field. See possible fields in the [properties table](/product/sentry-basics/search/searchable-properties/#properties-table), under any field that is an event property.\n    - example: `field=transaction`\n- A tag. Tags should use the `tag[]` formatting to avoid ambiguity with any fields\n    - example: `field=tag[isEnterprise]`\n- A function which will be in the format of `function_name(parameters,...)`. See possible functions in the [query builder documentation](/product/discover-queries/query-builder/#stacking-functions).\n    - when a function is included, Discover will group by any tags or fields\n    - example: `field=count_if(transaction.duration,greater,300)`\n- An equation when prefixed with `equation|`. Read more about [equations here](/product/discover-queries/query-builder/query-equations/).\n    - example: `field=equation|count_if(transaction.duration,greater,300) / count() * 100`\n',
            }),
          ),
          orderby: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'How to order the query results. Must be something in the `field` list, excluding equations.',
            }),
          ),
          rollup: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Time-bucket granularity in seconds for the saved query.',
            }),
          ),
          aggregations: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Array(Schema.Unknown))).annotate({
              description:
                'Aggregate functions to apply, each as a `[function, column, alias]` triple.',
            }),
          ),
          groupby: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Columns to group results by.',
            }),
          ),
          conditions: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Array(Schema.Unknown))).annotate({
              description: 'Filter conditions, each as a `[column, operator, value]` triple.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(1000),
              ),
            ).annotate({ description: 'Maximum number of rows to return, from `0` to `1000`.' }),
          ),
          version: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(2),
              ),
            ).annotate({
              description:
                'Saved query schema version. `1` for the legacy shape, `2` for the current one.',
            }),
          ),
          environment: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'The name of environments to filter by.',
            }),
          ),
          query: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Filters results by using [query syntax](/product/sentry-basics/search/).',
            }),
          ),
          widths: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: "Rendered column widths, in the same order as the query's fields.",
            }),
          ),
          yAxis: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Aggregate functions to be plotted on the chart.',
            }),
          ),
          display: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Visualization type for saved query chart. Allowed values are:\n- default\n- previous\n- top5\n- daily\n- dailytop5\n- bar\n',
            }),
          ),
          topEvents: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(10),
              ),
            ).annotate({ description: "Number of top events' timeseries to be visualized." }),
          ),
          interval: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Resolution of the time series.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/discover/saved/:query_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          query_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/dsn-lookup/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ dsn: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/environments/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          visibility: Schema.Literals(['all', 'hidden', 'visible']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('visible')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/eventids/:event_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, event_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/events/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          field: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          dataset: Schema.Literals([
            'errors',
            'logs',
            'profile_functions',
            'spans',
            'tracemetrics',
            'uptime_results',
          ]),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          environment: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          referrer: Schema.optionalKey(Schema.String),
          project: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Union([
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt()),
                    Schema.String,
                  ]),
                ),
              ),
            ),
          ),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          statsPeriod: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          query: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          allowAggregateConditions: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/events-dropped/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset: Schema.Literals([
            'errors',
            'logs',
            'profile_functions',
            'spans',
            'tracemetrics',
            'uptime_results',
          ]),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          environment: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          project: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Union([
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt()),
                    Schema.String,
                  ]),
                ),
              ),
            ),
          ),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          statsPeriod: Schema.optionalKey(Schema.String),
          interval: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^\d+[smhdw]?$/)),
            ]),
          ),
          outcome: Schema.optionalKey(
            Schema.Literals([
              'filtered',
              'rate_limited',
              'invalid',
              'abuse',
              'client_discard',
              'cardinality_limited',
            ]),
          ),
          reason: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/events-timeseries/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset: Schema.Literals([
            'errors',
            'logs',
            'profile_functions',
            'spans',
            'tracemetrics',
            'uptime_results',
          ]),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          environment: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          project: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Union([
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt()),
                    Schema.String,
                  ]),
                ),
              ),
            ),
          ),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          statsPeriod: Schema.optionalKey(Schema.String),
          topEvents: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          comparisonDelta: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          interval: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^\d+[smhdw]?$/)),
            ]),
          ),
          sort: Schema.optionalKey(Schema.String),
          groupBy: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          yAxis: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'transformations[0]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          query: Schema.optionalKey(Schema.String),
          disableAggregateExtrapolation: Schema.optionalKey(Schema.Literals(['0', '1'])),
          preventMetricAggregates: Schema.optionalKey(Schema.Literals(['0', '1'])),
          excludeOther: Schema.optionalKey(Schema.Literals(['0', '1'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/external-users/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The user ID in Sentry.',
          }),
          external_name: Schema.String.annotate({
            description: 'The associated name for the provider.',
          }),
          provider: Schema.Literals([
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
          ]).annotate({
            description:
              'The provider of the external actor.\n\n* `github`\n* `github_enterprise`\n* `jira_server`\n* `slack`\n* `slack_staging`\n* `perforce`\n* `gitlab`\n* `cursor_origin`\n* `msteams`\n* `custom_scm`',
          }),
          integration_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The Integration ID.',
          }),
          id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The external actor ID.',
            readOnly: true,
          }),
          external_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The associated user ID for provider.',
            }),
          ),
        }).annotate({
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/external-users/:external_user_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          external_user_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The user ID in Sentry.',
          }),
          external_name: Schema.String.annotate({
            description: 'The associated name for the provider.',
          }),
          provider: Schema.Literals([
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
          ]).annotate({
            description:
              'The provider of the external actor.\n\n* `github`\n* `github_enterprise`\n* `jira_server`\n* `slack`\n* `slack_staging`\n* `perforce`\n* `gitlab`\n* `cursor_origin`\n* `msteams`\n* `custom_scm`',
          }),
          integration_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The Integration ID.',
          }),
          id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The external actor ID.',
            readOnly: true,
          }),
          external_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The associated user ID for provider.',
            }),
          ),
        }).annotate({
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/external-users/:external_user_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          external_user_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/flags/logs/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          statsPeriod: Schema.optionalKey(Schema.String),
          statsPeriodStart: Schema.optionalKey(Schema.String),
          statsPeriodEnd: Schema.optionalKey(Schema.String),
          flag: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          provider: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'flagpole',
                    'generic',
                    'launchdarkly',
                    'statsig',
                    'unknown',
                    'unleash',
                  ]),
                ),
              ),
            ),
          ),
          sort: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/flags/logs/:flag_log_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          flag_log_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/forwarding/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/forwarding/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The ID of the organization related to the data forwarder.',
          }),
          provider: Schema.Literals(['segment', 'sqs', 'splunk']).annotate({
            description:
              'The provider of the data forwarder. One of "segment", "sqs", or "splunk".\n\n* `segment` - Segment\n* `sqs` - Amazon SQS\n* `splunk` - Splunk',
          }),
          is_enabled: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Whether the data forwarder is enabled.' }),
          enroll_new_projects: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: "Whether to enroll new projects automatically, after they're created.",
          }),
          config: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                "The configuration for the data forwarder, specific to the provider type. \nFor a 'sqs' provider, the required keys are queue_url, region, access_key, secret_key. If using a FIFO queue, you must also provide a message_group_id, though s3_bucket is optional. \nFor a 'segment' provider, the required keys are write_key. \nFor a 'splunk' provider, the required keys are instance_url, index, source, token.",
            }),
          ),
          project_ids: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'The IDs of the projects connected to the data forwarder. Missing project IDs will be unenrolled if previously enrolled.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/forwarding/:data_forwarder_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          data_forwarder_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The ID of the organization related to the data forwarder.',
          }),
          provider: Schema.Literals(['segment', 'sqs', 'splunk']).annotate({
            description:
              'The provider of the data forwarder. One of "segment", "sqs", or "splunk".\n\n* `segment` - Segment\n* `sqs` - Amazon SQS\n* `splunk` - Splunk',
          }),
          is_enabled: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Whether the data forwarder is enabled.' }),
          enroll_new_projects: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: "Whether to enroll new projects automatically, after they're created.",
          }),
          config: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                "The configuration for the data forwarder, specific to the provider type. \nFor a 'sqs' provider, the required keys are queue_url, region, access_key, secret_key. If using a FIFO queue, you must also provide a message_group_id, though s3_bucket is optional. \nFor a 'segment' provider, the required keys are write_key. \nFor a 'splunk' provider, the required keys are instance_url, index, source, token.",
            }),
          ),
          project_ids: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'The IDs of the projects connected to the data forwarder. Missing project IDs will be unenrolled if previously enrolled.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/forwarding/:data_forwarder_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          data_forwarder_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/group-search-views/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          createdBy: Schema.optionalKey(Schema.Literals(['me', 'others'])),
          sort: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
                  'popularity',
                  '-popularity',
                  'visited',
                  '-visited',
                  'name',
                  '-name',
                  'created',
                  '-created',
                ]).annotate({
                  description:
                    '* `popularity`\n* `-popularity`\n* `visited`\n* `-visited`\n* `name`\n* `-name`\n* `created`\n* `-created`',
                }),
              ),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['-visited']))),
          query: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/group-search-views/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'The name of the issue view.' }),
          query: Schema.String.annotate({
            description:
              'The issue search query. Issue search does not support the `AND`/`OR` boolean operators or parenthesized boolean groups. To match any of several values, use the list form instead: `issue:[PROJ-AB1, PROJ-CD2]`, `issue.priority:[high, medium]`.',
          }),
          projects: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description: 'The project IDs included in the view. Use `-1` to include all projects.',
          }),
          environments: Schema.Array(Schema.String).annotate({
            description:
              'The environment names included in the view. An empty list includes all environments.',
          }),
          timeFilters: Schema.Struct({
            start: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The start of the time range in ISO-8601 format.',
              }),
            ),
            end: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The end of the time range in ISO-8601 format.',
              }),
            ),
            period: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The relative time period, such as `14d`.',
              }),
            ),
            utc: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description: 'Whether to interpret the time range as UTC.',
              }),
            ),
          }).annotate({ description: 'The time range for the view.' }),
          querySort: Schema.Literals([
            'date',
            'new',
            'trends',
            'freq',
            'user',
            'inbox',
            'recommended',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('date')))
            .annotate({
              description:
                'How to sort issues in the view.\n\n* `date` - Last Seen\n* `new` - First Seen\n* `trends` - Trends\n* `freq` - Events\n* `user` - Users\n* `inbox` - Date Added\n* `recommended` - Recommended',
            }),
          starred: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to star the issue view for the current user.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/integrations/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          providerKey: Schema.optionalKey(Schema.String),
          features: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          includeConfig: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/integrations/:integration_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, integration_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/integrations/:integration_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, integration_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/integrations/:integration_id/channel-validate/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, integration_id: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/integrations/:integration_id/channels/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, integration_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/integrations/:integration_id/repos/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, integration_id: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          installableOnly: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          accessibleOnly: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          project: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Union([
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt()),
                    Schema.String,
                  ]),
                ),
              ),
            ),
          ),
          statsPeriod: Schema.optionalKey(Schema.String),
          statsPeriodStart: Schema.optionalKey(Schema.String),
          statsPeriodEnd: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          groupStatsPeriod: Schema.optionalKey(Schema.Literals(['', '14d', '24h', 'auto'])),
          shortIdLookup: Schema.optionalKey(Schema.Literals(['0', '1'])),
          query: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('is:unresolved')),
          ),
          sort: Schema.Literals([
            'date',
            'freq',
            'inbox',
            'new',
            'recommended',
            'trends',
            'user',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('date'))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'inbox',
                    'integrationIssues',
                    'latestEventHasAttachments',
                    'owners',
                    'sentryAppIssues',
                    'sessions',
                  ]),
                ),
              ),
            ),
          ),
          collapse: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['base', 'filtered', 'lifetime', 'stats', 'unhandled']),
                ),
              ),
            ),
          ),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/issues/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          project: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Union([
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt()),
                    Schema.String,
                  ]),
                ),
              ),
            ),
          ),
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          statsPeriod: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          query: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('is:unresolved')),
          ),
          sort: Schema.Literals([
            'date',
            'freq',
            'inbox',
            'new',
            'recommended',
            'trends',
            'user',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('date'))),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true, marks the issue as reviewed by the requestor.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'resolved',
              'unresolved',
              'ignored',
              'resolvedInNextRelease',
              'muted',
            ]).annotate({
              description:
                'The new status for the issues.\n\n* `resolved`\n* `unresolved`\n* `ignored`\n* `resolvedInNextRelease`\n* `muted`',
            }),
          ),
          statusDetails: Schema.optionalKey(
            Schema.Struct({
              inNextRelease: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'If true, marks the issue as resolved in the next release.',
                }),
              ),
              inRelease: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The version of the release that the issue should be resolved in.If set to `latest`, the latest release will be used.',
                }),
              ),
              inCommit: Schema.optionalKey(
                Schema.Struct({
                  commit: Schema.String.annotate({
                    description: 'The SHA of the resolving commit.',
                  }),
                  repository: Schema.String.annotate({
                    description: 'The name of the repository (as it appears in Sentry).',
                  }),
                }).annotate({
                  description: 'The commit data that the issue should use for resolution.',
                }),
              ),
              ignoreDuration: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description: 'Ignore the issue until for this many minutes.',
                }),
              ),
              ignoreCount: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    'Ignore the issue until it has occurred this many times in `ignoreWindow` minutes.',
                }),
              ),
              ignoreWindow: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(10080),
                ).annotate({
                  description:
                    'Ignore the issue until it has occurred `ignoreCount` times in this many minutes. (Max: 1 week)',
                }),
              ),
              ignoreUserCount: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    'Ignore the issue until it has affected this many users in `ignoreUserWindow` minutes.',
                }),
              ),
              ignoreUserWindow: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(10080),
                ).annotate({
                  description:
                    'Ignore the issue until it has affected `ignoreUserCount` users in this many minutes. (Max: 1 week)',
                }),
              ),
            }).annotate({
              description:
                'Additional details about the resolution. Status detail updates that include release data are only allowed for issues within a single project.',
            }),
          ),
          substatus: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals([
                'archived_until_escalating',
                'archived_until_condition_met',
                'archived_forever',
                'escalating',
                'ongoing',
                'regressed',
                'new',
              ]),
            ).annotate({
              description:
                'The new substatus of the issue.\n\n* `archived_until_escalating`\n* `archived_until_condition_met`\n* `archived_forever`\n* `escalating`\n* `ongoing`\n* `regressed`\n* `new`',
            }),
          ),
          hasSeen: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true, marks the issue as seen by the requestor.',
            }),
          ),
          isBookmarked: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true, bookmarks the issue for the requestor.',
            }),
          ),
          isPublic: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'If true, publishes the issue.' }),
          ),
          isSubscribed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true, subscribes the requestor to the issue.',
            }),
          ),
          merge: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'If true, merges the issues together.' }),
          ),
          discard: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true, discards the issues instead of updating them.',
            }),
          ),
          assignedTo: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user or team that should be assigned to the issues. Values take the form of `<user_id>`, `user:<user_id>`, `<username>`, `<user_primary_email>`, or `team:<team_id>`.',
            }),
          ),
          priority: Schema.optionalKey(
            Schema.Literals(['low', 'medium', 'high']).annotate({
              description:
                'The priority that should be set for the issues\n\n* `low`\n* `medium`\n* `high`',
            }),
          ),
          ignoreDuration: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description: 'Ignore the issue for this many minutes.',
            }),
          ),
          ignoreCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description: 'Ignore the issue until it is seen this many more times.',
            }),
          ),
          ignoreWindow: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(10080),
            ).annotate({
              description:
                'Window in minutes over which `ignoreCount` is measured. Maximum is 7 days.',
            }),
          ),
          ignoreUserCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description: 'Ignore the issue until it affects this many more users.',
            }),
          ),
          ignoreUserWindow: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(10080),
            ).annotate({
              description:
                'Window in minutes over which `ignoreUserCount` is measured. Maximum is 7 days.',
            }),
          ),
          snoozeDuration: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ).annotate({ description: 'Snooze the issue for this many minutes.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/issues/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          project: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Union([
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt()),
                    Schema.String,
                  ]),
                ),
              ),
            ),
          ),
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          statsPeriod: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          query: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('is:unresolved')),
          ),
          sort: Schema.Literals([
            'date',
            'freq',
            'inbox',
            'new',
            'recommended',
            'trends',
            'user',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('date'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/members/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/members/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            Schema.makeFilter((input) => [...input].length <= 75, {
              expected: 'a string of at most 75 characters',
            }),
          ).annotate({ description: 'The email address to send the invitation to.' }),
          role: Schema.Literals(['member', 'admin', 'manager', 'owner'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('member')))
            .annotate({
              description:
                'Deprecated, use `orgRole`. The organization-level role to assign.\n\n* `member` - Member\n* `admin` - Admin\n* `manager` - Manager\n* `owner` - Owner',
              jsonSchemaDeprecated: true,
            }),
          orgRole: Schema.Literals(['billing', 'member', 'manager', 'owner', 'admin'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('member')))
            .annotate({
              description:
                "The organization-level role of the new member. Roles include:\n\n* `billing` - Can manage payment and compliance details.\n* `member` - Can view and act on events, as well as view most other data within the organization.\n* `manager` - Has full management access to all teams and projects. Can also manage\n        the organization's membership.\n* `owner` - Has unrestricted access to the organization, its data, and its\n        settings. Can add, modify, and delete projects and members, as well as\n        make billing and plan changes.\n* `admin` - Can edit global integrations, manage projects, and add/remove teams.\n        They automatically assume the Team Admin role for teams they join.\n        Note: This role can no longer be assigned in Business and Enterprise plans. Use `TeamRoles` instead.\n        ",
            }),
          teams: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'Deprecated, use `teamRoles`. Slugs of teams to add the member to.',
              jsonSchemaDeprecated: true,
            }),
          ),
          teamRoles: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Record(Schema.String, Schema.Unknown))).annotate({
              description:
                "The team and team-roles assigned to the member. Team roles can be either:\n        - `contributor` - Can view and act on issues. Depending on organization settings, they can also add team members.\n        - `admin` - Has full management access to their team's membership and projects.",
            }),
          ),
          sendInvite: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'Whether or not to send an invite notification through email. Defaults to True.',
            writeOnly: true,
          }),
          reinvite: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not to re-invite a user who has already been invited to the organization. Defaults to True.',
            }),
          ),
          regenerate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Reissue the invite token, invalidating any previously sent invite link.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/members/:member_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, member_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/members/:member_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, member_id: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgRole: Schema.optionalKey(
            Schema.Literals(['billing', 'member', 'manager', 'owner', 'admin']).annotate({
              description:
                "The organization role of the member. The options are:\n\n* `billing` - Can manage payment and compliance details.\n* `member` - Can view and act on events, as well as view most other data within the organization.\n* `manager` - Has full management access to all teams and projects. Can also manage\n        the organization's membership.\n* `owner` - Has unrestricted access to the organization, its data, and its\n        settings. Can add, modify, and delete projects and members, as well as\n        make billing and plan changes.\n* `admin` - Can edit global integrations, manage projects, and add/remove teams.\n        They automatically assume the Team Admin role for teams they join.\n        Note: This role can no longer be assigned in Business and Enterprise plans. Use `TeamRoles` instead.\n        ",
            }),
          ),
          teamRoles: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Record(Schema.String, Schema.Unknown))).annotate({
              description:
                '\nConfigures the team role of the member. The two roles are:\n- `contributor` - Can view and act on issues. Depending on organization settings, they can also add team members.\n- `admin` - Has full management access to their team\'s membership and projects.\n```json\n{\n    "teamRoles": [\n        {\n            "teamSlug": "ancient-gabelers",\n            "role": "admin"\n        },\n        {\n            "teamSlug": "powerful-abolitionist",\n            "role": "contributor"\n        }\n    ]\n}\n```\n',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/members/:member_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, member_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/members/:member_id/teams/:team_id_or_slug/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          member_id: Schema.String,
          team_id_or_slug: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamRole: Schema.Literals(['contributor', 'admin'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('contributor')))
            .annotate({
              description:
                "The team-level role to switch to. Valid roles include:\n\n* `contributor` - Contributors can view and act on events, as well as view most other data within the team's projects.\n* `admin` - Admin privileges on the team. They can create and remove projects, and can manage the team's memberships.",
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/members/:member_id/teams/:team_id_or_slug/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          member_id: Schema.String,
          team_id_or_slug: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/members/:member_id/teams/:team_id_or_slug/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          member_id: Schema.String,
          team_id_or_slug: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/monitors/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Union([
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt()),
                    Schema.String,
                  ]),
                ),
              ),
            ),
          ),
          environment: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          owner: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/monitors/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String.annotate({
            description: 'The project ID or slug to associate the monitor to.',
          }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({
            description:
              'Name of the monitor. Used for notifications. If not set the slug will be derived from your monitor name.',
          }),
          config: Schema.Struct({
            schedule_type: Schema.optionalKey(
              Schema.Literals(['crontab', 'interval']).annotate({
                description:
                  'Currently supports "crontab" or "interval"\n\n* `crontab`\n* `interval`',
              }),
            ),
            schedule: Schema.Unknown.annotate({
              description:
                "Varies depending on the schedule_type. Is either a crontab string, or a 2 element tuple for intervals (e.g. [1, 'day'])",
            }),
            checkin_margin: Schema.optionalKey(
              Schema.NullOr(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(40320),
                ),
              ).annotate({
                description:
                  'How long (in minutes) after the expected checkin time will we wait until we consider the checkin to have been missed.',
              }),
            ),
            max_runtime: Schema.optionalKey(
              Schema.NullOr(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(10080),
                ),
              ).annotate({
                description:
                  'How long (in minutes) is the checkin allowed to run for in CheckInStatus.IN_PROGRESS before it is considered failed. Maximum 10080 (7 days).',
              }),
            ),
            timezone: Schema.optionalKey(
              Schema.Literals([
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
              ]).annotate({
                description:
                  'tz database style timezone string\n\n* `Africa/Abidjan`\n* `Africa/Accra`\n* `Africa/Addis_Ababa`\n* `Africa/Algiers`\n* `Africa/Asmara`\n* `Africa/Asmera`\n* `Africa/Bamako`\n* `Africa/Bangui`\n* `Africa/Banjul`\n* `Africa/Bissau`\n* `Africa/Blantyre`\n* `Africa/Brazzaville`\n* `Africa/Bujumbura`\n* `Africa/Cairo`\n* `Africa/Casablanca`\n* `Africa/Ceuta`\n* `Africa/Conakry`\n* `Africa/Dakar`\n* `Africa/Dar_es_Salaam`\n* `Africa/Djibouti`\n* `Africa/Douala`\n* `Africa/El_Aaiun`\n* `Africa/Freetown`\n* `Africa/Gaborone`\n* `Africa/Harare`\n* `Africa/Johannesburg`\n* `Africa/Juba`\n* `Africa/Kampala`\n* `Africa/Khartoum`\n* `Africa/Kigali`\n* `Africa/Kinshasa`\n* `Africa/Lagos`\n* `Africa/Libreville`\n* `Africa/Lome`\n* `Africa/Luanda`\n* `Africa/Lubumbashi`\n* `Africa/Lusaka`\n* `Africa/Malabo`\n* `Africa/Maputo`\n* `Africa/Maseru`\n* `Africa/Mbabane`\n* `Africa/Mogadishu`\n* `Africa/Monrovia`\n* `Africa/Nairobi`\n* `Africa/Ndjamena`\n* `Africa/Niamey`\n* `Africa/Nouakchott`\n* `Africa/Ouagadougou`\n* `Africa/Porto-Novo`\n* `Africa/Sao_Tome`\n* `Africa/Timbuktu`\n* `Africa/Tripoli`\n* `Africa/Tunis`\n* `Africa/Windhoek`\n* `America/Adak`\n* `America/Anchorage`\n* `America/Anguilla`\n* `America/Antigua`\n* `America/Araguaina`\n* `America/Argentina/Buenos_Aires`\n* `America/Argentina/Catamarca`\n* `America/Argentina/ComodRivadavia`\n* `America/Argentina/Cordoba`\n* `America/Argentina/Jujuy`\n* `America/Argentina/La_Rioja`\n* `America/Argentina/Mendoza`\n* `America/Argentina/Rio_Gallegos`\n* `America/Argentina/Salta`\n* `America/Argentina/San_Juan`\n* `America/Argentina/San_Luis`\n* `America/Argentina/Tucuman`\n* `America/Argentina/Ushuaia`\n* `America/Aruba`\n* `America/Asuncion`\n* `America/Atikokan`\n* `America/Atka`\n* `America/Bahia`\n* `America/Bahia_Banderas`\n* `America/Barbados`\n* `America/Belem`\n* `America/Belize`\n* `America/Blanc-Sablon`\n* `America/Boa_Vista`\n* `America/Bogota`\n* `America/Boise`\n* `America/Buenos_Aires`\n* `America/Cambridge_Bay`\n* `America/Campo_Grande`\n* `America/Cancun`\n* `America/Caracas`\n* `America/Catamarca`\n* `America/Cayenne`\n* `America/Cayman`\n* `America/Chicago`\n* `America/Chihuahua`\n* `America/Ciudad_Juarez`\n* `America/Coral_Harbour`\n* `America/Cordoba`\n* `America/Costa_Rica`\n* `America/Coyhaique`\n* `America/Creston`\n* `America/Cuiaba`\n* `America/Curacao`\n* `America/Danmarkshavn`\n* `America/Dawson`\n* `America/Dawson_Creek`\n* `America/Denver`\n* `America/Detroit`\n* `America/Dominica`\n* `America/Edmonton`\n* `America/Eirunepe`\n* `America/El_Salvador`\n* `America/Ensenada`\n* `America/Fort_Nelson`\n* `America/Fort_Wayne`\n* `America/Fortaleza`\n* `America/Glace_Bay`\n* `America/Godthab`\n* `America/Goose_Bay`\n* `America/Grand_Turk`\n* `America/Grenada`\n* `America/Guadeloupe`\n* `America/Guatemala`\n* `America/Guayaquil`\n* `America/Guyana`\n* `America/Halifax`\n* `America/Havana`\n* `America/Hermosillo`\n* `America/Indiana/Indianapolis`\n* `America/Indiana/Knox`\n* `America/Indiana/Marengo`\n* `America/Indiana/Petersburg`\n* `America/Indiana/Tell_City`\n* `America/Indiana/Vevay`\n* `America/Indiana/Vincennes`\n* `America/Indiana/Winamac`\n* `America/Indianapolis`\n* `America/Inuvik`\n* `America/Iqaluit`\n* `America/Jamaica`\n* `America/Jujuy`\n* `America/Juneau`\n* `America/Kentucky/Louisville`\n* `America/Kentucky/Monticello`\n* `America/Knox_IN`\n* `America/Kralendijk`\n* `America/La_Paz`\n* `America/Lima`\n* `America/Los_Angeles`\n* `America/Louisville`\n* `America/Lower_Princes`\n* `America/Maceio`\n* `America/Managua`\n* `America/Manaus`\n* `America/Marigot`\n* `America/Martinique`\n* `America/Matamoros`\n* `America/Mazatlan`\n* `America/Mendoza`\n* `America/Menominee`\n* `America/Merida`\n* `America/Metlakatla`\n* `America/Mexico_City`\n* `America/Miquelon`\n* `America/Moncton`\n* `America/Monterrey`\n* `America/Montevideo`\n* `America/Montreal`\n* `America/Montserrat`\n* `America/Nassau`\n* `America/New_York`\n* `America/Nipigon`\n* `America/Nome`\n* `America/Noronha`\n* `America/North_Dakota/Beulah`\n* `America/North_Dakota/Center`\n* `America/North_Dakota/New_Salem`\n* `America/Nuuk`\n* `America/Ojinaga`\n* `America/Panama`\n* `America/Pangnirtung`\n* `America/Paramaribo`\n* `America/Phoenix`\n* `America/Port-au-Prince`\n* `America/Port_of_Spain`\n* `America/Porto_Acre`\n* `America/Porto_Velho`\n* `America/Puerto_Rico`\n* `America/Punta_Arenas`\n* `America/Rainy_River`\n* `America/Rankin_Inlet`\n* `America/Recife`\n* `America/Regina`\n* `America/Resolute`\n* `America/Rio_Branco`\n* `America/Rosario`\n* `America/Santa_Isabel`\n* `America/Santarem`\n* `America/Santiago`\n* `America/Santo_Domingo`\n* `America/Sao_Paulo`\n* `America/Scoresbysund`\n* `America/Shiprock`\n* `America/Sitka`\n* `America/St_Barthelemy`\n* `America/St_Johns`\n* `America/St_Kitts`\n* `America/St_Lucia`\n* `America/St_Thomas`\n* `America/St_Vincent`\n* `America/Swift_Current`\n* `America/Tegucigalpa`\n* `America/Thule`\n* `America/Thunder_Bay`\n* `America/Tijuana`\n* `America/Toronto`\n* `America/Tortola`\n* `America/Vancouver`\n* `America/Virgin`\n* `America/Whitehorse`\n* `America/Winnipeg`\n* `America/Yakutat`\n* `America/Yellowknife`\n* `Antarctica/Casey`\n* `Antarctica/Davis`\n* `Antarctica/DumontDUrville`\n* `Antarctica/Macquarie`\n* `Antarctica/Mawson`\n* `Antarctica/McMurdo`\n* `Antarctica/Palmer`\n* `Antarctica/Rothera`\n* `Antarctica/South_Pole`\n* `Antarctica/Syowa`\n* `Antarctica/Troll`\n* `Antarctica/Vostok`\n* `Arctic/Longyearbyen`\n* `Asia/Aden`\n* `Asia/Almaty`\n* `Asia/Amman`\n* `Asia/Anadyr`\n* `Asia/Aqtau`\n* `Asia/Aqtobe`\n* `Asia/Ashgabat`\n* `Asia/Ashkhabad`\n* `Asia/Atyrau`\n* `Asia/Baghdad`\n* `Asia/Bahrain`\n* `Asia/Baku`\n* `Asia/Bangkok`\n* `Asia/Barnaul`\n* `Asia/Beirut`\n* `Asia/Bishkek`\n* `Asia/Brunei`\n* `Asia/Calcutta`\n* `Asia/Chita`\n* `Asia/Choibalsan`\n* `Asia/Chongqing`\n* `Asia/Chungking`\n* `Asia/Colombo`\n* `Asia/Dacca`\n* `Asia/Damascus`\n* `Asia/Dhaka`\n* `Asia/Dili`\n* `Asia/Dubai`\n* `Asia/Dushanbe`\n* `Asia/Famagusta`\n* `Asia/Gaza`\n* `Asia/Harbin`\n* `Asia/Hebron`\n* `Asia/Ho_Chi_Minh`\n* `Asia/Hong_Kong`\n* `Asia/Hovd`\n* `Asia/Irkutsk`\n* `Asia/Istanbul`\n* `Asia/Jakarta`\n* `Asia/Jayapura`\n* `Asia/Jerusalem`\n* `Asia/Kabul`\n* `Asia/Kamchatka`\n* `Asia/Karachi`\n* `Asia/Kashgar`\n* `Asia/Kathmandu`\n* `Asia/Katmandu`\n* `Asia/Khandyga`\n* `Asia/Kolkata`\n* `Asia/Krasnoyarsk`\n* `Asia/Kuala_Lumpur`\n* `Asia/Kuching`\n* `Asia/Kuwait`\n* `Asia/Macao`\n* `Asia/Macau`\n* `Asia/Magadan`\n* `Asia/Makassar`\n* `Asia/Manila`\n* `Asia/Muscat`\n* `Asia/Nicosia`\n* `Asia/Novokuznetsk`\n* `Asia/Novosibirsk`\n* `Asia/Omsk`\n* `Asia/Oral`\n* `Asia/Phnom_Penh`\n* `Asia/Pontianak`\n* `Asia/Pyongyang`\n* `Asia/Qatar`\n* `Asia/Qostanay`\n* `Asia/Qyzylorda`\n* `Asia/Rangoon`\n* `Asia/Riyadh`\n* `Asia/Saigon`\n* `Asia/Sakhalin`\n* `Asia/Samarkand`\n* `Asia/Seoul`\n* `Asia/Shanghai`\n* `Asia/Singapore`\n* `Asia/Srednekolymsk`\n* `Asia/Taipei`\n* `Asia/Tashkent`\n* `Asia/Tbilisi`\n* `Asia/Tehran`\n* `Asia/Tel_Aviv`\n* `Asia/Thimbu`\n* `Asia/Thimphu`\n* `Asia/Tokyo`\n* `Asia/Tomsk`\n* `Asia/Ujung_Pandang`\n* `Asia/Ulaanbaatar`\n* `Asia/Ulan_Bator`\n* `Asia/Urumqi`\n* `Asia/Ust-Nera`\n* `Asia/Vientiane`\n* `Asia/Vladivostok`\n* `Asia/Yakutsk`\n* `Asia/Yangon`\n* `Asia/Yekaterinburg`\n* `Asia/Yerevan`\n* `Atlantic/Azores`\n* `Atlantic/Bermuda`\n* `Atlantic/Canary`\n* `Atlantic/Cape_Verde`\n* `Atlantic/Faeroe`\n* `Atlantic/Faroe`\n* `Atlantic/Jan_Mayen`\n* `Atlantic/Madeira`\n* `Atlantic/Reykjavik`\n* `Atlantic/South_Georgia`\n* `Atlantic/St_Helena`\n* `Atlantic/Stanley`\n* `Australia/ACT`\n* `Australia/Adelaide`\n* `Australia/Brisbane`\n* `Australia/Broken_Hill`\n* `Australia/Canberra`\n* `Australia/Currie`\n* `Australia/Darwin`\n* `Australia/Eucla`\n* `Australia/Hobart`\n* `Australia/LHI`\n* `Australia/Lindeman`\n* `Australia/Lord_Howe`\n* `Australia/Melbourne`\n* `Australia/NSW`\n* `Australia/North`\n* `Australia/Perth`\n* `Australia/Queensland`\n* `Australia/South`\n* `Australia/Sydney`\n* `Australia/Tasmania`\n* `Australia/Victoria`\n* `Australia/West`\n* `Australia/Yancowinna`\n* `Brazil/Acre`\n* `Brazil/DeNoronha`\n* `Brazil/East`\n* `Brazil/West`\n* `CET`\n* `CST6CDT`\n* `Canada/Atlantic`\n* `Canada/Central`\n* `Canada/Eastern`\n* `Canada/Mountain`\n* `Canada/Newfoundland`\n* `Canada/Pacific`\n* `Canada/Saskatchewan`\n* `Canada/Yukon`\n* `Chile/Continental`\n* `Chile/EasterIsland`\n* `Cuba`\n* `EET`\n* `EST`\n* `EST5EDT`\n* `Egypt`\n* `Eire`\n* `Etc/GMT`\n* `Etc/GMT+0`\n* `Etc/GMT+1`\n* `Etc/GMT+10`\n* `Etc/GMT+11`\n* `Etc/GMT+12`\n* `Etc/GMT+2`\n* `Etc/GMT+3`\n* `Etc/GMT+4`\n* `Etc/GMT+5`\n* `Etc/GMT+6`\n* `Etc/GMT+7`\n* `Etc/GMT+8`\n* `Etc/GMT+9`\n* `Etc/GMT-0`\n* `Etc/GMT-1`\n* `Etc/GMT-10`\n* `Etc/GMT-11`\n* `Etc/GMT-12`\n* `Etc/GMT-13`\n* `Etc/GMT-14`\n* `Etc/GMT-2`\n* `Etc/GMT-3`\n* `Etc/GMT-4`\n* `Etc/GMT-5`\n* `Etc/GMT-6`\n* `Etc/GMT-7`\n* `Etc/GMT-8`\n* `Etc/GMT-9`\n* `Etc/GMT0`\n* `Etc/Greenwich`\n* `Etc/UCT`\n* `Etc/UTC`\n* `Etc/Universal`\n* `Etc/Zulu`\n* `Europe/Amsterdam`\n* `Europe/Andorra`\n* `Europe/Astrakhan`\n* `Europe/Athens`\n* `Europe/Belfast`\n* `Europe/Belgrade`\n* `Europe/Berlin`\n* `Europe/Bratislava`\n* `Europe/Brussels`\n* `Europe/Bucharest`\n* `Europe/Budapest`\n* `Europe/Busingen`\n* `Europe/Chisinau`\n* `Europe/Copenhagen`\n* `Europe/Dublin`\n* `Europe/Gibraltar`\n* `Europe/Guernsey`\n* `Europe/Helsinki`\n* `Europe/Isle_of_Man`\n* `Europe/Istanbul`\n* `Europe/Jersey`\n* `Europe/Kaliningrad`\n* `Europe/Kiev`\n* `Europe/Kirov`\n* `Europe/Kyiv`\n* `Europe/Lisbon`\n* `Europe/Ljubljana`\n* `Europe/London`\n* `Europe/Luxembourg`\n* `Europe/Madrid`\n* `Europe/Malta`\n* `Europe/Mariehamn`\n* `Europe/Minsk`\n* `Europe/Monaco`\n* `Europe/Moscow`\n* `Europe/Nicosia`\n* `Europe/Oslo`\n* `Europe/Paris`\n* `Europe/Podgorica`\n* `Europe/Prague`\n* `Europe/Riga`\n* `Europe/Rome`\n* `Europe/Samara`\n* `Europe/San_Marino`\n* `Europe/Sarajevo`\n* `Europe/Saratov`\n* `Europe/Simferopol`\n* `Europe/Skopje`\n* `Europe/Sofia`\n* `Europe/Stockholm`\n* `Europe/Tallinn`\n* `Europe/Tirane`\n* `Europe/Tiraspol`\n* `Europe/Ulyanovsk`\n* `Europe/Uzhgorod`\n* `Europe/Vaduz`\n* `Europe/Vatican`\n* `Europe/Vienna`\n* `Europe/Vilnius`\n* `Europe/Volgograd`\n* `Europe/Warsaw`\n* `Europe/Zagreb`\n* `Europe/Zaporozhye`\n* `Europe/Zurich`\n* `GB`\n* `GB-Eire`\n* `GMT`\n* `GMT+0`\n* `GMT-0`\n* `GMT0`\n* `Greenwich`\n* `HST`\n* `Hongkong`\n* `Iceland`\n* `Indian/Antananarivo`\n* `Indian/Chagos`\n* `Indian/Christmas`\n* `Indian/Cocos`\n* `Indian/Comoro`\n* `Indian/Kerguelen`\n* `Indian/Mahe`\n* `Indian/Maldives`\n* `Indian/Mauritius`\n* `Indian/Mayotte`\n* `Indian/Reunion`\n* `Iran`\n* `Israel`\n* `Jamaica`\n* `Japan`\n* `Kwajalein`\n* `Libya`\n* `MET`\n* `MST`\n* `MST7MDT`\n* `Mexico/BajaNorte`\n* `Mexico/BajaSur`\n* `Mexico/General`\n* `NZ`\n* `NZ-CHAT`\n* `Navajo`\n* `PRC`\n* `PST8PDT`\n* `Pacific/Apia`\n* `Pacific/Auckland`\n* `Pacific/Bougainville`\n* `Pacific/Chatham`\n* `Pacific/Chuuk`\n* `Pacific/Easter`\n* `Pacific/Efate`\n* `Pacific/Enderbury`\n* `Pacific/Fakaofo`\n* `Pacific/Fiji`\n* `Pacific/Funafuti`\n* `Pacific/Galapagos`\n* `Pacific/Gambier`\n* `Pacific/Guadalcanal`\n* `Pacific/Guam`\n* `Pacific/Honolulu`\n* `Pacific/Johnston`\n* `Pacific/Kanton`\n* `Pacific/Kiritimati`\n* `Pacific/Kosrae`\n* `Pacific/Kwajalein`\n* `Pacific/Majuro`\n* `Pacific/Marquesas`\n* `Pacific/Midway`\n* `Pacific/Nauru`\n* `Pacific/Niue`\n* `Pacific/Norfolk`\n* `Pacific/Noumea`\n* `Pacific/Pago_Pago`\n* `Pacific/Palau`\n* `Pacific/Pitcairn`\n* `Pacific/Pohnpei`\n* `Pacific/Ponape`\n* `Pacific/Port_Moresby`\n* `Pacific/Rarotonga`\n* `Pacific/Saipan`\n* `Pacific/Samoa`\n* `Pacific/Tahiti`\n* `Pacific/Tarawa`\n* `Pacific/Tongatapu`\n* `Pacific/Truk`\n* `Pacific/Wake`\n* `Pacific/Wallis`\n* `Pacific/Yap`\n* `Poland`\n* `Portugal`\n* `ROC`\n* `ROK`\n* `Singapore`\n* `Turkey`\n* `UCT`\n* `US/Alaska`\n* `US/Aleutian`\n* `US/Arizona`\n* `US/Central`\n* `US/East-Indiana`\n* `US/Eastern`\n* `US/Hawaii`\n* `US/Indiana-Starke`\n* `US/Michigan`\n* `US/Mountain`\n* `US/Pacific`\n* `US/Samoa`\n* `UTC`\n* `Universal`\n* `W-SU`\n* `WET`\n* `Zulu`\n* `localtime`',
              }),
            ),
            failure_issue_threshold: Schema.optionalKey(
              Schema.NullOr(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(720),
                ),
              ).annotate({
                description:
                  'How many consecutive missed or failed check-ins in a row before creating a new issue.',
              }),
            ),
            recovery_threshold: Schema.optionalKey(
              Schema.NullOr(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(720),
                ),
              ).annotate({
                description: 'How many successful check-ins in a row before resolving an issue.',
              }),
            ),
          }).annotate({ description: 'The configuration for the monitor.' }),
          slug: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?![0-9]+$)[a-z0-9_\-]+$/),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'Uniquely identifies your monitor within your organization. Changing this slug will require updates to any instrumented check-in calls.',
            }),
          ),
          status: Schema.Literals(['active', 'disabled'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
            .annotate({
              description:
                'Status of the monitor. Disabled monitors will not accept events and will not count towards the monitor quota.\n\n* `active`\n* `disabled`',
            }),
          owner: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The ID of the team or user that owns the monitor. (eg. user:51 or team:6)',
            }),
          ),
          is_muted: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Disable creation of monitor incidents' }),
          ),
        }).annotate({
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/monitors/:monitor_id_or_slug/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          monitor_id_or_slug: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/monitors/:monitor_id_or_slug/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          monitor_id_or_slug: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String.annotate({
            description: 'The project ID or slug to associate the monitor to.',
          }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({
            description:
              'Name of the monitor. Used for notifications. If not set the slug will be derived from your monitor name.',
          }),
          config: Schema.Struct({
            schedule_type: Schema.optionalKey(
              Schema.Literals(['crontab', 'interval']).annotate({
                description:
                  'Currently supports "crontab" or "interval"\n\n* `crontab`\n* `interval`',
              }),
            ),
            schedule: Schema.Unknown.annotate({
              description:
                "Varies depending on the schedule_type. Is either a crontab string, or a 2 element tuple for intervals (e.g. [1, 'day'])",
            }),
            checkin_margin: Schema.optionalKey(
              Schema.NullOr(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(40320),
                ),
              ).annotate({
                description:
                  'How long (in minutes) after the expected checkin time will we wait until we consider the checkin to have been missed.',
              }),
            ),
            max_runtime: Schema.optionalKey(
              Schema.NullOr(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(10080),
                ),
              ).annotate({
                description:
                  'How long (in minutes) is the checkin allowed to run for in CheckInStatus.IN_PROGRESS before it is considered failed. Maximum 10080 (7 days).',
              }),
            ),
            timezone: Schema.optionalKey(
              Schema.Literals([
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
              ]).annotate({
                description:
                  'tz database style timezone string\n\n* `Africa/Abidjan`\n* `Africa/Accra`\n* `Africa/Addis_Ababa`\n* `Africa/Algiers`\n* `Africa/Asmara`\n* `Africa/Asmera`\n* `Africa/Bamako`\n* `Africa/Bangui`\n* `Africa/Banjul`\n* `Africa/Bissau`\n* `Africa/Blantyre`\n* `Africa/Brazzaville`\n* `Africa/Bujumbura`\n* `Africa/Cairo`\n* `Africa/Casablanca`\n* `Africa/Ceuta`\n* `Africa/Conakry`\n* `Africa/Dakar`\n* `Africa/Dar_es_Salaam`\n* `Africa/Djibouti`\n* `Africa/Douala`\n* `Africa/El_Aaiun`\n* `Africa/Freetown`\n* `Africa/Gaborone`\n* `Africa/Harare`\n* `Africa/Johannesburg`\n* `Africa/Juba`\n* `Africa/Kampala`\n* `Africa/Khartoum`\n* `Africa/Kigali`\n* `Africa/Kinshasa`\n* `Africa/Lagos`\n* `Africa/Libreville`\n* `Africa/Lome`\n* `Africa/Luanda`\n* `Africa/Lubumbashi`\n* `Africa/Lusaka`\n* `Africa/Malabo`\n* `Africa/Maputo`\n* `Africa/Maseru`\n* `Africa/Mbabane`\n* `Africa/Mogadishu`\n* `Africa/Monrovia`\n* `Africa/Nairobi`\n* `Africa/Ndjamena`\n* `Africa/Niamey`\n* `Africa/Nouakchott`\n* `Africa/Ouagadougou`\n* `Africa/Porto-Novo`\n* `Africa/Sao_Tome`\n* `Africa/Timbuktu`\n* `Africa/Tripoli`\n* `Africa/Tunis`\n* `Africa/Windhoek`\n* `America/Adak`\n* `America/Anchorage`\n* `America/Anguilla`\n* `America/Antigua`\n* `America/Araguaina`\n* `America/Argentina/Buenos_Aires`\n* `America/Argentina/Catamarca`\n* `America/Argentina/ComodRivadavia`\n* `America/Argentina/Cordoba`\n* `America/Argentina/Jujuy`\n* `America/Argentina/La_Rioja`\n* `America/Argentina/Mendoza`\n* `America/Argentina/Rio_Gallegos`\n* `America/Argentina/Salta`\n* `America/Argentina/San_Juan`\n* `America/Argentina/San_Luis`\n* `America/Argentina/Tucuman`\n* `America/Argentina/Ushuaia`\n* `America/Aruba`\n* `America/Asuncion`\n* `America/Atikokan`\n* `America/Atka`\n* `America/Bahia`\n* `America/Bahia_Banderas`\n* `America/Barbados`\n* `America/Belem`\n* `America/Belize`\n* `America/Blanc-Sablon`\n* `America/Boa_Vista`\n* `America/Bogota`\n* `America/Boise`\n* `America/Buenos_Aires`\n* `America/Cambridge_Bay`\n* `America/Campo_Grande`\n* `America/Cancun`\n* `America/Caracas`\n* `America/Catamarca`\n* `America/Cayenne`\n* `America/Cayman`\n* `America/Chicago`\n* `America/Chihuahua`\n* `America/Ciudad_Juarez`\n* `America/Coral_Harbour`\n* `America/Cordoba`\n* `America/Costa_Rica`\n* `America/Coyhaique`\n* `America/Creston`\n* `America/Cuiaba`\n* `America/Curacao`\n* `America/Danmarkshavn`\n* `America/Dawson`\n* `America/Dawson_Creek`\n* `America/Denver`\n* `America/Detroit`\n* `America/Dominica`\n* `America/Edmonton`\n* `America/Eirunepe`\n* `America/El_Salvador`\n* `America/Ensenada`\n* `America/Fort_Nelson`\n* `America/Fort_Wayne`\n* `America/Fortaleza`\n* `America/Glace_Bay`\n* `America/Godthab`\n* `America/Goose_Bay`\n* `America/Grand_Turk`\n* `America/Grenada`\n* `America/Guadeloupe`\n* `America/Guatemala`\n* `America/Guayaquil`\n* `America/Guyana`\n* `America/Halifax`\n* `America/Havana`\n* `America/Hermosillo`\n* `America/Indiana/Indianapolis`\n* `America/Indiana/Knox`\n* `America/Indiana/Marengo`\n* `America/Indiana/Petersburg`\n* `America/Indiana/Tell_City`\n* `America/Indiana/Vevay`\n* `America/Indiana/Vincennes`\n* `America/Indiana/Winamac`\n* `America/Indianapolis`\n* `America/Inuvik`\n* `America/Iqaluit`\n* `America/Jamaica`\n* `America/Jujuy`\n* `America/Juneau`\n* `America/Kentucky/Louisville`\n* `America/Kentucky/Monticello`\n* `America/Knox_IN`\n* `America/Kralendijk`\n* `America/La_Paz`\n* `America/Lima`\n* `America/Los_Angeles`\n* `America/Louisville`\n* `America/Lower_Princes`\n* `America/Maceio`\n* `America/Managua`\n* `America/Manaus`\n* `America/Marigot`\n* `America/Martinique`\n* `America/Matamoros`\n* `America/Mazatlan`\n* `America/Mendoza`\n* `America/Menominee`\n* `America/Merida`\n* `America/Metlakatla`\n* `America/Mexico_City`\n* `America/Miquelon`\n* `America/Moncton`\n* `America/Monterrey`\n* `America/Montevideo`\n* `America/Montreal`\n* `America/Montserrat`\n* `America/Nassau`\n* `America/New_York`\n* `America/Nipigon`\n* `America/Nome`\n* `America/Noronha`\n* `America/North_Dakota/Beulah`\n* `America/North_Dakota/Center`\n* `America/North_Dakota/New_Salem`\n* `America/Nuuk`\n* `America/Ojinaga`\n* `America/Panama`\n* `America/Pangnirtung`\n* `America/Paramaribo`\n* `America/Phoenix`\n* `America/Port-au-Prince`\n* `America/Port_of_Spain`\n* `America/Porto_Acre`\n* `America/Porto_Velho`\n* `America/Puerto_Rico`\n* `America/Punta_Arenas`\n* `America/Rainy_River`\n* `America/Rankin_Inlet`\n* `America/Recife`\n* `America/Regina`\n* `America/Resolute`\n* `America/Rio_Branco`\n* `America/Rosario`\n* `America/Santa_Isabel`\n* `America/Santarem`\n* `America/Santiago`\n* `America/Santo_Domingo`\n* `America/Sao_Paulo`\n* `America/Scoresbysund`\n* `America/Shiprock`\n* `America/Sitka`\n* `America/St_Barthelemy`\n* `America/St_Johns`\n* `America/St_Kitts`\n* `America/St_Lucia`\n* `America/St_Thomas`\n* `America/St_Vincent`\n* `America/Swift_Current`\n* `America/Tegucigalpa`\n* `America/Thule`\n* `America/Thunder_Bay`\n* `America/Tijuana`\n* `America/Toronto`\n* `America/Tortola`\n* `America/Vancouver`\n* `America/Virgin`\n* `America/Whitehorse`\n* `America/Winnipeg`\n* `America/Yakutat`\n* `America/Yellowknife`\n* `Antarctica/Casey`\n* `Antarctica/Davis`\n* `Antarctica/DumontDUrville`\n* `Antarctica/Macquarie`\n* `Antarctica/Mawson`\n* `Antarctica/McMurdo`\n* `Antarctica/Palmer`\n* `Antarctica/Rothera`\n* `Antarctica/South_Pole`\n* `Antarctica/Syowa`\n* `Antarctica/Troll`\n* `Antarctica/Vostok`\n* `Arctic/Longyearbyen`\n* `Asia/Aden`\n* `Asia/Almaty`\n* `Asia/Amman`\n* `Asia/Anadyr`\n* `Asia/Aqtau`\n* `Asia/Aqtobe`\n* `Asia/Ashgabat`\n* `Asia/Ashkhabad`\n* `Asia/Atyrau`\n* `Asia/Baghdad`\n* `Asia/Bahrain`\n* `Asia/Baku`\n* `Asia/Bangkok`\n* `Asia/Barnaul`\n* `Asia/Beirut`\n* `Asia/Bishkek`\n* `Asia/Brunei`\n* `Asia/Calcutta`\n* `Asia/Chita`\n* `Asia/Choibalsan`\n* `Asia/Chongqing`\n* `Asia/Chungking`\n* `Asia/Colombo`\n* `Asia/Dacca`\n* `Asia/Damascus`\n* `Asia/Dhaka`\n* `Asia/Dili`\n* `Asia/Dubai`\n* `Asia/Dushanbe`\n* `Asia/Famagusta`\n* `Asia/Gaza`\n* `Asia/Harbin`\n* `Asia/Hebron`\n* `Asia/Ho_Chi_Minh`\n* `Asia/Hong_Kong`\n* `Asia/Hovd`\n* `Asia/Irkutsk`\n* `Asia/Istanbul`\n* `Asia/Jakarta`\n* `Asia/Jayapura`\n* `Asia/Jerusalem`\n* `Asia/Kabul`\n* `Asia/Kamchatka`\n* `Asia/Karachi`\n* `Asia/Kashgar`\n* `Asia/Kathmandu`\n* `Asia/Katmandu`\n* `Asia/Khandyga`\n* `Asia/Kolkata`\n* `Asia/Krasnoyarsk`\n* `Asia/Kuala_Lumpur`\n* `Asia/Kuching`\n* `Asia/Kuwait`\n* `Asia/Macao`\n* `Asia/Macau`\n* `Asia/Magadan`\n* `Asia/Makassar`\n* `Asia/Manila`\n* `Asia/Muscat`\n* `Asia/Nicosia`\n* `Asia/Novokuznetsk`\n* `Asia/Novosibirsk`\n* `Asia/Omsk`\n* `Asia/Oral`\n* `Asia/Phnom_Penh`\n* `Asia/Pontianak`\n* `Asia/Pyongyang`\n* `Asia/Qatar`\n* `Asia/Qostanay`\n* `Asia/Qyzylorda`\n* `Asia/Rangoon`\n* `Asia/Riyadh`\n* `Asia/Saigon`\n* `Asia/Sakhalin`\n* `Asia/Samarkand`\n* `Asia/Seoul`\n* `Asia/Shanghai`\n* `Asia/Singapore`\n* `Asia/Srednekolymsk`\n* `Asia/Taipei`\n* `Asia/Tashkent`\n* `Asia/Tbilisi`\n* `Asia/Tehran`\n* `Asia/Tel_Aviv`\n* `Asia/Thimbu`\n* `Asia/Thimphu`\n* `Asia/Tokyo`\n* `Asia/Tomsk`\n* `Asia/Ujung_Pandang`\n* `Asia/Ulaanbaatar`\n* `Asia/Ulan_Bator`\n* `Asia/Urumqi`\n* `Asia/Ust-Nera`\n* `Asia/Vientiane`\n* `Asia/Vladivostok`\n* `Asia/Yakutsk`\n* `Asia/Yangon`\n* `Asia/Yekaterinburg`\n* `Asia/Yerevan`\n* `Atlantic/Azores`\n* `Atlantic/Bermuda`\n* `Atlantic/Canary`\n* `Atlantic/Cape_Verde`\n* `Atlantic/Faeroe`\n* `Atlantic/Faroe`\n* `Atlantic/Jan_Mayen`\n* `Atlantic/Madeira`\n* `Atlantic/Reykjavik`\n* `Atlantic/South_Georgia`\n* `Atlantic/St_Helena`\n* `Atlantic/Stanley`\n* `Australia/ACT`\n* `Australia/Adelaide`\n* `Australia/Brisbane`\n* `Australia/Broken_Hill`\n* `Australia/Canberra`\n* `Australia/Currie`\n* `Australia/Darwin`\n* `Australia/Eucla`\n* `Australia/Hobart`\n* `Australia/LHI`\n* `Australia/Lindeman`\n* `Australia/Lord_Howe`\n* `Australia/Melbourne`\n* `Australia/NSW`\n* `Australia/North`\n* `Australia/Perth`\n* `Australia/Queensland`\n* `Australia/South`\n* `Australia/Sydney`\n* `Australia/Tasmania`\n* `Australia/Victoria`\n* `Australia/West`\n* `Australia/Yancowinna`\n* `Brazil/Acre`\n* `Brazil/DeNoronha`\n* `Brazil/East`\n* `Brazil/West`\n* `CET`\n* `CST6CDT`\n* `Canada/Atlantic`\n* `Canada/Central`\n* `Canada/Eastern`\n* `Canada/Mountain`\n* `Canada/Newfoundland`\n* `Canada/Pacific`\n* `Canada/Saskatchewan`\n* `Canada/Yukon`\n* `Chile/Continental`\n* `Chile/EasterIsland`\n* `Cuba`\n* `EET`\n* `EST`\n* `EST5EDT`\n* `Egypt`\n* `Eire`\n* `Etc/GMT`\n* `Etc/GMT+0`\n* `Etc/GMT+1`\n* `Etc/GMT+10`\n* `Etc/GMT+11`\n* `Etc/GMT+12`\n* `Etc/GMT+2`\n* `Etc/GMT+3`\n* `Etc/GMT+4`\n* `Etc/GMT+5`\n* `Etc/GMT+6`\n* `Etc/GMT+7`\n* `Etc/GMT+8`\n* `Etc/GMT+9`\n* `Etc/GMT-0`\n* `Etc/GMT-1`\n* `Etc/GMT-10`\n* `Etc/GMT-11`\n* `Etc/GMT-12`\n* `Etc/GMT-13`\n* `Etc/GMT-14`\n* `Etc/GMT-2`\n* `Etc/GMT-3`\n* `Etc/GMT-4`\n* `Etc/GMT-5`\n* `Etc/GMT-6`\n* `Etc/GMT-7`\n* `Etc/GMT-8`\n* `Etc/GMT-9`\n* `Etc/GMT0`\n* `Etc/Greenwich`\n* `Etc/UCT`\n* `Etc/UTC`\n* `Etc/Universal`\n* `Etc/Zulu`\n* `Europe/Amsterdam`\n* `Europe/Andorra`\n* `Europe/Astrakhan`\n* `Europe/Athens`\n* `Europe/Belfast`\n* `Europe/Belgrade`\n* `Europe/Berlin`\n* `Europe/Bratislava`\n* `Europe/Brussels`\n* `Europe/Bucharest`\n* `Europe/Budapest`\n* `Europe/Busingen`\n* `Europe/Chisinau`\n* `Europe/Copenhagen`\n* `Europe/Dublin`\n* `Europe/Gibraltar`\n* `Europe/Guernsey`\n* `Europe/Helsinki`\n* `Europe/Isle_of_Man`\n* `Europe/Istanbul`\n* `Europe/Jersey`\n* `Europe/Kaliningrad`\n* `Europe/Kiev`\n* `Europe/Kirov`\n* `Europe/Kyiv`\n* `Europe/Lisbon`\n* `Europe/Ljubljana`\n* `Europe/London`\n* `Europe/Luxembourg`\n* `Europe/Madrid`\n* `Europe/Malta`\n* `Europe/Mariehamn`\n* `Europe/Minsk`\n* `Europe/Monaco`\n* `Europe/Moscow`\n* `Europe/Nicosia`\n* `Europe/Oslo`\n* `Europe/Paris`\n* `Europe/Podgorica`\n* `Europe/Prague`\n* `Europe/Riga`\n* `Europe/Rome`\n* `Europe/Samara`\n* `Europe/San_Marino`\n* `Europe/Sarajevo`\n* `Europe/Saratov`\n* `Europe/Simferopol`\n* `Europe/Skopje`\n* `Europe/Sofia`\n* `Europe/Stockholm`\n* `Europe/Tallinn`\n* `Europe/Tirane`\n* `Europe/Tiraspol`\n* `Europe/Ulyanovsk`\n* `Europe/Uzhgorod`\n* `Europe/Vaduz`\n* `Europe/Vatican`\n* `Europe/Vienna`\n* `Europe/Vilnius`\n* `Europe/Volgograd`\n* `Europe/Warsaw`\n* `Europe/Zagreb`\n* `Europe/Zaporozhye`\n* `Europe/Zurich`\n* `GB`\n* `GB-Eire`\n* `GMT`\n* `GMT+0`\n* `GMT-0`\n* `GMT0`\n* `Greenwich`\n* `HST`\n* `Hongkong`\n* `Iceland`\n* `Indian/Antananarivo`\n* `Indian/Chagos`\n* `Indian/Christmas`\n* `Indian/Cocos`\n* `Indian/Comoro`\n* `Indian/Kerguelen`\n* `Indian/Mahe`\n* `Indian/Maldives`\n* `Indian/Mauritius`\n* `Indian/Mayotte`\n* `Indian/Reunion`\n* `Iran`\n* `Israel`\n* `Jamaica`\n* `Japan`\n* `Kwajalein`\n* `Libya`\n* `MET`\n* `MST`\n* `MST7MDT`\n* `Mexico/BajaNorte`\n* `Mexico/BajaSur`\n* `Mexico/General`\n* `NZ`\n* `NZ-CHAT`\n* `Navajo`\n* `PRC`\n* `PST8PDT`\n* `Pacific/Apia`\n* `Pacific/Auckland`\n* `Pacific/Bougainville`\n* `Pacific/Chatham`\n* `Pacific/Chuuk`\n* `Pacific/Easter`\n* `Pacific/Efate`\n* `Pacific/Enderbury`\n* `Pacific/Fakaofo`\n* `Pacific/Fiji`\n* `Pacific/Funafuti`\n* `Pacific/Galapagos`\n* `Pacific/Gambier`\n* `Pacific/Guadalcanal`\n* `Pacific/Guam`\n* `Pacific/Honolulu`\n* `Pacific/Johnston`\n* `Pacific/Kanton`\n* `Pacific/Kiritimati`\n* `Pacific/Kosrae`\n* `Pacific/Kwajalein`\n* `Pacific/Majuro`\n* `Pacific/Marquesas`\n* `Pacific/Midway`\n* `Pacific/Nauru`\n* `Pacific/Niue`\n* `Pacific/Norfolk`\n* `Pacific/Noumea`\n* `Pacific/Pago_Pago`\n* `Pacific/Palau`\n* `Pacific/Pitcairn`\n* `Pacific/Pohnpei`\n* `Pacific/Ponape`\n* `Pacific/Port_Moresby`\n* `Pacific/Rarotonga`\n* `Pacific/Saipan`\n* `Pacific/Samoa`\n* `Pacific/Tahiti`\n* `Pacific/Tarawa`\n* `Pacific/Tongatapu`\n* `Pacific/Truk`\n* `Pacific/Wake`\n* `Pacific/Wallis`\n* `Pacific/Yap`\n* `Poland`\n* `Portugal`\n* `ROC`\n* `ROK`\n* `Singapore`\n* `Turkey`\n* `UCT`\n* `US/Alaska`\n* `US/Aleutian`\n* `US/Arizona`\n* `US/Central`\n* `US/East-Indiana`\n* `US/Eastern`\n* `US/Hawaii`\n* `US/Indiana-Starke`\n* `US/Michigan`\n* `US/Mountain`\n* `US/Pacific`\n* `US/Samoa`\n* `UTC`\n* `Universal`\n* `W-SU`\n* `WET`\n* `Zulu`\n* `localtime`',
              }),
            ),
            failure_issue_threshold: Schema.optionalKey(
              Schema.NullOr(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(720),
                ),
              ).annotate({
                description:
                  'How many consecutive missed or failed check-ins in a row before creating a new issue.',
              }),
            ),
            recovery_threshold: Schema.optionalKey(
              Schema.NullOr(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(720),
                ),
              ).annotate({
                description: 'How many successful check-ins in a row before resolving an issue.',
              }),
            ),
          }).annotate({ description: 'The configuration for the monitor.' }),
          slug: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?![0-9]+$)[a-z0-9_\-]+$/),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'Uniquely identifies your monitor within your organization. Changing this slug will require updates to any instrumented check-in calls.',
            }),
          ),
          status: Schema.Literals(['active', 'disabled'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
            .annotate({
              description:
                'Status of the monitor. Disabled monitors will not accept events and will not count towards the monitor quota.\n\n* `active`\n* `disabled`',
            }),
          owner: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The ID of the team or user that owns the monitor. (eg. user:51 or team:6)',
            }),
          ),
          is_muted: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Disable creation of monitor incidents' }),
          ),
        }).annotate({
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/monitors/:monitor_id_or_slug/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          monitor_id_or_slug: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/monitors/:monitor_id_or_slug/checkins/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          monitor_id_or_slug: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/notebooks/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            title: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Investigation title.' }),
            projectIds: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
              ).annotate({
                description:
                  'Unique IDs of accessible projects to include. Defaults to an empty list.',
              }),
            ),
            filters: Schema.optionalKey(
              Schema.Record(Schema.String, Schema.Unknown).annotate({
                description: 'Investigation filter object, stored with its original keys.',
              }),
            ),
            source: Schema.optionalKey(
              Schema.Struct({ type: Schema.String }).annotate({
                description:
                  'What a producer writes this notebook about. type names a registered producer source type, and the other fields depend on it. Projects come from the source, so omit projectIds. An active notebook for the same source is returned instead of a new one.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['title', 'projectIds', 'filters', 'source'].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              "Create a blank notebook, or find or create a producer's notebook for its source.\n\nNeeds organization and creator in its context.",
          }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/notebooks/:notebook_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, notebook_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/notebooks/:notebook_id/blocks/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, notebook_id: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            kind: Schema.Literals(['text', 'query']).annotate({
              description:
                "Block kind: text for Markdown or query for an agent-generated data query. A producer's block must be text.\n\n* `text` - Text\n* `query` - Query",
            }),
            notebookVersion: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                description:
                  'Current notebook version from the latest detail response. Stale versions return 409. Send this, or key and revision.',
              }),
            ),
            key: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 128, {
                  expected: 'a string of at most 128 characters',
                }),
              ).annotate({
                description:
                  "The producer's stable key for the block. Writing the same key again updates the block, even if a user edited or deleted it. Send with revision instead of notebookVersion. Only service accounts and Seer agents can send it.",
              }),
            ),
            revision: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(2147483647),
              ).annotate({
                description:
                  "The producer's revision for the block. A block with a newer revision returns 409, and a write can raise it by at most 100.",
              }),
            ),
            position: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              ).annotate({
                description:
                  "Index among the notebook's blocks where a producer's block goes. Later blocks shift down, and a larger index puts it last. A new block goes last when omitted, and an existing block stays put.",
              }),
            ),
            title: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ).annotate({ description: 'Block title. May be empty.' }),
            ),
            content: Schema.optionalKey(
              Schema.String.annotate({
                description: "Markdown content. May be empty, except in a producer's block.",
              }),
            ),
            generationPrompt: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Instructions used when executing the block. May be empty.',
              }),
            ),
            config: Schema.optionalKey(
              Schema.Record(Schema.String, Schema.Unknown).annotate({
                description: 'Block configuration object. Nested keys are preserved.',
              }),
            ),
            display: Schema.optionalKey(
              Schema.Record(Schema.String, Schema.Unknown).annotate({
                description:
                  'Display settings. Text uses type markdown; query uses table, line, bar, or area. Versioned settings use version 1. Charts require xAxis and non-empty yAxes. Defaults to Markdown for text and table for query.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'kind',
                  'notebookVersion',
                  'key',
                  'revision',
                  'position',
                  'title',
                  'content',
                  'generationPrompt',
                  'config',
                  'display',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              "Append a user's block, or write a producer's block by key and revision.\n\nNeeds notebook, user_id and producer_writer in its context.",
          }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/notebooks/:notebook_id/blocks/:block_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          notebook_id: Schema.String,
          block_id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            notebookVersion: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
            ).annotate({
              description:
                'Current notebook version from the latest detail response. Stale versions return 409.',
            }),
            version: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate(
              {
                description:
                  'Current block version from the latest block response. Stale versions return 409.',
              },
            ),
            title: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ).annotate({ description: 'Block title. May be empty.' }),
            ),
            content: Schema.optionalKey(
              Schema.String.annotate({ description: 'User-authored content. May be empty.' }),
            ),
            generationPrompt: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Instructions used when executing the block. May be empty.',
              }),
            ),
            config: Schema.optionalKey(
              Schema.Record(Schema.String, Schema.Unknown).annotate({
                description: 'Block configuration object. Nested keys are preserved.',
              }),
            ),
            display: Schema.optionalKey(
              Schema.Record(Schema.String, Schema.Unknown).annotate({
                description:
                  'Display settings. Text uses type markdown; query uses table, line, bar, or area. Versioned settings use version 1. Charts require xAxis and non-empty yAxes. Defaults to Markdown for text and table for query.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'notebookVersion',
                  'version',
                  'title',
                  'content',
                  'generationPrompt',
                  'config',
                  'display',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              "Camel-case API fields while preserving keys inside JSON objects.\n\nUnknown fields are rejected rather than silently dropped, so a typo'd field\nname fails loudly instead of being ignored.",
          }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/notebooks/:notebook_id/blocks/:block_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          notebook_id: Schema.String,
          block_id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            notebookVersion: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
            ).annotate({
              description:
                'Current notebook version from the latest detail response. Stale versions return 409.',
            }),
            version: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate(
              {
                description:
                  'Current block version from the latest block response. Stale versions return 409.',
              },
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['notebookVersion', 'version'].includes(key)),
            ),
          )
          .annotate({
            description:
              "Camel-case API fields while preserving keys inside JSON objects.\n\nUnknown fields are rejected rather than silently dropped, so a typo'd field\nname fails loudly instead of being ignored.",
          }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/notebooks/:notebook_id/blocks/order/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, notebook_id: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            notebookVersion: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
            ).annotate({
              description:
                'Current notebook version from the latest detail response. Stale versions return 409.',
            }),
            blockIds: Schema.Array(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
            ).annotate({
              description: 'Every active block ID exactly once, in the desired order.',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['notebookVersion', 'blockIds'].includes(key)),
            ),
          )
          .annotate({
            description:
              "Camel-case API fields while preserving keys inside JSON objects.\n\nUnknown fields are rejected rather than silently dropped, so a typo'd field\nname fails loudly instead of being ignored.",
          }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/notifications/actions/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Union([
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt()),
                    Schema.String,
                  ]),
                ),
              ),
            ),
          ),
          project_id_or_slug: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          triggerType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/notifications/actions/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trigger_type: Schema.String.annotate({
            description:
              'Type of the trigger that causes the notification. The only supported trigger right now is: `spike-protection`.',
          }),
          service_type: Schema.String.annotate({
            description:
              'Service that is used for sending the notification.\n- `email`\n- `slack`\n- `sentry_notification`\n- `pagerduty`\n- `opsgenie`\n',
          }),
          integration_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'ID of the integration used as the notification service. See\n[List Integrations](https://docs.sentry.io/api/integrations/list-an-organizations-available-integrations/)\nto retrieve a full list of integrations.\n\nRequired if **service_type** is `slack`, `pagerduty` or `opsgenie`.\n',
            }),
          ),
          target_identifier: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of the notification target, like a Slack channel ID.\n\nRequired if **service_type** is `slack` or `opsgenie`.\n',
            }),
          ),
          target_display: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the notification target, like a Slack channel name.\n\nRequired if **service_type** is `slack` or `opsgenie`.\n',
            }),
          ),
          projects: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of project IDs or slugs that the Notification Action is created for.',
            }),
          ),
          sentry_app_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'ID of the custom integration to notify, when the target is a Sentry app.',
            }),
          ),
          target_type: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('specific')),
          ).annotate({ description: 'How the notification target is addressed.' }),
        }).annotate({
          description:
            'Django Rest Framework serializer for incoming NotificationAction API payloads',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/notifications/actions/:action_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          action_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/notifications/actions/:action_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          action_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trigger_type: Schema.String.annotate({
            description:
              'Type of the trigger that causes the notification. The only supported trigger right now is: `spike-protection`.',
          }),
          service_type: Schema.String.annotate({
            description:
              'Service that is used for sending the notification.\n- `email`\n- `slack`\n- `sentry_notification`\n- `pagerduty`\n- `opsgenie`\n',
          }),
          integration_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'ID of the integration used as the notification service. See\n[List Integrations](https://docs.sentry.io/api/integrations/list-an-organizations-available-integrations/)\nto retrieve a full list of integrations.\n\nRequired if **service_type** is `slack`, `pagerduty` or `opsgenie`.\n',
            }),
          ),
          target_identifier: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of the notification target, like a Slack channel ID.\n\nRequired if **service_type** is `slack` or `opsgenie`.\n',
            }),
          ),
          target_display: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the notification target, like a Slack channel name.\n\nRequired if **service_type** is `slack` or `opsgenie`.\n',
            }),
          ),
          projects: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of project IDs or slugs that the Notification Action is created for.',
            }),
          ),
          sentry_app_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'ID of the custom integration to notify, when the target is a Sentry app.',
            }),
          ),
          target_type: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('specific')),
          ).annotate({ description: 'How the notification target is addressed.' }),
        }).annotate({
          description:
            'Django Rest Framework serializer for incoming NotificationAction API payloads',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/notifications/actions/:action_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          action_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/org-auth-tokens/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/org-auth-tokens/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Required. A name for the token, up to 255 characters, to tell it apart from the organization's other tokens.",
            }),
          ),
          scopes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Scopes to grant the token. Org auth tokens can only be granted `org:ci`, which is also the default: `["org:ci"]`.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/org-auth-tokens/:token_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          token_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/preprodartifacts/:artifact_id/install-details/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, artifact_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/preprodartifacts/:artifact_id/size-analysis/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, artifact_id: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ baseArtifactId: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/preprodartifacts/snapshots/:snapshot_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, snapshot_id: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ compact_metadata: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/preprodartifacts/snapshots/:snapshot_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, snapshot_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/preprodartifacts/snapshots/:snapshot_id/archive/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, snapshot_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/preprodartifacts/snapshots/:snapshot_id/archive/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, snapshot_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/preprodartifacts/snapshots/:snapshot_id/images/:image_identifier/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          snapshot_id: Schema.String,
          image_identifier: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/preprodartifacts/snapshots/latest-base/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String,
          branch: Schema.optionalKey(Schema.String),
          project: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt()),
              Schema.String,
            ]),
          ),
          compact_metadata: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/profiling/chunks/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          profiler_id: Schema.String.check(Schema.isUUID()),
          statsPeriod: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/profiling/flamegraph/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Union([
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt()),
                    Schema.String,
                  ]),
                ),
              ),
            ),
          ),
          environment: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          statsPeriod: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          fingerprint: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
              Schema.isLessThanOrEqualToBigInt(4294967295n),
            ),
          ),
          dataSource: Schema.optionalKey(
            Schema.Literals(['transactions', 'profiles', 'functions', 'spans']),
          ),
          query: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literal('metrics').annotate({ description: '* `metrics`' })),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/project-keys/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          team: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          status: Schema.optionalKey(Schema.Literals(['active', 'inactive'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/projects/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/projects/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({ description: 'The name for the project.' }),
          slug: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^(?![0-9]+$)[a-z0-9_\-]+$/),
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
            ).annotate({
              description:
                'Uniquely identifies a project and is used for the interface.\n        If not provided, it is automatically generated from the name.',
            }),
          ),
          platform: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The platform for the project.' }),
          ),
          default_rules: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '\nDefaults to true where the behavior is to alert the user on every new\nissue. Setting this to false will turn this off and the user must create\ntheir own alerts to be notified of new issues.\n        ',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/projects/:project_id_or_slug/detectors/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({ description: 'Name of the monitor.' }),
            type: Schema.Literal('metric_issue'),
            workflowIds: Schema.optionalKey(
              Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                description:
                  "The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs.",
              }),
            ),
            dataSources: Schema.Array(
              Schema.Struct({
                query_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                dataset: Schema.String,
                query: Schema.String,
                aggregate: Schema.String,
                time_window: Schema.Number.check(Schema.isInt()),
                environment: Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 64, {
                      expected: 'a string of at most 64 characters',
                    }),
                  ),
                ),
                event_types: Schema.Array(Schema.String),
                group_by: Schema.optionalKey(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 200, {
                        expected: 'a string of at most 200 characters',
                      }),
                    ),
                  ),
                ),
                extrapolation_mode: Schema.optionalKey(Schema.NullOr(Schema.String)),
              }).annotate({
                description:
                  'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
              }),
            ),
            config: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    comparisonDelta: Schema.optionalKey(
                      Schema.Literals([300, 900, 3600, 86400, 604800, 2592000]),
                    ),
                    detectionType: Schema.Literal('static'),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['comparisonDelta', 'detectionType'].includes(key),
                      ),
                    ),
                  )
                  .annotate({ description: 'A representation of a metric detector config dict' }),
                Schema.StructWithRest(
                  Schema.Struct({
                    comparisonDelta: Schema.optionalKey(
                      Schema.Literals([300, 900, 3600, 86400, 604800, 2592000]),
                    ),
                    detectionType: Schema.Literal('percent'),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['comparisonDelta', 'detectionType'].includes(key),
                      ),
                    ),
                  )
                  .annotate({ description: 'A representation of a metric detector config dict' }),
                Schema.StructWithRest(
                  Schema.Struct({
                    comparisonDelta: Schema.optionalKey(
                      Schema.Literals([300, 900, 3600, 86400, 604800, 2592000]),
                    ),
                    detectionType: Schema.Literal('dynamic'),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['comparisonDelta', 'detectionType'].includes(key),
                      ),
                    ),
                  )
                  .annotate({ description: 'A representation of a metric detector config dict' }),
              ]),
            ),
            conditionGroup: Schema.Struct({
              id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              logicType: Schema.Literals(['any', 'any-short', 'all', 'none']).annotate({
                description: '* `any`\n* `any-short`\n* `all`\n* `none`',
              }),
              conditions: Schema.Array(
                Schema.Union([
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    conditionResult: Schema.Literals([0, 50, 75]),
                    type: Schema.Literals(['gt', 'lt', 'gte', 'lte']),
                    comparison: Schema.Number,
                  }),
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    conditionResult: Schema.Literals([0, 50, 75]),
                    type: Schema.Literal('anomaly_detection'),
                    comparison: Schema.StructWithRest(
                      Schema.Struct({
                        sensitivity: Schema.Literals(['low', 'medium', 'high']),
                        seasonality: Schema.Literals([
                          'auto',
                          'hourly',
                          'daily',
                          'weekly',
                          'hourly_daily',
                          'hourly_weekly',
                          'hourly_daily_weekly',
                          'daily_weekly',
                        ]),
                        thresholdType: Schema.Literals([0, 1, 2]),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          ['sensitivity', 'seasonality', 'thresholdType'].includes(key),
                        ),
                      ),
                    ),
                  }),
                ]),
              ),
            }).annotate({
              description:
                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
            }),
            owner: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
              }),
            ),
            description: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'A description of the monitor. Will be used in the resulting issue.',
              }),
            ),
            enabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Set to False if you want to disable the monitor.',
              }),
            ),
          }).annotate({
            description:
              'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
          }),
          Schema.Struct({
            name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({ description: 'Name of the monitor.' }),
            type: Schema.Literal('monitor_check_in_failure'),
            workflowIds: Schema.optionalKey(
              Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                description:
                  "The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs.",
              }),
            ),
            dataSources: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 128, {
                        expected: 'a string of at most 128 characters',
                      }),
                    ).annotate({ description: 'Name of the monitor. Used for notifications.' }),
                  ),
                  slug: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({
                      description: 'Uniquely identifies your monitor within your organization.',
                    }),
                  ),
                  status: Schema.optionalKey(Schema.String),
                  owner: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  is_muted: Schema.optionalKey(Schema.Boolean),
                  config: Schema.Record(Schema.String, Schema.Unknown),
                }).annotate({
                  description:
                    'Data source validator for cron monitors.\n\nThis handles creating/updating the Monitor when a detector is created/updated.',
                }),
              ),
            ),
            config: Schema.optionalKey(Schema.Struct({})),
            conditionGroup: Schema.optionalKey(
              Schema.Struct({
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                logicType: Schema.Literals(['any', 'any-short', 'all', 'none']).annotate({
                  description: '* `any`\n* `any-short`\n* `all`\n* `none`',
                }),
                conditions: Schema.optionalKey(Schema.Array(Schema.Unknown)),
              })
                .annotate({
                  description:
                    'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                })
                .annotate({
                  description:
                    '\n            Issue detection configuration for when to create an issue and at what priority level.\n\n\n            - `logicType`: `any`\n            - `type`: Any of `gt` (greater than), `gte` (greater than or equal), `lt` (less than), `lte` (less than or equal), or `anomaly_detection` (dynamic)\n            - `comparison`: Any positive integer. This is threshold that must be crossed for the monitor to create an issue, e.g. "Create a metric issue when there are more than 5 unresolved error events".\n                - If creating a **change** monitor, `comparison` is the current value as a percentage of the value `comparisonDelta` seconds earlier, not the size of the change. For example, use `120` with `gt` for 20% higher, or `70` with `lt` for 30% lower.\n                - If creating a **dynamic** monitor, see the options below.\n                    - `seasonality`: `auto`\n                    - `sensitivity`: Level of responsiveness. Options are one of `low`, `medium`, or `high`\n                    - `thresholdType`: If you want to be alerted to anomalies that are moving above, below, or in both directions in relation to your threshold.\n                        - `0`: Above\n                        - `1`: Below\n                        - `2`: Above and below\n\n            - `conditionResult`: The issue state change when the threshold is crossed.\n                - `75`: High priority\n                - `50`: Low priority\n                - `0`: Resolved\n\n\n            **Threshold Monitor**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "gt",\n                        "comparison": 10,\n                        "conditionResult": 75\n                    },\n                    {\n                        "type": "lte",\n                        "comparison": 10,\n                        "conditionResult": 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Change Monitor** (20% higher than `comparisonDelta` seconds earlier)\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "gt",\n                        "comparison": 120,\n                        "conditionResult": 75\n                    },\n                    {\n                        "type": "lte",\n                        "comparison": 120,\n                        "conditionResult": 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Threshold Monitor with Medium Priority**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        type: "gt",\n                        comparison: 5,\n                        conditionResult: 75\n                    },\n                    {\n                        type: "gt",\n                        comparison: 2,\n                        conditionResult: 50\n                    },\n                    {\n                        type: "lte",\n                        comparison: 2,\n                        conditionResult: 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Dynamic Monitor**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "anomaly_detection",\n                        "comparison": {\n                            "seasonality": "auto",\n                            "sensitivity": "medium",\n                            "thresholdType": 2\n                        },\n                        "conditionResult": 75\n                    }\n                ],\n                "actions": []\n            ```\n        ',
                }),
            ),
            owner: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
              }),
            ),
            description: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'A description of the monitor. Will be used in the resulting issue.',
              }),
            ),
            enabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Set to False if you want to disable the monitor.',
              }),
            ),
          }).annotate({
            description:
              'Validator for monitor incident detection configuration.\n\nThis is a lightweight validator that delegates Monitor creation/update to the\ndata_source field (MonitorDataSourceValidator).',
          }),
          Schema.Struct({
            name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({ description: 'Name of the monitor.' }),
            type: Schema.Literal('preprod_size_analysis'),
            workflowIds: Schema.optionalKey(
              Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                description:
                  "The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs.",
              }),
            ),
            dataSources: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  Schema.Struct({
                    query_type: Schema.optionalKey(Schema.Literal(0)),
                    dataset: Schema.Literal('events'),
                    query: Schema.String.annotate({
                      description: 'A search query to filter the events, such as `is:unresolved`.',
                    }),
                    aggregate: Schema.Literals([
                      'count()',
                      'count_unique(user)',
                      'count_unique(dist)',
                      'count_unique(release)',
                      'count_unique(tags[sentry:user])',
                      'count_unique(tags[sentry:dist])',
                      'count_unique(tags[sentry:release])',
                    ]),
                    time_window: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The time window to aggregate over, in seconds.',
                    }),
                    environment: Schema.NullOr(Schema.String),
                    event_types: Schema.Array(Schema.Literals(['error', 'default'])).check(
                      Schema.isMinLength(1),
                      Schema.isMaxLength(2),
                    ),
                    extrapolation_mode: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  }).annotate({ description: 'Counts error events or the users they affect.' }),
                  Schema.Struct({
                    query_type: Schema.optionalKey(Schema.Literal(1)),
                    dataset: Schema.Literal('events_analytics_platform'),
                    query: Schema.String.annotate({
                      description: 'A search query to filter the events, such as `is:unresolved`.',
                    }),
                    aggregate: Schema.String.check(
                      Schema.isPattern(
                        /^(?:count|count_unique|avg|p50|p75|p90|p95|p99|p100|max|min|sum|epm|failure_count|failure_rate|eps|apdex|user_misery|performance_score|opportunity_score)\(.*\)$/,
                      ),
                    ),
                    time_window: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The time window to aggregate over, in seconds.',
                    }),
                    environment: Schema.NullOr(Schema.String),
                    event_types: Schema.Array(Schema.Literal('trace_item_span')).check(
                      Schema.isBetweenLength(1, 1),
                    ),
                    extrapolation_mode: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  }).annotate({
                    description:
                      'Aggregates span attributes, such as `p95(span.duration)`. To query transaction spans, add `is_transaction:true` to `query`.',
                  }),
                  Schema.Struct({
                    query_type: Schema.optionalKey(Schema.Literal(1)),
                    dataset: Schema.Literal('events_analytics_platform'),
                    query: Schema.String.annotate({
                      description: 'A search query to filter the events, such as `is:unresolved`.',
                    }),
                    aggregate: Schema.String.check(
                      Schema.isPattern(
                        /^(?:count|count_unique|avg|p50|p75|p90|p95|p99|max|min|sum)\(.*\)$/,
                      ),
                    ),
                    time_window: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The time window to aggregate over, in seconds.',
                    }),
                    environment: Schema.NullOr(Schema.String),
                    event_types: Schema.Array(Schema.Literal('trace_item_log')).check(
                      Schema.isBetweenLength(1, 1),
                    ),
                    extrapolation_mode: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  }).annotate({
                    description: 'Aggregates log attributes, such as `count(message)`.',
                  }),
                  Schema.Struct({
                    query_type: Schema.optionalKey(Schema.Literal(1)),
                    dataset: Schema.Literal('events_analytics_platform'),
                    query: Schema.String.annotate({
                      description: 'A search query to filter the events, such as `is:unresolved`.',
                    }),
                    aggregate: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:avg|avg_if|count|count_if|count_unique|count_unique_if|max|max_if|min|min_if|opportunity_score|p50|p50_if|p75|p75_if|p90|p90_if|p95|p95_if|p99|p99_if|per_minute|per_minute_if|per_second|per_second_if|performance_score|sum|sum_if)\(.*\)|equation\|.+)$/,
                      ),
                    ),
                    time_window: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The time window to aggregate over, in seconds.',
                    }),
                    environment: Schema.NullOr(Schema.String),
                    event_types: Schema.Array(Schema.Literal('trace_item_metric')).check(
                      Schema.isBetweenLength(1, 1),
                    ),
                    extrapolation_mode: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  }).annotate({
                    description:
                      'Aggregates an application metric. The function arguments name the metric, its type, and its unit, such as `per_second(value,metric_name,counter,-)`. An `equation|` prefix combines several aggregates.',
                  }),
                  Schema.Struct({
                    query_type: Schema.optionalKey(Schema.Literal(2)),
                    dataset: Schema.Literal('metrics'),
                    query: Schema.String.annotate({
                      description: 'A search query to filter the events, such as `is:unresolved`.',
                    }),
                    aggregate: Schema.String.check(
                      Schema.isPattern(
                        /^percentage\([ ]*(sessions_crashed|users_crashed)[ ]*,[ ]*(sessions|users)[ ]*\)/,
                      ),
                    ),
                    time_window: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The time window to aggregate over, in seconds.',
                    }),
                    environment: Schema.NullOr(Schema.String),
                    event_types: Schema.Array(Schema.String).annotate({
                      description: 'Ignored for this dataset. Send an empty list.',
                    }),
                    extrapolation_mode: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  }).annotate({
                    description:
                      'Measures the percentage of crashed sessions or users, such as `percentage(sessions_crashed, sessions) AS _crash_rate_alert_aggregate`.',
                  }),
                ]),
              ).annotate({
                description:
                  '\n            The data sources for the metric monitor to use based on what you want to measure.\n\n            The schema of each data source lists the `aggregate` values that its `dataset` and\n            `eventTypes` accept.\n\n            `timeWindow` is measured in seconds. Cron Monitors use schedules instead of this field.\n            Legacy metric alert rules expressed this value in minutes, so multiply a legacy value\n            by 60 when migrating it to a monitor. For example, a legacy 5-minute window becomes\n            `"timeWindow": 300`.\n\n            **Number of Errors Metric Monitor**\n            - `eventTypes`: Any of `error` or `default`.\n            ```json\n                [\n                    {\n                        "aggregate": "count()",\n                        "dataset" : "events",\n                        "environment": "prod",\n                        "eventTypes": ["default", "error"],\n                        "query": "is:unresolved",\n                        "queryType": 0,\n                        "timeWindow": 3600\n                    }\n                ]\n            ```\n\n            **Users Experiencing Errors Metric Monitor**\n            - `eventTypes`: Any of `error` or `default`.\n            ```json\n                [\n                    {\n                        "aggregate": "count_unique(tags[sentry:user])",\n                        "dataset" : "events",\n                        "environment": "prod",\n                        "eventTypes": ["default", "error"],\n                        "query": "is:unresolved",\n                        "queryType": 0,\n                        "timeWindow": 3600\n                    }\n                ]\n            ```\n\n\n            **Throughput Metric Monitor**\n            ```json\n                [\n                    {\n                        "aggregate":"count(span.duration)",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Duration Metric Monitor**\n            ```json\n                [\n                    {\n                        "aggregate":"p95(span.duration)",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Failure Rate Metric Monitor**\n            ```json\n                [\n                    {\n                        "aggregate":"failure_rate()",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Largest Contentful Paint Metric Monitor**\n            - `dataset`: Use `events_analytics_platform`. To query transaction spans, add `is_transaction:true` to `query`.\n            - `aggregate`: Valid values are `avg(measurements.lcp)`, `p50(measurements.lcp)`, `p75(measurements.lcp)`, `p95(measurements.lcp)`, `p99(measurements.lcp)`, and `p100(measurements.lcp)`.\n\n            ```json\n                [\n                    {\n                        "aggregate":"p95(measurements.lcp)",\n                        "dataset":"events_analytics_platform",\n                        "environment":"prod",\n                        "eventTypes":["trace_item_span"],\n                        "query":"is_transaction:true",\n                        "queryType":1,\n                        "timeWindow":3600,\n                        "extrapolationMode":"unknown"\n                    }\n                ]\n            ```\n\n            **Custom Metric Monitor**\n            - `dataset`: Use `events_analytics_platform`. To query transaction spans, add `is_transaction:true` to `query`.\n            - `aggregate`: Valid values are:\n            `avg(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p50(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p75(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p95(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p99(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `p100(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.\n            `failure_rate()`\n            `apdex(x)`, where `x` is the value of the Apdex score.\n            `count()`\n\n            ```json\n            [\n                {\n                    "aggregate": "p75(measurements.ttfb)",\n                    "dataset": "events_analytics_platform",\n                    "environment": "prod",\n                    "queryType": 1,\n                    "eventTypes": ["trace_item_span"],\n                    "query": "is_transaction:true",\n                    "timeWindow": 3600,\n                    "extrapolationMode": "unknown"\n                }\n            ]\n            ```\n',
              }),
            ),
            config: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  thresholdType: Schema.Literals([
                    'absolute_diff',
                    'absolute',
                    'relative_diff',
                  ]).annotate({ description: 'The type of threshold to apply' }),
                  measurement: Schema.Literals(['install_size', 'download_size']).annotate({
                    description: 'The measurement to track',
                  }),
                  query: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Search query to filter which artifacts are monitored',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['thresholdType', 'measurement', 'query'].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'Configuration for preprod static analysis detector' }),
            ),
            conditionGroup: Schema.optionalKey(
              Schema.Struct({
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                logicType: Schema.Literals(['any', 'any-short', 'all', 'none']).annotate({
                  description: '* `any`\n* `any-short`\n* `all`\n* `none`',
                }),
                conditions: Schema.optionalKey(Schema.Array(Schema.Unknown)),
              })
                .annotate({
                  description:
                    'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                })
                .annotate({
                  description:
                    '\n            Issue detection configuration for when to create an issue and at what priority level.\n\n\n            - `logicType`: `any`\n            - `type`: Any of `gt` (greater than), `gte` (greater than or equal), `lt` (less than), `lte` (less than or equal), or `anomaly_detection` (dynamic)\n            - `comparison`: Any positive integer. This is threshold that must be crossed for the monitor to create an issue, e.g. "Create a metric issue when there are more than 5 unresolved error events".\n                - If creating a **change** monitor, `comparison` is the current value as a percentage of the value `comparisonDelta` seconds earlier, not the size of the change. For example, use `120` with `gt` for 20% higher, or `70` with `lt` for 30% lower.\n                - If creating a **dynamic** monitor, see the options below.\n                    - `seasonality`: `auto`\n                    - `sensitivity`: Level of responsiveness. Options are one of `low`, `medium`, or `high`\n                    - `thresholdType`: If you want to be alerted to anomalies that are moving above, below, or in both directions in relation to your threshold.\n                        - `0`: Above\n                        - `1`: Below\n                        - `2`: Above and below\n\n            - `conditionResult`: The issue state change when the threshold is crossed.\n                - `75`: High priority\n                - `50`: Low priority\n                - `0`: Resolved\n\n\n            **Threshold Monitor**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "gt",\n                        "comparison": 10,\n                        "conditionResult": 75\n                    },\n                    {\n                        "type": "lte",\n                        "comparison": 10,\n                        "conditionResult": 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Change Monitor** (20% higher than `comparisonDelta` seconds earlier)\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "gt",\n                        "comparison": 120,\n                        "conditionResult": 75\n                    },\n                    {\n                        "type": "lte",\n                        "comparison": 120,\n                        "conditionResult": 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Threshold Monitor with Medium Priority**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        type: "gt",\n                        comparison: 5,\n                        conditionResult: 75\n                    },\n                    {\n                        type: "gt",\n                        comparison: 2,\n                        conditionResult: 50\n                    },\n                    {\n                        type: "lte",\n                        comparison: 2,\n                        conditionResult: 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Dynamic Monitor**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "anomaly_detection",\n                        "comparison": {\n                            "seasonality": "auto",\n                            "sensitivity": "medium",\n                            "thresholdType": 2\n                        },\n                        "conditionResult": 75\n                    }\n                ],\n                "actions": []\n            ```\n        ',
                }),
            ),
            owner: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
              }),
            ),
            description: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'A description of the monitor. Will be used in the resulting issue.',
              }),
            ),
            enabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Set to False if you want to disable the monitor.',
              }),
            ),
          }).annotate({
            description:
              'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
          }),
          Schema.Struct({
            name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({ description: 'Name of the monitor.' }),
            type: Schema.Literal('uptime_domain_failure'),
            workflowIds: Schema.optionalKey(
              Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                description:
                  "The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs.",
              }),
            ),
            dataSources: Schema.Array(
              Schema.Struct({
                url: Schema.String.check(
                  Schema.makeFilter((input) => URL.canParse(input)),
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ),
                headers: Schema.optionalKey(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
                    description: 'Additional headers to send with the check request.',
                  }),
                ),
                timeout_ms: Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1000),
                  Schema.isLessThanOrEqualTo(60000),
                ).annotate({
                  description:
                    'The number of milliseconds the request will wait for a response before timing-out.',
                }),
                method: Schema.optionalKey(
                  Schema.Literals([
                    'GET',
                    'POST',
                    'HEAD',
                    'PUT',
                    'DELETE',
                    'PATCH',
                    'OPTIONS',
                  ]).annotate({
                    description:
                      'The HTTP method used to make the check request.\n\n* `GET`\n* `POST`\n* `HEAD`\n* `PUT`\n* `DELETE`\n* `PATCH`\n* `OPTIONS`',
                  }),
                ),
                trace_sampling: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({
                  description:
                    'When enabled allows check requets to be considered for dowstream performance tracing.',
                }),
                response_capture_enabled: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(true)),
                ).annotate({
                  description:
                    'When enabled, response body and headers will be captured on check failures.',
                }),
                body: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'The body to send with the check request.',
                  }),
                ),
                interval_seconds: Schema.Literals([60, 300, 600, 1200, 1800, 3600]).annotate({
                  description:
                    'Time in seconds between uptime checks.\n\n* `60` - 1 minute\n* `300` - 5 minutes\n* `600` - 10 minutes\n* `1200` - 20 minutes\n* `1800` - 30 minutes\n* `3600` - 1 hour',
                }),
                assertion: Schema.optionalKey(
                  Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown)).annotate({
                    description: 'The assertion to send with the check request.',
                  }),
                ),
              }).annotate({
                description:
                  'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
              }),
            ),
            config: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  mode: Schema.Literals([1, 2, 3]),
                  environment: Schema.NullOr(Schema.String),
                  recoveryThreshold: Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1),
                  ).annotate({
                    description:
                      'Number of consecutive successful checks required to mark monitor as recovered',
                  }),
                  downtimeThreshold: Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1),
                  ).annotate({
                    description:
                      'Number of consecutive failed checks required to mark monitor as down',
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['mode', 'environment', 'recoveryThreshold', 'downtimeThreshold'].includes(
                        key,
                      ),
                    ),
                  ),
                )
                .annotate({ description: 'A representation of an uptime alert' }),
            ),
            conditionGroup: Schema.optionalKey(
              Schema.Struct({
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                logicType: Schema.Literals(['any', 'any-short', 'all', 'none']).annotate({
                  description: '* `any`\n* `any-short`\n* `all`\n* `none`',
                }),
                conditions: Schema.optionalKey(Schema.Array(Schema.Unknown)),
              })
                .annotate({
                  description:
                    'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                })
                .annotate({
                  description:
                    '\n            Issue detection configuration for when to create an issue and at what priority level.\n\n\n            - `logicType`: `any`\n            - `type`: Any of `gt` (greater than), `gte` (greater than or equal), `lt` (less than), `lte` (less than or equal), or `anomaly_detection` (dynamic)\n            - `comparison`: Any positive integer. This is threshold that must be crossed for the monitor to create an issue, e.g. "Create a metric issue when there are more than 5 unresolved error events".\n                - If creating a **change** monitor, `comparison` is the current value as a percentage of the value `comparisonDelta` seconds earlier, not the size of the change. For example, use `120` with `gt` for 20% higher, or `70` with `lt` for 30% lower.\n                - If creating a **dynamic** monitor, see the options below.\n                    - `seasonality`: `auto`\n                    - `sensitivity`: Level of responsiveness. Options are one of `low`, `medium`, or `high`\n                    - `thresholdType`: If you want to be alerted to anomalies that are moving above, below, or in both directions in relation to your threshold.\n                        - `0`: Above\n                        - `1`: Below\n                        - `2`: Above and below\n\n            - `conditionResult`: The issue state change when the threshold is crossed.\n                - `75`: High priority\n                - `50`: Low priority\n                - `0`: Resolved\n\n\n            **Threshold Monitor**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "gt",\n                        "comparison": 10,\n                        "conditionResult": 75\n                    },\n                    {\n                        "type": "lte",\n                        "comparison": 10,\n                        "conditionResult": 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Change Monitor** (20% higher than `comparisonDelta` seconds earlier)\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "gt",\n                        "comparison": 120,\n                        "conditionResult": 75\n                    },\n                    {\n                        "type": "lte",\n                        "comparison": 120,\n                        "conditionResult": 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Threshold Monitor with Medium Priority**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        type: "gt",\n                        comparison: 5,\n                        conditionResult: 75\n                    },\n                    {\n                        type: "gt",\n                        comparison: 2,\n                        conditionResult: 50\n                    },\n                    {\n                        type: "lte",\n                        comparison: 2,\n                        conditionResult: 0\n                    }\n                ],\n                "actions": []\n            ```\n\n            **Dynamic Monitor**\n            ```json\n                "logicType": "any",\n                "conditions": [\n                    {\n                        "type": "anomaly_detection",\n                        "comparison": {\n                            "seasonality": "auto",\n                            "sensitivity": "medium",\n                            "thresholdType": 2\n                        },\n                        "conditionResult": 75\n                    }\n                ],\n                "actions": []\n            ```\n        ',
                }),
            ),
            owner: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
              }),
            ),
            description: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'A description of the monitor. Will be used in the resulting issue.',
              }),
            ),
            enabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Set to False if you want to disable the monitor.',
              }),
            ),
          }).annotate({
            description:
              'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
          }),
        ]).annotate({
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/relay_usage/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/release-threshold-statuses/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          end: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          environment: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          projectSlug: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          release: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          project: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Union([
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt()),
                    Schema.String,
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Union([
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt()),
                    Schema.String,
                  ]),
                ),
              ),
            ),
          ),
          environment: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          query: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/releases/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 200, {
              expected: 'a string of at most 200 characters',
            }),
          ).annotate({
            description:
              'A version identifier for this release. Can be a version number, a commit hash, and so on.',
          }),
          projects: Schema.Array(Schema.String).annotate({
            description: 'A list of project slugs that are involved in this release.',
          }),
          ref: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 200, {
                  expected: 'a string of at most 200 characters',
                }),
              ),
            ).annotate({
              description:
                'An optional commit reference. This is useful if a tagged version has been provided.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            ).annotate({
              description:
                'A URL that points to the release. For instance, this can be the path to an online interface to the source code, such as a GitHub URL.',
            }),
          ),
          dateReleased: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'An optional date that indicates when the release went live.  If not provided the current time is used.',
            }),
          ),
          commits: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 64, {
                    expected: 'a string of at most 64 characters',
                  }),
                ),
                repository: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 64, {
                        expected: 'a string of at most 64 characters',
                      }),
                    ),
                  ),
                ),
                message: Schema.optionalKey(Schema.NullOr(Schema.String)),
                author_name: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 128, {
                        expected: 'a string of at most 128 characters',
                      }),
                    ),
                  ),
                ),
                author_email: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 200, {
                        expected: 'a string of at most 200 characters',
                      }),
                    ),
                  ),
                ),
                timestamp: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                ),
                patch_set: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Array(
                      Schema.Struct({
                        path: Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 510, {
                            expected: 'a string of at most 510 characters',
                          }),
                        ),
                        type: Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1, {
                            expected: 'a string of at most 1 character',
                          }),
                        ),
                      }),
                    ),
                  ),
                ),
              }),
            ).annotate({
              description:
                'An optional list of commit data to be associated. Very long lists are truncated to the most recent commits.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The status of the release. Can be `open` or `archived`.',
            }),
          ),
          owner: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The username of the user to set as the release owner.',
            }),
          ),
          headCommits: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                currentId: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 64, {
                    expected: 'a string of at most 64 characters',
                  }),
                ),
                repository: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 64, {
                    expected: 'a string of at most 64 characters',
                  }),
                ),
                previousId: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 64, {
                        expected: 'a string of at most 64 characters',
                      }),
                    ),
                  ),
                ),
              }),
            ).annotate({
              description:
                '(Deprecated) Use `refs` instead. An optional list of head commits to associate with the release, one per repository.',
            }),
          ),
          refs: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                commit: Schema.String,
                repository: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 200, {
                    expected: 'a string of at most 200 characters',
                  }),
                ),
                previousCommit: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 64, {
                        expected: 'a string of at most 64 characters',
                      }),
                    ),
                  ),
                ),
              }),
            ).annotate({
              description:
                'An optional list of commit references, one per repository, used to associate commits with the release.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/:version/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, version: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.optionalKey(Schema.String),
          project: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt()),
              Schema.String,
            ]),
          ),
          health: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          adoptionStages: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          summaryStatsPeriod: Schema.optionalKey(
            Schema.Literals(['14d', '1d', '1h', '24h', '2d', '30d', '48h', '7d', '90d']),
          ),
          healthStatsPeriod: Schema.optionalKey(
            Schema.Literals(['14d', '1d', '1h', '24h', '2d', '30d', '48h', '7d', '90d']),
          ),
          sort: Schema.optionalKey(Schema.Literal('date')),
          status: Schema.optionalKey(Schema.Literals(['archived', 'open'])),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/releases/:version/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, version: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ref: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 200, {
                  expected: 'a string of at most 200 characters',
                }),
              ),
            ).annotate({
              description:
                'An optional commit reference. This is useful if a tagged version has been provided.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            ).annotate({
              description:
                'A URL that points to the release. For instance, this can be the path to an online interface to the source code, such as a GitHub URL.',
            }),
          ),
          dateReleased: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'An optional date that indicates when the release went live.  If not provided the current time is used.',
            }),
          ),
          commits: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 64, {
                    expected: 'a string of at most 64 characters',
                  }),
                ),
                repository: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 64, {
                        expected: 'a string of at most 64 characters',
                      }),
                    ),
                  ),
                ),
                message: Schema.optionalKey(Schema.NullOr(Schema.String)),
                author_name: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 128, {
                        expected: 'a string of at most 128 characters',
                      }),
                    ),
                  ),
                ),
                author_email: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 200, {
                        expected: 'a string of at most 200 characters',
                      }),
                    ),
                  ),
                ),
                timestamp: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                ),
                patch_set: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Array(
                      Schema.Struct({
                        path: Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 510, {
                            expected: 'a string of at most 510 characters',
                          }),
                        ),
                        type: Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1, {
                            expected: 'a string of at most 1 character',
                          }),
                        ),
                      }),
                    ),
                  ),
                ),
              }),
            ).annotate({
              description:
                'An optional list of commit data to be associated. Very long lists are truncated to the most recent commits.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The status of the release. Can be `open` or `archived`.',
            }),
          ),
          headCommits: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                currentId: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 64, {
                    expected: 'a string of at most 64 characters',
                  }),
                ),
                repository: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 64, {
                    expected: 'a string of at most 64 characters',
                  }),
                ),
                previousId: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 64, {
                        expected: 'a string of at most 64 characters',
                      }),
                    ),
                  ),
                ),
              }),
            ).annotate({
              description: 'Deprecated, use `commits`. Head commits to associate with the release.',
            }),
          ),
          refs: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                commit: Schema.String,
                repository: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 200, {
                    expected: 'a string of at most 200 characters',
                  }),
                ),
                previousCommit: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 64, {
                        expected: 'a string of at most 64 characters',
                      }),
                    ),
                  ),
                ),
              }),
            ).annotate({
              description:
                "An optional way to indicate the start and end commits for each repository included in a release. Head commits must include parameters ``repository`` and ``commit`` (the HEAD SHA). For GitLab repositories, please use the Group name instead of the slug. They can optionally include ``previousCommit`` (the SHA of the HEAD of the previous release), which should be specified if this is the first time you've sent commit data.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/releases/:version/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, version: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/:version/commits/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, version: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/:version/deploys/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, version: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/releases/:version/deploys/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, version: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: "The environment you're deploying to" }),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 64, {
                  expected: 'a string of at most 64 characters',
                }),
              ),
            ).annotate({ description: 'The optional name of the deploy' }),
          ),
          url: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            ).annotate({ description: 'The optional URL that points to the deploy' }),
          ),
          dateStarted: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'An optional date that indicates when the deploy started' }),
          ),
          dateFinished: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'An optional date that indicates when the deploy ended. If not provided, the current time is used.',
            }),
          ),
          projects: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "The optional list of project slugs to create a deploy within. If not provided, deploys are created for all of the release's projects.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/:version/files/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, version: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          checksum: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/releases/:version/files/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, version: Schema.String }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description: 'The multipart-encoded file contents to upload.',
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The name (full path) the file will be referenced as, e.g. the full web URI of a JavaScript file. Defaults to the uploaded file's name.",
            }),
          ),
          dist: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the distribution to associate the file with.',
            }),
          ),
          header: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({
              description:
                'Headers to attach to the file, each formatted as a `"key:value"` string (for example, to define a content type). May be supplied multiple times.',
            }),
          ),
        }).annotate({
          description:
            'Documents the multipart/form-data body of the release file upload endpoints.\n\nThe endpoints read the upload directly off ``request.data``; this serializer\nexists to describe the request body in the OpenAPI schema.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/:version/files/:file_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          version: Schema.String,
          file_id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ download: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/releases/:version/files/:file_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          version: Schema.String,
          file_id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 200, {
              expected: 'a string of at most 200 characters',
            }),
          ).annotate({ description: 'The new name (full path) of the file.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/releases/:version/files/:file_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          version: Schema.String,
          file_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/:version/previous-with-commits/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, version: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Union([
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt()),
                    Schema.String,
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/replay-count/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          data_source: Schema.Literals(['errors', 'search_issues', 'spans']),
          environment: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          statsPeriod: Schema.optionalKey(Schema.String),
          project: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Union([
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt()),
                    Schema.String,
                  ]),
                ),
              ),
            ),
          ),
          project_id_or_slug: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          returnIds: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/replay-selectors/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          statsPeriod: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          project: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Union([
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt()),
                    Schema.String,
                  ]),
                ),
              ),
            ),
          ),
          projectSlug: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          sort: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          sortBy: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          orderBy: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/replays/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          statsPeriod: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          field: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
                  ]).annotate({
                    description:
                      '* `activity`\n* `browser`\n* `clicks`\n* `count_dead_clicks`\n* `count_errors`\n* `count_infos`\n* `count_rage_clicks`\n* `count_segments`\n* `count_urls`\n* `count_warnings`\n* `device`\n* `dist`\n* `duration`\n* `environment`\n* `error_ids`\n* `finished_at`\n* `has_viewed`\n* `id`\n* `is_archived`\n* `os`\n* `ota_updates`\n* `platform`\n* `project_id`\n* `releases`\n* `replay_type`\n* `sdk`\n* `segment_names`\n* `started_at`\n* `tags`\n* `trace_ids`\n* `urls`\n* `user`',
                  }),
                ),
              ),
            ),
          ),
          project: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Union([
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt()),
                    Schema.String,
                  ]),
                ),
              ),
            ),
          ),
          projectSlug: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          environment: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          sort: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          sortBy: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          orderBy: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          query: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          queryReferrer: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/replays/:replay_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          replay_id: Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          statsPeriod: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          field: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
                  ]).annotate({
                    description:
                      '* `activity`\n* `browser`\n* `clicks`\n* `count_dead_clicks`\n* `count_errors`\n* `count_infos`\n* `count_rage_clicks`\n* `count_segments`\n* `count_urls`\n* `count_warnings`\n* `device`\n* `dist`\n* `duration`\n* `environment`\n* `error_ids`\n* `finished_at`\n* `has_viewed`\n* `id`\n* `is_archived`\n* `os`\n* `ota_updates`\n* `platform`\n* `project_id`\n* `releases`\n* `replay_type`\n* `sdk`\n* `segment_names`\n* `started_at`\n* `tags`\n* `trace_ids`\n* `urls`\n* `user`',
                  }),
                ),
              ),
            ),
          ),
          project: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Union([
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt()),
                    Schema.String,
                  ]),
                ),
              ),
            ),
          ),
          projectSlug: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          environment: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          sort: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          sortBy: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          orderBy: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          query: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          queryReferrer: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/repos/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.Literals(['active', 'deleted'])),
          integration_id: Schema.optionalKey(Schema.String),
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/repos/:repo_id/commits/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, repo_id: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/repos/settings/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repositoryIds: Schema.Array(Schema.Number.check(Schema.isInt()))
            .check(Schema.isMaxLength(1000))
            .annotate({
              description:
                'List of repository IDs to update settings for. Maximum 1000 repositories.',
            }),
          enabledCodeReview: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether code review is enabled for these repositories',
            }),
          ),
          codeReviewTriggers: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['on_new_commit', 'on_ready_for_review']).annotate({
                description:
                  'A code review trigger to enable.\n\n* `on_new_commit`\n* `on_ready_for_review`',
              }),
            ).annotate({ description: 'List of triggers for code review' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/Groups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startIndex: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          filter: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          excludedAttributes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/scim/v2/Groups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          displayName: Schema.String.annotate({
            description: 'The slug of the team that is shown in the UI.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/Groups/:team_id_or_slug',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ team_id_or_slug: Schema.String, organization_id_or_slug: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/scim/v2/Groups/:team_id_or_slug',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, team_id_or_slug: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organization_id_or_slug/scim/v2/Groups/:team_id_or_slug',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, team_id_or_slug: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schemas: Schema.Array(Schema.String).annotate({
            description:
              'SCIM schema URIs identifying the request format. Must be the PatchOp schema.',
          }),
          Operations: Schema.Array(
            Schema.Struct({
              op: Schema.String,
              value: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
              path: Schema.optionalKey(Schema.String),
            }),
          ).annotate({
            description:
              'The list of operations to perform. Valid operations are:\n* Renaming a team:\n```json\n{\n    "Operations": [{\n        "op": "replace",\n        "value": {\n            "id": 23,\n            "displayName": "newName"\n        }\n    }]\n}\n```\n* Adding a member to a team:\n```json\n{\n    "Operations": [{\n        "op": "add",\n        "path": "members",\n        "value": [\n            {\n                "value": 23,\n                "display": "testexample@example.com"\n            }\n        ]\n    }]\n}\n```\n* Removing a member from a team:\n```json\n{\n    "Operations": [{\n        "op": "remove",\n        "path": "members[value eq "23"]"\n    }]\n}\n```\n* Replacing an entire member set of a team:\n```json\n{\n    "Operations": [{\n        "op": "replace",\n        "path": "members",\n        "value": [\n            {\n                "value": 23,\n                "display": "testexample2@sentry.io"\n            },\n            {\n                "value": 24,\n                "display": "testexample3@sentry.io"\n            }\n        ]\n    }]\n}\n```\n',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/ResourceTypes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/ResourceTypes/:resource_type_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          resource_type_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/Schemas/:schema_uri',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, schema_uri: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/ServiceProviderConfig',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/Users',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startIndex: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          filter: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          excludedAttributes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/scim/v2/Users',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userName: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({ description: 'The SAML field used for email.' }),
          sentryOrgRole: Schema.optionalKey(
            Schema.Literals(['billing', 'member', 'manager', 'admin']).annotate({
              description:
                "The organization role of the member. If unspecified, this will be\n                    set to the organization's default role. The options are:\n\n* `billing` - Can manage payment and compliance details.\n* `member` - Can view and act on events, as well as view most other data within the organization.\n* `manager` - Has full management access to all teams and projects. Can also manage\n        the organization's membership.\n* `admin` - Can edit global integrations, manage projects, and add/remove teams.\n        They automatically assume the Team Admin role for teams they join.\n        Note: This role can no longer be assigned in Business and Enterprise plans. Use `TeamRoles` instead.\n        ",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/Users/:member_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, member_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/scim/v2/Users/:member_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, member_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organization_id_or_slug/scim/v2/Users/:member_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, member_id: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Operations: Schema.Array(
            Schema.Struct({
              op: Schema.String,
              value: Schema.Unknown,
              path: Schema.optionalKey(Schema.String),
            }),
          )
            .check(Schema.isMaxLength(100))
            .annotate({
              description:
                'A list of operations to perform. Currently, the only valid operation is setting\na member\'s `active` attribute to false, after which the member will be permanently deleted.\n```json\n{\n    "Operations": [{\n        "op": "replace",\n        "path": "active",\n        "value": False\n    }]\n}\n```\n',
            }),
          schemas: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'SCIM schema URIs identifying the request format. Must be the PatchOp schema.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/sentry-app-components/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/sentry-apps/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/sessions/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          field: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          environment: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          statsPeriod: Schema.optionalKey(Schema.String),
          project: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Union([
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt()),
                    Schema.String,
                  ]),
                ),
              ),
            ),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          interval: Schema.optionalKey(Schema.String),
          groupBy: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          orderBy: Schema.optionalKey(Schema.String),
          includeTotals: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          includeSeries: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/shortids/:issue_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, issue_id: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collapse: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['base', 'filtered', 'lifetime', 'stats', 'unhandled']),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/starred-service-spans/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          service_span: Schema.String.annotate({
            description: 'The name of the service span to star or unstar.',
          }),
          project_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
          ).annotate({ description: 'The ID of the project the service span belongs to.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/starred-service-spans/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          service_span: Schema.String,
          project_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/stats-summary/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          field: Schema.Literals(['sum(quantity)', 'sum(times_seen)']),
          statsPeriod: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          interval: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          project: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Unknown)),
            ),
          ),
          category: Schema.optionalKey(
            Schema.Literals(['error', 'transaction', 'attachment', 'replays', 'profiles']),
          ),
          outcome: Schema.optionalKey(
            Schema.Literals([
              'accepted',
              'filtered',
              'rate_limited',
              'invalid',
              'abuse',
              'client_discard',
              'cardinality_limited',
            ]),
          ),
          reason: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          download: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/stats_v2/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupBy: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals(['outcome', 'category', 'reason', 'project']).annotate({
                  description: '* `outcome`\n* `category`\n* `reason`\n* `project`',
                }),
              ),
            ),
          ),
          field: Schema.Literals(['sum(quantity)', 'sum(times_seen)']),
          statsPeriod: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          interval: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          project: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Unknown)),
            ),
          ),
          category: Schema.optionalKey(
            Schema.Literals([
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
            ]),
          ),
          outcome: Schema.optionalKey(
            Schema.Literals([
              'accepted',
              'filtered',
              'rate_limited',
              'invalid',
              'abuse',
              'client_discard',
              'cardinality_limited',
            ]),
          ),
          reason: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/tags/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Union([
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt()),
                    Schema.String,
                  ]),
                ),
              ),
            ),
          ),
          environment: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          statsPeriod: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          dataset: Schema.optionalKey(
            Schema.Literals(['discover', 'events', 'replays', 'search_issues']),
          ),
          use_cache: Schema.optionalKey(Schema.Literals(['0', '1'])),
          useFlagsBackend: Schema.optionalKey(Schema.Literals(['0', '1'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/teams/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          detailed: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/teams/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^(?![0-9]+$)[a-z0-9_\-]+$/),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'Uniquely identifies a team and is used for the interface. If not\n        provided, it is automatically generated from the name.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 64, {
                  expected: 'a string of at most 64 characters',
                }),
              ),
            ).annotate({
              description:
                '**`[DEPRECATED]`** The name for the team. If not provided, it is\n        automatically generated from the slug',
              jsonSchemaDeprecated: true,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/trace-items/attributes/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          statsPeriod: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          environment: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          project: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Union([
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt()),
                    Schema.String,
                  ]),
                ),
              ),
            ),
          ),
          dataset: Schema.optionalKey(
            Schema.Literals(['logs', 'preprod', 'processing_errors', 'spans', 'tracemetrics']),
          ),
          itemType: Schema.optionalKey(
            Schema.Literals(['logs', 'preprod', 'processing_errors', 'spans', 'tracemetrics']),
          ),
          attributeType: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['array', 'boolean', 'number', 'string'])),
              ),
            ),
          ),
          substringMatch: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String),
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('context'))),
            ),
          ),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/trace-items/metrics/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Union([
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt()),
                    Schema.String,
                  ]),
                ),
              ),
            ),
          ),
          environment: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          statsPeriod: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          query: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(
            Schema.Literals([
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
            ]),
          ),
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('context'))),
            ),
          ),
          contextOnly: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/trace-items/stats/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          statsType: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literal('attributeDistributions').annotate({
                  description: '* `attributeDistributions`',
                }),
              ),
            ),
          ),
          project: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Union([
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt()),
                    Schema.String,
                  ]),
                ),
              ),
            ),
          ),
          environment: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          statsPeriod: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          query: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          substringMatch: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          traceItemsLimit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(1000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
          itemType: Schema.Literals(['spans', 'occurrences']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('spans')),
          ),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/trace-logs/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          statsPeriod: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          traceId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          replayId: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          timestamp: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/trace-meta/:trace_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, trace_id: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          statsPeriod: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          timestamp: Schema.optionalKey(Schema.String),
          include_uptime: Schema.optionalKey(Schema.Literals(['0', '1'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/trace/:trace_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, trace_id: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          statsPeriod: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          referrer: Schema.optionalKey(Schema.String),
          timestamp: Schema.optionalKey(Schema.String),
          errorId: Schema.optionalKey(Schema.String),
          additional_attributes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          include_uptime: Schema.optionalKey(Schema.Literals(['0', '1'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/user-teams/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/workflows/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sortBy: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          detector: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          type: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('alert'))),
            ),
          ),
          project: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Union([
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt()),
                    Schema.String,
                  ]),
                ),
              ),
            ),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/workflows/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          project: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Union([
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt()),
                    Schema.String,
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.Boolean.annotate({
            description: 'Whether to enable or disable the alerts',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/workflows/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The name of the alert' }),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the existing alert' }),
          ),
          enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description: 'Whether the alert is enabled or disabled',
          }),
          detectorIds: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description:
                "The IDs of the monitors to connect this alert to. Use 'Fetch an Organization's Monitors' to find the IDs.",
            }),
          ),
          config: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description:
                '\n        Typically the frequency at which the alert will fire, in minutes.\n\n        - `0`: 0 minutes\n        - `5`: 5 minutes\n        - `10`: 10 minutes\n        - `30`: 30 minutes\n        - `60`: 1 hour\n        - `180`: 3 hours\n        - `720`: 12 hours\n        - `1440`: 24 hours\n\n        ```json\n            {\n                "frequency": 60\n            }\n        ```\n        ',
            }),
          ),
          environment: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The name of the environment for the alert to evaluate in',
            }),
          ),
          triggers: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              logicType: Schema.Literal('any-short'),
              conditions: Schema.optionalKey(
                Schema.Array(
                  Schema.Union([
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('every_event'),
                      comparison: Schema.Boolean,
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('first_seen_event'),
                      comparison: Schema.Boolean,
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('issue_resolved_trigger'),
                      comparison: Schema.Boolean,
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('reappeared_event'),
                      comparison: Schema.Boolean,
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('regression_event'),
                      comparison: Schema.Boolean,
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('seer_activity_trigger'),
                      comparison: Schema.Array(
                        Schema.Literals([
                          'rca_completed',
                          'solution_completed',
                          'coding_completed',
                          'pr_ready_for_review',
                        ]),
                      ).check(Schema.isMinLength(1), Schema.isUnique()),
                      conditionResult: Schema.Unknown,
                    }),
                  ]),
                ),
              ),
            }).annotate({
              description:
                'The conditions on which the alert will trigger. See available options below.\n        ```json\n        {\n            "triggers": {\n                "organizationId": "1",\n                "logicType": "any-short",\n                "conditions": [\n                    {\n                        "type": "first_seen_event",\n                        "comparison": true,\n                        "conditionResult": true\n                    },\n                    {\n                        "type": "issue_resolved_trigger",\n                        "comparison": true,\n                        "conditionResult": true\n                    },\n                    {\n                        "type": "reappeared_event",\n                        "comparison": true,\n                        "conditionResult": true\n                    },\n                    {\n                        "type": "regression_event",\n                        "comparison": true,\n                        "conditionResult": true\n                    },\n                    {\n                        "type": "seer_activity_trigger",\n                        "comparison": [\n                            "rca_completed",\n                            "solution_completed",\n                            "coding_completed",\n                            "pr_ready_for_review"\n                        ],\n                        "conditionResult": true\n                    }\n                ]\n            }\n        }\n        ```\n        ',
            }),
          ),
          actionFilters: Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              logicType: Schema.Literals(['any', 'any-short', 'all', 'none']).annotate({
                description: '* `any`\n* `any-short`\n* `all`\n* `none`',
              }),
              conditions: Schema.optionalKey(
                Schema.Array(
                  Schema.Union([
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('age_comparison'),
                      comparison: Schema.StructWithRest(
                        Schema.Struct({
                          comparisonType: Schema.Literals(['older', 'newer']),
                          value: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                          ),
                          time: Schema.Literals(['minute', 'hour', 'day', 'week']),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['comparisonType', 'value', 'time'].includes(key),
                          ),
                        ),
                      ),
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('assigned_to'),
                      comparison: Schema.StructWithRest(
                        Schema.Struct({
                          targetType: Schema.Literals(['Unassigned', 'Team', 'Member']),
                          targetIdentifier: Schema.optionalKey(
                            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['targetType', 'targetIdentifier'].includes(key),
                          ),
                        ),
                      ),
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('event_attribute'),
                      comparison: Schema.Union([
                        Schema.Unknown,
                        Schema.Struct({
                          attribute: Schema.Literals([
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
                          match: Schema.Unknown.check(
                            Schema.makeFilter(
                              (input) => !['is', 'ns'].some((item) => item === input),
                            ),
                          ),
                          value: Schema.String,
                        }),
                      ]),
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('event_frequency_count'),
                      comparison: Schema.StructWithRest(
                        Schema.Struct({
                          interval: Schema.Literals(['1m', '5m', '15m', '1h', '1d', '1w', '30d']),
                          value: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                          ),
                          filters: Schema.optionalKey(
                            Schema.Array(
                              Schema.Union([
                                Schema.Union([
                                  Schema.Unknown,
                                  Schema.Struct({
                                    key: Schema.String.check(
                                      Schema.isPattern(/^[a-zA-Z0-9_\.:-]+$/),
                                    ),
                                    match: Schema.Unknown.check(
                                      Schema.makeFilter(
                                        (input) => !['is', 'ns'].some((item) => item === input),
                                      ),
                                    ),
                                    value: Schema.String,
                                  }),
                                ]),
                                Schema.Union([
                                  Schema.Unknown,
                                  Schema.Struct({
                                    attribute: Schema.Literals([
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
                                    match: Schema.Unknown.check(
                                      Schema.makeFilter(
                                        (input) => !['is', 'ns'].some((item) => item === input),
                                      ),
                                    ),
                                    value: Schema.String,
                                  }),
                                ]),
                              ]),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['interval', 'value', 'filters'].includes(key),
                          ),
                        ),
                      ),
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('event_frequency_percent'),
                      comparison: Schema.StructWithRest(
                        Schema.Struct({
                          interval: Schema.Literals(['1m', '5m', '15m', '1h', '1d', '1w', '30d']),
                          value: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                          ),
                          comparisonInterval: Schema.Literals([
                            '5m',
                            '15m',
                            '1h',
                            '1d',
                            '1w',
                            '30d',
                          ]),
                          filters: Schema.optionalKey(
                            Schema.Array(
                              Schema.Union([
                                Schema.Union([
                                  Schema.Unknown,
                                  Schema.Struct({
                                    key: Schema.String.check(
                                      Schema.isPattern(/^[a-zA-Z0-9_\.:-]+$/),
                                    ),
                                    match: Schema.Unknown.check(
                                      Schema.makeFilter(
                                        (input) => !['is', 'ns'].some((item) => item === input),
                                      ),
                                    ),
                                    value: Schema.String,
                                  }),
                                ]),
                                Schema.Union([
                                  Schema.Unknown,
                                  Schema.Struct({
                                    attribute: Schema.Literals([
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
                                    match: Schema.Unknown.check(
                                      Schema.makeFilter(
                                        (input) => !['is', 'ns'].some((item) => item === input),
                                      ),
                                    ),
                                    value: Schema.String,
                                  }),
                                ]),
                              ]),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['interval', 'value', 'comparisonInterval', 'filters'].includes(key),
                          ),
                        ),
                      ),
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('event_unique_user_frequency_count'),
                      comparison: Schema.StructWithRest(
                        Schema.Struct({
                          interval: Schema.Literals(['1m', '5m', '15m', '1h', '1d', '1w', '30d']),
                          value: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                          ),
                          filters: Schema.optionalKey(
                            Schema.Array(
                              Schema.Union([
                                Schema.Union([
                                  Schema.Unknown,
                                  Schema.Struct({
                                    key: Schema.String.check(
                                      Schema.isPattern(/^[a-zA-Z0-9_\.:-]+$/),
                                    ),
                                    match: Schema.Unknown.check(
                                      Schema.makeFilter(
                                        (input) => !['is', 'ns'].some((item) => item === input),
                                      ),
                                    ),
                                    value: Schema.String,
                                  }),
                                ]),
                                Schema.Union([
                                  Schema.Unknown,
                                  Schema.Struct({
                                    attribute: Schema.Literals([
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
                                    match: Schema.Unknown.check(
                                      Schema.makeFilter(
                                        (input) => !['is', 'ns'].some((item) => item === input),
                                      ),
                                    ),
                                    value: Schema.String,
                                  }),
                                ]),
                              ]),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['interval', 'value', 'filters'].includes(key),
                          ),
                        ),
                      ),
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('event_unique_user_frequency_percent'),
                      comparison: Schema.StructWithRest(
                        Schema.Struct({
                          interval: Schema.Literals(['1m', '5m', '15m', '1h', '1d', '1w', '30d']),
                          value: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                          ),
                          comparisonInterval: Schema.Literals([
                            '5m',
                            '15m',
                            '1h',
                            '1d',
                            '1w',
                            '30d',
                          ]),
                          filters: Schema.optionalKey(
                            Schema.Array(
                              Schema.Union([
                                Schema.Union([
                                  Schema.Unknown,
                                  Schema.Struct({
                                    key: Schema.String.check(
                                      Schema.isPattern(/^[a-zA-Z0-9_\.:-]+$/),
                                    ),
                                    match: Schema.Unknown.check(
                                      Schema.makeFilter(
                                        (input) => !['is', 'ns'].some((item) => item === input),
                                      ),
                                    ),
                                    value: Schema.String,
                                  }),
                                ]),
                                Schema.Union([
                                  Schema.Unknown,
                                  Schema.Struct({
                                    attribute: Schema.Literals([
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
                                    match: Schema.Unknown.check(
                                      Schema.makeFilter(
                                        (input) => !['is', 'ns'].some((item) => item === input),
                                      ),
                                    ),
                                    value: Schema.String,
                                  }),
                                ]),
                              ]),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['interval', 'value', 'comparisonInterval', 'filters'].includes(key),
                          ),
                        ),
                      ),
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('issue_category'),
                      comparison: Schema.StructWithRest(
                        Schema.Struct({
                          value: Schema.Literals([
                            1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 19,
                          ]),
                          include: Schema.optionalKey(Schema.Boolean),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) => ['value', 'include'].includes(key)),
                        ),
                      ),
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('issue_occurrences'),
                      comparison: Schema.StructWithRest(
                        Schema.Struct({
                          value: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) => ['value'].includes(key)),
                        ),
                      ),
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('issue_priority_deescalating'),
                      comparison: Schema.Literals([25, 50, 75]),
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('issue_priority_greater_or_equal'),
                      comparison: Schema.Literals([25, 50, 75]),
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('issue_type'),
                      comparison: Schema.StructWithRest(
                        Schema.Struct({
                          value: Schema.Literals([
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
                          include: Schema.optionalKey(Schema.Boolean),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) => ['value', 'include'].includes(key)),
                        ),
                      ),
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('latest_adopted_release'),
                      comparison: Schema.StructWithRest(
                        Schema.Struct({
                          releaseAgeType: Schema.Literals(['oldest', 'newest']),
                          ageComparison: Schema.Literals(['older', 'newer']),
                          environment: Schema.String,
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['releaseAgeType', 'ageComparison', 'environment'].includes(key),
                          ),
                        ),
                      ),
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('latest_release'),
                      comparison: Schema.Boolean,
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('level'),
                      comparison: Schema.StructWithRest(
                        Schema.Struct({
                          level: Schema.Literals([0, 10, 20, 30, 40, 50]),
                          match: Schema.Literals(['eq', 'gte', 'lte']),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) => ['level', 'match'].includes(key)),
                        ),
                      ),
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('percent_sessions_count'),
                      comparison: Schema.StructWithRest(
                        Schema.Struct({
                          interval: Schema.Literals(['1m', '5m', '10m', '30m', '1h']),
                          value: Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(100),
                          ),
                          filters: Schema.optionalKey(
                            Schema.Array(
                              Schema.Union([
                                Schema.Union([
                                  Schema.Unknown,
                                  Schema.Struct({
                                    key: Schema.String.check(
                                      Schema.isPattern(/^[a-zA-Z0-9_\.:-]+$/),
                                    ),
                                    match: Schema.Unknown.check(
                                      Schema.makeFilter(
                                        (input) => !['is', 'ns'].some((item) => item === input),
                                      ),
                                    ),
                                    value: Schema.String,
                                  }),
                                ]),
                                Schema.Union([
                                  Schema.Unknown,
                                  Schema.Struct({
                                    attribute: Schema.Literals([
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
                                    match: Schema.Unknown.check(
                                      Schema.makeFilter(
                                        (input) => !['is', 'ns'].some((item) => item === input),
                                      ),
                                    ),
                                    value: Schema.String,
                                  }),
                                ]),
                              ]),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['interval', 'value', 'filters'].includes(key),
                          ),
                        ),
                      ),
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('percent_sessions_percent'),
                      comparison: Schema.StructWithRest(
                        Schema.Struct({
                          interval: Schema.Literals(['1m', '5m', '10m', '30m', '1h']),
                          value: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
                          comparisonInterval: Schema.Literals([
                            '5m',
                            '15m',
                            '1h',
                            '1d',
                            '1w',
                            '30d',
                          ]),
                          filters: Schema.optionalKey(
                            Schema.Array(
                              Schema.Union([
                                Schema.Union([
                                  Schema.Unknown,
                                  Schema.Struct({
                                    key: Schema.String.check(
                                      Schema.isPattern(/^[a-zA-Z0-9_\.:-]+$/),
                                    ),
                                    match: Schema.Unknown.check(
                                      Schema.makeFilter(
                                        (input) => !['is', 'ns'].some((item) => item === input),
                                      ),
                                    ),
                                    value: Schema.String,
                                  }),
                                ]),
                                Schema.Union([
                                  Schema.Unknown,
                                  Schema.Struct({
                                    attribute: Schema.Literals([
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
                                    match: Schema.Unknown.check(
                                      Schema.makeFilter(
                                        (input) => !['is', 'ns'].some((item) => item === input),
                                      ),
                                    ),
                                    value: Schema.String,
                                  }),
                                ]),
                              ]),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['interval', 'value', 'comparisonInterval', 'filters'].includes(key),
                          ),
                        ),
                      ),
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('tagged_event'),
                      comparison: Schema.Union([
                        Schema.Unknown,
                        Schema.Struct({
                          key: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_\.:-]+$/)),
                          match: Schema.Unknown.check(
                            Schema.makeFilter(
                              (input) => !['is', 'ns'].some((item) => item === input),
                            ),
                          ),
                          value: Schema.String,
                        }),
                      ]),
                      conditionResult: Schema.Unknown,
                    }),
                  ]),
                ),
              ),
              actions: Schema.Array(
                Schema.Union([
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('discord'),
                    data: Schema.StructWithRest(
                      Schema.Struct({
                        tags: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Tags to add to the message' }),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) => ['tags'].includes(key)),
                        ),
                      )
                      .annotate({ description: 'Schema for Discord action data blob' }),
                    config: Schema.StructWithRest(
                      Schema.Struct({
                        targetIdentifier: Schema.String,
                        targetDisplay: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        targetType: Schema.Literal('specific'),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['targetIdentifier', 'targetDisplay', 'targetType'].includes(key),
                          ),
                        ),
                      )
                      .annotate({ description: 'The configuration schema for a Discord Action' }),
                    status: Schema.optionalKey(Schema.String),
                    integrationId: Schema.String,
                  }),
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('email'),
                    data: Schema.StructWithRest(
                      Schema.Struct({
                        fallthroughType: Schema.optionalKey(
                          Schema.Literals(['AllMembers', 'ActiveMembers', 'NoOne']).annotate({
                            description:
                              'The fallthrough type for issue owners email notifications',
                          }),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) => ['fallthroughType'].includes(key)),
                      ),
                    ),
                    config: Schema.StructWithRest(
                      Schema.Struct({
                        targetIdentifier: Schema.optionalKey(
                          Schema.NullOr(Schema.String).annotate({
                            description:
                              "The stringified Sentry User.id or Team.id. Resolve users with the organization members endpoint and teams with the organization teams endpoint. Member IDs, email addresses, team slugs, and 'me' are not accepted. Omit this field when targetType is issue_owners.",
                          }),
                        ),
                        targetDisplay: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                        targetType: Schema.Literals(['user', 'team', 'issue_owners']),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['targetIdentifier', 'targetDisplay', 'targetType'].includes(key),
                          ),
                        ),
                      )
                      .annotate({ description: 'The configuration schema for an email Action' }),
                    status: Schema.optionalKey(Schema.String),
                  }),
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('github'),
                    data: Schema.StructWithRest(
                      Schema.Struct({
                        dynamicFormFields: Schema.Array(Schema.Struct({}))
                          .pipe(Schema.withDecodingDefault(Effect.succeed([])))
                          .annotate({
                            description: 'Dynamic form fields from customer configuration',
                          }),
                        additionalFields: Schema.Struct({
                          repo: Schema.String,
                          labels: Schema.NullOr(Schema.Array(Schema.String)).pipe(
                            Schema.withDecodingDefault(Effect.succeed([])),
                          ),
                          assignee: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        }).annotate({
                          description: "Additional fields that aren't part of standard fields",
                        }),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['dynamicFormFields', 'additionalFields'].includes(key),
                          ),
                        ),
                      )
                      .annotate({
                        description: 'Schema for GitHub ticket creation action data blob',
                      }),
                    config: Schema.Struct({
                      targetIdentifier: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                      targetDisplay: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                      targetType: Schema.optionalKey(Schema.Literal('specific')),
                    }).annotate({ description: 'The configuration schema for a Ticketing Action' }),
                    status: Schema.optionalKey(Schema.String),
                    integrationId: Schema.String,
                  }),
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('github_enterprise'),
                    data: Schema.StructWithRest(
                      Schema.Struct({
                        dynamicFormFields: Schema.Array(Schema.Struct({}))
                          .pipe(Schema.withDecodingDefault(Effect.succeed([])))
                          .annotate({
                            description: 'Dynamic form fields from customer configuration',
                          }),
                        additionalFields: Schema.Struct({
                          repo: Schema.String,
                          labels: Schema.NullOr(Schema.Array(Schema.String)).pipe(
                            Schema.withDecodingDefault(Effect.succeed([])),
                          ),
                          assignee: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        }).annotate({
                          description: "Additional fields that aren't part of standard fields",
                        }),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['dynamicFormFields', 'additionalFields'].includes(key),
                          ),
                        ),
                      )
                      .annotate({
                        description: 'Schema for GitHub ticket creation action data blob',
                      }),
                    config: Schema.Struct({
                      targetIdentifier: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                      targetDisplay: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                      targetType: Schema.optionalKey(Schema.Literal('specific')),
                    }).annotate({ description: 'The configuration schema for a Ticketing Action' }),
                    status: Schema.optionalKey(Schema.String),
                    integrationId: Schema.String,
                  }),
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('jira'),
                    data: Schema.StructWithRest(
                      Schema.Struct({
                        dynamicFormFields: Schema.Array(Schema.Struct({}))
                          .pipe(Schema.withDecodingDefault(Effect.succeed([])))
                          .annotate({
                            description: 'Dynamic form fields from customer configuration',
                          }),
                        additionalFields: Schema.Unknown.pipe(
                          Schema.withDecodingDefault(Effect.succeed({})),
                        ).annotate({
                          description: "Additional fields that aren't part of standard fields",
                        }),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['dynamicFormFields', 'additionalFields'].includes(key),
                          ),
                        ),
                      )
                      .annotate({ description: 'Schema for ticket creation action data blob' }),
                    config: Schema.Struct({
                      targetIdentifier: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                      targetDisplay: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                      targetType: Schema.optionalKey(Schema.Literal('specific')),
                    }).annotate({ description: 'The configuration schema for a Ticketing Action' }),
                    status: Schema.optionalKey(Schema.String),
                    integrationId: Schema.String,
                  }),
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('jira_server'),
                    data: Schema.StructWithRest(
                      Schema.Struct({
                        dynamicFormFields: Schema.Array(Schema.Struct({}))
                          .pipe(Schema.withDecodingDefault(Effect.succeed([])))
                          .annotate({
                            description: 'Dynamic form fields from customer configuration',
                          }),
                        additionalFields: Schema.Unknown.pipe(
                          Schema.withDecodingDefault(Effect.succeed({})),
                        ).annotate({
                          description: "Additional fields that aren't part of standard fields",
                        }),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['dynamicFormFields', 'additionalFields'].includes(key),
                          ),
                        ),
                      )
                      .annotate({ description: 'Schema for ticket creation action data blob' }),
                    config: Schema.Struct({
                      targetIdentifier: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                      targetDisplay: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                      targetType: Schema.optionalKey(Schema.Literal('specific')),
                    }).annotate({ description: 'The configuration schema for a Ticketing Action' }),
                    status: Schema.optionalKey(Schema.String),
                    integrationId: Schema.String,
                  }),
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('msteams'),
                    data: Schema.StructWithRest(Schema.Struct({}), [
                      Schema.Record(Schema.String, Schema.Unknown),
                    ])
                      .check(Schema.makeFilter((input) => Object.keys(input).length === 0))
                      .annotate({ description: 'Schema for MSTeams action data blob' }),
                    config: Schema.StructWithRest(
                      Schema.Struct({
                        targetIdentifier: Schema.optionalKey(Schema.String),
                        targetDisplay: Schema.String,
                        targetType: Schema.Literal('specific'),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['targetIdentifier', 'targetDisplay', 'targetType'].includes(key),
                          ),
                        ),
                      )
                      .annotate({ description: 'The configuration schema for a Messaging Action' }),
                    status: Schema.optionalKey(Schema.String),
                    integrationId: Schema.String,
                  }),
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('opsgenie'),
                    data: Schema.StructWithRest(
                      Schema.Struct({
                        priority: Schema.optionalKey(
                          Schema.Literals(['P1', 'P2', 'P3', 'P4', 'P5']).annotate({
                            description: 'The priority of the opsgenie action',
                          }),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) => ['priority'].includes(key)),
                      ),
                    ),
                    config: Schema.StructWithRest(
                      Schema.Struct({
                        targetIdentifier: Schema.String,
                        targetDisplay: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        targetType: Schema.Literal('specific'),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['targetIdentifier', 'targetDisplay', 'targetType'].includes(key),
                          ),
                        ),
                      )
                      .annotate({ description: 'The configuration schema for a on-call Action' }),
                    status: Schema.optionalKey(Schema.String),
                    integrationId: Schema.String,
                  }),
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('pagerduty'),
                    data: Schema.StructWithRest(
                      Schema.Struct({
                        priority: Schema.optionalKey(
                          Schema.Literals([
                            'default',
                            'critical',
                            'warning',
                            'error',
                            'info',
                          ]).annotate({ description: 'The priority of the pagerduty action' }),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) => ['priority'].includes(key)),
                      ),
                    ),
                    config: Schema.StructWithRest(
                      Schema.Struct({
                        targetIdentifier: Schema.String,
                        targetDisplay: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        targetType: Schema.Literal('specific'),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['targetIdentifier', 'targetDisplay', 'targetType'].includes(key),
                          ),
                        ),
                      )
                      .annotate({ description: 'The configuration schema for a on-call Action' }),
                    status: Schema.optionalKey(Schema.String),
                    integrationId: Schema.String,
                  }),
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('seer_workflow'),
                    data: Schema.StructWithRest(Schema.Struct({}), [
                      Schema.Record(Schema.String, Schema.Unknown),
                    ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
                    config: Schema.StructWithRest(Schema.Struct({}), [
                      Schema.Record(Schema.String, Schema.Unknown),
                    ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
                    status: Schema.optionalKey(Schema.String),
                  }),
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('sentry_app'),
                    data: Schema.StructWithRest(
                      Schema.Struct({ settings: Schema.optionalKey(Schema.Array(Schema.Unknown)) }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) => ['settings'].includes(key)),
                        ),
                      )
                      .annotate({ description: 'The data schema for a Sentry App Action' }),
                    config: Schema.StructWithRest(
                      Schema.Struct({
                        targetIdentifier: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
                        targetDisplay: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        targetType: Schema.Literal('sentry_app'),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['targetIdentifier', 'targetDisplay', 'targetType'].includes(key),
                          ),
                        ),
                      )
                      .annotate({
                        description: 'The configuration schema for a Sentry App Action',
                      }),
                    status: Schema.optionalKey(Schema.String),
                  }),
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('slack'),
                    data: Schema.StructWithRest(
                      Schema.Struct({
                        tags: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Tags to add to the message' }),
                        ),
                        notes: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Notes to add to the message' }),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) => ['tags', 'notes'].includes(key)),
                        ),
                      )
                      .annotate({ description: 'Schema for Slack action data blob' }),
                    config: Schema.StructWithRest(
                      Schema.Struct({
                        targetIdentifier: Schema.optionalKey(Schema.String),
                        targetDisplay: Schema.optionalKey(Schema.String),
                        targetType: Schema.Literal('specific'),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['targetIdentifier', 'targetDisplay', 'targetType'].includes(key),
                          ),
                        ),
                      )
                      .annotate({ description: 'The configuration schema for a Messaging Action' }),
                    status: Schema.optionalKey(Schema.String),
                    integrationId: Schema.String,
                  }),
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('slack_staging'),
                    data: Schema.StructWithRest(
                      Schema.Struct({
                        tags: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Tags to add to the message' }),
                        ),
                        notes: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Notes to add to the message' }),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) => ['tags', 'notes'].includes(key)),
                        ),
                      )
                      .annotate({ description: 'Schema for Slack action data blob' }),
                    config: Schema.StructWithRest(
                      Schema.Struct({
                        targetIdentifier: Schema.optionalKey(Schema.String),
                        targetDisplay: Schema.optionalKey(Schema.String),
                        targetType: Schema.Literal('specific'),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['targetIdentifier', 'targetDisplay', 'targetType'].includes(key),
                          ),
                        ),
                      )
                      .annotate({ description: 'The configuration schema for a Messaging Action' }),
                    status: Schema.optionalKey(Schema.String),
                    integrationId: Schema.String,
                  }),
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('vsts'),
                    data: Schema.StructWithRest(
                      Schema.Struct({
                        dynamicFormFields: Schema.Array(Schema.Struct({}))
                          .pipe(Schema.withDecodingDefault(Effect.succeed([])))
                          .annotate({
                            description: 'Dynamic form fields from customer configuration',
                          }),
                        additionalFields: Schema.Unknown.pipe(
                          Schema.withDecodingDefault(Effect.succeed({})),
                        ).annotate({
                          description: "Additional fields that aren't part of standard fields",
                        }),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['dynamicFormFields', 'additionalFields'].includes(key),
                          ),
                        ),
                      )
                      .annotate({ description: 'Schema for ticket creation action data blob' }),
                    config: Schema.Struct({
                      targetIdentifier: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                      targetDisplay: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                      targetType: Schema.optionalKey(Schema.Literal('specific')),
                    }).annotate({ description: 'The configuration schema for a Ticketing Action' }),
                    status: Schema.optionalKey(Schema.String),
                    integrationId: Schema.String,
                  }),
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('webhook'),
                    data: Schema.Struct({}),
                    config: Schema.Struct({
                      targetIdentifier: Schema.optionalKey(Schema.String),
                      targetDisplay: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                      targetType: Schema.optionalKey(Schema.NullOr(Schema.Null)),
                    }).annotate({ description: 'The configuration schema for Webhook Actions' }),
                    status: Schema.optionalKey(Schema.String),
                  }),
                ]),
              ),
            }).annotate({
              description:
                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
            }),
          ).annotate({
            description:
              'The filters to run before the action will fire and the action(s) to fire.\n\n        `logicType` can be one of `any-short`, `all`, or `none`.\n\n        Below is a basic example. See below for all other options.\n\n        ```json\n            "actionFilters": [\n                {\n                    "logicType": "any",\n                    "conditions": [\n                        {\n                            "type": "level",\n                            "comparison": {\n                                "level": 50,\n                                "match": "eq"\n                            },\n                            "conditionResult": true\n                        }\n                    ],\n                    "actions": [\n                        {\n                            "id": "123",\n                            "type": "email",\n                            "integrationId": null,\n                            "data": {},\n                            "config": {\n                                "targetType": "user",\n                                "targetDisplay": null,\n                                "targetIdentifier": "56789"\n                            },\n                            "status": "active"\n                        }\n                    ]\n                }\n            ]\n        ```\n\n        ## Conditions\n\n        **Issue Age**\n        - `time`: One of `minute`, `hour`, `day`, or `week`.\n        - `value`: A positive integer.\n        - `comparisonType`: One of `older` or `newer`.\n        ```json\n            {\n                "type": "age_comparison",\n                "comparison": {\n                    "time": "minute",\n                    "value": 10,\n                    "comparisonType": "older"\n                },\n                "conditionResult": true\n            }\n\n        ```\n\n        **Issue Assignment**\n        - `targetType`: Who the issue is assigned to\n            - `Unassigned`: Unassigned\n            - `Member`: Assigned to a user\n            - `Team`: Assigned to a team\n        - `targetIdentifier`: The ID of the user or team from the `targetType`. Enter "" if `targetType` is `Unassigned`.\n        ```json\n            {\n                "type": "assigned_to",\n                "comparison": {\n                    "targetType": "Member",\n                    "targetIdentifier": 123456\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Issue Category**\n        - `value`: The issue category to filter to.\n            - `1`: Error issues\n            - `6`: Feedback issues\n            - `10`: Outage issues\n            - `11`: Metric issues\n            - `12`: DB Query issues\n            - `13`: HTTP Client issues\n            - `14`: Front end issues\n            - `15`: Mobile issues\n            - `17`: Preprod issues\n            - `19`: Configuration issues\n        ```json\n            {\n                "type": "issue_category",\n                "comparison": {\n                    "value": 1\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Issue Frequency**\n        - `value`: A positive integer representing how many times the issue has to happen before the alert will fire.\n        ```json\n            {\n                "type": "issue_occurrences",\n                "comparison": {\n                    "value": 10\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **De-escalation**\n        - `comparison`: The priority threshold the issue must de-escalate below.\n            - `75`: High priority\n            - `50`: Medium priority\n            - `25`: Low priority\n        ```json\n            {\n                "type": "issue_priority_deescalating",\n                "comparison": 75,\n                "conditionResult": true\n            }\n        ```\n\n        **Issue Priority**\n        - `comparison`: The priority the issue must be for the alert to fire.\n            - `75`: High priority\n            - `50`: Medium priority\n            - `25`: Low priority\n        ```json\n            {\n                "type": "issue_priority_greater_or_equal",\n                "comparison": 75,\n                "conditionResult": true\n            }\n        ```\n\n        **Number of Users Affected**\n        - `value`: A positive integer representing the number of users that must be affected before the alert will fire.\n        - `filters`: A list of additional sub-filters to evaluate before the alert will fire.\n        - `interval`: The time period in which to evaluate the value. e.g. Number of users affected by an issue is more than `value` in `interval`.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        ```json\n            {\n                "type": "event_unique_user_frequency_count",\n                "comparison": {\n                    "value": 100,\n                    "filters": [{"key": "foo", "match": "eq", "value": "bar"}],\n                    "interval": "1h"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Number of Events**\n        - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire\n        - `interval`: The time period in which to evaluate the value. e.g. Number of events in an issue is more than `value` in `interval`.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        ```json\n            {\n                "type": "event_frequency_count",\n                "comparison": {\n                    "value": 100,\n                    "interval": "1h"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Percent of Events**\n        - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire\n        - `interval`: The time period in which to evaluate the value.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        - `comparisonInterval`: The time period to compare against.\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        ```json\n            {\n                "type": "event_frequency_percent",\n                "comparison": {\n                    "value": 100,\n                    "interval": "1h",\n                    "comparisonInterval": "1w"\n                },\n                "conditionResult": true\n            }\n\n        ```\n\n        **Percentage of Sessions Affected Count**\n        - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire\n        - `interval`: The time period in which to evaluate the value. e.g. Percentage of sessions affected by an issue is more than `value` in `interval`.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `10m`: 10 minutes\n            - `30m`: 30 minutes\n            - `1h`: 1 hour\n        ```json\n            {\n                "type": "percent_sessions_count",\n                "comparison": {\n                    "value": 10,\n                    "interval": "1h"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Percentage of Sessions Affected Percent**\n        - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire\n        - `interval`: The time period in which to evaluate the value.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `10m`: 10 minutes\n            - `30m`: 30 minutes\n            - `1h`: 1 hour\n        - `comparisonInterval`: The time period to compare against.\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        ```json\n            {\n                "type": "percent_sessions_percent",\n                "comparison": {\n                    "value": 10,\n                    "interval": "1h",\n                    "comparisonInterval": "1w"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Event Attribute**\n        The event\'s `attribute` value `match` `value`\n\n        - `attribute`: The event attribute to match on. Valid values are: `message`, `platform`, `environment`, `type`, `error.handled`, `error.unhandled`, `error.main_thread`, `exception.type`, `exception.value`, `user.id`, `user.email`, `user.username`, `user.ip_address`, `http.method`, `http.url`, `http.status_code`, `sdk.name`, `stacktrace.code`, `stacktrace.module`, `stacktrace.filename`, `stacktrace.abs_path`, `stacktrace.package`, `unreal.crash_type`, `app.in_foreground`.\n        - `match`: The comparison operator\n            - `co`: Contains\n            - `nc`: Does not contain\n            - `eq`: Equals\n            - `ne`: Does not equal\n            - `sw`: Starts with\n            - `ew`: Ends with\n            - `is`: Is set\n            - `ns`: Is not set\n        - `value`: A string. Must be omitted when match is `is` or `ns`; required otherwise.\n\n        ```json\n            {\n                "type": "event_attribute",\n                "comparison": {\n                    "match": "co",\n                    "value": "bar",\n                    "attribute": "message"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Tagged Event**\n        The event\'s tags `key` match `value`\n        - `key`: The tag value\n        - `match`: The comparison operator\n            - `co`: Contains\n            - `nc`: Does not contain\n            - `eq`: Equals\n            - `ne`: Does not equal\n            - `sw`: Starts with\n            - `ew`: Ends with\n            - `is`: Is set\n            - `ns`: Is not set\n        - `value`: A string. Must be omitted when match is `is` or `ns`; required otherwise.\n\n        ```json\n            {\n                "type": "tagged_event",\n                "comparison": {\n                    "key": "level",\n                    "match": "eq",\n                    "value": "error"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Latest Release**\n        The event is from the latest release\n\n        ```json\n            {\n                "type": "latest_release",\n                "comparison": true,\n                "conditionResult": true\n            }\n        ```\n\n        **Release Age**\n        ```json\n            {\n                "type": "latest_adopted_release",\n                "comparison": {\n                    "environment": "production",\n                    "ageComparison": "older",\n                    "releaseAgeType": "oldest"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Event Level**\n        The event\'s level is `match` `level`\n        - `match`: The comparison operator\n            - `eq`: Equal\n            - `gte`: Greater than or equal\n            - `lte`: Less than or equal\n        - `level`: The event level\n            - `50`: Fatal\n            - `40`: Error\n            - `30`: Warning\n            - `20`: Info\n            - `10`: Debug\n            - `0`: Sample\n\n        ```json\n            {\n                "type": "level",\n                "comparison": {\n                    "level": 50,\n                    "match": "eq"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        ## Actions\n        A list of actions that take place when all required conditions and filters for the alert are met. See below for a list of possible actions.\n\n\n        **Notify on Preferred Channel**\n        - `data`: A dictionary with the fallthrough type option when choosing to notify Suggested Assignees. Leave empty if notifying a user or team.\n            - `fallthroughType`\n                - `ActiveMembers`\n                - `AllMembers`\n                - `NoOne`\n        - `config`: A dictionary with the configuration options for notification.\n            - `targetType`: The type of recipient to notify\n                - `user`: User\n                - `team`: Team\n                - `issue_owners`: Suggested Assignees\n            - `targetDisplay`: null\n            - `targetIdentifier`: The id of the user or team to notify. Leave null for Suggested Assignees.\n\n        ```json\n            {\n                "type":"email",\n                "integrationId":null,\n                "data":{},\n                "config":{\n                    "targetType":"user",\n                    "targetDisplay":null,\n                    "targetIdentifier":"232692"\n                },\n                "status":"active"\n            },\n            {\n                "type":"email",\n                "integrationId":null,\n                "data":{\n                    "fallthroughType":"ActiveMembers"\n                },\n                "config":{\n                    "targetType":"issue_owners",\n                    "targetDisplay":null,\n                    "targetIdentifier":""}\n                ,\n                "status":"active"\n            }\n        ```\n        **Notify on Slack**\n        - `targetDisplay`: The name of the channel to notify in.\n        `integrationId`: The stringified ID of the integration.\n\n        ```json\n            {\n                "type":"slack",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"",\n                    "targetDisplay":"notify-errors"\n                },\n                "integrationId":"1",\n                "data":{},\n                "status":"active"\n            }\n        ```\n\n        **Notify on PagerDuty**\n        - `targetDisplay`: The name of the service to create the ticket in.\n        - `integrationId`: The stringified ID of the integration.\n        - `data["priority"]`: The severity level for the notification.\n\n        ```json\n            {\n                "type":"pagerduty",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"123456",\n                    "targetDisplay":"Error Service"\n                    },\n                "integrationId":"2345",\n                "data":{\n                    "priority":"default"\n                },\n                "status":"active"\n            }\n        ```\n\n        **Notify on Discord**\n        - `targetDisplay`: The name of the service to create the ticket in.\n        - `integrationId`: The stringified ID of the integration.\n        - `data["tags"]`: Comma separated list of tags to add to the notification.\n\n        ```json\n            {\n                "type":"discord",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"12345",\n                    "targetDisplay":""\n                    },\n                "integrationId":"1234",\n                "data":{\n                    "tags":"transaction,environment"\n                },\n                "status":"active"\n            }\n        ```\n\n        **Notify on MSTeams**\n        - `targetIdentifier` - The integration ID associated with the Microsoft Teams team.\n        - `targetDisplay` - The name of the channel to send the notification to.\n        - `integrationId`: The stringified ID of the integration.\n        ```json\n            {\n                "type":"msteams",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"19:a4b3kghaghgkjah357y6847@thread.skype",\n                    "targetDisplay":"notify-errors"\n                },\n                "integrationId":"1",\n                "data":{},\n                "status":"active"\n            }\n        ```\n\n        **Notify on OpsGenie**\n        - `targetDisplay`: The name of the Opsgenie team.\n        - `targetIdentifier`: The ID of the Opsgenie team to send the notification to.\n        - `integrationId`: The stringified ID of the integration.\n        - `data["priority"]`: The priority level for the notification.\n\n        ```json\n            {\n                "type":"opsgenie",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"123456-Error-Service",\n                    "targetDisplay":"Error Service"\n                    },\n                "integrationId":"2345",\n                "data":{\n                    "priority":"P3"\n                },\n                "status":"active"\n            }\n        ```\n\n        **Notify on Azure DevOps**\n        - `integrationId`: The stringified ID of the integration.\n        - `data` - A list of any fields you want to include in the ticket as objects.\n\n        ```json\n            {\n                "type":"vsts",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":",\n                    "targetDisplay":""\n                    },\n                "integrationId":"2345",\n                "data":{...},\n                "status":"active"\n            }\n        ```\n\n        **Create a Jira ticket**\n        - `integrationId`: The stringified ID of the integration.\n        - `data` - A list of any fields you want to include in the ticket as objects.\n\n        ```json\n            {\n                "type":"jira",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":",\n                    "targetDisplay":""\n                    },\n                "integrationId":"2345",\n                "data":{...},\n                "status":"active"\n            }\n        ```\n\n        **Create a Jira Server ticket**\n        - `integrationId`: The stringified ID of the integration.\n        - `data` - A list of any fields you want to include in the ticket as objects.\n\n        ```json\n            {\n                "type":"jira_server",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":",\n                    "targetDisplay":""\n                    },\n                "integrationId":"2345",\n                "data":{...},\n                "status":"active"\n            }\n        ```\n\n        **Create a GitHub issue**\n        - `integrationId`: The stringified ID of the integration.\n        - `data` - A list of any fields you want to include in the ticket as objects.\n\n        ```json\n            {\n                "type":"github",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":",\n                    "targetDisplay":""\n                    },\n                "integrationId":"2345",\n                "data":{\n                  "additional_fields": {\n                      "assignee": "",\n                      "integration": "2345",\n                      "labels": [],\n                      "repo": "example-repo",\n                  },\n                  "dynamic_form_fields": [\n                      {\n                        "choices": [["YourOrg/example-repo", "example-repo"]],\n                        "default": "YourOrg/example-repo",\n                        "label": "GitHub Repository",\n                        "name": "repo",\n                        "required": true\n                        "type": "select",\n                        "updatesForm": true,\n                        "url": "/extensions/github/search/example-repo/1234567/",\n                      },\n                  ],\n                },\n                "status":"active"\n            }\n        ```\n        ',
          }),
          owner: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
            }),
          ),
        }).annotate({
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/workflows/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          project: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Union([
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt()),
                    Schema.String,
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/workflows/:workflow_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          workflow_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/workflows/:workflow_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          workflow_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The name of the alert' }),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the existing alert' }),
          ),
          enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description: 'Whether the alert is enabled or disabled',
          }),
          detectorIds: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description:
                "The IDs of the monitors to connect this alert to. Use 'Fetch an Organization's Monitors' to find the IDs.",
            }),
          ),
          config: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description:
                '\n        Typically the frequency at which the alert will fire, in minutes.\n\n        - `0`: 0 minutes\n        - `5`: 5 minutes\n        - `10`: 10 minutes\n        - `30`: 30 minutes\n        - `60`: 1 hour\n        - `180`: 3 hours\n        - `720`: 12 hours\n        - `1440`: 24 hours\n\n        ```json\n            {\n                "frequency": 60\n            }\n        ```\n        ',
            }),
          ),
          environment: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The name of the environment for the alert to evaluate in',
            }),
          ),
          triggers: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              logicType: Schema.Literal('any-short'),
              conditions: Schema.optionalKey(
                Schema.Array(
                  Schema.Union([
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('every_event'),
                      comparison: Schema.Boolean,
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('first_seen_event'),
                      comparison: Schema.Boolean,
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('issue_resolved_trigger'),
                      comparison: Schema.Boolean,
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('reappeared_event'),
                      comparison: Schema.Boolean,
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('regression_event'),
                      comparison: Schema.Boolean,
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('seer_activity_trigger'),
                      comparison: Schema.Array(
                        Schema.Literals([
                          'rca_completed',
                          'solution_completed',
                          'coding_completed',
                          'pr_ready_for_review',
                        ]),
                      ).check(Schema.isMinLength(1), Schema.isUnique()),
                      conditionResult: Schema.Unknown,
                    }),
                  ]),
                ),
              ),
            }).annotate({
              description:
                'The conditions on which the alert will trigger. See available options below.\n        ```json\n        {\n            "triggers": {\n                "organizationId": "1",\n                "logicType": "any-short",\n                "conditions": [\n                    {\n                        "type": "first_seen_event",\n                        "comparison": true,\n                        "conditionResult": true\n                    },\n                    {\n                        "type": "issue_resolved_trigger",\n                        "comparison": true,\n                        "conditionResult": true\n                    },\n                    {\n                        "type": "reappeared_event",\n                        "comparison": true,\n                        "conditionResult": true\n                    },\n                    {\n                        "type": "regression_event",\n                        "comparison": true,\n                        "conditionResult": true\n                    },\n                    {\n                        "type": "seer_activity_trigger",\n                        "comparison": [\n                            "rca_completed",\n                            "solution_completed",\n                            "coding_completed",\n                            "pr_ready_for_review"\n                        ],\n                        "conditionResult": true\n                    }\n                ]\n            }\n        }\n        ```\n        ',
            }),
          ),
          actionFilters: Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              logicType: Schema.Literals(['any', 'any-short', 'all', 'none']).annotate({
                description: '* `any`\n* `any-short`\n* `all`\n* `none`',
              }),
              conditions: Schema.optionalKey(
                Schema.Array(
                  Schema.Union([
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('age_comparison'),
                      comparison: Schema.StructWithRest(
                        Schema.Struct({
                          comparisonType: Schema.Literals(['older', 'newer']),
                          value: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                          ),
                          time: Schema.Literals(['minute', 'hour', 'day', 'week']),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['comparisonType', 'value', 'time'].includes(key),
                          ),
                        ),
                      ),
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('assigned_to'),
                      comparison: Schema.StructWithRest(
                        Schema.Struct({
                          targetType: Schema.Literals(['Unassigned', 'Team', 'Member']),
                          targetIdentifier: Schema.optionalKey(
                            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['targetType', 'targetIdentifier'].includes(key),
                          ),
                        ),
                      ),
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('event_attribute'),
                      comparison: Schema.Union([
                        Schema.Unknown,
                        Schema.Struct({
                          attribute: Schema.Literals([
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
                          match: Schema.Unknown.check(
                            Schema.makeFilter(
                              (input) => !['is', 'ns'].some((item) => item === input),
                            ),
                          ),
                          value: Schema.String,
                        }),
                      ]),
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('event_frequency_count'),
                      comparison: Schema.StructWithRest(
                        Schema.Struct({
                          interval: Schema.Literals(['1m', '5m', '15m', '1h', '1d', '1w', '30d']),
                          value: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                          ),
                          filters: Schema.optionalKey(
                            Schema.Array(
                              Schema.Union([
                                Schema.Union([
                                  Schema.Unknown,
                                  Schema.Struct({
                                    key: Schema.String.check(
                                      Schema.isPattern(/^[a-zA-Z0-9_\.:-]+$/),
                                    ),
                                    match: Schema.Unknown.check(
                                      Schema.makeFilter(
                                        (input) => !['is', 'ns'].some((item) => item === input),
                                      ),
                                    ),
                                    value: Schema.String,
                                  }),
                                ]),
                                Schema.Union([
                                  Schema.Unknown,
                                  Schema.Struct({
                                    attribute: Schema.Literals([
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
                                    match: Schema.Unknown.check(
                                      Schema.makeFilter(
                                        (input) => !['is', 'ns'].some((item) => item === input),
                                      ),
                                    ),
                                    value: Schema.String,
                                  }),
                                ]),
                              ]),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['interval', 'value', 'filters'].includes(key),
                          ),
                        ),
                      ),
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('event_frequency_percent'),
                      comparison: Schema.StructWithRest(
                        Schema.Struct({
                          interval: Schema.Literals(['1m', '5m', '15m', '1h', '1d', '1w', '30d']),
                          value: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                          ),
                          comparisonInterval: Schema.Literals([
                            '5m',
                            '15m',
                            '1h',
                            '1d',
                            '1w',
                            '30d',
                          ]),
                          filters: Schema.optionalKey(
                            Schema.Array(
                              Schema.Union([
                                Schema.Union([
                                  Schema.Unknown,
                                  Schema.Struct({
                                    key: Schema.String.check(
                                      Schema.isPattern(/^[a-zA-Z0-9_\.:-]+$/),
                                    ),
                                    match: Schema.Unknown.check(
                                      Schema.makeFilter(
                                        (input) => !['is', 'ns'].some((item) => item === input),
                                      ),
                                    ),
                                    value: Schema.String,
                                  }),
                                ]),
                                Schema.Union([
                                  Schema.Unknown,
                                  Schema.Struct({
                                    attribute: Schema.Literals([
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
                                    match: Schema.Unknown.check(
                                      Schema.makeFilter(
                                        (input) => !['is', 'ns'].some((item) => item === input),
                                      ),
                                    ),
                                    value: Schema.String,
                                  }),
                                ]),
                              ]),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['interval', 'value', 'comparisonInterval', 'filters'].includes(key),
                          ),
                        ),
                      ),
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('event_unique_user_frequency_count'),
                      comparison: Schema.StructWithRest(
                        Schema.Struct({
                          interval: Schema.Literals(['1m', '5m', '15m', '1h', '1d', '1w', '30d']),
                          value: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                          ),
                          filters: Schema.optionalKey(
                            Schema.Array(
                              Schema.Union([
                                Schema.Union([
                                  Schema.Unknown,
                                  Schema.Struct({
                                    key: Schema.String.check(
                                      Schema.isPattern(/^[a-zA-Z0-9_\.:-]+$/),
                                    ),
                                    match: Schema.Unknown.check(
                                      Schema.makeFilter(
                                        (input) => !['is', 'ns'].some((item) => item === input),
                                      ),
                                    ),
                                    value: Schema.String,
                                  }),
                                ]),
                                Schema.Union([
                                  Schema.Unknown,
                                  Schema.Struct({
                                    attribute: Schema.Literals([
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
                                    match: Schema.Unknown.check(
                                      Schema.makeFilter(
                                        (input) => !['is', 'ns'].some((item) => item === input),
                                      ),
                                    ),
                                    value: Schema.String,
                                  }),
                                ]),
                              ]),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['interval', 'value', 'filters'].includes(key),
                          ),
                        ),
                      ),
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('event_unique_user_frequency_percent'),
                      comparison: Schema.StructWithRest(
                        Schema.Struct({
                          interval: Schema.Literals(['1m', '5m', '15m', '1h', '1d', '1w', '30d']),
                          value: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                          ),
                          comparisonInterval: Schema.Literals([
                            '5m',
                            '15m',
                            '1h',
                            '1d',
                            '1w',
                            '30d',
                          ]),
                          filters: Schema.optionalKey(
                            Schema.Array(
                              Schema.Union([
                                Schema.Union([
                                  Schema.Unknown,
                                  Schema.Struct({
                                    key: Schema.String.check(
                                      Schema.isPattern(/^[a-zA-Z0-9_\.:-]+$/),
                                    ),
                                    match: Schema.Unknown.check(
                                      Schema.makeFilter(
                                        (input) => !['is', 'ns'].some((item) => item === input),
                                      ),
                                    ),
                                    value: Schema.String,
                                  }),
                                ]),
                                Schema.Union([
                                  Schema.Unknown,
                                  Schema.Struct({
                                    attribute: Schema.Literals([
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
                                    match: Schema.Unknown.check(
                                      Schema.makeFilter(
                                        (input) => !['is', 'ns'].some((item) => item === input),
                                      ),
                                    ),
                                    value: Schema.String,
                                  }),
                                ]),
                              ]),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['interval', 'value', 'comparisonInterval', 'filters'].includes(key),
                          ),
                        ),
                      ),
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('issue_category'),
                      comparison: Schema.StructWithRest(
                        Schema.Struct({
                          value: Schema.Literals([
                            1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 19,
                          ]),
                          include: Schema.optionalKey(Schema.Boolean),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) => ['value', 'include'].includes(key)),
                        ),
                      ),
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('issue_occurrences'),
                      comparison: Schema.StructWithRest(
                        Schema.Struct({
                          value: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) => ['value'].includes(key)),
                        ),
                      ),
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('issue_priority_deescalating'),
                      comparison: Schema.Literals([25, 50, 75]),
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('issue_priority_greater_or_equal'),
                      comparison: Schema.Literals([25, 50, 75]),
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('issue_type'),
                      comparison: Schema.StructWithRest(
                        Schema.Struct({
                          value: Schema.Literals([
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
                          include: Schema.optionalKey(Schema.Boolean),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) => ['value', 'include'].includes(key)),
                        ),
                      ),
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('latest_adopted_release'),
                      comparison: Schema.StructWithRest(
                        Schema.Struct({
                          releaseAgeType: Schema.Literals(['oldest', 'newest']),
                          ageComparison: Schema.Literals(['older', 'newer']),
                          environment: Schema.String,
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['releaseAgeType', 'ageComparison', 'environment'].includes(key),
                          ),
                        ),
                      ),
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('latest_release'),
                      comparison: Schema.Boolean,
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('level'),
                      comparison: Schema.StructWithRest(
                        Schema.Struct({
                          level: Schema.Literals([0, 10, 20, 30, 40, 50]),
                          match: Schema.Literals(['eq', 'gte', 'lte']),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) => ['level', 'match'].includes(key)),
                        ),
                      ),
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('percent_sessions_count'),
                      comparison: Schema.StructWithRest(
                        Schema.Struct({
                          interval: Schema.Literals(['1m', '5m', '10m', '30m', '1h']),
                          value: Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(100),
                          ),
                          filters: Schema.optionalKey(
                            Schema.Array(
                              Schema.Union([
                                Schema.Union([
                                  Schema.Unknown,
                                  Schema.Struct({
                                    key: Schema.String.check(
                                      Schema.isPattern(/^[a-zA-Z0-9_\.:-]+$/),
                                    ),
                                    match: Schema.Unknown.check(
                                      Schema.makeFilter(
                                        (input) => !['is', 'ns'].some((item) => item === input),
                                      ),
                                    ),
                                    value: Schema.String,
                                  }),
                                ]),
                                Schema.Union([
                                  Schema.Unknown,
                                  Schema.Struct({
                                    attribute: Schema.Literals([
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
                                    match: Schema.Unknown.check(
                                      Schema.makeFilter(
                                        (input) => !['is', 'ns'].some((item) => item === input),
                                      ),
                                    ),
                                    value: Schema.String,
                                  }),
                                ]),
                              ]),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['interval', 'value', 'filters'].includes(key),
                          ),
                        ),
                      ),
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('percent_sessions_percent'),
                      comparison: Schema.StructWithRest(
                        Schema.Struct({
                          interval: Schema.Literals(['1m', '5m', '10m', '30m', '1h']),
                          value: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
                          comparisonInterval: Schema.Literals([
                            '5m',
                            '15m',
                            '1h',
                            '1d',
                            '1w',
                            '30d',
                          ]),
                          filters: Schema.optionalKey(
                            Schema.Array(
                              Schema.Union([
                                Schema.Union([
                                  Schema.Unknown,
                                  Schema.Struct({
                                    key: Schema.String.check(
                                      Schema.isPattern(/^[a-zA-Z0-9_\.:-]+$/),
                                    ),
                                    match: Schema.Unknown.check(
                                      Schema.makeFilter(
                                        (input) => !['is', 'ns'].some((item) => item === input),
                                      ),
                                    ),
                                    value: Schema.String,
                                  }),
                                ]),
                                Schema.Union([
                                  Schema.Unknown,
                                  Schema.Struct({
                                    attribute: Schema.Literals([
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
                                    match: Schema.Unknown.check(
                                      Schema.makeFilter(
                                        (input) => !['is', 'ns'].some((item) => item === input),
                                      ),
                                    ),
                                    value: Schema.String,
                                  }),
                                ]),
                              ]),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['interval', 'value', 'comparisonInterval', 'filters'].includes(key),
                          ),
                        ),
                      ),
                      conditionResult: Schema.Unknown,
                    }),
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.Literal('tagged_event'),
                      comparison: Schema.Union([
                        Schema.Unknown,
                        Schema.Struct({
                          key: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_\.:-]+$/)),
                          match: Schema.Unknown.check(
                            Schema.makeFilter(
                              (input) => !['is', 'ns'].some((item) => item === input),
                            ),
                          ),
                          value: Schema.String,
                        }),
                      ]),
                      conditionResult: Schema.Unknown,
                    }),
                  ]),
                ),
              ),
              actions: Schema.Array(
                Schema.Union([
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('discord'),
                    data: Schema.StructWithRest(
                      Schema.Struct({
                        tags: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Tags to add to the message' }),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) => ['tags'].includes(key)),
                        ),
                      )
                      .annotate({ description: 'Schema for Discord action data blob' }),
                    config: Schema.StructWithRest(
                      Schema.Struct({
                        targetIdentifier: Schema.String,
                        targetDisplay: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        targetType: Schema.Literal('specific'),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['targetIdentifier', 'targetDisplay', 'targetType'].includes(key),
                          ),
                        ),
                      )
                      .annotate({ description: 'The configuration schema for a Discord Action' }),
                    status: Schema.optionalKey(Schema.String),
                    integrationId: Schema.String,
                  }),
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('email'),
                    data: Schema.StructWithRest(
                      Schema.Struct({
                        fallthroughType: Schema.optionalKey(
                          Schema.Literals(['AllMembers', 'ActiveMembers', 'NoOne']).annotate({
                            description:
                              'The fallthrough type for issue owners email notifications',
                          }),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) => ['fallthroughType'].includes(key)),
                      ),
                    ),
                    config: Schema.StructWithRest(
                      Schema.Struct({
                        targetIdentifier: Schema.optionalKey(
                          Schema.NullOr(Schema.String).annotate({
                            description:
                              "The stringified Sentry User.id or Team.id. Resolve users with the organization members endpoint and teams with the organization teams endpoint. Member IDs, email addresses, team slugs, and 'me' are not accepted. Omit this field when targetType is issue_owners.",
                          }),
                        ),
                        targetDisplay: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                        targetType: Schema.Literals(['user', 'team', 'issue_owners']),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['targetIdentifier', 'targetDisplay', 'targetType'].includes(key),
                          ),
                        ),
                      )
                      .annotate({ description: 'The configuration schema for an email Action' }),
                    status: Schema.optionalKey(Schema.String),
                  }),
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('github'),
                    data: Schema.StructWithRest(
                      Schema.Struct({
                        dynamicFormFields: Schema.Array(Schema.Struct({}))
                          .pipe(Schema.withDecodingDefault(Effect.succeed([])))
                          .annotate({
                            description: 'Dynamic form fields from customer configuration',
                          }),
                        additionalFields: Schema.Struct({
                          repo: Schema.String,
                          labels: Schema.NullOr(Schema.Array(Schema.String)).pipe(
                            Schema.withDecodingDefault(Effect.succeed([])),
                          ),
                          assignee: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        }).annotate({
                          description: "Additional fields that aren't part of standard fields",
                        }),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['dynamicFormFields', 'additionalFields'].includes(key),
                          ),
                        ),
                      )
                      .annotate({
                        description: 'Schema for GitHub ticket creation action data blob',
                      }),
                    config: Schema.Struct({
                      targetIdentifier: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                      targetDisplay: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                      targetType: Schema.optionalKey(Schema.Literal('specific')),
                    }).annotate({ description: 'The configuration schema for a Ticketing Action' }),
                    status: Schema.optionalKey(Schema.String),
                    integrationId: Schema.String,
                  }),
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('github_enterprise'),
                    data: Schema.StructWithRest(
                      Schema.Struct({
                        dynamicFormFields: Schema.Array(Schema.Struct({}))
                          .pipe(Schema.withDecodingDefault(Effect.succeed([])))
                          .annotate({
                            description: 'Dynamic form fields from customer configuration',
                          }),
                        additionalFields: Schema.Struct({
                          repo: Schema.String,
                          labels: Schema.NullOr(Schema.Array(Schema.String)).pipe(
                            Schema.withDecodingDefault(Effect.succeed([])),
                          ),
                          assignee: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        }).annotate({
                          description: "Additional fields that aren't part of standard fields",
                        }),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['dynamicFormFields', 'additionalFields'].includes(key),
                          ),
                        ),
                      )
                      .annotate({
                        description: 'Schema for GitHub ticket creation action data blob',
                      }),
                    config: Schema.Struct({
                      targetIdentifier: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                      targetDisplay: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                      targetType: Schema.optionalKey(Schema.Literal('specific')),
                    }).annotate({ description: 'The configuration schema for a Ticketing Action' }),
                    status: Schema.optionalKey(Schema.String),
                    integrationId: Schema.String,
                  }),
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('jira'),
                    data: Schema.StructWithRest(
                      Schema.Struct({
                        dynamicFormFields: Schema.Array(Schema.Struct({}))
                          .pipe(Schema.withDecodingDefault(Effect.succeed([])))
                          .annotate({
                            description: 'Dynamic form fields from customer configuration',
                          }),
                        additionalFields: Schema.Unknown.pipe(
                          Schema.withDecodingDefault(Effect.succeed({})),
                        ).annotate({
                          description: "Additional fields that aren't part of standard fields",
                        }),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['dynamicFormFields', 'additionalFields'].includes(key),
                          ),
                        ),
                      )
                      .annotate({ description: 'Schema for ticket creation action data blob' }),
                    config: Schema.Struct({
                      targetIdentifier: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                      targetDisplay: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                      targetType: Schema.optionalKey(Schema.Literal('specific')),
                    }).annotate({ description: 'The configuration schema for a Ticketing Action' }),
                    status: Schema.optionalKey(Schema.String),
                    integrationId: Schema.String,
                  }),
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('jira_server'),
                    data: Schema.StructWithRest(
                      Schema.Struct({
                        dynamicFormFields: Schema.Array(Schema.Struct({}))
                          .pipe(Schema.withDecodingDefault(Effect.succeed([])))
                          .annotate({
                            description: 'Dynamic form fields from customer configuration',
                          }),
                        additionalFields: Schema.Unknown.pipe(
                          Schema.withDecodingDefault(Effect.succeed({})),
                        ).annotate({
                          description: "Additional fields that aren't part of standard fields",
                        }),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['dynamicFormFields', 'additionalFields'].includes(key),
                          ),
                        ),
                      )
                      .annotate({ description: 'Schema for ticket creation action data blob' }),
                    config: Schema.Struct({
                      targetIdentifier: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                      targetDisplay: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                      targetType: Schema.optionalKey(Schema.Literal('specific')),
                    }).annotate({ description: 'The configuration schema for a Ticketing Action' }),
                    status: Schema.optionalKey(Schema.String),
                    integrationId: Schema.String,
                  }),
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('msteams'),
                    data: Schema.StructWithRest(Schema.Struct({}), [
                      Schema.Record(Schema.String, Schema.Unknown),
                    ])
                      .check(Schema.makeFilter((input) => Object.keys(input).length === 0))
                      .annotate({ description: 'Schema for MSTeams action data blob' }),
                    config: Schema.StructWithRest(
                      Schema.Struct({
                        targetIdentifier: Schema.optionalKey(Schema.String),
                        targetDisplay: Schema.String,
                        targetType: Schema.Literal('specific'),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['targetIdentifier', 'targetDisplay', 'targetType'].includes(key),
                          ),
                        ),
                      )
                      .annotate({ description: 'The configuration schema for a Messaging Action' }),
                    status: Schema.optionalKey(Schema.String),
                    integrationId: Schema.String,
                  }),
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('opsgenie'),
                    data: Schema.StructWithRest(
                      Schema.Struct({
                        priority: Schema.optionalKey(
                          Schema.Literals(['P1', 'P2', 'P3', 'P4', 'P5']).annotate({
                            description: 'The priority of the opsgenie action',
                          }),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) => ['priority'].includes(key)),
                      ),
                    ),
                    config: Schema.StructWithRest(
                      Schema.Struct({
                        targetIdentifier: Schema.String,
                        targetDisplay: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        targetType: Schema.Literal('specific'),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['targetIdentifier', 'targetDisplay', 'targetType'].includes(key),
                          ),
                        ),
                      )
                      .annotate({ description: 'The configuration schema for a on-call Action' }),
                    status: Schema.optionalKey(Schema.String),
                    integrationId: Schema.String,
                  }),
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('pagerduty'),
                    data: Schema.StructWithRest(
                      Schema.Struct({
                        priority: Schema.optionalKey(
                          Schema.Literals([
                            'default',
                            'critical',
                            'warning',
                            'error',
                            'info',
                          ]).annotate({ description: 'The priority of the pagerduty action' }),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) => ['priority'].includes(key)),
                      ),
                    ),
                    config: Schema.StructWithRest(
                      Schema.Struct({
                        targetIdentifier: Schema.String,
                        targetDisplay: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        targetType: Schema.Literal('specific'),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['targetIdentifier', 'targetDisplay', 'targetType'].includes(key),
                          ),
                        ),
                      )
                      .annotate({ description: 'The configuration schema for a on-call Action' }),
                    status: Schema.optionalKey(Schema.String),
                    integrationId: Schema.String,
                  }),
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('seer_workflow'),
                    data: Schema.StructWithRest(Schema.Struct({}), [
                      Schema.Record(Schema.String, Schema.Unknown),
                    ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
                    config: Schema.StructWithRest(Schema.Struct({}), [
                      Schema.Record(Schema.String, Schema.Unknown),
                    ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
                    status: Schema.optionalKey(Schema.String),
                  }),
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('sentry_app'),
                    data: Schema.StructWithRest(
                      Schema.Struct({ settings: Schema.optionalKey(Schema.Array(Schema.Unknown)) }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) => ['settings'].includes(key)),
                        ),
                      )
                      .annotate({ description: 'The data schema for a Sentry App Action' }),
                    config: Schema.StructWithRest(
                      Schema.Struct({
                        targetIdentifier: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
                        targetDisplay: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        targetType: Schema.Literal('sentry_app'),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['targetIdentifier', 'targetDisplay', 'targetType'].includes(key),
                          ),
                        ),
                      )
                      .annotate({
                        description: 'The configuration schema for a Sentry App Action',
                      }),
                    status: Schema.optionalKey(Schema.String),
                  }),
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('slack'),
                    data: Schema.StructWithRest(
                      Schema.Struct({
                        tags: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Tags to add to the message' }),
                        ),
                        notes: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Notes to add to the message' }),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) => ['tags', 'notes'].includes(key)),
                        ),
                      )
                      .annotate({ description: 'Schema for Slack action data blob' }),
                    config: Schema.StructWithRest(
                      Schema.Struct({
                        targetIdentifier: Schema.optionalKey(Schema.String),
                        targetDisplay: Schema.optionalKey(Schema.String),
                        targetType: Schema.Literal('specific'),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['targetIdentifier', 'targetDisplay', 'targetType'].includes(key),
                          ),
                        ),
                      )
                      .annotate({ description: 'The configuration schema for a Messaging Action' }),
                    status: Schema.optionalKey(Schema.String),
                    integrationId: Schema.String,
                  }),
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('slack_staging'),
                    data: Schema.StructWithRest(
                      Schema.Struct({
                        tags: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Tags to add to the message' }),
                        ),
                        notes: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Notes to add to the message' }),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) => ['tags', 'notes'].includes(key)),
                        ),
                      )
                      .annotate({ description: 'Schema for Slack action data blob' }),
                    config: Schema.StructWithRest(
                      Schema.Struct({
                        targetIdentifier: Schema.optionalKey(Schema.String),
                        targetDisplay: Schema.optionalKey(Schema.String),
                        targetType: Schema.Literal('specific'),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['targetIdentifier', 'targetDisplay', 'targetType'].includes(key),
                          ),
                        ),
                      )
                      .annotate({ description: 'The configuration schema for a Messaging Action' }),
                    status: Schema.optionalKey(Schema.String),
                    integrationId: Schema.String,
                  }),
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('vsts'),
                    data: Schema.StructWithRest(
                      Schema.Struct({
                        dynamicFormFields: Schema.Array(Schema.Struct({}))
                          .pipe(Schema.withDecodingDefault(Effect.succeed([])))
                          .annotate({
                            description: 'Dynamic form fields from customer configuration',
                          }),
                        additionalFields: Schema.Unknown.pipe(
                          Schema.withDecodingDefault(Effect.succeed({})),
                        ).annotate({
                          description: "Additional fields that aren't part of standard fields",
                        }),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['dynamicFormFields', 'additionalFields'].includes(key),
                          ),
                        ),
                      )
                      .annotate({ description: 'Schema for ticket creation action data blob' }),
                    config: Schema.Struct({
                      targetIdentifier: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                      targetDisplay: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                      targetType: Schema.optionalKey(Schema.Literal('specific')),
                    }).annotate({ description: 'The configuration schema for a Ticketing Action' }),
                    status: Schema.optionalKey(Schema.String),
                    integrationId: Schema.String,
                  }),
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('webhook'),
                    data: Schema.Struct({}),
                    config: Schema.Struct({
                      targetIdentifier: Schema.optionalKey(Schema.String),
                      targetDisplay: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                      targetType: Schema.optionalKey(Schema.NullOr(Schema.Null)),
                    }).annotate({ description: 'The configuration schema for Webhook Actions' }),
                    status: Schema.optionalKey(Schema.String),
                  }),
                ]),
              ),
            }).annotate({
              description:
                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
            }),
          ).annotate({
            description:
              'The filters to run before the action will fire and the action(s) to fire.\n\n        `logicType` can be one of `any-short`, `all`, or `none`.\n\n        Below is a basic example. See below for all other options.\n\n        ```json\n            "actionFilters": [\n                {\n                    "logicType": "any",\n                    "conditions": [\n                        {\n                            "type": "level",\n                            "comparison": {\n                                "level": 50,\n                                "match": "eq"\n                            },\n                            "conditionResult": true\n                        }\n                    ],\n                    "actions": [\n                        {\n                            "id": "123",\n                            "type": "email",\n                            "integrationId": null,\n                            "data": {},\n                            "config": {\n                                "targetType": "user",\n                                "targetDisplay": null,\n                                "targetIdentifier": "56789"\n                            },\n                            "status": "active"\n                        }\n                    ]\n                }\n            ]\n        ```\n\n        ## Conditions\n\n        **Issue Age**\n        - `time`: One of `minute`, `hour`, `day`, or `week`.\n        - `value`: A positive integer.\n        - `comparisonType`: One of `older` or `newer`.\n        ```json\n            {\n                "type": "age_comparison",\n                "comparison": {\n                    "time": "minute",\n                    "value": 10,\n                    "comparisonType": "older"\n                },\n                "conditionResult": true\n            }\n\n        ```\n\n        **Issue Assignment**\n        - `targetType`: Who the issue is assigned to\n            - `Unassigned`: Unassigned\n            - `Member`: Assigned to a user\n            - `Team`: Assigned to a team\n        - `targetIdentifier`: The ID of the user or team from the `targetType`. Enter "" if `targetType` is `Unassigned`.\n        ```json\n            {\n                "type": "assigned_to",\n                "comparison": {\n                    "targetType": "Member",\n                    "targetIdentifier": 123456\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Issue Category**\n        - `value`: The issue category to filter to.\n            - `1`: Error issues\n            - `6`: Feedback issues\n            - `10`: Outage issues\n            - `11`: Metric issues\n            - `12`: DB Query issues\n            - `13`: HTTP Client issues\n            - `14`: Front end issues\n            - `15`: Mobile issues\n            - `17`: Preprod issues\n            - `19`: Configuration issues\n        ```json\n            {\n                "type": "issue_category",\n                "comparison": {\n                    "value": 1\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Issue Frequency**\n        - `value`: A positive integer representing how many times the issue has to happen before the alert will fire.\n        ```json\n            {\n                "type": "issue_occurrences",\n                "comparison": {\n                    "value": 10\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **De-escalation**\n        - `comparison`: The priority threshold the issue must de-escalate below.\n            - `75`: High priority\n            - `50`: Medium priority\n            - `25`: Low priority\n        ```json\n            {\n                "type": "issue_priority_deescalating",\n                "comparison": 75,\n                "conditionResult": true\n            }\n        ```\n\n        **Issue Priority**\n        - `comparison`: The priority the issue must be for the alert to fire.\n            - `75`: High priority\n            - `50`: Medium priority\n            - `25`: Low priority\n        ```json\n            {\n                "type": "issue_priority_greater_or_equal",\n                "comparison": 75,\n                "conditionResult": true\n            }\n        ```\n\n        **Number of Users Affected**\n        - `value`: A positive integer representing the number of users that must be affected before the alert will fire.\n        - `filters`: A list of additional sub-filters to evaluate before the alert will fire.\n        - `interval`: The time period in which to evaluate the value. e.g. Number of users affected by an issue is more than `value` in `interval`.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        ```json\n            {\n                "type": "event_unique_user_frequency_count",\n                "comparison": {\n                    "value": 100,\n                    "filters": [{"key": "foo", "match": "eq", "value": "bar"}],\n                    "interval": "1h"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Number of Events**\n        - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire\n        - `interval`: The time period in which to evaluate the value. e.g. Number of events in an issue is more than `value` in `interval`.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        ```json\n            {\n                "type": "event_frequency_count",\n                "comparison": {\n                    "value": 100,\n                    "interval": "1h"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Percent of Events**\n        - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire\n        - `interval`: The time period in which to evaluate the value.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        - `comparisonInterval`: The time period to compare against.\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        ```json\n            {\n                "type": "event_frequency_percent",\n                "comparison": {\n                    "value": 100,\n                    "interval": "1h",\n                    "comparisonInterval": "1w"\n                },\n                "conditionResult": true\n            }\n\n        ```\n\n        **Percentage of Sessions Affected Count**\n        - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire\n        - `interval`: The time period in which to evaluate the value. e.g. Percentage of sessions affected by an issue is more than `value` in `interval`.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `10m`: 10 minutes\n            - `30m`: 30 minutes\n            - `1h`: 1 hour\n        ```json\n            {\n                "type": "percent_sessions_count",\n                "comparison": {\n                    "value": 10,\n                    "interval": "1h"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Percentage of Sessions Affected Percent**\n        - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire\n        - `interval`: The time period in which to evaluate the value.\n            - `1m`: 1 minute\n            - `5m`: 5 minutes\n            - `10m`: 10 minutes\n            - `30m`: 30 minutes\n            - `1h`: 1 hour\n        - `comparisonInterval`: The time period to compare against.\n            - `5m`: 5 minutes\n            - `15m`: 15 minutes\n            - `1h`: 1 hour\n            - `1d`: 1 day\n            - `1w`: 1 week\n            - `30d`: 30 days\n        ```json\n            {\n                "type": "percent_sessions_percent",\n                "comparison": {\n                    "value": 10,\n                    "interval": "1h",\n                    "comparisonInterval": "1w"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Event Attribute**\n        The event\'s `attribute` value `match` `value`\n\n        - `attribute`: The event attribute to match on. Valid values are: `message`, `platform`, `environment`, `type`, `error.handled`, `error.unhandled`, `error.main_thread`, `exception.type`, `exception.value`, `user.id`, `user.email`, `user.username`, `user.ip_address`, `http.method`, `http.url`, `http.status_code`, `sdk.name`, `stacktrace.code`, `stacktrace.module`, `stacktrace.filename`, `stacktrace.abs_path`, `stacktrace.package`, `unreal.crash_type`, `app.in_foreground`.\n        - `match`: The comparison operator\n            - `co`: Contains\n            - `nc`: Does not contain\n            - `eq`: Equals\n            - `ne`: Does not equal\n            - `sw`: Starts with\n            - `ew`: Ends with\n            - `is`: Is set\n            - `ns`: Is not set\n        - `value`: A string. Must be omitted when match is `is` or `ns`; required otherwise.\n\n        ```json\n            {\n                "type": "event_attribute",\n                "comparison": {\n                    "match": "co",\n                    "value": "bar",\n                    "attribute": "message"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Tagged Event**\n        The event\'s tags `key` match `value`\n        - `key`: The tag value\n        - `match`: The comparison operator\n            - `co`: Contains\n            - `nc`: Does not contain\n            - `eq`: Equals\n            - `ne`: Does not equal\n            - `sw`: Starts with\n            - `ew`: Ends with\n            - `is`: Is set\n            - `ns`: Is not set\n        - `value`: A string. Must be omitted when match is `is` or `ns`; required otherwise.\n\n        ```json\n            {\n                "type": "tagged_event",\n                "comparison": {\n                    "key": "level",\n                    "match": "eq",\n                    "value": "error"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Latest Release**\n        The event is from the latest release\n\n        ```json\n            {\n                "type": "latest_release",\n                "comparison": true,\n                "conditionResult": true\n            }\n        ```\n\n        **Release Age**\n        ```json\n            {\n                "type": "latest_adopted_release",\n                "comparison": {\n                    "environment": "production",\n                    "ageComparison": "older",\n                    "releaseAgeType": "oldest"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        **Event Level**\n        The event\'s level is `match` `level`\n        - `match`: The comparison operator\n            - `eq`: Equal\n            - `gte`: Greater than or equal\n            - `lte`: Less than or equal\n        - `level`: The event level\n            - `50`: Fatal\n            - `40`: Error\n            - `30`: Warning\n            - `20`: Info\n            - `10`: Debug\n            - `0`: Sample\n\n        ```json\n            {\n                "type": "level",\n                "comparison": {\n                    "level": 50,\n                    "match": "eq"\n                },\n                "conditionResult": true\n            }\n        ```\n\n        ## Actions\n        A list of actions that take place when all required conditions and filters for the alert are met. See below for a list of possible actions.\n\n\n        **Notify on Preferred Channel**\n        - `data`: A dictionary with the fallthrough type option when choosing to notify Suggested Assignees. Leave empty if notifying a user or team.\n            - `fallthroughType`\n                - `ActiveMembers`\n                - `AllMembers`\n                - `NoOne`\n        - `config`: A dictionary with the configuration options for notification.\n            - `targetType`: The type of recipient to notify\n                - `user`: User\n                - `team`: Team\n                - `issue_owners`: Suggested Assignees\n            - `targetDisplay`: null\n            - `targetIdentifier`: The id of the user or team to notify. Leave null for Suggested Assignees.\n\n        ```json\n            {\n                "type":"email",\n                "integrationId":null,\n                "data":{},\n                "config":{\n                    "targetType":"user",\n                    "targetDisplay":null,\n                    "targetIdentifier":"232692"\n                },\n                "status":"active"\n            },\n            {\n                "type":"email",\n                "integrationId":null,\n                "data":{\n                    "fallthroughType":"ActiveMembers"\n                },\n                "config":{\n                    "targetType":"issue_owners",\n                    "targetDisplay":null,\n                    "targetIdentifier":""}\n                ,\n                "status":"active"\n            }\n        ```\n        **Notify on Slack**\n        - `targetDisplay`: The name of the channel to notify in.\n        `integrationId`: The stringified ID of the integration.\n\n        ```json\n            {\n                "type":"slack",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"",\n                    "targetDisplay":"notify-errors"\n                },\n                "integrationId":"1",\n                "data":{},\n                "status":"active"\n            }\n        ```\n\n        **Notify on PagerDuty**\n        - `targetDisplay`: The name of the service to create the ticket in.\n        - `integrationId`: The stringified ID of the integration.\n        - `data["priority"]`: The severity level for the notification.\n\n        ```json\n            {\n                "type":"pagerduty",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"123456",\n                    "targetDisplay":"Error Service"\n                    },\n                "integrationId":"2345",\n                "data":{\n                    "priority":"default"\n                },\n                "status":"active"\n            }\n        ```\n\n        **Notify on Discord**\n        - `targetDisplay`: The name of the service to create the ticket in.\n        - `integrationId`: The stringified ID of the integration.\n        - `data["tags"]`: Comma separated list of tags to add to the notification.\n\n        ```json\n            {\n                "type":"discord",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"12345",\n                    "targetDisplay":""\n                    },\n                "integrationId":"1234",\n                "data":{\n                    "tags":"transaction,environment"\n                },\n                "status":"active"\n            }\n        ```\n\n        **Notify on MSTeams**\n        - `targetIdentifier` - The integration ID associated with the Microsoft Teams team.\n        - `targetDisplay` - The name of the channel to send the notification to.\n        - `integrationId`: The stringified ID of the integration.\n        ```json\n            {\n                "type":"msteams",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"19:a4b3kghaghgkjah357y6847@thread.skype",\n                    "targetDisplay":"notify-errors"\n                },\n                "integrationId":"1",\n                "data":{},\n                "status":"active"\n            }\n        ```\n\n        **Notify on OpsGenie**\n        - `targetDisplay`: The name of the Opsgenie team.\n        - `targetIdentifier`: The ID of the Opsgenie team to send the notification to.\n        - `integrationId`: The stringified ID of the integration.\n        - `data["priority"]`: The priority level for the notification.\n\n        ```json\n            {\n                "type":"opsgenie",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":"123456-Error-Service",\n                    "targetDisplay":"Error Service"\n                    },\n                "integrationId":"2345",\n                "data":{\n                    "priority":"P3"\n                },\n                "status":"active"\n            }\n        ```\n\n        **Notify on Azure DevOps**\n        - `integrationId`: The stringified ID of the integration.\n        - `data` - A list of any fields you want to include in the ticket as objects.\n\n        ```json\n            {\n                "type":"vsts",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":",\n                    "targetDisplay":""\n                    },\n                "integrationId":"2345",\n                "data":{...},\n                "status":"active"\n            }\n        ```\n\n        **Create a Jira ticket**\n        - `integrationId`: The stringified ID of the integration.\n        - `data` - A list of any fields you want to include in the ticket as objects.\n\n        ```json\n            {\n                "type":"jira",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":",\n                    "targetDisplay":""\n                    },\n                "integrationId":"2345",\n                "data":{...},\n                "status":"active"\n            }\n        ```\n\n        **Create a Jira Server ticket**\n        - `integrationId`: The stringified ID of the integration.\n        - `data` - A list of any fields you want to include in the ticket as objects.\n\n        ```json\n            {\n                "type":"jira_server",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":",\n                    "targetDisplay":""\n                    },\n                "integrationId":"2345",\n                "data":{...},\n                "status":"active"\n            }\n        ```\n\n        **Create a GitHub issue**\n        - `integrationId`: The stringified ID of the integration.\n        - `data` - A list of any fields you want to include in the ticket as objects.\n\n        ```json\n            {\n                "type":"github",\n                "config":{\n                    "targetType":"specific",\n                    "targetIdentifier":",\n                    "targetDisplay":""\n                    },\n                "integrationId":"2345",\n                "data":{\n                  "additional_fields": {\n                      "assignee": "",\n                      "integration": "2345",\n                      "labels": [],\n                      "repo": "example-repo",\n                  },\n                  "dynamic_form_fields": [\n                      {\n                        "choices": [["YourOrg/example-repo", "example-repo"]],\n                        "default": "YourOrg/example-repo",\n                        "label": "GitHub Repository",\n                        "name": "repo",\n                        "required": true\n                        "type": "select",\n                        "updatesForm": true,\n                        "url": "/extensions/github/search/example-repo/1234567/",\n                      },\n                  ],\n                },\n                "status":"active"\n            }\n        ```\n        ',
          }),
          owner: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                '\n            The ID user or team who owns the monitor or alert prefaced by the string \'user\' or \'team\'.\n\n            **User**\n            ```json\n                "user:123456"\n            ```\n\n            **Team**\n            ```json\n                "team:456789"\n            ```\n        ',
            }),
          ),
        }).annotate({
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/workflows/:workflow_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          workflow_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/:version/commitfiles/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, version: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/sentry-app-installations/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ cursor: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/spike-protections/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projects: Schema.Array(Schema.String).annotate({
            description:
              'Slugs of projects to enable Spike Protection for. Set to `$all` to enable Spike Protection for all the projects in the organization.',
          }),
        }).annotate({
          description:
            'Django Rest Framework serializer for incoming Spike Protection API payloads',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/spike-protections/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_slug: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projects: Schema.Array(Schema.String).annotate({
            description:
              'Slugs of projects to disable Spike Protection for. Set to `$all` to disable Spike Protection for all the projects in the organization.',
          }),
        }).annotate({
          description:
            'Django Rest Framework serializer for incoming Spike Protection API payloads',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, issue_id: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'forecast',
                    'inbox',
                    'integrationIssues',
                    'latestEventHasAttachments',
                    'owners',
                    'sentryAppIssues',
                  ]),
                ),
              ),
            ),
          ),
          collapse: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['release', 'stats', 'tags']))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/issues/:issue_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, issue_id: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true, marks the issue as reviewed by the requestor.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'resolved',
              'unresolved',
              'ignored',
              'resolvedInNextRelease',
              'muted',
            ]).annotate({
              description:
                'The new status for the issues.\n\n* `resolved`\n* `unresolved`\n* `ignored`\n* `resolvedInNextRelease`\n* `muted`',
            }),
          ),
          statusDetails: Schema.optionalKey(
            Schema.Struct({
              inNextRelease: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'If true, marks the issue as resolved in the next release.',
                }),
              ),
              inRelease: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The version of the release that the issue should be resolved in.If set to `latest`, the latest release will be used.',
                }),
              ),
              inCommit: Schema.optionalKey(
                Schema.Struct({
                  commit: Schema.String.annotate({
                    description: 'The SHA of the resolving commit.',
                  }),
                  repository: Schema.String.annotate({
                    description: 'The name of the repository (as it appears in Sentry).',
                  }),
                }).annotate({
                  description: 'The commit data that the issue should use for resolution.',
                }),
              ),
              ignoreDuration: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description: 'Ignore the issue until for this many minutes.',
                }),
              ),
              ignoreCount: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    'Ignore the issue until it has occurred this many times in `ignoreWindow` minutes.',
                }),
              ),
              ignoreWindow: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(10080),
                ).annotate({
                  description:
                    'Ignore the issue until it has occurred `ignoreCount` times in this many minutes. (Max: 1 week)',
                }),
              ),
              ignoreUserCount: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    'Ignore the issue until it has affected this many users in `ignoreUserWindow` minutes.',
                }),
              ),
              ignoreUserWindow: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(10080),
                ).annotate({
                  description:
                    'Ignore the issue until it has affected `ignoreUserCount` users in this many minutes. (Max: 1 week)',
                }),
              ),
            }).annotate({
              description:
                'Additional details about the resolution. Status detail updates that include release data are only allowed for issues within a single project.',
            }),
          ),
          substatus: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals([
                'archived_until_escalating',
                'archived_until_condition_met',
                'archived_forever',
                'escalating',
                'ongoing',
                'regressed',
                'new',
              ]),
            ).annotate({
              description:
                'The new substatus of the issue.\n\n* `archived_until_escalating`\n* `archived_until_condition_met`\n* `archived_forever`\n* `escalating`\n* `ongoing`\n* `regressed`\n* `new`',
            }),
          ),
          hasSeen: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true, marks the issue as seen by the requestor.',
            }),
          ),
          isBookmarked: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true, bookmarks the issue for the requestor.',
            }),
          ),
          isPublic: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'If true, publishes the issue.' }),
          ),
          isSubscribed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true, subscribes the requestor to the issue.',
            }),
          ),
          merge: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'If true, merges the issues together.' }),
          ),
          discard: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true, discards the issues instead of updating them.',
            }),
          ),
          assignedTo: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user or team that should be assigned to the issues. Values take the form of `<user_id>`, `user:<user_id>`, `<username>`, `<user_primary_email>`, or `team:<team_id>`.',
            }),
          ),
          priority: Schema.optionalKey(
            Schema.Literals(['low', 'medium', 'high']).annotate({
              description:
                'The priority that should be set for the issues\n\n* `low`\n* `medium`\n* `high`',
            }),
          ),
          ignoreDuration: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description: 'Ignore the issue for this many minutes.',
            }),
          ),
          ignoreCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description: 'Ignore the issue until it is seen this many more times.',
            }),
          ),
          ignoreWindow: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(10080),
            ).annotate({
              description:
                'Window in minutes over which `ignoreCount` is measured. Maximum is 7 days.',
            }),
          ),
          ignoreUserCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description: 'Ignore the issue until it affects this many more users.',
            }),
          ),
          ignoreUserWindow: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(10080),
            ).annotate({
              description:
                'Window in minutes over which `ignoreUserCount` is measured. Maximum is 7 days.',
            }),
          ),
          snoozeDuration: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ).annotate({ description: 'Snooze the issue for this many minutes.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/issues/:issue_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, issue_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/autofix/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, issue_id: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          llmFormat: Schema.optionalKey(Schema.Literals(['json', 'markdown', 'xml'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/issues/:issue_id/autofix/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, issue_id: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          step: Schema.Literals([
            'root_cause',
            'solution',
            'code_changes',
            'pr_iteration',
            'open_pr',
            'coding_agent_handoff',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('root_cause')))
            .annotate({
              description:
                'Which autofix step to run.\n\n* `root_cause`\n* `solution`\n* `code_changes`\n* `pr_iteration`\n* `open_pr`\n* `coding_agent_handoff`',
            }),
          stopping_point: Schema.optionalKey(
            Schema.Literals(['root_cause', 'solution', 'code_changes', 'open_pr']).annotate({
              description:
                'Where the issue fix process should stop. If not provided, will run to root cause.\n\n* `root_cause`\n* `solution`\n* `code_changes`\n* `open_pr`',
            }),
          ),
          run_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "**Deprecated** in favor of sentry_run_id; retained for backward compatibility. The existing run's numeric Seer id to continue. If neither run_id nor sentry_run_id is provided, starts a new run.",
            }),
          ),
          sentry_run_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                "Existing run's UUID to continue. Preferred over run_id, and takes precedence when both are given.",
            }),
          ),
          integration_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Coding agent integration ID. Required for coding_agent_handoff step (unless provider is specified).',
            }),
          ),
          provider: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Coding agent provider (e.g., 'github_copilot'). Alternative to integration_id for user-authenticated providers.",
            }),
          ),
          user_context: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 10000, {
                expected: 'a string of at most 10000 characters',
              }),
            ).annotate({ description: 'Optional user context to append to the step prompt.' }),
          ),
          repo_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional repository name for which to create the pull request. Do not pass a repository name to create pull requests in all relevant repositories.',
            }),
          ),
          insert_index: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Block index to insert at. When provided, truncates blocks after this point for retry-from-step.',
            }),
          ),
          referrer: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Referrer identifying where the issue fix was triggered from.',
            }),
          ),
        }).annotate({ description: 'Serializer for the agent-based autofix requests.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/events/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, issue_id: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          statsPeriod: Schema.optionalKey(Schema.String),
          statsPeriodStart: Schema.optionalKey(Schema.String),
          statsPeriodEnd: Schema.optionalKey(Schema.String),
          environment: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          full: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          sample: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          query: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/events/:event_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          issue_id: Schema.String,
          event_id: Schema.Literals(['latest', 'oldest', 'recommended']),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          statsPeriod: Schema.optionalKey(Schema.String),
          statsPeriodStart: Schema.optionalKey(Schema.String),
          statsPeriodEnd: Schema.optionalKey(Schema.String),
          collapse: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('adjacentEvents'))),
            ),
          ),
          llmFormat: Schema.optionalKey(Schema.Literals(['json', 'markdown', 'xml'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/external-issues/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, issue_id: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/issues/:issue_id/external-issues/:external_issue_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          issue_id: Schema.String,
          external_issue_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/hashes/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, issue_id: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          full: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/integrations/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, issue_id: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/integrations/:integration_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          issue_id: Schema.String,
          integration_id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ action: Schema.Literals(['create', 'link']) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organization_id_or_slug/issues/:issue_id/integrations/:integration_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          issue_id: Schema.String,
          integration_id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalIssue: Schema.String.annotate({
            description:
              'The identifier or full URL of the existing external issue to link. URL support depends on the selected integration.',
          }),
          repo: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The repository containing the external issue, in owner/name format. Required by GitHub, GitHub Enterprise, and Bitbucket integrations.',
            }),
          ),
          comment: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An optional comment to post to the external issue when linking, if supported by the integration.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id_or_slug/issues/:issue_id/integrations/:integration_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          issue_id: Schema.String,
          integration_id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          title: Schema.String.annotate({
            description: 'The title of the external issue to create.',
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description (body) of the external issue to create.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organization_id_or_slug/issues/:issue_id/integrations/:integration_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          issue_id: Schema.String,
          integration_id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalIssue: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/tags/:key/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issue_id: Schema.String,
          organization_id_or_slug: Schema.String,
          key: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/tags/:key/values/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issue_id: Schema.String,
          organization_id_or_slug: Schema.String,
          key: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.optionalKey(Schema.Literals(['age', 'count', 'date', 'id'])),
          environment: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id_or_slug/shared/issues/:share_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, share_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
